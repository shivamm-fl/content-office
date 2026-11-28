// Owner-private files imported by an authenticated Cloudflare administrator.
// Saving alone implies no approval. Exact-version owner approvals enter the normal Calendar ready list.
export interface SavedReel {
  item: string; title: string; track: string; duration_s: number; cover_url: string;
  version: string; approved: boolean; approved_at: number | null;
}
export interface LibraryApproval {
  version: string; video_sha256: string; cover_sha256: string; approved_at: number; approved_by: string;
  title: string; caption: string; youtube: string;
}
export function approvalMatches(item:LibraryItem,record:LibraryApproval|null|undefined):record is LibraryApproval {
  return Boolean(record && record.version===item.version && record.video_sha256===item.video_sha256 &&
    record.cover_sha256===item.cover_sha256 && record.title===item.title && record.caption===item.caption &&
    record.youtube===item.youtube && Number.isFinite(record.approved_at) && typeof record.approved_by==='string');
}
export const approvalKey=(item:string,version:string)=>`library.approval.${item}.${version}`;
export function approvedLibraryReels(team:string,items:LibraryItem[],approvals:Record<string,LibraryApproval>) {
  return items.filter(a=>approvalMatches(a,approvals[a.item])).map(a=>({
    item:a.item,title:a.title,track:a.track,thread_id:null,duration_s:a.duration_s,
    cover_url:`/api/teams/${team}/library/${a.item}/${a.version}/cover`,stage:'approved' as const,
    detail:null,approved_at:approvals[a.item].approved_at,
  }));
}
export function libraryHandover(team:string,item:LibraryItem,approval:LibraryApproval|undefined) {
  if(!approvalMatches(item,approval))throw new Error(`${item.item} is not approved for its current version. Review and approve it first.`);
  return {source:'library',library_version:item.version,caption:approval.caption,youtube:approval.youtube};
}
export interface LibraryItem {
  item: string; title: string; track: string; version: string; folder: string;
  duration_s: number; caption: string; youtube: string;
  video_sha256: string; cover_sha256: string; saved_at: string;
  // A video over KV's 25 MiB value cap is saved as VIDEO_PART-sized pieces: `<video key>.part<i>`.
  video_parts?: number; video_size?: number;
}
export const VIDEO_PART=20*1024*1024;
export const partKey=(team:string,item:LibraryItem,i:number)=>`${assetKey(team,item,'video')}.part${i}`;
interface Store { get(key: string, type: "json"): Promise<unknown> }
const ID=/^[a-z]\d{2,4}$/;
const SHA=/^[a-f0-9]{64}$/;
export const manifestKey=(team:string)=>`reel-library/${team}/manifest.json`;
export function assetKey(team:string,item:LibraryItem,kind:"video"|"cover") {
  return `reel-library/${team}/${item.item}/${item.version}/${kind==='video'?'video.mp4':'cover.png'}`;
}
export function parseLibrary(raw:unknown): LibraryItem[] {
  if(!raw || typeof raw!=='object' || !('items' in raw) || !Array.isArray(raw.items)) return [];
  const items=raw.items.filter((x:unknown):x is LibraryItem=>{
    if(!x || typeof x!=='object')return false;
    const a=x as LibraryItem;
    return ID.test(a.item) && typeof a.title==='string' && a.title.length<=200 &&
      typeof a.track==='string' && /^[a-f0-9]{16}$/.test(a.version) &&
      typeof a.folder==='string' && /^[\w-]{1,100}$/.test(a.folder) &&
      Number.isFinite(a.duration_s) && a.duration_s>=3 && a.duration_s<=180 &&   // owner 2026-11-23: short meme reels (x22, 8 s); Instagram and Facebook reels start at 3 s
      typeof a.caption==='string' && a.caption.length<=20000 &&
      typeof a.youtube==='string' && a.youtube.length<=20000 &&
      SHA.test(a.video_sha256) && SHA.test(a.cover_sha256) && typeof a.saved_at==='string' &&
      (a.video_parts===undefined || (Number.isInteger(a.video_parts) && Number.isInteger(a.video_size) &&
        a.video_parts===Math.ceil((a.video_size as number)/VIDEO_PART) && a.video_parts>=2 && a.video_parts<=50));
  });
  const unique=new Map(items.map(x=>[x.item,x]));
  return [...unique.values()].sort((a,b)=>a.item.localeCompare(b.item,undefined,{numeric:true}));
}
export async function loadLibrary(store:Store,team:string):Promise<LibraryItem[]> {
  return parseLibrary(await store.get(manifestKey(team),'json'));
}
export function savedReels(team:string,items:LibraryItem[],approvals:Record<string,LibraryApproval>={}):SavedReel[] {
  return items.map(a=>({item:a.item,title:a.title,track:a.track,duration_s:a.duration_s,version:a.version,
    approved:approvalMatches(a,approvals[a.item]),approved_at:approvalMatches(a,approvals[a.item])?approvals[a.item].approved_at:null,
    cover_url:`/api/teams/${team}/library/${a.item}/${a.version}/cover`}));
}
export function libraryPreview(team:string,a:LibraryItem,approval?:LibraryApproval) {
  const base=`/api/teams/${team}/library/${a.item}/${a.version}`;
  return {item:a.item,title:a.title,video_url:`${base}/video`,cover_url:`${base}/cover`,
    caption:a.caption,youtube:a.youtube,duration_s:a.duration_s,source:'office' as const,
    version:a.version,approved:approvalMatches(a,approval),approved_at:approvalMatches(a,approval)?approval.approved_at:null};
}
// The same origin's video element uses authenticated byte-range requests to seek.
function parseRange(range:string,total:number):{start:number;end:number}|null {
  const match=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!match || (!match[1]&&!match[2]))return null;
  const start=match[1]?Number(match[1]):Math.max(0,total-Number(match[2]));
  const end=match[1]?(match[2]?Math.min(Number(match[2]),total-1):total-1):total-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=total||start<0)return null;
  return {start,end};
}
const mediaHeaders=(type:string,etag:string)=>new Headers({'Content-Type':type,'Accept-Ranges':'bytes',
  'Cache-Control':'private, max-age=3600','Vary':'Cookie','ETag':`"${etag}"`});
