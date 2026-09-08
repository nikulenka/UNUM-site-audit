# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: generic/smoke.spec.ts >> смоук: /ar/charts открывается без ошибок
- Location: tests/generic/smoke.spec.ts:13:3

# Error details

```
Error: ошибки консоли на /ar/charts

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "Failed to load resource: the server responded with a status of 403 ()",
+   "2026-09-08T11:33:41.172Z:Fetch:/support/support-portal-problems/?language=en. Status 403",
+   "Failed to load resource: net::ERR_CERT_AUTHORITY_INVALID",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - dialog [ref=f1e2]:
    - generic [ref=f1e4]:
      - paragraph [ref=f1e6]:
        - text: We use cookies for analytics and advertising personalisation. You can accept or reject optional cookies. Details are in our
        - link "Cookie Policy" [ref=f1e7] [cursor=pointer]:
          - /url: /en/cookie-policy
      - generic [ref=f1e8]:
        - button "Accept" [ref=f1e9] [cursor=pointer]
        - button "Reject" [ref=f1e10] [cursor=pointer]
  - generic [ref=f1e11]:
    - banner [ref=f1e12]:
      - generic [ref=f1e14]:
        - link "UNUM" [ref=f1e15] [cursor=pointer]:
          - /url: /en
          - img "UNUM" [ref=f1e16]
        - navigation "Main" [ref=f1e19]:
          - list [ref=f1e20]:
            - listitem [ref=f1e21]:
              - link "News" [ref=f1e22] [cursor=pointer]:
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
            - listitem [ref=f1e23]:
              - link "Markets" [ref=f1e24] [cursor=pointer]:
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
            - listitem [ref=f1e25]:
              - link "Charts" [ref=f1e26] [cursor=pointer]:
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
            - listitem [ref=f1e27]:
              - link "Tools" [ref=f1e28] [cursor=pointer]:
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
            - listitem [ref=f1e29]:
              - link "Broker ratings" [ref=f1e30] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - generic [ref=f1e31]:
          - button "Search" [ref=f1e32] [cursor=pointer]
          - generic [ref=f1e36]:
            - button "Switch to light theme" [ref=f1e37] [cursor=pointer]
            - button "en" [ref=f1e48] [cursor=pointer]
    - generic [ref=f1e49]:
      - img "Advertisement" [ref=f1e50]
      - link "Advertisement" [ref=f1e51] [cursor=pointer]:
        - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
    - main:
      - generic [ref=f1e55]:
        - generic [ref=f1e56]:
          - navigation "breadcrumb" [ref=f1e57]:
            - list [ref=f1e58]:
              - listitem [ref=f1e59]:
                - link "Home" [ref=f1e60] [cursor=pointer]:
                  - /url: /en
              - listitem [ref=f1e61]:
                - generic [ref=f1e62]: /
                - link "Charts" [ref=f1e63] [cursor=pointer]:
                  - /url: /en/charts
              - listitem [ref=f1e64]:
                - generic [ref=f1e65]: /
                - link "Cryptocurrency Charts" [disabled] [ref=f1e66]
          - generic [ref=f1e67]:
            - heading "Cryptocurrency Charts" [level=1] [ref=f1e68]
            - paragraph [ref=f1e69]: Interactive crypto charts for technical analysis and market timing.
        - generic [ref=f1e70]:
          - tablist "Charts tabs" [ref=f1e73]:
            - tab "Crypto" [selected] [ref=f1e74] [cursor=pointer]
            - tab "Stocks" [ref=f1e75] [cursor=pointer]
            - tab "Indices" [ref=f1e76] [cursor=pointer]
            - tab "Currency" [ref=f1e77] [cursor=pointer]
          - generic [ref=f1e78]:
            - generic [ref=f1e79]:
              - generic [ref=f1e80]:
                - iframe [ref=f1e83]:
                  - generic [ref=f2e2]:
                    - toolbar [ref=f2e6]:
                      - generic [ref=f2e10]:
                        - generic [ref=f2e11]:
                          - button "Symbol search" [ref=f2e12]:
                            - generic [ref=f2e16]: BTCUSDT
                          - button "Compare symbols" [ref=f2e17]
                        - generic [ref=f2e25]:
                          - radiogroup [ref=f2e26]:
                            - radio "1 minute" [ref=f2e27]:
                              - generic [ref=f2e28]: 1m
                            - radio "30 minutes" [ref=f2e30]:
                              - generic [ref=f2e31]: 30m
                            - radio "1 hour" [ref=f2e33]:
                              - generic [ref=f2e34]: 1h
                            - radio "1 day" [checked] [ref=f2e36]:
                              - generic [ref=f2e37]: D
                          - button "Chart interval" [ref=f2e39]
                        - generic [ref=f2e48]:
                          - radiogroup [ref=f2e49]:
                            - radio "Bars" [ref=f2e50]
                            - radio "Candles" [checked] [ref=f2e54]
                            - radio "Area" [ref=f2e61]
                          - button "Bar's style" [ref=f2e65]
                        - button "Indicators, metrics, and strategies" [ref=f2e75]:
                          - generic [ref=f2e80]: Indicators
                        - button "Take a snapshot" [ref=f2e83]
                    - 'region "Chart #1" [ref=f2e92]':
                      - generic [ref=f2e96]:
                        - generic:
                          - generic:
                            - toolbar:
                              - generic:
                                - generic [ref=f2e97]:
                                  - generic "Change symbol" [ref=f2e98]:
                                    - generic [ref=f2e99]: B
                                    - button "Change symbol" [ref=f2e103]: Bitcoin / TetherUS
                                  - generic "Change interval" [ref=f2e104]:
                                    - text: ·
                                    - button "Change interval" [ref=f2e105]: 1D
                                  - generic [ref=f2e106]:
                                    - text: ·
                                    - generic [ref=f2e107]: Binance
                                - generic:
                                  - generic:
                                    - button "More"
                                - button "Market open" [ref=f2e109]
                              - generic [ref=f2e114]:
                                - generic [ref=f2e115]:
                                  - generic [ref=f2e116]: O
                                  - generic [ref=f2e117]: 79,112.00
                                - generic [ref=f2e118]:
                                  - generic [ref=f2e119]: H
                                  - generic [ref=f2e120]: 79,485.00
                                - generic [ref=f2e121]:
                                  - generic [ref=f2e122]: L
                                  - generic [ref=f2e123]: 78,179.98
                                - generic [ref=f2e124]:
                                  - generic [ref=f2e125]: C
                                  - generic [ref=f2e126]: 78,476.00
                                - generic [ref=f2e127]: −636.01 (−0.80%)
                          - generic:
                            - button "Hide indicator legend" [ref=f2e129]
                            - generic:
                              - toolbar:
                                - generic:
                                  - generic "Volume · BTC" [ref=f2e134]: Vol · BTC
                                  - generic:
                                    - generic:
                                      - button "Hide"
                                      - button "Settings"
                                      - button "Remove"
                                      - button "More"
                                - generic "Volume" [ref=f2e139]: 11.45 K
                        - generic "Chart for BINANCE:BTCUSDT, 1 day" [ref=f2e141]
                - link "Data by TradingView" [ref=f1e85] [cursor=pointer]:
                  - /url: https://www.tradingview.com
              - complementary [ref=f1e86]:
                - generic [ref=f1e87]:
                  - img "Axi" [ref=f1e88]
                  - generic [ref=f1e89]:
                    - generic [ref=f1e90]: Ready to open a trade?
                    - generic [ref=f1e91]: "Axi is an international forex and CFD broker for active traders: low spreads, quick start."
                  - generic [ref=f1e92]:
                    - link "Buy" [ref=f1e93] [cursor=pointer]:
                      - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                    - link "Sell" [ref=f1e94] [cursor=pointer]:
                      - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                - paragraph [ref=f1e98]: Advertisement. CFD trading involves a high risk of losing capital. 74–89% of retail accounts lose money. Assess the risks before you start trading.
              - generic [ref=f1e99]:
                - generic [ref=f1e100]:
                  - heading "Markets" [level=2] [ref=f1e101]
                  - generic [ref=f1e102]:
                    - button "All" [pressed] [ref=f1e103] [cursor=pointer]
                    - button "Layer 1" [ref=f1e104] [cursor=pointer]
                    - button "DeFi" [ref=f1e105] [cursor=pointer]
                    - button "Solana" [ref=f1e106] [cursor=pointer]
                    - button "Meme" [ref=f1e107] [cursor=pointer]
                    - button "Stablecoins" [ref=f1e108] [cursor=pointer]
                  - table [ref=f1e113]:
                    - rowgroup [ref=f1e114]:
                      - row [ref=f1e115]:
                        - columnheader "Name" [ref=f1e116]
                        - columnheader "Last Price" [ref=f1e117]
                        - columnheader "Max Price" [ref=f1e118]
                        - columnheader "Min Price" [ref=f1e119]
                        - columnheader "Change %" [ref=f1e120]
                        - columnheader "Last Updated" [ref=f1e121]
                        - columnheader "Actions (Sponsored)" [ref=f1e122]
                    - rowgroup [ref=f1e123]:
                      - row [ref=f1e124] [cursor=pointer]:
                        - cell [ref=f1e125]:
                          - link "1 Bitcoin Bitcoin" [ref=f1e126]:
                            - /url: /en/coin/bitcoin
                            - generic [ref=f1e127]: "1"
                            - img "Bitcoin" [ref=f1e128]
                            - generic [ref=f1e129]: Bitcoin
                        - cell "78 592,00" [ref=f1e130]
                        - cell "79 625,00" [ref=f1e131]
                        - cell "78 193,00" [ref=f1e132]
                        - cell "-0,96 %" [ref=f1e133]
                        - cell "10:57:30 UTC" [ref=f1e134]
                        - cell [ref=f1e135]:
                          - link "Trade on Axi" [ref=f1e138]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e139] [cursor=pointer]:
                        - cell [ref=f1e140]:
                          - link "2 Ethereum Ethereum" [ref=f1e141]:
                            - /url: /en/coin/ethereum
                            - generic [ref=f1e142]: "2"
                            - img "Ethereum" [ref=f1e143]
                            - generic [ref=f1e144]: Ethereum
                        - cell "2 482,05" [ref=f1e145]
                        - cell "2 510,03" [ref=f1e146]
                        - cell "2 463,89" [ref=f1e147]
                        - cell "-0,27 %" [ref=f1e148]
                        - cell "10:57:30 UTC" [ref=f1e149]
                        - cell [ref=f1e150]:
                          - link "Trade on Axi" [ref=f1e153]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e154] [cursor=pointer]:
                        - cell [ref=f1e155]:
                          - link "3 Tether Tether" [ref=f1e156]:
                            - /url: /en/coin/tether
                            - generic [ref=f1e157]: "3"
                            - img "Tether" [ref=f1e158]
                            - generic [ref=f1e159]: Tether
                        - cell "0,9996" [ref=f1e160]
                        - cell "1,00" [ref=f1e161]
                        - cell "0,9996" [ref=f1e162]
                        - cell "-0,03 %" [ref=f1e163]
                        - cell "10:57:30 UTC" [ref=f1e164]
                        - cell [ref=f1e165]:
                          - link "Trade on Axi" [ref=f1e168]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e169] [cursor=pointer]:
                        - cell [ref=f1e170]:
                          - link "4 BNB BNB" [ref=f1e171]:
                            - /url: /en/coin/binancecoin
                            - generic [ref=f1e172]: "4"
                            - img "BNB" [ref=f1e173]
                            - generic [ref=f1e174]: BNB
                        - cell "756,52" [ref=f1e175]
                        - cell "760,33" [ref=f1e176]
                        - cell "734,68" [ref=f1e177]
                        - cell "+1,75 %" [ref=f1e178]
                        - cell "10:57:30 UTC" [ref=f1e179]
                        - cell [ref=f1e180]:
                          - link "Trade on Axi" [ref=f1e183]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e184] [cursor=pointer]:
                        - cell [ref=f1e185]:
                          - link "5 XRP XRP" [ref=f1e186]:
                            - /url: /en/coin/ripple
                            - generic [ref=f1e187]: "5"
                            - img "XRP" [ref=f1e188]
                            - generic [ref=f1e189]: XRP
                        - cell "1,40" [ref=f1e190]
                        - cell "1,41" [ref=f1e191]
                        - cell "1,38" [ref=f1e192]
                        - cell "-0,07 %" [ref=f1e193]
                        - cell "10:57:30 UTC" [ref=f1e194]
                        - cell [ref=f1e195]:
                          - link "Trade on Axi" [ref=f1e198]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e199] [cursor=pointer]:
                        - cell [ref=f1e200]:
                          - link "6 USDC USDC" [ref=f1e201]:
                            - /url: /en/coin/usd-coin
                            - generic [ref=f1e202]: "6"
                            - img "USDC" [ref=f1e203]
                            - generic [ref=f1e204]: USDC
                        - cell "0,9998" [ref=f1e205]
                        - cell "1,00" [ref=f1e206]
                        - cell "0,9997" [ref=f1e207]
                        - cell "-0,01 %" [ref=f1e208]
                        - cell "10:57:30 UTC" [ref=f1e209]
                        - cell [ref=f1e210]:
                          - link "Trade on Axi" [ref=f1e213]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e214] [cursor=pointer]:
                        - cell [ref=f1e215]:
                          - link "7 Solana Solana" [ref=f1e216]:
                            - /url: /en/coin/solana
                            - generic [ref=f1e217]: "7"
                            - img "Solana" [ref=f1e218]
                            - generic [ref=f1e219]: Solana
                        - cell "103,37" [ref=f1e220]
                        - cell "105,80" [ref=f1e221]
                        - cell "102,49" [ref=f1e222]
                        - cell "-1,55 %" [ref=f1e223]
                        - cell "10:57:30 UTC" [ref=f1e224]
                        - cell [ref=f1e225]:
                          - link "Trade on Axi" [ref=f1e228]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e229] [cursor=pointer]:
                        - cell [ref=f1e230]:
                          - link "8 TRON TRON" [ref=f1e231]:
                            - /url: /en/coin/tron
                            - generic [ref=f1e232]: "8"
                            - img "TRON" [ref=f1e233]
                            - generic [ref=f1e234]: TRON
                        - cell "0,3378" [ref=f1e235]
                        - cell "0,3389" [ref=f1e236]
                        - cell "0,3338" [ref=f1e237]
                        - cell "+0,28 %" [ref=f1e238]
                        - cell "10:57:30 UTC" [ref=f1e239]
                        - cell [ref=f1e240]:
                          - link "Trade on Axi" [ref=f1e243]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e244] [cursor=pointer]:
                        - cell [ref=f1e245]:
                          - link "9 Figure Heloc Figure Heloc" [ref=f1e246]:
                            - /url: /en/coin/figure-heloc
                            - generic [ref=f1e247]: "9"
                            - img "Figure Heloc" [ref=f1e248]
                            - generic [ref=f1e249]: Figure Heloc
                        - cell "1,06" [ref=f1e250]
                        - cell "0.00" [ref=f1e251]
                        - cell "0.00" [ref=f1e252]
                        - cell "0,00 %" [ref=f1e253]
                        - cell "05.09.2026" [ref=f1e254]
                        - cell [ref=f1e255]:
                          - link "Trade on Axi" [ref=f1e258]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                      - row [ref=f1e259] [cursor=pointer]:
                        - cell [ref=f1e260]:
                          - link "9 Zcash Zcash" [ref=f1e261]:
                            - /url: /en/coin/zcash
                            - generic [ref=f1e262]: "9"
                            - img "Zcash" [ref=f1e263]
                            - generic [ref=f1e264]: Zcash
                        - cell "1 148,11" [ref=f1e265]
                        - cell "1 207,00" [ref=f1e266]
                        - cell "1 115,46" [ref=f1e267]
                        - cell "-4,69 %" [ref=f1e268]
                        - cell "10:57:30 UTC" [ref=f1e269]
                        - cell [ref=f1e270]:
                          - link "Trade on Axi" [ref=f1e273]:
                            - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
                  - link "View all" [ref=f1e275] [cursor=pointer]:
                    - /url: /en/quotes/crypto
                - alert [ref=f1e276]:
                  - paragraph [ref=f1e282]:
                    - text: "\"Trade on Axi\" buttons are affiliate links. UNUM may receive compensation if you open an account or trade with Axi via our link. Quotes are displayed for informational purposes only and do not constitute an offer to buy or sell. All instruments on this page — cryptocurrencies, stocks, indices, and commodities — are traded via Axi as CFDs (Contracts for Difference). You do not acquire real assets — you speculate on price movements. Trading CFDs is not the same as buying a share, cryptocurrency, or index position. 72.4% of retail investor accounts lose money when trading CFDs with Axi. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Not financial advice. See:"
                    - link "Advertising & Partnerships Policy" [ref=f1e283] [cursor=pointer]:
                      - /url: /en/public-offer
                    - text: ·
                    - link "Disclaimer" [ref=f1e284] [cursor=pointer]:
                      - /url: /en/disclaimer
            - complementary [ref=f1e285]:
              - generic [ref=f1e286]:
                - generic [ref=f1e287]:
                  - link [ref=f1e288] [cursor=pointer]:
                    - /url: /en/news
                    - heading "Latest" [level=3] [ref=f1e289]
                  - link "See more" [ref=f1e290] [cursor=pointer]:
                    - /url: /en/news
                - generic [ref=f1e293]:
                  - generic [ref=f1e295]:
                    - generic [ref=f1e296]:
                      - link "Cryptocurrency" [ref=f1e297] [cursor=pointer]:
                        - /url: /en/news/crypto
                      - generic [ref=f1e298]: 09/08/2026
                    - link [ref=f1e299] [cursor=pointer]:
                      - /url: /en/news/read/ledger-i-trezor-prizyvayut-k-otvetstvennosti-v-raskrytii-uyazvimostey-ii
                      - heading "Ledger and Trezor Call for Responsible AI Vulnerability Disclosure" [level=3] [ref=f1e300]
                  - generic [ref=f1e302]:
                    - generic [ref=f1e303]:
                      - link "Technology" [ref=f1e304] [cursor=pointer]:
                        - /url: /en/news/technology
                      - generic [ref=f1e305]: 09/08/2026
                    - link [ref=f1e306] [cursor=pointer]:
                      - /url: /en/news/read/players-create-game-cartridges-steam-from-old-ssds
                      - heading "Players Create Game Cartridges for Steam from Old SSDs" [level=3] [ref=f1e307]
                  - generic [ref=f1e309]:
                    - generic [ref=f1e310]:
                      - link "Finance" [ref=f1e311] [cursor=pointer]:
                        - /url: /en/news/finance
                      - generic [ref=f1e312]: 09/08/2026
                    - link [ref=f1e313] [cursor=pointer]:
                      - /url: /en/news/read/cpmi-i-iosco-predstavili-instrument-dlya-povysheniya-kiberustoychivosti
                      - heading "CPMI and IOSCO Introduce Cyber Resilience Toolkit for Financial Market Infrastructures" [level=3] [ref=f1e314]
                  - generic [ref=f1e316]:
                    - generic [ref=f1e317]:
                      - link "Cryptocurrency" [ref=f1e318] [cursor=pointer]:
                        - /url: /en/news/crypto
                      - generic [ref=f1e319]: 09/08/2026
                    - link [ref=f1e320] [cursor=pointer]:
                      - /url: /en/news/read/universitet-kanzasa-razmestil-logotip-xrp-na-forme-sportsmenov
                      - heading "University of Kansas Places XRP Logo on Athletes' Uniforms" [level=3] [ref=f1e321]
                  - generic [ref=f1e323]:
                    - generic [ref=f1e324]:
                      - link "Finance" [ref=f1e325] [cursor=pointer]:
                        - /url: /en/news/finance
                      - generic [ref=f1e326]: 09/08/2026
                    - link [ref=f1e327] [cursor=pointer]:
                      - /url: /en/news/read/securitize-rasshirila-podderzhku-zaloga-blackrock-buidl-u-kripto-brokerov
                      - heading "Securitize Expands BlackRock BUIDL Collateral Support Among Crypto Brokers" [level=3] [ref=f1e328]
                  - generic [ref=f1e330]:
                    - generic [ref=f1e331]:
                      - link "Technology" [ref=f1e332] [cursor=pointer]:
                        - /url: /en/news/technology
                      - generic [ref=f1e333]: 09/08/2026
                    - link [ref=f1e334] [cursor=pointer]:
                      - /url: /en/news/read/armeniya-zapustila-ii-tsentr-firebird-s-6-tysyachami-chipov-nvidia-za-500-mln
                      - heading "Armenia Launches Firebird AI Center with 6,000 Nvidia Chips for $500 Million" [level=3] [ref=f1e335]
    - contentinfo [ref=f1e336]:
      - generic [ref=f1e338]:
        - generic [ref=f1e339]:
          - generic [ref=f1e340]: Information
          - generic [ref=f1e341]:
            - generic [ref=f1e342]: Unum Innovations FZCO
            - generic [ref=f1e343]: IFZA License No. 40871
            - link "info@theunum.io" [ref=f1e344] [cursor=pointer]:
              - /url: mailto:info@theunum.io
        - navigation [ref=f1e345]:
          - generic [ref=f1e346]: Contacts
          - list [ref=f1e347]:
            - listitem [ref=f1e348]:
              - link "About" [ref=f1e349] [cursor=pointer]:
                - /url: /en/about
            - listitem [ref=f1e350]:
              - button "Support" [ref=f1e351] [cursor=pointer]
            - listitem [ref=f1e352]:
              - link "Advertising on the platform" [ref=f1e353] [cursor=pointer]:
                - /url: /en/advertising
        - navigation [ref=f1e354]:
          - generic [ref=f1e355]: Sections
          - list [ref=f1e356]:
            - listitem [ref=f1e357]:
              - link "News" [ref=f1e358] [cursor=pointer]:
                - /url: /en/news
            - listitem [ref=f1e359]:
              - link "Quotes" [ref=f1e360] [cursor=pointer]:
                - /url: /en/quotes
            - listitem [ref=f1e361]:
              - link "Charts" [ref=f1e362] [cursor=pointer]:
                - /url: /en/charts
            - listitem [ref=f1e363]:
              - link "Tools" [ref=f1e364] [cursor=pointer]:
                - /url: /en/tools
            - listitem [ref=f1e365]:
              - link "Broker Ratings" [ref=f1e366] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - navigation [ref=f1e367]:
          - generic [ref=f1e368]: Legal information
          - list [ref=f1e369]:
            - listitem [ref=f1e370]:
              - link "Disclaimer" [ref=f1e371] [cursor=pointer]:
                - /url: /en/disclaimer
            - listitem [ref=f1e372]:
              - link "Terms of Use" [ref=f1e373] [cursor=pointer]:
                - /url: /en/terms-of-use
            - listitem [ref=f1e374]:
              - link "Privacy Policy" [ref=f1e375] [cursor=pointer]:
                - /url: /en/privacy-policy
            - listitem [ref=f1e376]:
              - link "Cookie Policy" [ref=f1e377] [cursor=pointer]:
                - /url: /en/cookie-policy
            - listitem [ref=f1e378]:
              - button "Cookie settings" [ref=f1e379] [cursor=pointer]
            - listitem [ref=f1e380]:
              - link "Personal Data Processing Policy" [ref=f1e381] [cursor=pointer]:
                - /url: /en/personal-data-policy
            - listitem [ref=f1e382]:
              - link "Public offer for advertising services" [ref=f1e383] [cursor=pointer]:
                - /url: /en/public-offer
      - generic [ref=f1e385]:
        - generic [ref=f1e386]:
          - text: Ⓒ 2026 UNUM. All Rights Reserved.
          - generic "site = package.json · api = GET /health/live" [ref=f1e387]: · v0.2.141 · api v0.0.45
        - generic [ref=f1e388]:
          - link "telegram" [ref=f1e389] [cursor=pointer]:
            - /url: https://t.me/unumeng
          - link "x" [ref=f1e392] [cursor=pointer]:
            - /url: https://x.com/unum_io
          - link "instagram" [ref=f1e395] [cursor=pointer]:
            - /url: https://www.instagram.com/theunum_io
          - link "tiktok" [ref=f1e398] [cursor=pointer]:
            - /url: https://www.tiktok.com/@theunum.io_eng
          - link "youtube" [ref=f1e401] [cursor=pointer]:
            - /url: https://www.youtube.com/@theunum.io_ENG
  - alert [ref=f1e404]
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
     |                                                  ^ Error: ошибки консоли на /ar/charts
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