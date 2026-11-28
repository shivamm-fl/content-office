import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseLibrary, loadLibrary, assetKey, libraryPreview, savedReels, mediaResponse, approvalMatches, approvedLibraryReels, libraryHandover, partedVideoResponse, partKey, VIDEO_PART } from './library.ts';
import { buildCalendar } from './calendar.ts';
const item={item:'b001',title:'Two Sum',track:'blind75',version:'a'.repeat(16),folder:'b001_two_sum',duration_s:78,caption:'caption',youtube:'youtube',video_sha256:'a'.repeat(64),cover_sha256:'b'.repeat(64),saved_at:'2026-11-02'};
test('invalid imported metadata cannot select arbitrary paths or URLs',()=>{
  assert.deepEqual(parseLibrary({items:[{...item,version:'../../private'},{...item,item:'../secret'},{...item,video_sha256:'bad'},{...item,duration_s:999},{...item,duration_s:2}]}),[]);
  assert.equal(parseLibrary({items:[{...item,duration_s:8.2}]}).length,1);
  assert.equal(parseLibrary({items:[item,item]}).length,1);
  assert.deepEqual(parseLibrary(null),[]);
});
test('library reads are floor-scoped and saved URLs are authenticated app routes',async()=>{
  let key;const items=await loadLibrary({get:async k=>{key=k;return {items:[item]}}},'dsa');
  assert.equal(key,'reel-library/dsa/manifest.json');
  assert.equal(assetKey('dsa',item,'video'),`reel-library/dsa/b001/${item.version}/video.mp4`);
  assert.equal(savedReels('dsa',items)[0].cover_url,`/api/teams/dsa/library/b001/${item.version}/cover`);
  assert.match(libraryPreview('dsa',item).video_url,/^\/api\/teams\/dsa\/library\//);
  assert.equal('can_schedule' in savedReels('dsa',items)[0],false);
});
test('private media returns exact full and seek bytes, including suffix ranges',async()=>{
  const bytes=Uint8Array.from([10,20,30,40,50]).buffer;
  const full=mediaResponse(bytes,'video/mp4','abc',null);
  assert.equal(full.status,200);assert.equal(full.headers.get('Vary'),'Cookie');assert.match(full.headers.get('Cache-Control'),/^private/);
  assert.deepEqual([...new Uint8Array(await full.arrayBuffer())],[10,20,30,40,50]);
  for(const [range,want] of [['bytes=1-3',[20,30,40]],['bytes=3-',[40,50]],['bytes=-2',[40,50]],['bytes=0-999',[10,20,30,40,50]]]){
    const response=mediaResponse(bytes,'video/mp4','abc',range);assert.equal(response.status,206);assert.deepEqual([...new Uint8Array(await response.arrayBuffer())],want);
  }
  for(const range of ['bytes=5-','bytes=4-1','bytes=','bytes=-0','bytes=0-1,3-4','bytes=999999999999999999-'])assert.equal(mediaResponse(bytes,'video/mp4','abc',range).status,416);
});
test('approval is never inherited by a different version, video or cover',()=>{
  const record={version:item.version,video_sha256:item.video_sha256,cover_sha256:item.cover_sha256,title:item.title,caption:item.caption,youtube:item.youtube,approved_at:123,approved_by:'owner'};
  assert.equal(approvalMatches(item,record),true);
  for(const changed of [{...item,version:'c'.repeat(16)},{...item,video_sha256:'d'.repeat(64)},{...item,cover_sha256:'e'.repeat(64)},{...item,caption:'different caption'},{...item,youtube:'new YouTube text'},{...item,title:'another title'}]){
    assert.equal(approvalMatches(changed,record),false);
    assert.equal(savedReels('dsa',[changed],{b001:record})[0].approved,false);
    assert.equal(libraryPreview('dsa',changed,record).approved,false);
  }
  assert.equal(savedReels('dsa',[item])[0].approved,false);
  assert.equal(savedReels('dsa',[item],{b001:record})[0].approved_at,123);
});
test('approved private reel enters the normal ready list with a cover and exact-version handover',()=>{
  const record={...item,approved_at:123,approved_by:'owner'};
  const approved=approvedLibraryReels('dsa',[item],{b001:record});
  const calendar=buildCalendar({team:'dsa',publishing:true,now:Date.now(),cfg:{},status:{},office:approved,posts:[],slots:false});
  assert.equal(calendar.ready.length,1);assert.equal(calendar.ready[0].item,'b001');assert.equal(calendar.ready[0].track,'blind75');assert.equal(calendar.ready[0].can_schedule,false);
  assert.equal(calendar.ready[0].cover_url,savedReels('dsa',[item])[0].cover_url);
  assert.deepEqual(libraryHandover('dsa',item,record),{source:'library',library_version:item.version,caption:item.caption,youtube:item.youtube});
  assert.throws(()=>libraryHandover('dsa',item,undefined),/not approved/);
  assert.throws(()=>libraryHandover('dsa',{...item,caption:'edited'},record),/not approved/);
  assert.equal(approvedLibraryReels('dsa',[item],{}).length,0);
  const handed=buildCalendar({team:'dsa',publishing:true,now:Date.now(),cfg:{},status:{},office:approved,posts:[{item:'b001',status:'handing_over'}],slots:false});assert.equal(handed.ready.length,0);
});
test('a video over the KV value cap is saved in parts and served part by part',async()=>{
  const size=2*VIDEO_PART+5;const big={...item,video_parts:3,video_size:size};
  assert.equal(parseLibrary({items:[big]}).length,1);
  for(const bad of [{...item,video_parts:2,video_size:size},{...item,video_parts:3},{...item,video_parts:1,video_size:10},{...item,video_parts:3.5,video_size:size}])
    assert.equal(parseLibrary({items:[bad]}).length,0);
  assert.equal(partKey('learnai',big,2),`reel-library/learnai/b001/${big.version}/video.mp4.part2`);
  const all=new Uint8Array(size);for(let i=0;i<size;i++)all[i]=i%251;
  const asked=[];const getPart=async i=>{asked.push(i);return all.slice(i*VIDEO_PART,Math.min(size,(i+1)*VIDEO_PART)).buffer;};
  const full=await partedVideoResponse(getPart,size,3,'abc',null);
  assert.equal(full.status,200);assert.equal(full.headers.get('Content-Length'),String(size));
  const got=new Uint8Array(await full.arrayBuffer());assert.equal(got.length,size);assert.equal(got[VIDEO_PART+7],(VIDEO_PART+7)%251);assert.equal(got[size-1],(size-1)%251);
  asked.length=0;
  const seek=await partedVideoResponse(getPart,size,3,'abc',`bytes=${VIDEO_PART-2}-`);
  assert.equal(seek.status,206);assert.deepEqual(asked,[0]);
  assert.equal(seek.headers.get('Content-Range'),`bytes ${VIDEO_PART-2}-${VIDEO_PART-1}/${size}`);
  assert.deepEqual([...new Uint8Array(await seek.arrayBuffer())],[(VIDEO_PART-2)%251,(VIDEO_PART-1)%251]);
  const tail=await partedVideoResponse(getPart,size,3,'abc','bytes=-3');
  assert.equal(tail.headers.get('Content-Range'),`bytes ${size-3}-${size-1}/${size}`);
  assert.deepEqual([...new Uint8Array(await tail.arrayBuffer())],[(size-3)%251,(size-2)%251,(size-1)%251]);
  assert.equal((await partedVideoResponse(getPart,size,3,'abc',`bytes=${size}-`)).status,416);
});
