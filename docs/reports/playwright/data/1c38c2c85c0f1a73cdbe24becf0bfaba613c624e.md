# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: quotes.spec.ts >> котировки: /en/quotes/currencies показывает данные
- Location: tests/quotes.spec.ts:8:3

# Error details

```
Error: ошибки консоли на /en/quotes/currencies

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "pageerror: Minified React error #418; visit https://react.dev/errors/418?args[]=text&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - dialog [ref=e2]:
    - generic [ref=e4]:
      - paragraph [ref=e6]:
        - text: We use cookies for analytics and advertising personalisation. You can accept or reject optional cookies. Details are in our
        - link "Cookie Policy" [ref=e7] [cursor=pointer]:
          - /url: /en/cookie-policy
      - generic [ref=e8]:
        - button "Accept" [ref=e9] [cursor=pointer]
        - button "Reject" [ref=e10] [cursor=pointer]
  - generic [ref=e11]:
    - banner [ref=e12]:
      - generic [ref=e14]:
        - link "UNUM" [ref=e15] [cursor=pointer]:
          - /url: /en
          - img "UNUM" [ref=e16]
        - generic [ref=e19]:
          - button "Search" [ref=e20] [cursor=pointer]
          - button "Open menu" [ref=e24] [cursor=pointer]
      - generic [ref=e27]:
        - generic [ref=e28]:
          - button "Switch to light theme" [ref=e29] [cursor=pointer]
          - button "en" [ref=e40] [cursor=pointer]
        - navigation [ref=e41]:
          - generic [ref=e43]:
            - link "News" [ref=e44] [cursor=pointer]:
              - /url: /en/news
            - button "Expand News submenu" [ref=e45] [cursor=pointer]
          - generic [ref=e50]:
            - link "Markets" [ref=e51] [cursor=pointer]:
              - /url: /en/quotes
            - button "Expand Markets submenu" [ref=e52] [cursor=pointer]
          - generic [ref=e57]:
            - link "Charts" [ref=e58] [cursor=pointer]:
              - /url: /en/charts
            - button "Expand Charts submenu" [ref=e59] [cursor=pointer]
          - generic [ref=e64]:
            - link "Tools" [ref=e65] [cursor=pointer]:
              - /url: /en/tools
            - button "Expand Tools submenu" [ref=e66] [cursor=pointer]
          - link "Broker ratings" [ref=e72] [cursor=pointer]:
            - /url: /en/ratings/brokers
    - main [ref=e73]:
      - generic [ref=e74]:
        - generic [ref=e75]:
          - navigation "breadcrumb" [ref=e76]:
            - list [ref=e77]:
              - listitem [ref=e78]:
                - link "Home" [ref=e79] [cursor=pointer]:
                  - /url: /en
              - listitem [ref=e80]:
                - generic [ref=e81]: /
                - link "Markets" [ref=e82] [cursor=pointer]:
                  - /url: /en/quotes
              - listitem [ref=e83]:
                - generic [ref=e84]: /
                - link "Currency Quotes" [disabled] [ref=e85]
          - generic [ref=e86]:
            - heading "Currency Quotes" [level=1] [ref=e87]
            - paragraph [ref=e88]: FX rates and major currency pairs for traders and investors.
        - generic [ref=e89]:
          - tablist "Quotes" [ref=e92]:
            - tab "Crypto" [ref=e93] [cursor=pointer]
            - tab "Stocks" [ref=e94] [cursor=pointer]
            - tab "Indices" [ref=e95] [cursor=pointer]
            - tab "Currency" [selected] [ref=e96] [cursor=pointer]
          - generic [ref=e98]:
            - generic [ref=e99]:
              - button "USD" [ref=e101] [cursor=pointer]:
                - generic [ref=e102]:
                  - generic [ref=e103]: 🇺🇸
                  - generic [ref=e104]: USD
              - paragraph [ref=e107]: Updated 08/23/2026, 09:00 PM
            - table [ref=e110]:
              - rowgroup [ref=e111]:
                - row [ref=e112]:
                  - columnheader "Currency" [ref=e113]
                  - columnheader "Per 1 USD" [ref=e114]
                  - columnheader "Per 1 USD" [ref=e115]
              - rowgroup [ref=e116]:
                - row [ref=e117]:
                  - cell "symbol $ USD US Dollar" [ref=e118]:
                    - generic [ref=e119]:
                      - generic [ref=e120]: 🇺🇸
                      - generic "symbol $" [ref=e121]: $
                      - generic [ref=e122]:
                        - generic "ISO 4217" [ref=e123]: USD
                        - generic [ref=e124]: US Dollar
                  - cell "1.00" [ref=e125]
                  - cell "1.00" [ref=e126]
                - row [ref=e127]:
                  - cell "symbol € EUR Euro" [ref=e128]:
                    - generic [ref=e129]:
                      - generic [ref=e130]: 🇪🇺
                      - generic "symbol €" [ref=e131]: €
                      - generic [ref=e132]:
                        - generic "ISO 4217" [ref=e133]: EUR
                        - generic [ref=e134]: Euro
                  - cell "0.855622" [ref=e135]
                  - cell "0.855622" [ref=e136]
                - row [ref=e137]:
                  - cell "symbol £ GBP British Pound" [ref=e138]:
                    - generic [ref=e139]:
                      - generic [ref=e140]: 🇬🇧
                      - generic "symbol £" [ref=e141]: £
                      - generic [ref=e142]:
                        - generic "ISO 4217" [ref=e143]: GBP
                        - generic [ref=e144]: British Pound
                  - cell "0.732819" [ref=e145]
                  - cell "0.732819" [ref=e146]
                - row [ref=e147]:
                  - cell "symbol ￥ JPY Japanese Yen" [ref=e148]:
                    - generic [ref=e149]:
                      - generic [ref=e150]: 🇯🇵
                      - generic "symbol ￥" [ref=e151]: ￥
                      - generic [ref=e152]:
                        - generic "ISO 4217" [ref=e153]: JPY
                        - generic [ref=e154]: Japanese Yen
                  - cell "158.832668" [ref=e155]
                  - cell "158.832668" [ref=e156]
                - row [ref=e157]:
                  - cell "symbol ¥ CNY Chinese Yuan" [ref=e158]:
                    - generic [ref=e159]:
                      - generic [ref=e160]: 🇨🇳
                      - generic "symbol ¥" [ref=e161]: ¥
                      - generic [ref=e162]:
                        - generic "ISO 4217" [ref=e163]: CNY
                        - generic [ref=e164]: Chinese Yuan
                  - cell "6.728619" [ref=e165]
                  - cell "6.728619" [ref=e166]
                - row [ref=e167]:
                  - cell "symbol Fr CHF Swiss Franc" [ref=e168]:
                    - generic [ref=e169]:
                      - generic [ref=e170]: 🇨🇭
                      - generic "symbol Fr" [ref=e171]: Fr
                      - generic [ref=e172]:
                        - generic "ISO 4217" [ref=e173]: CHF
                        - generic [ref=e174]: Swiss Franc
                  - cell "0.800359" [ref=e175]
                  - cell "0.800359" [ref=e176]
                - row [ref=e177]:
                  - cell "symbol A$ AUD Australian Dollar" [ref=e178]:
                    - generic [ref=e179]:
                      - generic [ref=e180]: 🇦🇺
                      - generic "symbol A$" [ref=e181]: A$
                      - generic [ref=e182]:
                        - generic "ISO 4217" [ref=e183]: AUD
                        - generic [ref=e184]: Australian Dollar
                  - cell "1.395461" [ref=e185]
                  - cell "1.395461" [ref=e186]
                - row [ref=e187]:
                  - cell "symbol C$ CAD Canadian Dollar" [ref=e188]:
                    - generic [ref=e189]:
                      - generic [ref=e190]: 🇨🇦
                      - generic "symbol C$" [ref=e191]: C$
                      - generic [ref=e192]:
                        - generic "ISO 4217" [ref=e193]: CAD
                        - generic [ref=e194]: Canadian Dollar
                  - cell "1.375413" [ref=e195]
                  - cell "1.375413" [ref=e196]
                - row [ref=e197]:
                  - cell "symbol ₽ RUB Russian Ruble" [ref=e198]:
                    - generic [ref=e199]:
                      - generic [ref=e200]: 🇷🇺
                      - generic "symbol ₽" [ref=e201]: ₽
                      - generic [ref=e202]:
                        - generic "ISO 4217" [ref=e203]: RUB
                        - generic [ref=e204]: Russian Ruble
                  - cell "83.01786" [ref=e205]
                  - cell "83.01786" [ref=e206]
                - row [ref=e207]:
                  - cell "symbol ₺ TRY Turkish Lira" [ref=e208]:
                    - generic [ref=e209]:
                      - generic [ref=e210]: 🇹🇷
                      - generic "symbol ₺" [ref=e211]: ₺
                      - generic [ref=e212]:
                        - generic "ISO 4217" [ref=e213]: TRY
                        - generic [ref=e214]: Turkish Lira
                  - cell "48.061147" [ref=e215]
                  - cell "48.061147" [ref=e216]
            - generic [ref=e217]:
              - button "Show more" [ref=e218] [cursor=pointer]
              - navigation "pagination" [ref=e220]:
                - list [ref=e221]:
                  - listitem [ref=e222]:
                    - generic: Previous
                  - listitem [ref=e223]:
                    - generic [ref=e224]: "1"
                  - listitem [ref=e225]:
                    - button "2" [ref=e226] [cursor=pointer]
                  - listitem [ref=e227]:
                    - button "3" [ref=e228] [cursor=pointer]
                  - listitem [ref=e229]:
                    - generic "More pages" [ref=e230]: ...
                  - listitem [ref=e231]:
                    - button "15" [ref=e232] [cursor=pointer]
                  - listitem [ref=e233]:
                    - button "16" [ref=e234] [cursor=pointer]
                  - listitem [ref=e235]:
                    - button "Next" [ref=e236] [cursor=pointer]
    - contentinfo [ref=e237]:
      - generic [ref=e239]:
        - generic [ref=e240]:
          - generic [ref=e241]: Information
          - generic [ref=e242]:
            - generic [ref=e243]: Unum Innovations FZCO
            - generic [ref=e244]: IFZA License No. 40871
            - link "info@theunum.io" [ref=e245] [cursor=pointer]:
              - /url: mailto:info@theunum.io
        - navigation [ref=e246]:
          - generic [ref=e247]: Contacts
          - list [ref=e248]:
            - listitem [ref=e249]:
              - link "About" [ref=e250] [cursor=pointer]:
                - /url: /en/about
            - listitem [ref=e251]:
              - button "Support" [ref=e252] [cursor=pointer]
            - listitem [ref=e253]:
              - link "Advertising on the platform" [ref=e254] [cursor=pointer]:
                - /url: /en/advertising
        - navigation [ref=e255]:
          - generic [ref=e256]: Sections
          - list [ref=e257]:
            - listitem [ref=e258]:
              - link "News" [ref=e259] [cursor=pointer]:
                - /url: /en/news
            - listitem [ref=e260]:
              - link "Quotes" [ref=e261] [cursor=pointer]:
                - /url: /en/quotes
            - listitem [ref=e262]:
              - link "Charts" [ref=e263] [cursor=pointer]:
                - /url: /en/charts
            - listitem [ref=e264]:
              - link "Tools" [ref=e265] [cursor=pointer]:
                - /url: /en/tools
            - listitem [ref=e266]:
              - link "Broker Ratings" [ref=e267] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - navigation [ref=e268]:
          - generic [ref=e269]: Legal information
          - list [ref=e270]:
            - listitem [ref=e271]:
              - link "Disclaimer" [ref=e272] [cursor=pointer]:
                - /url: /en/disclaimer
            - listitem [ref=e273]:
              - link "Terms of Use" [ref=e274] [cursor=pointer]:
                - /url: /en/terms-of-use
            - listitem [ref=e275]:
              - link "Privacy Policy" [ref=e276] [cursor=pointer]:
                - /url: /en/privacy-policy
            - listitem [ref=e277]:
              - link "Cookie Policy" [ref=e278] [cursor=pointer]:
                - /url: /en/cookie-policy
            - listitem [ref=e279]:
              - button "Cookie settings" [ref=e280] [cursor=pointer]
            - listitem [ref=e281]:
              - link "Personal Data Processing Policy" [ref=e282] [cursor=pointer]:
                - /url: /en/personal-data-policy
            - listitem [ref=e283]:
              - link "Public offer for advertising services" [ref=e284] [cursor=pointer]:
                - /url: /en/public-offer
      - generic [ref=e286]:
        - generic [ref=e287]:
          - text: Ⓒ 2026 UNUM. All Rights Reserved.
          - generic "site = package.json · api = GET /health/live" [ref=e288]: · v0.2.17 · api v0.0.6
        - generic [ref=e289]:
          - link "telegram" [ref=e290] [cursor=pointer]:
            - /url: https://t.me/unumeng
          - link "x" [ref=e293] [cursor=pointer]:
            - /url: https://x.com/unum_io
          - link "instagram" [ref=e296] [cursor=pointer]:
            - /url: https://www.instagram.com/theunum_io
          - link "tiktok" [ref=e299] [cursor=pointer]:
            - /url: https://www.tiktok.com/@theunum.io_eng
          - link "youtube" [ref=e302] [cursor=pointer]:
            - /url: https://www.youtube.com/@theunum.io_ENG
  - alert [ref=e305]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { collect, parseNumber } from './helpers';
  3  | 
  4  | /** Котировки и графики: данные реально приходят, а не остаются заглушкой. */
  5  | const SECTIONS = ['crypto', 'stocks', 'indices', 'currencies'];
  6  | 
  7  | for (const s of SECTIONS) {
  8  |   test(`котировки: /en/quotes/${s} показывает данные`, async ({ page }) => {
  9  |     const c = collect(page);
  10 |     const res = await page.goto(`/en/quotes/${s}`, { waitUntil: 'domcontentloaded' });
  11 |     expect(res?.status()).toBeLessThan(400);
  12 | 
  13 |     await page.waitForLoadState('networkidle').catch(() => {});
  14 | 
  15 |     const body = await page.locator('body').innerText();
  16 |     expect(body, 'страница котировок не должна показывать ошибку загрузки')
  17 |       .not.toMatch(/Failed to load|Не удалось загрузить|No quotes right now/i);
  18 | 
  19 |     // хотя бы одно осмысленное число на экране
  20 |     const numbers = (body.match(/\d[\d\s.,]*\d/g) || []).map(parseNumber).filter((n) => n !== null && n! > 0);
  21 |     expect(numbers.length, `на /en/quotes/${s} не нашлось ни одного числового значения`).toBeGreaterThan(3);
  22 | 
> 23 |     expect(c.errors, `ошибки консоли на /en/quotes/${s}`).toEqual([]);
     |                                                           ^ Error: ошибки консоли на /en/quotes/currencies
  24 |   });
  25 | 
  26 |   test(`графики: /en/charts/${s} открывается и рисует`, async ({ page }) => {
  27 |     const res = await page.goto(`/en/charts/${s}`, { waitUntil: 'domcontentloaded' });
  28 |     expect(res?.status()).toBeLessThan(400);
  29 |     await page.waitForLoadState('networkidle').catch(() => {});
  30 | 
  31 |     const canvasOrSvg = page.locator('canvas, svg').first();
  32 |     await expect(canvasOrSvg, `на /en/charts/${s} должен появиться график`).toBeVisible({ timeout: 30000 });
  33 |   });
  34 | }
  35 | 
  36 | test('экономический календарь отдаёт события', async ({ page }) => {
  37 |   const c = collect(page);
  38 |   const res = await page.goto('/en/tools/economic-calendar', { waitUntil: 'domcontentloaded' });
  39 |   expect(res?.status()).toBeLessThan(400);
  40 |   await page.waitForLoadState('networkidle').catch(() => {});
  41 | 
  42 |   const body = await page.locator('body').innerText();
  43 |   expect(body).not.toMatch(/Failed to load|Не удалось загрузить/i);
  44 |   expect(body.length, 'календарь не должен быть пустым').toBeGreaterThan(500);
  45 |   expect(c.errors).toEqual([]);
  46 | });
  47 | 
```