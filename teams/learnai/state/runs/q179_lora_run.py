# EXAMPLE: one 4096x4096 weight matrix, LoRA rank 8
d, r = 4096, 8
full = d * d
lora = r * d + d * r  # A is r x d, B is d x r
print("full update:", f"{full:,}")
print("LoRA A+B   :", f"{lora:,}")
print("share      :", f"{lora / full * 100:.2f} %")
print("times fewer:", round(full / lora))
