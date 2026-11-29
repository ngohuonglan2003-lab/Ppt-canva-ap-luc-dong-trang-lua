"""Gộp index.html + products.js + ảnh thành 1 file HTML duy nhất (mở trực tiếp, không cần thư mục img).
Chạy:  python3 build_1file.py   -> tạo ../xa-giay-ban-mo-tren-dien-thoai.html
"""
import base64
import os
import re
import sys

here = os.path.dirname(os.path.abspath(__file__))
os.chdir(here)


def enc(path):
    return 'data:image/jpeg;base64,' + base64.b64encode(open(path, 'rb').read()).decode()


js = open('products.js', encoding='utf-8').read()
js = re.sub(r'img: "(img/[^"]+\.jpg)"', lambda m: f'file: "{m.group(1)}", img: "{enc(m.group(1))}"', js)
js = re.sub(r'staticQr: "(img/[^"]+\.jpg)"', lambda m: f'staticQr: "{enc(m.group(1))}"', js)
html = open('index.html', encoding='utf-8').read()
html = html.replace('<script src="products.js"></script>', '<script>\n' + js + '\n</script>')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'xa-giay-ban-mo-tren-dien-thoai.html')
open(out, 'w', encoding='utf-8').write(html)
print(out, os.path.getsize(out))
