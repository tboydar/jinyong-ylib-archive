"""驗證本批公開存檔。只讀取本機，不要求來源網站仍可用。"""
import csv
import datetime
import gzip
import hashlib
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import urlsplit

root = Path(__file__).resolve().parent.parent / 'archive'
base = 'https://web.archive.org/web/'


def rows(name):
    opener = gzip.open if name.endswith('.gz') else open
    with opener(root / name, 'rt', encoding='utf-8-sig', newline='') as file:
        reader = csv.reader(file)
        headers = next(reader)
        for row in reader:
            assert len(row) == len(headers)
            for value in row:
                assert not re.search(r'^\s*[-+=@]|[�\x00-\x08]', value), (name, reader.line_num)
            yield row


def replay(t, url):
    datetime.datetime.fromisoformat(t.replace('Z', '+00:00'))
    return base + re.sub(r'\D', '', t) + '/' + url


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.times = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'time':
            self.times.append(attrs['datetime'])
        for key in ('href', 'src'):
            if key not in attrs:
                continue
            url = attrs[key]
            self.links.append(url)
            if not url.startswith('https://'):
                assert (root / url.split('#')[0]).exists(), url


for line in (root / 'SHA256SUMS').read_text().splitlines():
    checksum, relative = line.split('  ')
    assert hashlib.sha256((root / relative).read_bytes()).hexdigest() == checksum, relative

source = Links()
source.feed((root / 'index.html').read_text())
letters = Links()
letters.feed((root / 'letters.html').read_text())
issues = list(rows('newsletters.csv'))
assert len(issues) == len(set(d for d, *_ in issues)) == 147
assert letters.times == [d for d, *_ in issues]
urls = {url: date for date, title, url, page in issues}
assert len(urls) == 147
assert [url for url in urls if url not in letters.links] == ['https://paper.udn.com/udnpaper/POJ0001/169371/web/']
assert 'https://paper.udn.com/papers.php?pname=POJ0001&page=8' in letters.links

index = set()
days = set()
paths = set()
last = ''
for t, url, mime, digest, link in rows('wayback.csv.gz'):
    assert t >= last and link == replay(t, url)
    last = t
    assert re.fullmatch(r'https?://jinyong\.ylib\.com(?:\.tw)?/[A-Za-z0-9_./-]*(?:\?[A-Za-z0-9=&]+)?', url), url
    assert '..' not in url and not re.search(r'/(?:logon|login|delete|edit|register|member|user|profile|admin|reply|mail)', url, re.I)
    query = urlsplit(url).query
    if query:
        assert all(re.fullmatch(r'(?:no|rootno|sectno|daysprune|page)=\d{1,8}|ch=(?:history|genuine|love|other|visit)', arg, re.I) for arg in query.split('&'))
    assert not digest or re.fullmatch('[A-Z2-7]{32}', digest)
    assert link not in index, link
    index.add(link)
    days.add(t[:10])
    paths.add(url)
assert (len(index), len(paths), len(days)) == (157739, 36188, 3757)

columns = list(rows('columns.csv'))
assert len(columns) == len({(r[0], r[2]) for r in columns}) == 921
matches = [link for date, title, url, src, t, link in columns if link]
assert len(matches) == 477 and matches == [l for l in letters.links if l.startswith(base)]
for date, title, url, src, t, link in columns:
    assert urls[src] == date and title
    assert urlsplit(url).hostname in ('jinyong.ylib.com', 'jinyong.ylib.com.tw')
    assert (not link and not t) or (link in index and link == replay(t, url))

home = list(rows('home.csv'))
assert len(home) == 901
for t, url, link in home:
    assert link == replay(t, url) and link in index
catalog = list(rows('catalog.csv'))
assert len(catalog) == 630
for *_, t, url, link, via in catalog:
    assert link == replay(t, url)
assert len(list(rows('commoncrawl.csv'))) == 40
print(f'Wayback {len(index):,} 筆，電子報 {len(issues)} 筆，報內連結 {len(columns)} 筆，回放連結 {len(matches)} 筆。檔案和索引通過驗證。')
