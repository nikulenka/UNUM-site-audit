# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sites/theunum-io/smoke.spec.ts >> смоук: /en открывается без ошибок
- Location: tests/sites/theunum-io/smoke.spec.ts:9:3

# Error details

```
Error: ошибки консоли на /en

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "pageerror: Minified React error #418; visit https://react.dev/errors/418?args[]=text&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
    - generic [ref=e92]:
      - img "Advertisement" [ref=e93]
      - link "Advertisement" [ref=e94] [cursor=pointer]:
        - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
    - main:
      - generic [ref=e98]:
        - heading "UNUM" [level=1] [ref=e99]
        - generic [ref=e102]:
          - article [ref=e103]:
            - link [ref=e104] [cursor=pointer]:
              - /url: /en/news/read/raschety-visa-cherez-steyblkoiny-prevysili-20-mlrd-v-godovom-tempe
            - generic:
              - generic:
                - link "Finance" [ref=e105] [cursor=pointer]:
                  - /url: /en/news/finance
                - time: 2 minutes ago
              - generic:
                - link "Visa Stablecoin Settlements Exceed $20 Billion at Annual Rate" [ref=e106] [cursor=pointer]:
                  - /url: /en/news/read/raschety-visa-cherez-steyblkoiny-prevysili-20-mlrd-v-godovom-tempe
                - paragraph: Visa announced on September 8, 2026, that the annualized volume of stablecoin settlements reached $20 billion.
              - generic [ref=e107]:
                - link "Stablecoin" [ref=e108] [cursor=pointer]:
                  - /url: /en/news/topic/stablecoin
                - link "Calculation" [ref=e109] [cursor=pointer]:
                  - /url: /en/news/topic/calculation
                - link "Volume" [ref=e110] [cursor=pointer]:
                  - /url: /en/news/topic/volume
          - generic [ref=e111]:
            - article [ref=e112]:
              - link [ref=e113] [cursor=pointer]:
                - /url: /en/news/read/ledger-i-trezor-prizyvayut-k-otvetstvennosti-v-raskrytii-uyazvimostey-ii
              - generic:
                - generic:
                  - link "Cryptocurrency" [ref=e114] [cursor=pointer]:
                    - /url: /en/news/crypto
                  - time: 09/08/2026
                - link "Ledger and Trezor Call for Responsible AI Vulnerability Disclosure" [ref=e115] [cursor=pointer]:
                  - /url: /en/news/read/ledger-i-trezor-prizyvayut-k-otvetstvennosti-v-raskrytii-uyazvimostey-ii
                - generic [ref=e116]:
                  - link "Security" [ref=e117] [cursor=pointer]:
                    - /url: /en/news/topic/security
                  - link "Trezor" [ref=e118] [cursor=pointer]:
                    - /url: /en/news/topic/trezor
                  - link "Vulnerability" [ref=e119] [cursor=pointer]:
                    - /url: /en/news/topic/uyazvimost
            - article [ref=e120]:
              - link [ref=e121] [cursor=pointer]:
                - /url: /en/news/read/players-create-game-cartridges-steam-from-old-ssds
              - generic:
                - generic:
                  - link "Technology" [ref=e122] [cursor=pointer]:
                    - /url: /en/news/technology
                  - time: 09/08/2026
                - link "Players Create Game Cartridges for Steam from Old SSDs" [ref=e123] [cursor=pointer]:
                  - /url: /en/news/read/players-create-game-cartridges-steam-from-old-ssds
                - generic [ref=e124]:
                  - link "SSD" [ref=e125] [cursor=pointer]:
                    - /url: /en/news/topic/ssd
                  - link "Innovation" [ref=e126] [cursor=pointer]:
                    - /url: /en/news/topic/innovation
                  - link "Video Games" [ref=e127] [cursor=pointer]:
                    - /url: /en/news/topic/video-games
            - article [ref=e128]:
              - link [ref=e129] [cursor=pointer]:
                - /url: /en/news/read/cpmi-i-iosco-predstavili-instrument-dlya-povysheniya-kiberustoychivosti
              - generic:
                - generic:
                  - link "Finance" [ref=e130] [cursor=pointer]:
                    - /url: /en/news/finance
                  - time: 09/08/2026
                - link "CPMI and IOSCO Introduce Cyber Resilience Toolkit for Financial Market Infrastructures" [ref=e131] [cursor=pointer]:
                  - /url: /en/news/read/cpmi-i-iosco-predstavili-instrument-dlya-povysheniya-kiberustoychivosti
                - generic [ref=e132]:
                  - link "FinTech" [ref=e133] [cursor=pointer]:
                    - /url: /en/news/topic/fintech
                  - link "IOSCO" [ref=e134] [cursor=pointer]:
                    - /url: /en/news/topic/iosco
                  - link "CPMI" [ref=e135] [cursor=pointer]:
                    - /url: /en/news/topic/cpmi
        - generic [ref=e136]:
          - generic [ref=e137]:
            - generic [ref=e138]:
              - generic [ref=e139]:
                - heading "Markets now" [level=2] [ref=e140]
                - paragraph [ref=e141]: Live prices across crypto, currency, equities, and indices.
              - tablist "Markets now" [ref=e142]:
                - tab "Crypto" [selected] [ref=e143] [cursor=pointer]
                - tab "Currency" [ref=e144] [cursor=pointer]
                - tab "Stocks" [ref=e145] [cursor=pointer]
                - tab "Indices" [ref=e146] [cursor=pointer]
            - generic [ref=e147]:
              - generic [ref=e148]:
                - link "Bitcoin / BTC -0,96 % 78 592,00" [ref=e149] [cursor=pointer]:
                  - /url: /en/coin/bitcoin
                  - generic [ref=e150]:
                    - generic [ref=e151]: Bitcoin / BTC
                    - generic [ref=e152]: "-0,96 %"
                  - generic [ref=e153]: 78 592,00
                - link "Trade on Axi" [ref=e160] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
              - generic [ref=e161]:
                - link "Ethereum / ETH -0,27 % 2 482,05" [ref=e162] [cursor=pointer]:
                  - /url: /en/coin/ethereum
                  - generic [ref=e163]:
                    - generic [ref=e164]: Ethereum / ETH
                    - generic [ref=e165]: "-0,27 %"
                  - generic [ref=e166]: 2 482,05
                - link "Trade on Axi" [ref=e173] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
              - generic [ref=e174]:
                - link "Tether / USDT -0,03 % 0,9996" [ref=e175] [cursor=pointer]:
                  - /url: /en/coin/tether
                  - generic [ref=e176]:
                    - generic [ref=e177]: Tether / USDT
                    - generic [ref=e178]: "-0,03 %"
                  - generic [ref=e179]: 0,9996
                - link "Trade on Axi" [ref=e186] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
              - generic [ref=e187]:
                - link "Solana / SOL -1,55 % 103,37" [ref=e188] [cursor=pointer]:
                  - /url: /en/coin/solana
                  - generic [ref=e189]:
                    - generic [ref=e190]: Solana / SOL
                    - generic [ref=e191]: "-1,55 %"
                  - generic [ref=e192]: 103,37
                - link "Trade on Axi" [ref=e199] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
              - generic [ref=e200]:
                - link "BNB / BNB +1,75 % 756,52" [ref=e201] [cursor=pointer]:
                  - /url: /en/coin/binancecoin
                  - generic [ref=e202]:
                    - generic [ref=e203]: BNB / BNB
                    - generic [ref=e204]: +1,75 %
                  - generic [ref=e205]: 756,52
                - link "Trade on Axi" [ref=e212] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
              - generic [ref=e213]:
                - link "TRON / TRX +0,28 % 0,3378" [ref=e214] [cursor=pointer]:
                  - /url: /en/coin/tron
                  - generic [ref=e215]:
                    - generic [ref=e216]: TRON / TRX
                    - generic [ref=e217]: +0,28 %
                  - generic [ref=e218]: 0,3378
                - link "Trade on Axi" [ref=e225] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
            - alert [ref=e226]:
              - generic [ref=e230]:
                - paragraph [ref=e232]:
                  - text: "\"Trade on Axi\" buttons are affiliate links. UNUM may receive compensation if you open an account or trade with Axi via our link. Quotes are displayed for informational purposes only and do not constitute an offer to buy or sell. All instruments on this page — cryptocurrencies, stocks, indices, and commodities — are traded via Axi as CFDs (Contracts for Difference). You do not acquire real assets — you speculate on price movements. Trading CFDs is not the same as buying a share, cryptocurrency, or index position. 72.4% of retail investor accounts lose money when trading CFDs with Axi. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Not financial advice. See:"
                  - link "Advertising & Partnerships Policy" [ref=e233] [cursor=pointer]:
                    - /url: /en/public-offer
                  - text: ·
                  - link "Disclaimer" [ref=e234] [cursor=pointer]:
                    - /url: /en/disclaimer
                - button "Read more" [ref=e235] [cursor=pointer]
          - generic [ref=e237]:
            - generic [ref=e238]:
              - heading "Economic calendar" [level=2] [ref=e239]
              - link "Full calendar" [ref=e240] [cursor=pointer]:
                - /url: /en/tools/economic-calendar
            - generic [ref=e245]:
              - generic [ref=e246]:
                - generic [ref=e247]: Tuesday, September 8th, 2026
                - generic [ref=e248]:
                  - 'link "15:00 impact 3 of 3 FOMC 2026-09-01 Act: -For: -Prev: 3.75" [ref=e249] [cursor=pointer]':
                    - /url: /en/events/economic/401a0036-da23-4866-928b-60f8c2531ee0
                    - generic [ref=e251]:
                      - generic [ref=e252]:
                        - generic [ref=e253]: 15:00
                        - generic "impact 3 of 3" [ref=e257]
                      - generic [ref=e276]:
                        - heading "FOMC" [level=4] [ref=e277]
                        - paragraph [ref=e278]: 2026-09-01
                        - generic [ref=e279]:
                          - generic [ref=e280]: "Act: -"
                          - generic [ref=e281]: "For: -"
                          - generic [ref=e282]: "Prev: 3.75"
                  - 'link "18:00 impact 2 of 3 Consumer Confidence 2026-08-31 Act: -For: 48.30Prev: 48.04Change 0.00%" [ref=e283] [cursor=pointer]':
                    - /url: /en/events/economic/8bd32ec7-6525-4362-96f1-129cf3d3b769
                    - generic [ref=e285]:
                      - generic [ref=e286]:
                        - generic [ref=e287]: 18:00
                        - generic "impact 2 of 3" [ref=e291]
                      - generic [ref=e307]:
                        - heading "Consumer Confidence" [level=4] [ref=e308]
                        - paragraph [ref=e309]: 2026-08-31
                        - generic [ref=e310]:
                          - generic [ref=e311]: "Act: -"
                          - generic [ref=e312]: "For: 48.30"
                          - generic [ref=e313]: "Prev: 48.04"
                          - generic [ref=e314]: Change 0.00%
              - generic [ref=e315]:
                - generic [ref=e316]: Wednesday, September 9th, 2026
                - 'link "15:00 impact 3 of 3 FOMC 2026-09-01 Act: -For: -Prev: 3.75" [ref=e318] [cursor=pointer]':
                  - /url: /en/events/economic/16e5b91e-f282-4700-ab58-6bd8f09397f7
                  - generic [ref=e320]:
                    - generic [ref=e321]:
                      - generic [ref=e322]: 15:00
                      - generic "impact 3 of 3" [ref=e326]
                    - generic [ref=e345]:
                      - heading "FOMC" [level=4] [ref=e346]
                      - paragraph [ref=e347]: 2026-09-01
                      - generic [ref=e348]:
                        - generic [ref=e349]: "Act: -"
                        - generic [ref=e350]: "For: -"
                        - generic [ref=e351]: "Prev: 3.75"
              - generic [ref=e352]:
                - generic [ref=e353]: Thursday, September 10th, 2026
                - generic [ref=e354]:
                  - 'link "15:00 impact 3 of 3 FOMC 2026-09-01 Act: -For: -Prev: 3.75" [ref=e355] [cursor=pointer]':
                    - /url: /en/events/economic/923c701d-9cb4-4b3b-a25c-10f50fe1abe3
                    - generic [ref=e357]:
                      - generic [ref=e358]:
                        - generic [ref=e359]: 15:00
                        - generic "impact 3 of 3" [ref=e363]
                      - generic [ref=e382]:
                        - heading "FOMC" [level=4] [ref=e383]
                        - paragraph [ref=e384]: 2026-09-01
                        - generic [ref=e385]:
                          - generic [ref=e386]: "Act: -"
                          - generic [ref=e387]: "For: -"
                          - generic [ref=e388]: "Prev: 3.75"
                  - 'link "15:30 impact 1 of 3 Initial Jobless Claims 2026-09-05 Act: -For: 206651.00Prev: 206000.00Change +1.48%" [ref=e389] [cursor=pointer]':
                    - /url: /en/events/economic/a14e5644-38f2-49fc-8fce-8e358f7cf118
                    - generic [ref=e391]:
                      - generic [ref=e392]:
                        - generic [ref=e393]: 15:30
                        - generic "impact 1 of 3" [ref=e397]
                      - generic [ref=e410]:
                        - heading "Initial Jobless Claims" [level=4] [ref=e411]
                        - paragraph [ref=e412]: 2026-09-05
                        - generic [ref=e413]:
                          - generic [ref=e414]: "Act: -"
                          - generic [ref=e415]: "For: 206651.00"
                          - generic [ref=e416]: "Prev: 206000.00"
                          - generic [ref=e417]: Change +1.48%
          - generic [ref=e418]:
            - generic [ref=e419]:
              - generic [ref=e420]:
                - heading "Latest news" [level=2] [ref=e421]
                - paragraph [ref=e422]: Fresh editorial stories with market context and related assets.
              - link "All news" [ref=e423] [cursor=pointer]:
                - /url: /en/news
            - generic [ref=e427]:
              - generic [ref=e428]:
                - generic [ref=e429]:
                  - link "University of Kansas Places XRP Logo on Athletes' Uniforms" [ref=e430] [cursor=pointer]:
                    - /url: /en/news/read/universitet-kanzasa-razmestil-logotip-xrp-na-forme-sportsmenov
                    - img "Университет Канзаса разместил логотип XRP на форме спортсменов" [ref=e432]
                  - generic [ref=e433]:
                    - generic [ref=e434]:
                      - link "Cryptocurrency" [ref=e435] [cursor=pointer]:
                        - /url: /en/news/crypto
                      - generic [ref=e438]: 2 hours ago
                    - link "University of Kansas Places XRP Logo on Athletes' Uniforms" [ref=e439] [cursor=pointer]:
                      - /url: /en/news/read/universitet-kanzasa-razmestil-logotip-xrp-na-forme-sportsmenov
                    - generic [ref=e440]:
                      - generic [ref=e441]:
                        - link "Logo" [ref=e442] [cursor=pointer]:
                          - /url: /en/news/topic/logo
                        - link "Kansas" [ref=e443] [cursor=pointer]:
                          - /url: /en/news/topic/kansas
                        - link "Ripple" [ref=e444] [cursor=pointer]:
                          - /url: /en/news/topic/ripple
                      - generic [ref=e445]: Evgenia Sliv
                - generic [ref=e448]:
                  - link "Securitize Expands BlackRock BUIDL Collateral Support Among Crypto Brokers" [ref=e449] [cursor=pointer]:
                    - /url: /en/news/read/securitize-rasshirila-podderzhku-zaloga-blackrock-buidl-u-kripto-brokerov
                    - img "Securitize расширила поддержку залога BlackRock BUIDL у крипто-брокеров" [ref=e451]
                  - generic [ref=e452]:
                    - generic [ref=e453]:
                      - link "Finance" [ref=e454] [cursor=pointer]:
                        - /url: /en/news/finance
                      - generic [ref=e457]: 2 hours ago
                    - link "Securitize Expands BlackRock BUIDL Collateral Support Among Crypto Brokers" [ref=e458] [cursor=pointer]:
                      - /url: /en/news/read/securitize-rasshirila-podderzhku-zaloga-blackrock-buidl-u-kripto-brokerov
                    - generic [ref=e459]:
                      - generic [ref=e460]:
                        - link "Tokenization" [ref=e461] [cursor=pointer]:
                          - /url: /en/news/topic/tokenization
                        - link "Securitize" [ref=e462] [cursor=pointer]:
                          - /url: /en/news/topic/securitize
                        - link "Crypto Brokers" [ref=e463] [cursor=pointer]:
                          - /url: /en/news/topic/crypto-brokers
                      - generic [ref=e464]: Evgenia Sliv
                - generic [ref=e467]:
                  - link "Armenia Launches Firebird AI Center with 6,000 Nvidia Chips for $500 Million" [ref=e468] [cursor=pointer]:
                    - /url: /en/news/read/armeniya-zapustila-ii-tsentr-firebird-s-6-tysyachami-chipov-nvidia-za-500-mln
                    - img "Армения запустила ИИ-центр Firebird с 6 тысячами чипов Nvidia за $500 млн" [ref=e470]
                  - generic [ref=e471]:
                    - generic [ref=e472]:
                      - link "Technology" [ref=e473] [cursor=pointer]:
                        - /url: /en/news/technology
                      - generic [ref=e476]: 2 hours ago
                    - link "Armenia Launches Firebird AI Center with 6,000 Nvidia Chips for $500 Million" [ref=e477] [cursor=pointer]:
                      - /url: /en/news/read/armeniya-zapustila-ii-tsentr-firebird-s-6-tysyachami-chipov-nvidia-za-500-mln
                    - generic [ref=e478]:
                      - generic [ref=e479]:
                        - link "Nvidia" [ref=e480] [cursor=pointer]:
                          - /url: /en/news/topic/nvidia
                        - link "AI Center" [ref=e481] [cursor=pointer]:
                          - /url: /en/news/topic/ai-center
                        - link "Armenia" [ref=e482] [cursor=pointer]:
                          - /url: /en/news/topic/armenia
                      - generic [ref=e483]: Evgenia Sliv
                - generic [ref=e486]:
                  - link "Samsung and SK Hynix Drive Kospi Index Growth in South Korea" [ref=e487] [cursor=pointer]:
                    - /url: /en/news/read/samsung-i-sk-hynix-vedut-rost-indeksa-kospi-v-yuzhnoy-koree
                    - img "Samsung и SK Hynix ведут рост индекса Kospi в Южной Корее" [ref=e489]
                  - generic [ref=e490]:
                    - generic [ref=e491]:
                      - link "Finance" [ref=e492] [cursor=pointer]:
                        - /url: /en/news/finance
                      - generic [ref=e495]: 2 hours ago
                    - link "Samsung and SK Hynix Drive Kospi Index Growth in South Korea" [ref=e496] [cursor=pointer]:
                      - /url: /en/news/read/samsung-i-sk-hynix-vedut-rost-indeksa-kospi-v-yuzhnoy-koree
                    - generic [ref=e497]:
                      - generic [ref=e498]:
                        - link "Kospi Index" [ref=e499] [cursor=pointer]:
                          - /url: /en/news/topic/kospi-index
                        - link "Samsung" [ref=e500] [cursor=pointer]:
                          - /url: /en/news/topic/samsung
                        - link "Growth" [ref=e501] [cursor=pointer]:
                          - /url: /en/news/topic/rost
                      - generic [ref=e502]: Evgenia Sliv
                - generic [ref=e505]:
                  - link "Celestia Reached a Four-Month High, TIA Moved Above $0.48" [ref=e506] [cursor=pointer]:
                    - /url: /en/news/read/celestia-reached-four-month-high-tia-moved-above-048
                    - img "Celestia Reached a Four-Month High, TIA Moved Above $0.48" [ref=e508]
                  - generic [ref=e509]:
                    - generic [ref=e510]:
                      - link "Cryptocurrency" [ref=e511] [cursor=pointer]:
                        - /url: /en/news/crypto
                      - generic [ref=e514]: 2 hours ago
                    - link "Celestia Reached a Four-Month High, TIA Moved Above $0.48" [ref=e515] [cursor=pointer]:
                      - /url: /en/news/read/celestia-reached-four-month-high-tia-moved-above-048
                    - generic [ref=e516]:
                      - generic [ref=e517]:
                        - link "Crypto Projects" [ref=e518] [cursor=pointer]:
                          - /url: /en/news/topic/crypto-projects
                        - link "Staking" [ref=e519] [cursor=pointer]:
                          - /url: /en/news/topic/staking
                        - link "TIA" [ref=e520] [cursor=pointer]:
                          - /url: /en/news/topic/tia
                      - generic [ref=e521]: Evgenia Sliv
              - complementary [ref=e524]:
                - generic [ref=e525]:
                  - heading "Popular today" [level=3] [ref=e526]
                  - list [ref=e527]:
                    - listitem [ref=e528]:
                      - generic [ref=e529]:
                        - link "Early Miner Called 50 BTC Reward for $5.68 in Electricity Unprofitable" [ref=e530] [cursor=pointer]:
                          - /url: /en/news/read/ranniy-mayner-nazval-ubytochnym-voznagrazhdenie-v-50-btc-za-568-elektrichestva
                        - generic [ref=e531]:
                          - link "Cryptocurrency" [ref=e532] [cursor=pointer]:
                            - /url: /en/news/crypto
                          - time [ref=e535]: 09/08/2026
                    - listitem [ref=e536]:
                      - generic [ref=e537]:
                        - link "MicroStrategy Stock Recovers 60% From June Lows" [ref=e538] [cursor=pointer]:
                          - /url: /en/news/read/aktsii-microstrategy-vosstanovilis-na-60percent-s-iyunskih-minimumov
                        - generic [ref=e539]:
                          - link "Economics" [ref=e540] [cursor=pointer]:
                            - /url: /en/news/economics
                          - time [ref=e543]: 09/08/2026
                    - listitem [ref=e544]:
                      - generic [ref=e545]:
                        - link "A Pilot Project for the HUMO Stablecoin Launched in Uzbekistan" [ref=e546] [cursor=pointer]:
                          - /url: /en/news/read/pilot-project-humo-stablecoin-launched-uzbekistan-2
                        - generic [ref=e547]:
                          - link "Cryptocurrency" [ref=e548] [cursor=pointer]:
                            - /url: /en/news/crypto
                          - time [ref=e551]: 09/08/2026
                    - listitem [ref=e552]:
                      - generic [ref=e553]:
                        - 'link "BIPOLAR Memecoin Launches on Pump.fun: How the Launch Scheme Works and Why It''s Risky" [ref=e554] [cursor=pointer]':
                          - /url: /en/news/read/memkoin-bipolar-zapuskaetsya-na-pump-fun-kak-ustroena-shema-zapuska-i-pochemu
                        - generic [ref=e555]:
                          - link "Cryptocurrency" [ref=e556] [cursor=pointer]:
                            - /url: /en/news/crypto
                          - time [ref=e559]: 09/08/2026
                    - listitem [ref=e560]:
                      - generic [ref=e561]:
                        - link "Worldcoin Surges 13% Amid AI Interest" [ref=e562] [cursor=pointer]:
                          - /url: /en/news/read/worldcoin-vyros-na-13percent-na-fone-interesa-k-ii
                        - generic [ref=e563]:
                          - link "Cryptocurrency" [ref=e564] [cursor=pointer]:
                            - /url: /en/news/crypto
                          - time [ref=e567]: 09/08/2026
                - generic [ref=e568]:
                  - heading "Today’s highlights" [level=3] [ref=e569]
                  - paragraph [ref=e570]: Visa Stablecoin Settlements Exceed $20 Billion at Annual Rate, Ledger and Trezor Call for Responsible AI Vulnerability Disclosure, Players Create Game Cartridges for Steam from Old SSDs, CPMI and IOSCO Introduce Cyber Resilience Toolkit for Financial Market Infrastructures
          - link "Advertisement" [ref=e572] [cursor=pointer]:
            - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
            - img "Advertisement" [ref=e574]
          - generic [ref=e575]:
            - generic [ref=e577]:
              - heading "Partners & ratings" [level=2] [ref=e578]
              - paragraph [ref=e579]: Trusted trading platforms we recommend — conditions, ratings, and reviews.
            - generic [ref=e580]:
              - generic [ref=e581]:
                - generic [ref=e582]:
                  - generic [ref=e583]: Axi
                  - generic [ref=e585]: "9.5"
                - generic [ref=e618]:
                  - generic [ref=e619]:
                    - generic [ref=e620]: Min. deposit
                    - generic [ref=e621]: —
                  - generic [ref=e622]:
                    - generic [ref=e623]: Spread from
                    - generic [ref=e624]: —
                  - generic [ref=e625]:
                    - generic [ref=e626]: Max. leverage
                    - generic [ref=e627]: 1:1000
                - generic [ref=e628]:
                  - link "Open account" [ref=e629] [cursor=pointer]:
                    - /url: https://records.axiaffiliates.com/visit/?bta=43354&brand=axiapp
                  - link "Broker review" [ref=e630] [cursor=pointer]:
                    - /url: /en/ratings/brokers/axi
              - generic [ref=e631]:
                - generic [ref=e632]:
                  - generic [ref=e633]: Pepperstone
                  - generic [ref=e635]: "9.2"
                - generic [ref=e668]:
                  - generic [ref=e669]:
                    - generic [ref=e670]: Min. deposit
                    - generic [ref=e671]: —
                  - generic [ref=e672]:
                    - generic [ref=e673]: Spread from
                    - generic [ref=e674]: —
                  - generic [ref=e675]:
                    - generic [ref=e676]: Max. leverage
                    - generic [ref=e677]: 1:500
                - link "Broker review" [ref=e679] [cursor=pointer]:
                  - /url: /en/ratings/brokers/pepperstone
              - generic [ref=e680]:
                - generic [ref=e681]:
                  - generic [ref=e682]: IC Markets
                  - generic [ref=e684]: "9"
                - generic [ref=e717]:
                  - generic [ref=e718]:
                    - generic [ref=e719]: Min. deposit
                    - generic [ref=e720]: —
                  - generic [ref=e721]:
                    - generic [ref=e722]: Spread from
                    - generic [ref=e723]: —
                  - generic [ref=e724]:
                    - generic [ref=e725]: Max. leverage
                    - generic [ref=e726]: 1:1000
                - link "Broker review" [ref=e728] [cursor=pointer]:
                  - /url: /en/ratings/brokers/ic-markets
    - contentinfo [ref=e729]:
      - generic [ref=e731]:
        - generic [ref=e732]:
          - generic [ref=e733]: Information
          - generic [ref=e734]:
            - generic [ref=e735]: Unum Innovations FZCO
            - generic [ref=e736]: IFZA License No. 40871
            - link "info@theunum.io" [ref=e737] [cursor=pointer]:
              - /url: mailto:info@theunum.io
        - navigation [ref=e738]:
          - generic [ref=e739]: Contacts
          - list [ref=e740]:
            - listitem [ref=e741]:
              - link "About" [ref=e742] [cursor=pointer]:
                - /url: /en/about
            - listitem [ref=e743]:
              - button "Support" [ref=e744] [cursor=pointer]
            - listitem [ref=e745]:
              - link "Advertising on the platform" [ref=e746] [cursor=pointer]:
                - /url: /en/advertising
        - navigation [ref=e747]:
          - generic [ref=e748]: Sections
          - list [ref=e749]:
            - listitem [ref=e750]:
              - link "News" [ref=e751] [cursor=pointer]:
                - /url: /en/news
            - listitem [ref=e752]:
              - link "Quotes" [ref=e753] [cursor=pointer]:
                - /url: /en/quotes
            - listitem [ref=e754]:
              - link "Charts" [ref=e755] [cursor=pointer]:
                - /url: /en/charts
            - listitem [ref=e756]:
              - link "Tools" [ref=e757] [cursor=pointer]:
                - /url: /en/tools
            - listitem [ref=e758]:
              - link "Broker Ratings" [ref=e759] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - navigation [ref=e760]:
          - generic [ref=e761]: Legal information
          - list [ref=e762]:
            - listitem [ref=e763]:
              - link "Disclaimer" [ref=e764] [cursor=pointer]:
                - /url: /en/disclaimer
            - listitem [ref=e765]:
              - link "Terms of Use" [ref=e766] [cursor=pointer]:
                - /url: /en/terms-of-use
            - listitem [ref=e767]:
              - link "Privacy Policy" [ref=e768] [cursor=pointer]:
                - /url: /en/privacy-policy
            - listitem [ref=e769]:
              - link "Cookie Policy" [ref=e770] [cursor=pointer]:
                - /url: /en/cookie-policy
            - listitem [ref=e771]:
              - button "Cookie settings" [ref=e772] [cursor=pointer]
            - listitem [ref=e773]:
              - link "Personal Data Processing Policy" [ref=e774] [cursor=pointer]:
                - /url: /en/personal-data-policy
            - listitem [ref=e775]:
              - link "Public offer for advertising services" [ref=e776] [cursor=pointer]:
                - /url: /en/public-offer
      - generic [ref=e778]:
        - generic [ref=e779]:
          - text: Ⓒ 2026 UNUM. All Rights Reserved.
          - generic "site = package.json · api = GET /health/live" [ref=e780]: · v0.2.141 · api v0.0.45
        - generic [ref=e781]:
          - link "telegram" [ref=e782] [cursor=pointer]:
            - /url: https://t.me/unumeng
          - link "x" [ref=e785] [cursor=pointer]:
            - /url: https://x.com/unum_io
          - link "instagram" [ref=e788] [cursor=pointer]:
            - /url: https://www.instagram.com/theunum_io
          - link "tiktok" [ref=e791] [cursor=pointer]:
            - /url: https://www.tiktok.com/@theunum.io_eng
          - link "youtube" [ref=e794] [cursor=pointer]:
            - /url: https://www.youtube.com/@theunum.io_ENG
  - alert [ref=e797]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LOCALES, collect, attach } from './helpers';
  3  | 
  4  | /**
  5  |  * Базовая проверка: каждая локаль открывается, отдаёт заголовок и единственный H1,
  6  |  * не сыплет ошибками в консоль и не оставляет провалившихся запросов.
  7  |  */
  8  | for (const loc of LOCALES) {
  9  |   test(`смоук: /${loc} открывается без ошибок`, async ({ page }, testInfo) => {
  10 |     const c = collect(page);
  11 |     const res = await page.goto(`/${loc}`, { waitUntil: 'domcontentloaded' });
  12 | 
  13 |     expect(res?.status(), `HTTP-статус /${loc}`).toBeLessThan(400);
  14 |     await expect(page).toHaveTitle(/.+/);
  15 | 
  16 |     const h1 = page.locator('h1');
  17 |     await expect(h1.first(), `на /${loc} должен быть H1`).toBeVisible();
  18 |     expect(await h1.count(), `ровно один H1 на /${loc}`).toBe(1);
  19 | 
  20 |     await page.waitForLoadState('networkidle').catch(() => { /* фоновые сокеты могут не затихать */ });
  21 | 
  22 |     await attach(testInfo, 'console', c);
> 23 |     expect(c.errors, `ошибки консоли на /${loc}`).toEqual([]);
     |                                                   ^ Error: ошибки консоли на /en
  24 |     expect(c.failed, `провалившиеся запросы на /${loc}`).toEqual([]);
  25 |   });
  26 | }
  27 | 
  28 | test('корень отдаёт редирект на локаль по умолчанию', async ({ page }) => {
  29 |   const res = await page.goto('/', { waitUntil: 'domcontentloaded' });
  30 |   expect(res?.status()).toBeLessThan(400);
  31 |   expect(page.url(), 'корень должен уводить на префикс локали').toMatch(/\/[a-z]{2}(\/|$)/);
  32 | });
  33 | 
  34 | test('несуществующая страница отдаёт 404, а не мягкую заглушку', async ({ page }) => {
  35 |   const res = await page.goto('/en/definitely-not-a-real-page-4f2a9c', { waitUntil: 'domcontentloaded' });
  36 |   expect(res?.status(), 'битый URL обязан отдавать 404 кодом, а не 200 с текстом «не найдено»').toBe(404);
  37 | });
  38 | 
```