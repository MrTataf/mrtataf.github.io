import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page()
    for f in sys.argv[1:]:
        import re; s=open(f).read(); w,h=re.search(r'width="([\d.]+)" height="([\d.]+)"',s).groups(); g.set_viewport_size({'width':int(float(w)),'height':int(float(h))}); g.set_content('<body style="margin:0">'+s); g.screenshot(path=f.replace('.svg','.png'))
