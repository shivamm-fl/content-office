# q179: parameter count of one adapted matrix, full vs LoRA (EXAMPLE: assumed 4096 x 4096, rank 8)
d, r = 4096, 8
full = d * d
lora = r * d + d * r
print("full", full, "lora A", r*d, "B", d*r, "total", lora, "pct", round(100*lora/full, 2))
