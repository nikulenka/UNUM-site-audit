# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sites/theunum-io/i18n.spec.ts >> i18n: /ar отдаёт свою локаль, а не подменяет её на en
- Location: tests/sites/theunum-io/i18n.spec.ts:9:3

# Error details

```
Error: /ar заявлена в sitemap, но уводит на /en

expect(received).toBe(expected) // Object.is equality

Expected: "ar"
Received: "en"
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - generic [ref=e5]:
      - link "UNUM" [ref=e6] [cursor=pointer]:
        - /url: /en
        - img "UNUM" [ref=e7]
      - navigation "Main" [ref=e10]:
        - list [ref=e11]:
          - listitem [ref=e12]:
            - link "News" [ref=e13] [cursor=pointer]:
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
          - listitem [ref=e14]:
            - link "Markets" [ref=e15] [cursor=pointer]:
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
          - listitem [ref=e16]:
            - link "Charts" [ref=e17] [cursor=pointer]:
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
          - listitem [ref=e18]:
            - link "Tools" [ref=e19] [cursor=pointer]:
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
          - listitem [ref=e20]:
            - link "Broker ratings" [ref=e21] [cursor=pointer]:
              - /url: /en/ratings/brokers
      - generic [ref=e22]:
        - button "Search" [ref=e23] [cursor=pointer]
        - button "en" [ref=e28] [cursor=pointer]
  - generic [ref=e29]:
    - img "Advertisement" [ref=e30]
    - link "Advertisement" [ref=e31] [cursor=pointer]:
      - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
  - main:
    - generic [ref=e35]:
      - heading "UNUM" [level=1] [ref=e36]
      - generic [ref=e39]:
        - article [ref=e40]:
          - link [ref=e41] [cursor=pointer]:
            - /url: /en/news/read/ledger-i-trezor-prizyvayut-k-otvetstvennosti-v-raskrytii-uyazvimostey-ii
          - generic:
            - generic:
              - link "Cryptocurrency" [ref=e42] [cursor=pointer]:
                - /url: /en/news/crypto
              - time: 9 minutes ago
            - generic:
              - link "Ledger and Trezor Call for Responsible AI Vulnerability Disclosure" [ref=e43] [cursor=pointer]:
                - /url: /en/news/read/ledger-i-trezor-prizyvayut-k-otvetstvennosti-v-raskrytii-uyazvimostey-ii
              - paragraph: Ledger and Trezor demand compliance with vulnerability disclosure timelines. Stolen funds exceed $100M and 67,000 affected customers.
            - generic [ref=e44]:
              - link "Security" [ref=e45] [cursor=pointer]:
                - /url: /en/news/topic/security
              - link "Trezor" [ref=e46] [cursor=pointer]:
                - /url: /en/news/topic/trezor
              - link "Vulnerability" [ref=e47] [cursor=pointer]:
                - /url: /en/news/topic/uyazvimost
        - generic [ref=e48]:
          - article [ref=e49]:
            - link [ref=e50] [cursor=pointer]:
              - /url: /en/news/read/players-create-game-cartridges-steam-from-old-ssds
            - generic:
              - generic:
                - link "Technology" [ref=e51] [cursor=pointer]:
                  - /url: /en/news/technology
                - time: 09/08/2026
              - link "Players Create Game Cartridges for Steam from Old SSDs" [ref=e52] [cursor=pointer]:
                - /url: /en/news/read/players-create-game-cartridges-steam-from-old-ssds
              - generic [ref=e53]:
                - link "SSD" [ref=e54] [cursor=pointer]:
                  - /url: /en/news/topic/ssd
                - link "Innovation" [ref=e55] [cursor=pointer]:
                  - /url: /en/news/topic/innovation
                - link "Video Games" [ref=e56] [cursor=pointer]:
                  - /url: /en/news/topic/video-games
          - article [ref=e57]:
            - link [ref=e58] [cursor=pointer]:
              - /url: /en/news/read/cpmi-i-iosco-predstavili-instrument-dlya-povysheniya-kiberustoychivosti
            - generic:
              - generic:
                - link "Finance" [ref=e59] [cursor=pointer]:
                  - /url: /en/news/finance
                - time: 09/08/2026
              - link "CPMI and IOSCO Introduce Cyber Resilience Toolkit for Financial Market Infrastructures" [ref=e60] [cursor=pointer]:
                - /url: /en/news/read/cpmi-i-iosco-predstavili-instrument-dlya-povysheniya-kiberustoychivosti
              - generic [ref=e61]:
                - link "FinTech" [ref=e62] [cursor=pointer]:
                  - /url: /en/news/topic/fintech
                - link "IOSCO" [ref=e63] [cursor=pointer]:
                  - /url: /en/news/topic/iosco
                - link "CPMI" [ref=e64] [cursor=pointer]:
                  - /url: /en/news/topic/cpmi
          - article [ref=e65]:
            - link [ref=e66] [cursor=pointer]:
              - /url: /en/news/read/universitet-kanzasa-razmestil-logotip-xrp-na-forme-sportsmenov
            - generic:
              - generic:
                - link "Cryptocurrency" [ref=e67] [cursor=pointer]:
                  - /url: /en/news/crypto
                - time: 09/08/2026
              - link "University of Kansas Places XRP Logo on Athletes' Uniforms" [ref=e68] [cursor=pointer]:
                - /url: /en/news/read/universitet-kanzasa-razmestil-logotip-xrp-na-forme-sportsmenov
              - generic [ref=e69]:
                - link "Logo" [ref=e70] [cursor=pointer]:
                  - /url: /en/news/topic/logo
                - link "Kansas" [ref=e71] [cursor=pointer]:
                  - /url: /en/news/topic/kansas
                - link "Ripple" [ref=e72] [cursor=pointer]:
                  - /url: /en/news/topic/ripple
      - generic [ref=e73]:
        - generic [ref=e74]:
          - generic [ref=e75]:
            - generic [ref=e76]:
              - heading "Markets now" [level=2] [ref=e77]
              - paragraph [ref=e78]: Live prices across crypto, currency, equities, and indices.
            - tablist "Markets now" [ref=e79]:
              - tab "Crypto" [selected] [ref=e80] [cursor=pointer]
              - tab "Currency" [ref=e81] [cursor=pointer]
              - tab "Stocks" [ref=e82] [cursor=pointer]
              - tab "Indices" [ref=e83] [cursor=pointer]
          - generic [ref=e84]:
            - generic [ref=e85]:
              - link "Bitcoin / BTC -0,96 % 78 592,00" [ref=e86] [cursor=pointer]:
                - /url: /en/coin/bitcoin
                - generic [ref=e87]:
                  - generic [ref=e88]: Bitcoin / BTC
                  - generic [ref=e89]: "-0,96 %"
                - generic [ref=e90]: 78 592,00
              - link "Trade on Axi" [ref=e97] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e98]:
              - link "Ethereum / ETH -0,27 % 2 482,05" [ref=e99] [cursor=pointer]:
                - /url: /en/coin/ethereum
                - generic [ref=e100]:
                  - generic [ref=e101]: Ethereum / ETH
                  - generic [ref=e102]: "-0,27 %"
                - generic [ref=e103]: 2 482,05
              - link "Trade on Axi" [ref=e110] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e111]:
              - link "Tether / USDT -0,03 % 0,9996" [ref=e112] [cursor=pointer]:
                - /url: /en/coin/tether
                - generic [ref=e113]:
                  - generic [ref=e114]: Tether / USDT
                  - generic [ref=e115]: "-0,03 %"
                - generic [ref=e116]: 0,9996
              - link "Trade on Axi" [ref=e123] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e124]:
              - link "Solana / SOL -1,55 % 103,37" [ref=e125] [cursor=pointer]:
                - /url: /en/coin/solana
                - generic [ref=e126]:
                  - generic [ref=e127]: Solana / SOL
                  - generic [ref=e128]: "-1,55 %"
                - generic [ref=e129]: 103,37
              - link "Trade on Axi" [ref=e136] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e137]:
              - link "BNB / BNB +1,75 % 756,52" [ref=e138] [cursor=pointer]:
                - /url: /en/coin/binancecoin
                - generic [ref=e139]:
                  - generic [ref=e140]: BNB / BNB
                  - generic [ref=e141]: +1,75 %
                - generic [ref=e142]: 756,52
              - link "Trade on Axi" [ref=e149] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e150]:
              - link "TRON / TRX +0,28 % 0,3378" [ref=e151] [cursor=pointer]:
                - /url: /en/coin/tron
                - generic [ref=e152]:
                  - generic [ref=e153]: TRON / TRX
                  - generic [ref=e154]: +0,28 %
                - generic [ref=e155]: 0,3378
              - link "Trade on Axi" [ref=e162] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
          - alert [ref=e163]:
            - paragraph [ref=e169]:
              - text: "\"Trade on Axi\" buttons are affiliate links. UNUM may receive compensation if you open an account or trade with Axi via our link. Quotes are displayed for informational purposes only and do not constitute an offer to buy or sell. All instruments on this page — cryptocurrencies, stocks, indices, and commodities — are traded via Axi as CFDs (Contracts for Difference). You do not acquire real assets — you speculate on price movements. Trading CFDs is not the same as buying a share, cryptocurrency, or index position. 72.4% of retail investor accounts lose money when trading CFDs with Axi. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Not financial advice. See:"
              - link "Advertising & Partnerships Policy" [ref=e170] [cursor=pointer]:
                - /url: /en/public-offer
              - text: ·
              - link "Disclaimer" [ref=e171] [cursor=pointer]:
                - /url: /en/disclaimer
        - generic [ref=e173]:
          - generic [ref=e174]:
            - heading "Economic calendar" [level=2] [ref=e175]
            - link "Full calendar" [ref=e176] [cursor=pointer]:
              - /url: /en/tools/economic-calendar
          - table [ref=e183]:
            - rowgroup [ref=e184]:
              - row [ref=e185]:
                - columnheader "Tuesday, September 8th, 2026" [ref=e186]
                - columnheader "Importance" [ref=e187]
                - columnheader "Actual" [ref=e188]
                - columnheader "Forecast" [ref=e189]
                - columnheader "Previous" [ref=e190]
                - columnheader "Change" [ref=e191]
              - row [ref=e192] [cursor=pointer]:
                - cell [ref=e193]:
                  - link "12:00" [ref=e194]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                - cell [ref=e195]:
                  - link "USD" [ref=e196]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                - cell [ref=e199]:
                  - link "FOMC 2026-09-01" [ref=e200]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                    - generic [ref=e201]: FOMC
                    - generic [ref=e202]: 2026-09-01
                - cell [ref=e203]:
                  - link "impact 3 of 3" [ref=e204]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                - cell [ref=e224]:
                  - link "—" [ref=e225]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                - cell [ref=e226]:
                  - link "—" [ref=e227]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                - cell [ref=e228]:
                  - link "3.75" [ref=e229]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                - cell [ref=e230]:
                  - link "—" [ref=e231]:
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
              - row [ref=e232] [cursor=pointer]:
                - cell [ref=e233]:
                  - link "15:00" [ref=e234]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                - cell [ref=e235]:
                  - link "USD" [ref=e236]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                - cell [ref=e239]:
                  - link "Consumer Confidence 2026-08-31" [ref=e240]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                    - generic [ref=e241]: Consumer Confidence
                    - generic [ref=e242]: 2026-08-31
                - cell [ref=e243]:
                  - link "impact 2 of 3" [ref=e244]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                - cell [ref=e261]:
                  - link "—" [ref=e262]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                - cell [ref=e263]:
                  - link "48.30" [ref=e264]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                - cell [ref=e265]:
                  - link "48.04" [ref=e266]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                - cell [ref=e267]:
                  - link "0.00%" [ref=e268]:
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
              - row [ref=e269]:
                - columnheader "Wednesday, September 9th, 2026" [ref=e270]
                - columnheader "Importance" [ref=e271]
                - columnheader "Actual" [ref=e272]
                - columnheader "Forecast" [ref=e273]
                - columnheader "Previous" [ref=e274]
                - columnheader "Change" [ref=e275]
              - row [ref=e276] [cursor=pointer]:
                - cell [ref=e277]:
                  - link "12:00" [ref=e278]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                - cell [ref=e279]:
                  - link "USD" [ref=e280]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                - cell [ref=e283]:
                  - link "FOMC 2026-09-01" [ref=e284]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                    - generic [ref=e285]: FOMC
                    - generic [ref=e286]: 2026-09-01
                - cell [ref=e287]:
                  - link "impact 3 of 3" [ref=e288]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                - cell [ref=e308]:
                  - link "—" [ref=e309]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                - cell [ref=e310]:
                  - link "—" [ref=e311]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                - cell [ref=e312]:
                  - link "3.75" [ref=e313]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                - cell [ref=e314]:
                  - link "—" [ref=e315]:
                    - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
              - row [ref=e316]:
                - columnheader "Thursday, September 10th, 2026" [ref=e317]
                - columnheader "Importance" [ref=e318]
                - columnheader "Actual" [ref=e319]
                - columnheader "Forecast" [ref=e320]
                - columnheader "Previous" [ref=e321]
                - columnheader "Change" [ref=e322]
              - row [ref=e323] [cursor=pointer]:
                - cell [ref=e324]:
                  - link "12:00" [ref=e325]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                - cell [ref=e326]:
                  - link "USD" [ref=e327]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                - cell [ref=e330]:
                  - link "FOMC 2026-09-01" [ref=e331]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                    - generic [ref=e332]: FOMC
                    - generic [ref=e333]: 2026-09-01
                - cell [ref=e334]:
                  - link "impact 3 of 3" [ref=e335]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                - cell [ref=e355]:
                  - link "—" [ref=e356]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                - cell [ref=e357]:
                  - link "—" [ref=e358]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                - cell [ref=e359]:
                  - link "3.75" [ref=e360]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                - cell [ref=e361]:
                  - link "—" [ref=e362]:
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
              - row [ref=e363] [cursor=pointer]:
                - cell [ref=e364]:
                  - link "12:30" [ref=e365]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                - cell [ref=e366]:
                  - link "USD" [ref=e367]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                - cell [ref=e370]:
                  - link "Initial Jobless Claims 2026-09-05" [ref=e371]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                    - generic [ref=e372]: Initial Jobless Claims
                    - generic [ref=e373]: 2026-09-05
                - cell [ref=e374]:
                  - link "impact 1 of 3" [ref=e375]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                - cell [ref=e389]:
                  - link "—" [ref=e390]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                - cell [ref=e391]:
                  - link "206651.00" [ref=e392]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                - cell [ref=e393]:
                  - link "206000.00" [ref=e394]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                - cell [ref=e395]:
                  - link "+1.48%" [ref=e396]:
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]:
              - heading "Latest news" [level=2] [ref=e400]
              - paragraph [ref=e401]: Fresh editorial stories with market context and related assets.
            - link "All news" [ref=e402] [cursor=pointer]:
              - /url: /en/news
          - generic [ref=e406]:
            - generic [ref=e407]:
              - generic [ref=e408]:
                - link "Securitize Expands BlackRock BUIDL Collateral Support Among Crypto Brokers" [ref=e409] [cursor=pointer]:
                  - /url: /en/news/read/securitize-rasshirila-podderzhku-zaloga-blackrock-buidl-u-kripto-brokerov
                  - img "Securitize расширила поддержку залога BlackRock BUIDL у крипто-брокеров" [ref=e411]
                - generic [ref=e412]:
                  - generic [ref=e413]:
                    - link "Finance" [ref=e414] [cursor=pointer]:
                      - /url: /en/news/finance
                    - generic [ref=e417]: 2 hours ago
                  - link "Securitize Expands BlackRock BUIDL Collateral Support Among Crypto Brokers" [ref=e418] [cursor=pointer]:
                    - /url: /en/news/read/securitize-rasshirila-podderzhku-zaloga-blackrock-buidl-u-kripto-brokerov
                  - generic [ref=e419]:
                    - generic [ref=e420]:
                      - link "Tokenization" [ref=e421] [cursor=pointer]:
                        - /url: /en/news/topic/tokenization
                      - link "Securitize" [ref=e422] [cursor=pointer]:
                        - /url: /en/news/topic/securitize
                      - link "Crypto Brokers" [ref=e423] [cursor=pointer]:
                        - /url: /en/news/topic/crypto-brokers
                    - generic [ref=e424]: Evgenia Sliv
              - generic [ref=e427]:
                - link "Armenia Launches Firebird AI Center with 6,000 Nvidia Chips for $500 Million" [ref=e428] [cursor=pointer]:
                  - /url: /en/news/read/armeniya-zapustila-ii-tsentr-firebird-s-6-tysyachami-chipov-nvidia-za-500-mln
                  - img "Армения запустила ИИ-центр Firebird с 6 тысячами чипов Nvidia за $500 млн" [ref=e430]
                - generic [ref=e431]:
                  - generic [ref=e432]:
                    - link "Technology" [ref=e433] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e436]: 2 hours ago
                  - link "Armenia Launches Firebird AI Center with 6,000 Nvidia Chips for $500 Million" [ref=e437] [cursor=pointer]:
                    - /url: /en/news/read/armeniya-zapustila-ii-tsentr-firebird-s-6-tysyachami-chipov-nvidia-za-500-mln
                  - generic [ref=e438]:
                    - generic [ref=e439]:
                      - link "Nvidia" [ref=e440] [cursor=pointer]:
                        - /url: /en/news/topic/nvidia
                      - link "AI Center" [ref=e441] [cursor=pointer]:
                        - /url: /en/news/topic/ai-center
                      - link "Armenia" [ref=e442] [cursor=pointer]:
                        - /url: /en/news/topic/armenia
                    - generic [ref=e443]: Evgenia Sliv
              - generic [ref=e446]:
                - link "Samsung and SK Hynix Drive Kospi Index Growth in South Korea" [ref=e447] [cursor=pointer]:
                  - /url: /en/news/read/samsung-i-sk-hynix-vedut-rost-indeksa-kospi-v-yuzhnoy-koree
                  - img "Samsung и SK Hynix ведут рост индекса Kospi в Южной Корее" [ref=e449]
                - generic [ref=e450]:
                  - generic [ref=e451]:
                    - link "Finance" [ref=e452] [cursor=pointer]:
                      - /url: /en/news/finance
                    - generic [ref=e455]: 2 hours ago
                  - link "Samsung and SK Hynix Drive Kospi Index Growth in South Korea" [ref=e456] [cursor=pointer]:
                    - /url: /en/news/read/samsung-i-sk-hynix-vedut-rost-indeksa-kospi-v-yuzhnoy-koree
                  - generic [ref=e457]:
                    - generic [ref=e458]:
                      - link "Kospi Index" [ref=e459] [cursor=pointer]:
                        - /url: /en/news/topic/kospi-index
                      - link "Samsung" [ref=e460] [cursor=pointer]:
                        - /url: /en/news/topic/samsung
                      - link "Growth" [ref=e461] [cursor=pointer]:
                        - /url: /en/news/topic/rost
                    - generic [ref=e462]: Evgenia Sliv
              - generic [ref=e465]:
                - link "Celestia Reached a Four-Month High, TIA Moved Above $0.48" [ref=e466] [cursor=pointer]:
                  - /url: /en/news/read/celestia-reached-four-month-high-tia-moved-above-048
                  - img "Celestia Reached a Four-Month High, TIA Moved Above $0.48" [ref=e468]
                - generic [ref=e469]:
                  - generic [ref=e470]:
                    - link "Cryptocurrency" [ref=e471] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e474]: 2 hours ago
                  - link "Celestia Reached a Four-Month High, TIA Moved Above $0.48" [ref=e475] [cursor=pointer]:
                    - /url: /en/news/read/celestia-reached-four-month-high-tia-moved-above-048
                  - generic [ref=e476]:
                    - generic [ref=e477]:
                      - link "Crypto Projects" [ref=e478] [cursor=pointer]:
                        - /url: /en/news/topic/crypto-projects
                      - link "Staking" [ref=e479] [cursor=pointer]:
                        - /url: /en/news/topic/staking
                      - link "TIA" [ref=e480] [cursor=pointer]:
                        - /url: /en/news/topic/tia
                    - generic [ref=e481]: Evgenia Sliv
              - generic [ref=e484]:
                - link "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e485] [cursor=pointer]:
                  - /url: /en/news/read/ranniy-mayner-nazval-ubytochnym-voznagrazhdenie-v-50-btc-za-568-elektrichestva
                  - img "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e487]
                - generic [ref=e488]:
                  - generic [ref=e489]:
                    - link "Cryptocurrency" [ref=e490] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e493]: 2 hours ago
                  - link "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e494] [cursor=pointer]:
                    - /url: /en/news/read/ranniy-mayner-nazval-ubytochnym-voznagrazhdenie-v-50-btc-za-568-elektrichestva
                  - generic [ref=e495]:
                    - generic [ref=e496]:
                      - link "Mining" [ref=e497] [cursor=pointer]:
                        - /url: /en/news/topic/mayning
                      - link "Electricity" [ref=e498] [cursor=pointer]:
                        - /url: /en/news/topic/electricity
                      - link "Bitcoin" [ref=e499] [cursor=pointer]:
                        - /url: /en/news/topic/bitkoin
                    - generic [ref=e500]: Evgenia Sliv
            - complementary [ref=e503]:
              - generic [ref=e504]:
                - heading "Popular today" [level=3] [ref=e505]
                - list [ref=e506]:
                  - listitem [ref=e507]:
                    - generic [ref=e508]:
                      - link "MicroStrategy Stock Recovers 60% From June Lows" [ref=e509] [cursor=pointer]:
                        - /url: /en/news/read/aktsii-microstrategy-vosstanovilis-na-60percent-s-iyunskih-minimumov
                      - generic [ref=e510]:
                        - link "Economics" [ref=e511] [cursor=pointer]:
                          - /url: /en/news/economics
                        - time [ref=e514]: 09/08/2026
                  - listitem [ref=e515]:
                    - generic [ref=e516]:
                      - link "A Pilot Project for the HUMO Stablecoin Launched in Uzbekistan" [ref=e517] [cursor=pointer]:
                        - /url: /en/news/read/pilot-project-humo-stablecoin-launched-uzbekistan-2
                      - generic [ref=e518]:
                        - link "Cryptocurrency" [ref=e519] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e522]: 09/08/2026
                  - listitem [ref=e523]:
                    - generic [ref=e524]:
                      - 'link "BIPOLAR Memecoin Launches on Pump.fun: How the Launch Scheme Works and Why It''s Risky" [ref=e525] [cursor=pointer]':
                        - /url: /en/news/read/memkoin-bipolar-zapuskaetsya-na-pump-fun-kak-ustroena-shema-zapuska-i-pochemu
                      - generic [ref=e526]:
                        - link "Cryptocurrency" [ref=e527] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e530]: 09/08/2026
                  - listitem [ref=e531]:
                    - generic [ref=e532]:
                      - link "Worldcoin Surges 13% Amid AI Interest" [ref=e533] [cursor=pointer]:
                        - /url: /en/news/read/worldcoin-vyros-na-13percent-na-fone-interesa-k-ii
                      - generic [ref=e534]:
                        - link "Cryptocurrency" [ref=e535] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e538]: 09/08/2026
                  - listitem [ref=e539]:
                    - generic [ref=e540]:
                      - link "Swiss Stablecoin CHFD Begins Testing with Nine Institutions" [ref=e541] [cursor=pointer]:
                        - /url: /en/news/read/swiss-stablecoin-chfd-begins-testing-with-nine-institutions
                      - generic [ref=e542]:
                        - link "Cryptocurrency" [ref=e543] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e546]: 09/08/2026
              - generic [ref=e547]:
                - heading "Today’s highlights" [level=3] [ref=e548]
                - paragraph [ref=e549]: Ledger and Trezor Call for Responsible AI Vulnerability Disclosure, Players Create Game Cartridges for Steam from Old SSDs, CPMI and IOSCO Introduce Cyber Resilience Toolkit for Financial Market Infrastructures, University of Kansas Places XRP Logo on Athletes' Uniforms
        - link "Advertisement" [ref=e551] [cursor=pointer]:
          - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
          - img "Advertisement" [ref=e553]
        - generic [ref=e554]:
          - generic [ref=e556]:
            - heading "Partners & ratings" [level=2] [ref=e557]
            - paragraph [ref=e558]: Trusted trading platforms we recommend — conditions, ratings, and reviews.
          - generic [ref=e559]:
            - generic [ref=e560]:
              - generic [ref=e561]:
                - generic [ref=e562]: Axi
                - generic [ref=e564]: "9.5"
              - generic [ref=e597]:
                - generic [ref=e598]:
                  - generic [ref=e599]: Min. deposit
                  - generic [ref=e600]: —
                - generic [ref=e601]:
                  - generic [ref=e602]: Spread from
                  - generic [ref=e603]: —
                - generic [ref=e604]:
                  - generic [ref=e605]: Max. leverage
                  - generic [ref=e606]: 1:1000
              - generic [ref=e607]:
                - link "Open account" [ref=e608] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeYourEdge
                - link "Broker review" [ref=e609] [cursor=pointer]:
                  - /url: /en/ratings/brokers/axi
            - generic [ref=e610]:
              - generic [ref=e611]:
                - generic [ref=e612]: Pepperstone
                - generic [ref=e614]: "9.2"
              - generic [ref=e647]:
                - generic [ref=e648]:
                  - generic [ref=e649]: Min. deposit
                  - generic [ref=e650]: —
                - generic [ref=e651]:
                  - generic [ref=e652]: Spread from
                  - generic [ref=e653]: —
                - generic [ref=e654]:
                  - generic [ref=e655]: Max. leverage
                  - generic [ref=e656]: 1:500
              - link "Broker review" [ref=e658] [cursor=pointer]:
                - /url: /en/ratings/brokers/pepperstone
            - generic [ref=e659]:
              - generic [ref=e660]:
                - generic [ref=e661]: IC Markets
                - generic [ref=e663]: "9"
              - generic [ref=e696]:
                - generic [ref=e697]:
                  - generic [ref=e698]: Min. deposit
                  - generic [ref=e699]: —
                - generic [ref=e700]:
                  - generic [ref=e701]: Spread from
                  - generic [ref=e702]: —
                - generic [ref=e703]:
                  - generic [ref=e704]: Max. leverage
                  - generic [ref=e705]: 1:1000
              - link "Broker review" [ref=e707] [cursor=pointer]:
                - /url: /en/ratings/brokers/ic-markets
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LOCALES, EXPECTED_SERVED, DEFAULT_LOCALE, LOCALE_LABEL } from './helpers';
  3  | 
  4  | /**
  5  |  * Мультиязычность. Сайт объявляет пять локалей в sitemap, но часть из них
  6  |  * молча уводит на локаль по умолчанию — это и проверяем, а не «страница открылась».
  7  |  */
  8  | for (const loc of LOCALES) {
  9  |   test(`i18n: /${loc} отдаёт свою локаль, а не подменяет её на ${DEFAULT_LOCALE}`, async ({ page }) => {
  10 |     await page.goto(`/${loc}`, { waitUntil: 'domcontentloaded' });
  11 |     const finalLocale = new URL(page.url()).pathname.split('/')[1];
  12 | 
  13 |     if (EXPECTED_SERVED.includes(loc)) {
  14 |       expect(finalLocale, `/${loc} не должна редиректить`).toBe(loc);
  15 |       const lang = await page.locator('html').getAttribute('lang');
  16 |       expect(lang?.split('-')[0], '<html lang> обязан совпадать с локалью в пути').toBe(loc);
  17 |     } else {
  18 |       // Локаль заявлена в sitemap — она обязана либо работать, либо не быть заявленной.
> 19 |       expect(finalLocale, `/${loc} заявлена в sitemap, но уводит на /${finalLocale}`).toBe(loc);
     |                                                                                       ^ Error: /ar заявлена в sitemap, но уводит на /en
  20 |     }
  21 |   });
  22 | }
  23 | 
  24 | test('hreflang связывает локали взаимно', async ({ page }) => {
  25 |   await page.goto(`/${DEFAULT_LOCALE}`, { waitUntil: 'domcontentloaded' });
  26 |   const links = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) =>
  27 |     els.map((e) => ({ lang: e.getAttribute('hreflang'), href: e.getAttribute('href') })),
  28 |   );
  29 |   expect(links.length, 'на мультиязычном сайте главная обязана объявлять альтернативные локали').toBeGreaterThan(1);
  30 | 
  31 |   const langs = links.map((l) => l.lang);
  32 |   expect(langs, 'нужен x-default').toContain('x-default');
  33 |   for (const loc of EXPECTED_SERVED) {
  34 |     expect(langs.some((l) => l?.split('-')[0] === loc), `нет hreflang для «${loc}»`).toBeTruthy();
  35 |   }
  36 | });
  37 | 
  38 | test('переключатель языка ведёт на ту же страницу в другой локали', async ({ page }, testInfo) => {
  39 |   // На узком экране переключатель спрятан за бургер-меню — это отдельный сценарий,
  40 |   // а не та же проверка. Здесь проверяем десктопный путь.
  41 |   test.skip(testInfo.project.name === 'mobile', 'мобильный переключатель живёт в бургер-меню');
  42 | 
  43 |   await page.goto(`/${DEFAULT_LOCALE}/news`, { waitUntil: 'domcontentloaded' });
  44 |   // Ждём гидратацию: до неё кнопка есть в разметке, но обработчик ещё не навешен.
  45 |   await page.waitForLoadState('networkidle').catch(() => {});
  46 | 
  47 |   // Переключателей в разметке два — десктопный и мобильный; кликать нужно видимый.
  48 |   const trigger = page.locator('.LanguageSwitcher-trigger').filter({ visible: true }).first();
  49 |   await expect(trigger, 'переключатель языка должен быть на странице').toBeVisible();
  50 | 
  51 |   const menu = page.locator('.DropdownMenu-item').first();
  52 |   await expect(async () => {
  53 |     await trigger.click();
  54 |     await expect(menu).toBeVisible({ timeout: 3000 });
  55 |   }, 'выпадашка языков должна раскрываться по клику').toPass({ timeout: 30000 });
  56 | 
  57 |   const other = EXPECTED_SERVED.find((l) => l !== DEFAULT_LOCALE) || 'ru';
  58 |   const label = LOCALE_LABEL[other] || new RegExp(other, 'i');
  59 |   const option = page.getByRole('menuitem', { name: label })
  60 |     .or(page.locator('.DropdownMenu-item').filter({ hasText: label }))
  61 |     .first();
  62 |   await expect(option, `в выпадашке нет пункта для локали «${other}»`).toBeVisible();
  63 |   await option.click();
  64 |   await page.waitForURL(new RegExp(`/${other}(/|$)`), { timeout: 20000 });
  65 | 
  66 |   expect(new URL(page.url()).pathname, 'переключение языка не должно выбрасывать на главную').toContain('/news');
  67 | });
  68 | 
  69 | test('на английской локали нет русских подписей и русского формата чисел', async ({ page }) => {
  70 |   await page.goto('/en/tools/converter', { waitUntil: 'domcontentloaded' });
  71 |   await page.waitForLoadState('networkidle').catch(() => {});
  72 | 
  73 |   const placeholders = await page.locator('input').evaluateAll((els) =>
  74 |     els.map((e) => (e as HTMLInputElement).placeholder).filter(Boolean),
  75 |   );
  76 |   for (const p of placeholders) {
  77 |     expect(p, `плейсхолдер «${p}» на английской странице написан кириллицей`).not.toMatch(/[А-Яа-яЁё]/);
  78 |   }
  79 | 
  80 |   const body = await page.locator('body').innerText();
  81 |   const cyrillic = body.match(/[А-Яа-яЁё]{4,}/g) || [];
  82 |   expect(cyrillic.slice(0, 10), 'на /en не должно быть кириллических слов').toEqual([]);
  83 | });
  84 | 
```