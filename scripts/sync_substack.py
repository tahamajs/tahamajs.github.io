#!/usr/bin/env python3
"""Sync latest essays from hooshaai.substack.com RSS into data.json."""

from datetime import datetime
from email.utils import parsedate_to_datetime
import html
import json
from pathlib import Path
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

FEED_URL = 'https://hooshaai.substack.com/feed'
DATA_PATH = Path(__file__).resolve().parent.parent / 'data.json'


def to_iso(date_str: str) -> str:
    try:
        dt = parsedate_to_datetime(date_str)
        return dt.strftime('%Y-%m-%d')
    except Exception:
        for fmt in ('%Y-%m-%dT%H:%M:%S', '%Y-%m-%d %H:%M:%S', '%Y-%m-%d'):
            try:
                return datetime.strptime(date_str[:19], fmt).strftime('%Y-%m-%d')
            except Exception:
                continue
        return (date_str or '')[:10]


def fetch_feed(url: str) -> bytes:
    req = urllib.request.Request(
        url,
        headers={
            'User-Agent': 'tahamajs-portfolio-rss-sync/1.0 (+https://tahamajlesi.me)',
            'Accept': 'application/rss+xml, application/xml, text/xml, */*;q=0.1',
            'Accept-Language': 'en-US,en;q=0.9',
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def main() -> int:
    try:
        xml_bytes = fetch_feed(FEED_URL)
    except urllib.error.HTTPError as e:
        print(f'Substack RSS returned HTTP {e.code} ({e.reason}).', file=sys.stderr)
        if e.code == 403:
            print(
                'Note: Substack may block automated requests from cloud runner IPs. '
                'Run `npm run sync:substack` locally or update data.json directly.',
                file=sys.stderr,
            )
        return 1
    except Exception as e:
        print(f'Error syncing Substack feed: {e}', file=sys.stderr)
        return 1

    root = ET.fromstring(xml_bytes)
    channel = root.find('channel')
    items = channel.findall('item') if channel is not None else []

    articles = []
    for item in items:
        title = html.unescape((item.findtext('title') or '').strip())
        link = (item.findtext('link') or '').strip()
        pub_date = (item.findtext('pubDate') or '').strip()
        desc = (item.findtext('description') or '').strip()

        clean_desc = re.sub(r'<[^>]+>', '', desc)
        clean_desc = html.unescape(clean_desc)
        clean_desc = re.sub(r'\s+', ' ', clean_desc).strip()
        if len(clean_desc) > 200:
            trimmed = clean_desc[:200].rsplit(' ', 1)[0]
            clean_desc = (trimmed or clean_desc[:197]).rstrip('.,;:') + '...'

        articles.append({
            'title': title,
            'link': link,
            'date': to_iso(pub_date),
            'desc': clean_desc,
        })

    data = json.loads(DATA_PATH.read_text(encoding='utf-8'))
    data['articles'] = articles
    DATA_PATH.write_text(
        json.dumps(data, indent=2, ensure_ascii=False) + '\n',
        encoding='utf-8',
    )
    print(f'Successfully synced {len(articles)} Substack articles into data.json!')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
