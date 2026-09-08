# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: generic/smoke.spec.ts >> смоук: /ar/tools/converter открывается без ошибок
- Location: tests/generic/smoke.spec.ts:13:3

# Error details

```
Error: ошибки консоли на /ar/tools/converter

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "Failed to load resource: net::ERR_CERT_AUTHORITY_INVALID",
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
        - navigation "Main" [ref=e19]:
          - list [ref=e20]:
            - listitem [ref=e21]:
              - link "News" [ref=e22] [cursor=pointer]:
                - /url: /en/news
              - generic:
                - list:
                  - listitem:
                    - link:
                      - /url: /en/news/crypto
                      - text: Cryptocurrency
                  - listitem:
                    - link:
                      - /url: /en/news/economics
                      - text: Economics
                  - listitem:
                    - link:
                      - /url: /en/news/finance
                      - text: Finance
                  - listitem:
                    - link:
                      - /url: /en/news/world
                      - text: World
                  - listitem:
                    - link:
                      - /url: /en/news/technology
                      - text: Technology
                  - listitem:
                    - link:
                      - /url: /en/news/ai
                      - text: AI
            - listitem [ref=e23]:
              - link "Markets" [ref=e24] [cursor=pointer]:
                - /url: /en/quotes
              - generic:
                - list:
                  - listitem:
                    - link:
                      - /url: /en/quotes/crypto
                      - text: Cryptocurrencies
                  - listitem:
                    - link:
                      - /url: /en/quotes/stocks
                      - text: Stocks
                  - listitem:
                    - link:
                      - /url: /en/quotes/indices
                      - text: Indexes
                  - listitem:
                    - link:
                      - /url: /en/quotes/currencies
                      - text: Currencies
            - listitem [ref=e25]:
              - link "Charts" [ref=e26] [cursor=pointer]:
                - /url: /en/charts
              - generic:
                - list:
                  - listitem:
                    - link:
                      - /url: /en/charts/crypto
                      - text: Cryptocurrency Charts
                  - listitem:
                    - link:
                      - /url: /en/charts/stocks
                      - text: Stocks
                  - listitem:
                    - link:
                      - /url: /en/charts/indices
                      - text: Indexes
                  - listitem:
                    - link:
                      - /url: /en/charts/currencies
                      - text: Currencies
            - listitem [ref=e27]:
              - link "Tools" [ref=e28] [cursor=pointer]:
                - /url: /en/tools
              - generic:
                - list:
                  - listitem:
                    - link:
                      - /url: /en/tools/economic-calendar
                      - text: Economic Calendar
                  - listitem:
                    - link:
                      - /url: /en/tools/converter
                      - text: Crypto converter
                  - listitem:
                    - link:
                      - /url: /en/tools/fiat-rates
                      - text: Converter
            - listitem [ref=e29]:
              - link "Broker ratings" [ref=e30] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - generic [ref=e31]:
          - button "Search" [ref=e32] [cursor=pointer]
          - generic [ref=e36]:
            - button "Switch to light theme" [ref=e37] [cursor=pointer]
            - button "en" [ref=e48] [cursor=pointer]
    - generic [ref=e49]:
      - img "Advertisement" [ref=e50]
      - link "Advertisement" [ref=e51] [cursor=pointer]:
        - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
    - main:
      - generic [ref=e55]:
        - generic [ref=e56]:
          - navigation "breadcrumb" [ref=e57]:
            - list [ref=e58]:
              - listitem [ref=e59]:
                - link "Home" [ref=e60] [cursor=pointer]:
                  - /url: /en
              - listitem [ref=e61]:
                - generic [ref=e62]: /
                - link "Tools" [ref=e63] [cursor=pointer]:
                  - /url: /en/tools
              - listitem [ref=e64]:
                - generic [ref=e65]: /
                - link "Crypto converter" [disabled] [ref=e66]
          - generic [ref=e67]:
            - heading "Crypto converter" [level=1] [ref=e68]
            - paragraph [ref=e69]: Instant crypto converter with live market rates.Convert BTC, ETH, SOL, TON, and other pairs in a couple of clicks.
        - generic [ref=e70]:
          - generic [ref=e71]:
            - generic [ref=e73]:
              - generic [ref=e76]:
                - generic [ref=e78]:
                  - generic [ref=e79]:
                    - generic [ref=e80]: From
                    - textbox "From" [ref=e81]:
                      - /placeholder: ""
                      - text: "1"
                  - button "Bitcoin BTC" [ref=e84] [cursor=pointer]:
                    - generic [ref=e85]:
                      - img "Bitcoin" [ref=e86]
                      - generic [ref=e87]: BTC
                - button "Swap currencies" [ref=e90] [cursor=pointer]
                - generic [ref=e95]:
                  - generic [ref=e96]:
                    - generic [ref=e97]: To
                    - textbox "To" [ref=e98]:
                      - /placeholder: ""
                      - text: "78622.74149192"
                  - button "Tether USDT" [ref=e101] [cursor=pointer]:
                    - generic [ref=e102]:
                      - img "Tether" [ref=e103]
                      - generic [ref=e104]: USDT
              - generic [ref=e108]:
                - generic [ref=e109]:
                  - generic [ref=e110]: Min. price (24h)
                  - generic [ref=e111]: 78 193,00
                - generic [ref=e112]:
                  - generic [ref=e113]: Max. price (24h)
                  - generic [ref=e114]: 79 625,00
                - generic [ref=e115]:
                  - generic [ref=e116]: Volume (24h)
                  - generic [ref=e117]: $ 28.36B
                - generic [ref=e118]:
                  - generic [ref=e119]: Change (24h)
                  - generic [ref=e120]: "-0,96 %"
              - generic [ref=e122]:
                - generic [ref=e123]:
                  - heading "BTC / USDT" [level=2] [ref=e124]
                  - group "Chart range" [ref=e125]:
                    - button "1h" [ref=e126] [cursor=pointer]
                    - button "3h" [ref=e127] [cursor=pointer]
                    - button "6h" [ref=e128] [cursor=pointer]
                    - button "12h" [ref=e129] [cursor=pointer]
                    - button "1d" [pressed] [ref=e130] [cursor=pointer]
                - img [ref=e134]:
                  - generic [ref=e136]:
                    - generic [ref=e137]: 03:57 PM
                    - generic [ref=e139]: 06:57 PM
                    - generic [ref=e141]: 09:57 PM
                    - generic [ref=e143]: 12:57 AM
                    - generic [ref=e145]: 03:57 AM
                    - generic [ref=e147]: 06:57 AM
                    - generic [ref=e149]: 09:57 AM
                    - generic [ref=e151]: 01:57 PM
                  - generic [ref=e154]:
                    - generic [ref=e155]: 78,277
                    - generic [ref=e157]: 78,677
                    - generic [ref=e159]: 79,077
                    - generic [ref=e161]: 79,750
            - complementary [ref=e169]:
              - generic [ref=e170]:
                - generic [ref=e171]:
                  - heading "Quotes" [level=3] [ref=e172]
                  - generic [ref=e173]:
                    - generic [ref=e174]:
                      - button "BTC/USD $78 592,00 -0,96 %" [ref=e175] [cursor=pointer]:
                        - generic [ref=e176]: BTC/USD
                        - generic [ref=e177]:
                          - generic [ref=e178]: $78 592,00
                          - generic [ref=e179]: "-0,96 %"
                      - button "ETH/USD $2 482,05 -0,27 %" [ref=e180] [cursor=pointer]:
                        - generic [ref=e181]: ETH/USD
                        - generic [ref=e182]:
                          - generic [ref=e183]: $2 482,05
                          - generic [ref=e184]: "-0,27 %"
                      - button "USDT/USD $0,9996 -0,03 %" [ref=e185] [cursor=pointer]:
                        - generic [ref=e186]: USDT/USD
                        - generic [ref=e187]:
                          - generic [ref=e188]: $0,9996
                          - generic [ref=e189]: "-0,03 %"
                      - button "BNB/USD $756,52 +1,75 %" [ref=e190] [cursor=pointer]:
                        - generic [ref=e191]: BNB/USD
                        - generic [ref=e192]:
                          - generic [ref=e193]: $756,52
                          - generic [ref=e194]: +1,75 %
                      - button "SOL/USD $103,37 -1,55 %" [ref=e195] [cursor=pointer]:
                        - generic [ref=e196]: SOL/USD
                        - generic [ref=e197]:
                          - generic [ref=e198]: $103,37
                          - generic [ref=e199]: "-1,55 %"
                      - button "TRX/USD $0,3378 +0,28 %" [ref=e200] [cursor=pointer]:
                        - generic [ref=e201]: TRX/USD
                        - generic [ref=e202]:
                          - generic [ref=e203]: $0,3378
                          - generic [ref=e204]: +0,28 %
                    - link "All quotes" [ref=e205] [cursor=pointer]:
                      - /url: /en/charts/crypto
                - generic [ref=e209]:
                  - heading "Popular pairs" [level=3] [ref=e210]
                  - generic [ref=e212]:
                    - button "BTC/USDT $78 622,74 -0,96 %" [ref=e213] [cursor=pointer]:
                      - generic [ref=e214]: BTC/USDT
                      - generic [ref=e215]:
                        - generic [ref=e216]: $78 622,74
                        - generic [ref=e217]: "-0,96 %"
                    - button "BTC/ETH $31,66 -0,96 %" [ref=e218] [cursor=pointer]:
                      - generic [ref=e219]: BTC/ETH
                      - generic [ref=e220]:
                        - generic [ref=e221]: $31,66
                        - generic [ref=e222]: "-0,96 %"
                    - button "BTC/BNB $103,89 -0,96 %" [ref=e223] [cursor=pointer]:
                      - generic [ref=e224]: BTC/BNB
                      - generic [ref=e225]:
                        - generic [ref=e226]: $103,89
                        - generic [ref=e227]: "-0,96 %"
                    - button "BTC/USDC $78 606,70 -0,96 %" [ref=e228] [cursor=pointer]:
                      - generic [ref=e229]: BTC/USDC
                      - generic [ref=e230]:
                        - generic [ref=e231]: $78 606,70
                        - generic [ref=e232]: "-0,96 %"
                    - button "ETH/USDT $2 483,02 -0,27 %" [ref=e233] [cursor=pointer]:
                      - generic [ref=e234]: ETH/USDT
                      - generic [ref=e235]:
                        - generic [ref=e236]: $2 483,02
                        - generic [ref=e237]: "-0,27 %"
          - generic [ref=e238]:
            - heading "News" [level=2] [ref=e239]
            - generic [ref=e240]:
              - generic [ref=e241]:
                - link "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e242] [cursor=pointer]:
                  - /url: /en/news/read/ranniy-mayner-nazval-ubytochnym-voznagrazhdenie-v-50-btc-za-568-elektrichestva
                  - img "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e244]
                - generic [ref=e245]:
                  - generic [ref=e246]:
                    - link "Cryptocurrency" [ref=e247] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e250]: 2 hours ago
                  - link "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e251] [cursor=pointer]:
                    - /url: /en/news/read/ranniy-mayner-nazval-ubytochnym-voznagrazhdenie-v-50-btc-za-568-elektrichestva
                  - generic [ref=e252]:
                    - generic [ref=e253]:
                      - link "Mining" [ref=e254] [cursor=pointer]:
                        - /url: /en/news/topic/mayning
                      - link "Electricity" [ref=e255] [cursor=pointer]:
                        - /url: /en/news/topic/electricity
                      - link "Bitcoin" [ref=e256] [cursor=pointer]:
                        - /url: /en/news/topic/bitkoin
                    - generic [ref=e257]: Evgenia Sliv
              - generic [ref=e260]:
                - link "Tether Acquires 70% Stake in Agricultural Company Adecoagro for $600 Million" [ref=e261] [cursor=pointer]:
                  - /url: /en/news/read/tether-priobretaet-70percent-v-agrokompanii-adecoagro-za-600-millionov
                  - img "Tether закрывает проект Alloy и токен aUSDT из-за низкого спроса" [ref=e263]
                - generic [ref=e264]:
                  - generic [ref=e265]:
                    - link "Finance" [ref=e266] [cursor=pointer]:
                      - /url: /en/news/finance
                    - generic [ref=e269]: 3 hours ago
                  - link "Tether Acquires 70% Stake in Agricultural Company Adecoagro for $600 Million" [ref=e270] [cursor=pointer]:
                    - /url: /en/news/read/tether-priobretaet-70percent-v-agrokompanii-adecoagro-za-600-millionov
                  - generic [ref=e271]:
                    - generic [ref=e272]:
                      - link "Bitcoin" [ref=e273] [cursor=pointer]:
                        - /url: /en/news/topic/bitkoin
                      - link "Tether" [ref=e274] [cursor=pointer]:
                        - /url: /en/news/topic/tether
                      - link "Crypto Industry" [ref=e275] [cursor=pointer]:
                        - /url: /en/news/topic/kriptoindustriya
                    - generic [ref=e276]: Evgenia Sliv
              - generic [ref=e279]:
                - link "Bitcoin ETF Inflows Reached $987M Amid Slowing Altcoin Interest" [ref=e280] [cursor=pointer]:
                  - /url: /en/news/read/pritok-v-bitkoin-etf-dostig-987-mln-na-fone-zamedleniya-interesa-k-altkoinam
                  - img "Приток в биткоин-ETF достиг $987 млн на фоне замедления интереса к альткоинам" [ref=e282]
                - generic [ref=e283]:
                  - generic [ref=e284]:
                    - link "Finance" [ref=e285] [cursor=pointer]:
                      - /url: /en/news/finance
                    - generic [ref=e288]: yesterday
                  - link "Bitcoin ETF Inflows Reached $987M Amid Slowing Altcoin Interest" [ref=e289] [cursor=pointer]:
                    - /url: /en/news/read/pritok-v-bitkoin-etf-dostig-987-mln-na-fone-zamedleniya-interesa-k-altkoinam
                  - generic [ref=e290]:
                    - generic [ref=e291]:
                      - link "Solana" [ref=e292] [cursor=pointer]:
                        - /url: /en/news/topic/solana
                      - link "Bitcoin ETF" [ref=e293] [cursor=pointer]:
                        - /url: /en/news/topic/bitcoin-etf
                      - link "XRP" [ref=e294] [cursor=pointer]:
                        - /url: /en/news/topic/xrp
                    - generic [ref=e295]: Evgenia Sliv
              - generic [ref=e298]:
                - 'link "Vitalik Buterin: Bitcoin Will Not Drop 50% Due to AI Threats" [ref=e299] [cursor=pointer]':
                  - /url: /en/news/read/vitalik-buterin-bitkoin-ne-upadet-na-50percent-iz-za-ugroz-ii
                  - img "Курс биткоина обновил максимум с начала мая 2026 года" [ref=e301]
                - generic [ref=e302]:
                  - generic [ref=e303]:
                    - link "Cryptocurrency" [ref=e304] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e307]: yesterday
                  - 'link "Vitalik Buterin: Bitcoin Will Not Drop 50% Due to AI Threats" [ref=e308] [cursor=pointer]':
                    - /url: /en/news/read/vitalik-buterin-bitkoin-ne-upadet-na-50percent-iz-za-ugroz-ii
                  - generic [ref=e309]:
                    - generic [ref=e310]:
                      - link "Bitcoin" [ref=e311] [cursor=pointer]:
                        - /url: /en/news/topic/bitkoin
                      - link "Security" [ref=e312] [cursor=pointer]:
                        - /url: /en/news/topic/security
                      - link "Ethereum" [ref=e313] [cursor=pointer]:
                        - /url: /en/news/topic/efir
                    - generic [ref=e314]: Evgenia Sliv
              - generic [ref=e317]:
                - link "QuFi Launches Post-Quantum Verification Platform for Bitcoin" [ref=e318] [cursor=pointer]:
                  - /url: /en/news/read/qufi-postkvantovaya-verifikatsiya-bitkoin
                  - img "Сооснователь Binance Чанпэн Чжао спрогнозировал рост капитализации биткоина" [ref=e320]
                - generic [ref=e321]:
                  - generic [ref=e322]:
                    - link "Cryptocurrency" [ref=e323] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e326]: yesterday
                  - link "QuFi Launches Post-Quantum Verification Platform for Bitcoin" [ref=e327] [cursor=pointer]:
                    - /url: /en/news/read/qufi-postkvantovaya-verifikatsiya-bitkoin
                  - generic [ref=e328]:
                    - generic [ref=e329]:
                      - link "Quantum Computer" [ref=e330] [cursor=pointer]:
                        - /url: /en/news/topic/quantum-computing
                      - link "Security" [ref=e331] [cursor=pointer]:
                        - /url: /en/news/topic/security
                      - link "Blockchain" [ref=e332] [cursor=pointer]:
                        - /url: /en/news/topic/blockchain
                    - generic [ref=e333]: Evgenia Sliv
    - contentinfo [ref=e336]:
      - generic [ref=e338]:
        - generic [ref=e339]:
          - generic [ref=e340]: Information
          - generic [ref=e341]:
            - generic [ref=e342]: Unum Innovations FZCO
            - generic [ref=e343]: IFZA License No. 40871
            - link "info@theunum.io" [ref=e344] [cursor=pointer]:
              - /url: mailto:info@theunum.io
        - navigation [ref=e345]:
          - generic [ref=e346]: Contacts
          - list [ref=e347]:
            - listitem [ref=e348]:
              - link "About" [ref=e349] [cursor=pointer]:
                - /url: /en/about
            - listitem [ref=e350]:
              - button "Support" [ref=e351] [cursor=pointer]
            - listitem [ref=e352]:
              - link "Advertising on the platform" [ref=e353] [cursor=pointer]:
                - /url: /en/advertising
        - navigation [ref=e354]:
          - generic [ref=e355]: Sections
          - list [ref=e356]:
            - listitem [ref=e357]:
              - link "News" [ref=e358] [cursor=pointer]:
                - /url: /en/news
            - listitem [ref=e359]:
              - link "Quotes" [ref=e360] [cursor=pointer]:
                - /url: /en/quotes
            - listitem [ref=e361]:
              - link "Charts" [ref=e362] [cursor=pointer]:
                - /url: /en/charts
            - listitem [ref=e363]:
              - link "Tools" [ref=e364] [cursor=pointer]:
                - /url: /en/tools
            - listitem [ref=e365]:
              - link "Broker Ratings" [ref=e366] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - navigation [ref=e367]:
          - generic [ref=e368]: Legal information
          - list [ref=e369]:
            - listitem [ref=e370]:
              - link "Disclaimer" [ref=e371] [cursor=pointer]:
                - /url: /en/disclaimer
            - listitem [ref=e372]:
              - link "Terms of Use" [ref=e373] [cursor=pointer]:
                - /url: /en/terms-of-use
            - listitem [ref=e374]:
              - link "Privacy Policy" [ref=e375] [cursor=pointer]:
                - /url: /en/privacy-policy
            - listitem [ref=e376]:
              - link "Cookie Policy" [ref=e377] [cursor=pointer]:
                - /url: /en/cookie-policy
            - listitem [ref=e378]:
              - button "Cookie settings" [ref=e379] [cursor=pointer]
            - listitem [ref=e380]:
              - link "Personal Data Processing Policy" [ref=e381] [cursor=pointer]:
                - /url: /en/personal-data-policy
            - listitem [ref=e382]:
              - link "Public offer for advertising services" [ref=e383] [cursor=pointer]:
                - /url: /en/public-offer
      - generic [ref=e385]:
        - generic [ref=e386]:
          - text: Ⓒ 2026 UNUM. All Rights Reserved.
          - generic "site = package.json · api = GET /health/live" [ref=e387]: · v0.2.141 · api v0.0.45
        - generic [ref=e388]:
          - link "telegram" [ref=e389] [cursor=pointer]:
            - /url: https://t.me/unumeng
          - link "x" [ref=e392] [cursor=pointer]:
            - /url: https://x.com/unum_io
          - link "instagram" [ref=e395] [cursor=pointer]:
            - /url: https://www.instagram.com/theunum_io
          - link "tiktok" [ref=e398] [cursor=pointer]:
            - /url: https://www.tiktok.com/@theunum.io_eng
          - link "youtube" [ref=e401] [cursor=pointer]:
            - /url: https://www.youtube.com/@theunum.io_ENG
  - alert [ref=e404]
  - generic [ref=e405]: 78,277
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { collect, attach, samplePages } from './helpers';
  3  | 
  4  | /**
  5  |  * Универсальный дымовой прогон — работает для любого сайта, не только UNUM.
  6  |  * Список страниц не выдуман: берётся из свежего crawl.json (см. samplePages),
  7  |  * без него проверяется только корень. Это не отменяет более глубокие
  8  |  * сайт-специфичные тесты из tests/sites/<slug>/ — они запускаются рядом,
  9  |  * если для сайта есть профиль; этот прогон ловит то, что происходит на любом
  10 |  * сайте вообще, включая те, для которых профиля ещё нет.
  11 |  */
  12 | for (const url of samplePages()) {
  13 |   test(`смоук: ${url} открывается без ошибок`, async ({ page }, testInfo) => {
  14 |     const c = collect(page);
  15 |     const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
  16 | 
  17 |     expect(res?.status(), `HTTP-статус ${url}`).toBeLessThan(400);
  18 |     await expect(page).toHaveTitle(/.+/);
  19 | 
  20 |     const h1 = page.locator('h1');
  21 |     await expect(h1.first(), `на ${url} должен быть хотя бы один H1`).toBeVisible();
  22 | 
  23 |     await page.waitForLoadState('networkidle').catch(() => { /* фоновые сокеты могут не затихать */ });
  24 | 
  25 |     await attach(testInfo, 'console', c);
> 26 |     expect(c.errors, `ошибки консоли на ${url}`).toEqual([]);
     |                                                  ^ Error: ошибки консоли на /ar/tools/converter
  27 |     expect(c.failed, `провалившиеся запросы на ${url}`).toEqual([]);
  28 |   });
  29 | }
  30 | 
  31 | test('несуществующая страница отдаёт 404, а не мягкую заглушку', async ({ page }) => {
  32 |   const res = await page.goto('/definitely-not-a-real-page-4f2a9c', { waitUntil: 'domcontentloaded' });
  33 |   expect(res?.status(), 'битый URL обязан отдавать 404 кодом, а не 200 с текстом «не найдено»').toBe(404);
  34 | });
  35 | 
```