const unsatisfiable=(total:number)=>new Response(null,{status:416,headers:{'Content-Range':`bytes */${total}`}});
export function mediaResponse(bytes:ArrayBuffer,type:string,etag:string,range:string|null):Response {
  const total=bytes.byteLength;const headers=mediaHeaders(type,etag);
  if(!range){headers.set('Content-Length',String(total));return new Response(bytes,{headers});}
  const r=parseRange(range,total);if(!r)return unsatisfiable(total);
  headers.set('Content-Length',String(r.end-r.start+1));headers.set('Content-Range',`bytes ${r.start}-${r.end}/${total}`);
  return new Response(bytes.slice(r.start,r.end+1),{status:206,headers});
}
// A parted video never sits whole in Worker memory: a full GET streams the parts in order,
// a range answer stops at the end of the part it starts in (the player asks again for the rest).
export async function partedVideoResponse(getPart:(i:number)=>Promise<ArrayBuffer|null>,total:number,parts:number,etag:string,range:string|null):Promise<Response> {
  const headers=mediaHeaders('video/mp4',etag);
  if(!range){
    let i=0;
    const body=new ReadableStream<Uint8Array>({async pull(ctl){
      if(i>=parts){ctl.close();return;}
      const b=await getPart(i++);
      if(!b){ctl.error(new Error('missing video part'));return;}
      ctl.enqueue(new Uint8Array(b));
    }});
    headers.set('Content-Length',String(total));return new Response(body,{headers});
  }
  const r=parseRange(range,total);if(!r)return unsatisfiable(total);
  const p=Math.floor(r.start/VIDEO_PART);const end=Math.min(r.end,(p+1)*VIDEO_PART-1);
  const b=await getPart(p);if(!b)return new Response(null,{status:404});
  headers.set('Content-Length',String(end-r.start+1));headers.set('Content-Range',`bytes ${r.start}-${end}/${total}`);
  return new Response(b.slice(r.start-p*VIDEO_PART,end-p*VIDEO_PART+1),{status:206,headers});
}
