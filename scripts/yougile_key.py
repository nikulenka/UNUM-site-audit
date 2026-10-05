#!/usr/bin/env python3
"""Получить ключ API YouGile и записать его в .env (YOUGILE_API_KEY, YOUGILE_COMPANY_ID).

Запуск: python3 scripts/yougile_key.py
Пароль спрашивается без эха и никуда не сохраняется; сам ключ на экран не выводится.
"""
import getpass, json, pathlib, sys, urllib.error, urllib.request

API = 'https://ru.yougile.com/api-v2'
ENV = pathlib.Path(__file__).resolve().parent.parent / '.env'


def post(path, body):
    req = urllib.request.Request(f'{API}{path}', data=json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json'}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f'Ошибка {e.code} на {path}: {e.read().decode()[:200]}')


login = input('Email в YouGile: ').strip()
password = getpass.getpass('Пароль (не отображается): ')

companies = post('/auth/companies', {'login': login, 'password': password}).get('content', [])
if not companies:
    sys.exit('У аккаунта нет компаний.')
for i, c in enumerate(companies, 1):
    print(f'  {i}. {c.get("name")}')
idx = 0
if len(companies) > 1:
    idx = int(input('Номер компании: ').strip()) - 1
company = companies[idx]

key = post('/auth/keys', {'login': login, 'password': password, 'companyId': company['id']})['key']

lines = [l for l in (ENV.read_text().splitlines() if ENV.exists() else [])
         if not l.startswith(('YOUGILE_API_KEY=', 'YOUGILE_COMPANY_ID='))]
lines += ['', '# YouGile API', f'YOUGILE_API_KEY={key}', f'YOUGILE_COMPANY_ID={company["id"]}']
ENV.write_text('\n'.join(lines).rstrip('\n') + '\n')
print(f'Готово: ключ для «{company.get("name")}» записан в {ENV}')
