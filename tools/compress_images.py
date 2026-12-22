"""
道安講習教材｜圖片批次無感壓縮轉 WebP 工具
用法：把新畫好的 JPG / PNG 放進 ../assets/ 資料夾，執行本腳本即可自動轉成 WebP 並回報省下的容量。
"""
import os
import glob
from PIL import Image

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
QUALITY = 82  # 投影無感壓縮黃金品質（80~85 肉眼幾乎無差別）


def main():
    patterns = ["*.jpg", "*.jpeg", "*.png", "*.JPG", "*.JPEG", "*.PNG"]
    files = []
    for pat in patterns:
        files.extend(glob.glob(os.path.join(ASSETS_DIR, pat)))
    files = sorted(set(files))

    if not files:
        print("assets/ 資料夾內目前沒有需要壓縮的 JPG / PNG 圖片。")
        return

    before_total = 0
    after_total = 0
    for src in files:
        sz_before = os.path.getsize(src)
        before_total += sz_before
        dst = os.path.splitext(src)[0] + ".webp"
        with Image.open(src) as im:
            im.save(dst, "WEBP", quality=QUALITY, method=6)
        sz_after = os.path.getsize(dst)
        after_total += sz_after
        os.remove(src)
        pct = (1 - sz_after / sz_before) * 100
        print(f"✓ {os.path.basename(dst)}: {sz_before/1024:.1f} KB -> {sz_after/1024:.1f} KB (-{pct:.1f}%)")

    total_pct = (1 - after_total / before_total) * 100
    print(f"\n總計：{before_total/1024:.1f} KB -> {after_total/1024:.1f} KB（共省下 {total_pct:.1f}%）")


if __name__ == "__main__":
    main()
