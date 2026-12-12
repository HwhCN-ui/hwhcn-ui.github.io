#!/usr/bin/env python3
"""Refresh the four publication records from Wenhan Hu's public Scholar profile."""
import json
import re
import sys
from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / 'data' / 'scholar.json'
USER = 'rMbnhTsAAAAJ'
PROFILE = 'https://scholar.google.com/citations?user=' + USER + '&hl=en'


class Profile(HTMLParser):
    def __init__(self):
        super().__init__()
        self.entries = []
        self.row = self.field = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = (attrs.get('class') or '').split()
        if tag == 'tr' and 'gsc_a_tr' in classes:
            self.row = {'title': '', 'count': ''}
        if tag != 'a' or self.row is None:
            return
        params = parse_qs(urlsplit(attrs.get('href') or '').query)
        if 'gsc_a_at' in classes:
            self.field = 'title'
            self.row['id'] = params.get('citation_for_view', [''])[0]
        elif 'gsc_a_ac' in classes:
            self.field = 'count'
            self.row['cites'] = params.get('cites', [''])[0]

    def handle_data(self, text):
        if self.row is not None and self.field:
            self.row[self.field] += text

    def handle_endtag(self, tag):
        if tag == 'a':
            self.field = None
        if tag == 'tr' and self.row is not None:
            if self.row.get('id', '').startswith(USER + ':'):
                self.entries.append(self.row)
            self.row = self.field = None


def normalize(title):
    return ' '.join(title.split()).casefold()


def refresh(data, html, date):
    profile = Profile()
    profile.feed(html)
    if not profile.entries:
        raise ValueError('No matching public profile rows; previous data retained')
    verified = []
    for key, paper in {'ai-flow': data['paper'], **data['papers']}.items():
        matches = [r for r in profile.entries
                   if normalize(r['title']) == normalize(paper['title'])
                   and (not paper.get('scholar_id') or
                        r['id'] == USER + ':' + paper['scholar_id'])]
        if len(matches) != 1:
            continue
        row = matches[0]
        raw = row['count'].strip()
        if not re.fullmatch(r'[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+', raw):
            continue  # A blank field is not a verified zero.
        if not re.fullmatch(r'[0-9]+', row.get('cites', '')):
            continue
        paper.update(citations=int(raw.replace(',', '')), source='google_scholar',
                     scholar_id=row['id'].split(':', 1)[1], cites_id=row['cites'], checked=date)
        verified.append(key)
    if not verified:
        raise ValueError('No unambiguous counts; previous data retained')
    data['updated_at'] = date
    return verified


def main():
    if len(sys.argv) == 2:
        html = Path(sys.argv[1]).read_text(encoding='utf-8')
    else:
        with urlopen(PROFILE, timeout=30) as response:
            html = response.read().decode(response.headers.get_content_charset() or 'utf-8')
    data = json.loads(PATH.read_text(encoding='utf-8'))
    today = datetime.now(timezone(timedelta(hours=8))).date().isoformat()
    verified = refresh(data, html, today)
    output = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    if PATH.read_text(encoding='utf-8') != output:
        tmp = PATH.with_suffix('.json.tmp')
        tmp.write_text(output, encoding='utf-8')
        tmp.replace(PATH)
    papers = {'ai-flow': data['paper'], **data['papers']}
    print({key: papers[key]['citations'] for key in verified})


if __name__ == '__main__':
    main()
