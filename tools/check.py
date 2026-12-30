"""Offline checks for the tracked Pages site and the private preview."""
from html.parser import HTMLParser
import subprocess
import sys
from urllib.parse import urlsplit

from build import ROOT, PREVIEW, PAGES


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def values(self, tag, key, **filters):
        return [attrs[key] for name, attrs in self.tags if tag == name and key in attrs
                and all(attrs.get(k) == v for k, v in filters.items())]


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def check():
    for args in [('sync_repo.py', '--check'), ('build.py',)]:
        subprocess.run([sys.executable, str(ROOT / 'tools' / args[0]), *args[1:]], check=True)
    origin = 'https://om2bus.com/'
    require((ROOT / 'CNAME').read_text().strip() == 'om2bus.com', 'Check CNAME')
    require((ROOT / '.nojekyll').exists(), 'Missing .nojekyll')
    for name in PAGES:
        page = Page(ROOT / name)
        preview = Page(PREVIEW / name)
        url = origin + ('' if name == 'index.html' else name)
        require(page.values('link', 'href', rel='canonical') == [url], name + ': canonical')
        require(page.values('meta', 'content', property='og:url') == [url], name + ': og:url')
        covers = page.values('meta', 'content', property='og:image')
        require(len(covers) == 1 and covers[0].startswith(origin)
                and (ROOT / covers[0][len(origin):]).is_file(), name + ': share image')
        require('noindex' in preview.values('meta', 'content', name='robots'), name + ': preview indexing')
        require(set(page.values('button', 'data-language')) == {'ja', 'en'}, name + ': language buttons')
        for tag, key in [('a', 'href'), ('link', 'href'), ('img', 'src'), ('script', 'src')]:
            for value in page.values(tag, key):
                link = urlsplit(value)
                if link.scheme or link.netloc or not link.path:
                    continue
                for base in [ROOT, PREVIEW]:
                    require((base / link.path.lstrip('/')).is_file(), f'{name}: missing {value} in {base}')
        if name == 'shoppers.html':
            maps = [link for link in page.values('a', 'href') if urlsplit(link).hostname == 'maps.app.goo.gl']
            guide = (ROOT / 'AGENTS.md').read_text(encoding='utf-8')
            require(len(set(maps)) == 6 and all(link in guide for link in maps), 'Check route maps and AGENTS.md')
        print(name, 'OK')


if __name__ == '__main__':
    check()
