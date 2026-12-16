"""Reads GitHub token from GH_TOKEN env var (never stored in a file).
Usage: $env:GH_TOKEN='<token>'; python gh_do.py <action>
Actions: whoami | create | pages
"""
import json
import os
import sys
import urllib.request
import urllib.error

T = os.environ.get('GH_TOKEN', '')
if not T or len(T) < 20:
    print('NO-TOKEN-IN-ENV')
    sys.exit(2)


def call(method, path, data=None):
    req = urllib.request.Request(
        'https://api.github.com' + path,
        data=json.dumps(data).encode() if data is not None else None,
        headers={'Authorization': f'Bearer {T}',
                 'Accept': 'application/vnd.github+json',
                 'X-GitHub-Api-Version': '2022-11-28',
                 'Content-Type': 'application/json',
                 'User-Agent': 'dictor-fa-publish'},
        method=method)
    try:
        resp = urllib.request.urlopen(req, timeout=30)
        raw = resp.read().decode()
        return resp.status, (json.loads(raw) if raw else {}), resp.headers.get('X-OAuth-Scopes')
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:400], None
    except Exception as e:
        return -1, f'{type(e).__name__}: {e}', None


action = sys.argv[1] if len(sys.argv) > 1 else 'whoami'

if action == 'whoami':
    st, body, scopes = call('GET', '/user')
    login = body.get('login') if isinstance(body, dict) else body
    print(f'AUTH status={st} login={login} scopes={scopes}')
elif action == 'create':
    st, body, _ = call('POST', '/user/repos', {
        'name': 'dictor-fa-site',
        'description': 'Official bilingual (FA/EN) website for Dictor-FA - offline Persian speech-to-text',
        'private': False, 'auto_init': False,
        'has_issues': False, 'has_wiki': False})
    name = body.get('full_name') if isinstance(body, dict) else body
    print(f'CREATE status={st} repo={name}')
elif action == 'pages':
    st, body, _ = call('POST', '/repos/Nassami1/dictor-fa-site/pages', {
        'source': {'branch': 'master', 'path': '/'}})
    print(f'PAGES status={st} body={str(body)[:300]}')
elif action == 'pages-status':
    st, body, _ = call('GET', '/repos/Nassami1/dictor-fa-site/pages')
    url = body.get('html_url') if isinstance(body, dict) else body
    print(f'PAGES-GET status={st} url={url}')
