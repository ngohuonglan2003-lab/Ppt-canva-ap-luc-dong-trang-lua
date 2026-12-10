#!/usr/bin/env python3
"""Nén ảnh giày trước khi đưa lên web (Xả Giày Giá Rẻ).

- Xoay đúng chiều theo EXIF rồi XOÁ EXIF (bỏ cả vị trí GPS của điện thoại).
- Thu nhỏ cạnh dài nhất về tối đa 1000px (đủ nét trên điện thoại).
- Lưu JPEG progressive chất lượng 78 (nhẹ, vẫn nét). Ảnh PNG/HEIC/WebP đổi sang .jpg.
- Nếu bản nén không nhẹ hơn bản cũ thì giữ nguyên bản cũ.

Cách dùng:
    python3 scripts/nen_anh.py <ảnh hoặc thư mục> [...]  [--max 1000] [--q 78] [--out THƯ_MỤC]
Không có --out thì ghi đè tại chỗ (file .png/.heic/.webp được thay bằng .jpg cùng tên).
"""
import argparse
import io
import os
import sys

from PIL import Image, ImageOps

try:  # ảnh HEIC của iPhone (nếu có cài pillow-heif)
    import pillow_heif  # type: ignore
    pillow_heif.register_heif_opener()
except Exception:
    pass

DUOI = {'.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif'}


def nen(path, max_px, q, out_dir):
    goc = os.path.getsize(path)
    im = Image.open(path)
    im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'):
        nen_trang = Image.new('RGB', im.size, (255, 255, 255))
        im = im.convert('RGBA')
        nen_trang.paste(im, mask=im.split()[-1])
        im = nen_trang
    elif im.mode != 'RGB':
        im = im.convert('RGB')
    if max(im.size) > max_px:
        im.thumbnail((max_px, max_px), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=q, optimize=True, progressive=True)
    moi = buf.getvalue()

    ten = os.path.splitext(os.path.basename(path))[0] + '.jpg'
    dich = os.path.join(out_dir or os.path.dirname(path), ten)
    doi_duoi = os.path.splitext(path)[1].lower() not in ('.jpg', '.jpeg')
    if not doi_duoi and not out_dir and len(moi) >= goc:
        return path, goc, goc, 'giữ nguyên (đã nhẹ)'
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
    with open(dich, 'wb') as f:
        f.write(moi)
    if doi_duoi and not out_dir and os.path.abspath(dich) != os.path.abspath(path):
        os.remove(path)
    return dich, goc, len(moi), f'{im.size[0]}x{im.size[1]}'


def main():
    ap = argparse.ArgumentParser(description='Nén ảnh giày cho web')
    ap.add_argument('paths', nargs='+')
    ap.add_argument('--max', type=int, default=1000, help='cạnh dài tối đa (px), mặc định 1000')
    ap.add_argument('--q', type=int, default=78, help='chất lượng JPEG, mặc định 78')
    ap.add_argument('--out', help='ghi ra thư mục khác thay vì ghi đè')
    a = ap.parse_args()

    files = []
    for p in a.paths:
        if os.path.isdir(p):
            for r, _, fs in os.walk(p):
                files += [os.path.join(r, f) for f in sorted(fs) if os.path.splitext(f)[1].lower() in DUOI]
        elif os.path.isfile(p):
            files.append(p)
    if not files:
        print('Không thấy ảnh nào.'); return 1
    tong_cu = tong_moi = 0
    for f in files:
        try:
            dich, cu, moi, ghi = nen(f, a.max, a.q, a.out)
        except Exception as e:  # ảnh hỏng / định dạng lạ
            print(f'  ✗ {f}: {e}'); continue
        tong_cu += cu; tong_moi += moi
        print(f'  {os.path.relpath(dich)}: {cu/1024:.0f}KB → {moi/1024:.0f}KB ({ghi})')
    if tong_cu:
        print(f'Tổng: {tong_cu/1024/1024:.2f}MB → {tong_moi/1024/1024:.2f}MB (giảm {100 - tong_moi*100/tong_cu:.0f}%)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
