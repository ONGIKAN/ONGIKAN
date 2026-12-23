import json, re, subprocess, pathlib, urllib.request
readme = pathlib.Path('README.md').read_text()
tok = re.search(r'oauth_token:\s*(\S+)', (pathlib.Path.home()/'.config/gh/hosts.yml').read_text()).group(1)
req = urllib.request.Request(
    "https://api.github.com/markdown",
    data=json.dumps({"text": readme, "mode": "gfm", "context": "ONGIKAN/ONGIKAN"}).encode(),
    headers={"Authorization": f"token {tok}", "Accept": "application/vnd.github+json",
             "Content-Type": "application/json", "User-Agent": "gh"})
body = urllib.request.urlopen(req).read().decode()
def fix(m):
    tag = m.group(0)
    c = re.search(r'data-canonical-src="([^"]+)"', tag)
    return re.sub(r'src="[^"]*"', 'src="' + c.group(1) + '"', tag) if c else tag
body = re.sub(r'<img[^>]*>', fix, body)
css = pathlib.Path('preview.css').read_text()
for mode in ('light', 'dark'):
    pathlib.Path(f'/tmp/preview_{mode}.html').write_text(
        f'<!doctype html><html><head><meta charset="utf-8"><title>ONGIKAN README ({mode})</title>'
        f'<style>{css}</style></head><body class="{mode}"><div class="page">'
        f'<div class="markdown-body">{body}</div></div></body></html>')
print("rendered via GitHub /markdown, body bytes:", len(body))
