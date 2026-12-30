import sys,glob
from playwright.sync_api import sync_playwright
ids=sys.argv[1:]
html='<body style="margin:0;display:grid;grid-template-columns:repeat(%d,670px)">'%min(3,len(ids))+''.join(open(f'/tmp/plan-1-{i}.svg').read() for i in ids)
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':670*min(3,len(ids)),'height':520}); g.set_content(html); g.screenshot(path='/tmp/plans.png',full_page=True); b.close()
