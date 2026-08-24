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
      - generic [ref=e10]:
        - button "Search" [ref=e11] [cursor=pointer]
        - button "Open menu" [ref=e15] [cursor=pointer]
    - button [disabled] [ref=e20]: en
  - main [ref=e21]:
    - generic [ref=e22]:
      - heading "UNUM" [level=1] [ref=e23]
      - generic [ref=e26]:
        - article [ref=e27]:
          - link [ref=e28] [cursor=pointer]:
            - /url: /en/news/read/ai-agents-consume-5-times-more-tokens-than-humans
          - generic:
            - generic:
              - link "AI" [ref=e29] [cursor=pointer]:
                - /url: /en/news/ai
              - time: 40 minutes ago
            - generic:
              - link "AI agents consume 5 times more tokens than humans" [ref=e30] [cursor=pointer]:
                - /url: /en/news/read/ai-agents-consume-5-times-more-tokens-than-humans
              - paragraph: AI agents use nearly 5 times more tokens than humans, and their consumption has grown approximately 14 times since February 2026.
            - generic [ref=e31]:
              - link "OpenAI" [ref=e32] [cursor=pointer]:
                - /url: /en/news/topic/openai
              - link "Token" [ref=e33] [cursor=pointer]:
                - /url: /en/news/topic/token
              - link "razvitie" [ref=e34] [cursor=pointer]:
                - /url: /en/news/topic/razvitie
        - generic [ref=e35]:
          - article [ref=e36]:
            - link [ref=e37] [cursor=pointer]:
              - /url: /en/news/read/corporate-clients-increasingly-choose-budget-ai-models-over-flagship-solutions
            - generic:
              - generic:
                - link "AI" [ref=e38] [cursor=pointer]:
                  - /url: /en/news/ai
                - time: 08/24/2026
              - link "Corporate clients increasingly choose budget AI models over flagship solutions" [ref=e39] [cursor=pointer]:
                - /url: /en/news/read/corporate-clients-increasingly-choose-budget-ai-models-over-flagship-solutions
              - generic [ref=e40]:
                - link "claude" [ref=e41] [cursor=pointer]:
                  - /url: /en/news/topic/claude
                - link "neyroset" [ref=e42] [cursor=pointer]:
                  - /url: /en/news/topic/neyroset
                - link "Anthropic" [ref=e43] [cursor=pointer]:
                  - /url: /en/news/topic/anthropic
          - article [ref=e44]:
            - link [ref=e45] [cursor=pointer]:
              - /url: /en/news/read/nvidia-invests-6-billion-startup-poolside-create-open-ai-model
            - generic:
              - generic:
                - link "Finance" [ref=e46] [cursor=pointer]:
                  - /url: /en/news/finance
                - time: 08/24/2026
              - link "Nvidia invests $6 billion in startup Poolside to create an open AI model" [ref=e47] [cursor=pointer]:
                - /url: /en/news/read/nvidia-invests-6-billion-startup-poolside-create-open-ai-model
              - generic [ref=e48]:
                - link "Startup" [ref=e49] [cursor=pointer]:
                  - /url: /en/news/topic/startup
                - link "DeepSeek" [ref=e50] [cursor=pointer]:
                  - /url: /en/news/topic/deepseek
                - link "LLM" [ref=e51] [cursor=pointer]:
                  - /url: /en/news/topic/llm
          - article [ref=e52]:
            - link [ref=e53] [cursor=pointer]:
              - /url: /en/news/read/chinese-video-service-bilibili-begins-international-expansion-opens-offices-6
            - generic:
              - generic:
                - link "Technology" [ref=e54] [cursor=pointer]:
                  - /url: /en/news/technology
                - time: 08/24/2026
              - link "Chinese video service Bilibili begins international expansion and opens offices in 6 cities" [ref=e55] [cursor=pointer]:
                - /url: /en/news/read/chinese-video-service-bilibili-begins-international-expansion-opens-offices-6
              - generic [ref=e56]:
                - link "Innovation" [ref=e57] [cursor=pointer]:
                  - /url: /en/news/topic/innovation
                - link "platforma" [ref=e58] [cursor=pointer]:
                  - /url: /en/news/topic/platforma
                - link "China" [ref=e59] [cursor=pointer]:
                  - /url: /en/news/topic/china
      - generic [ref=e60]:
        - generic [ref=e61]:
          - generic [ref=e62]:
            - generic [ref=e63]:
              - heading "Markets now" [level=2] [ref=e64]
              - paragraph [ref=e65]: Live prices across crypto, currency, equities, and indices.
            - tablist "Markets now" [ref=e66]:
              - tab "Crypto" [selected] [ref=e67] [cursor=pointer]
              - tab "Currency" [ref=e68] [cursor=pointer]
              - tab "Stocks" [ref=e69] [cursor=pointer]
              - tab "Indices" [ref=e70] [cursor=pointer]
          - generic [ref=e71]:
            - generic [ref=e72]:
              - link "Bitcoin / BTC +0,71 % 77 006,00" [ref=e73] [cursor=pointer]:
                - /url: /en/coin/bitcoin
                - generic [ref=e74]:
                  - generic [ref=e75]: Bitcoin / BTC
                  - generic [ref=e76]: +0,71 %
                - generic [ref=e77]: 77 006,00
              - link "Trade on Axi" [ref=e84] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e85]:
              - link "Ethereum / ETH +1,73 % 2 453,30" [ref=e86] [cursor=pointer]:
                - /url: /en/coin/ethereum
                - generic [ref=e87]:
                  - generic [ref=e88]: Ethereum / ETH
                  - generic [ref=e89]: +1,73 %
                - generic [ref=e90]: 2 453,30
              - link "Trade on Axi" [ref=e97] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e98]:
              - link "Tether / USDT -0,01 % 0,9998" [ref=e99] [cursor=pointer]:
                - /url: /en/coin/tether
                - generic [ref=e100]:
                  - generic [ref=e101]: Tether / USDT
                  - generic [ref=e102]: "-0,01 %"
                - generic [ref=e103]: 0,9998
              - link "Trade on Axi" [ref=e110] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e111]:
              - link "Solana / SOL +0,76 % 93,84" [ref=e112] [cursor=pointer]:
                - /url: /en/coin/solana
                - generic [ref=e113]:
                  - generic [ref=e114]: Solana / SOL
                  - generic [ref=e115]: +0,76 %
                - generic [ref=e116]: 93,84
              - link "Trade on Axi" [ref=e123] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e124]:
              - link "BNB / BNB +0,98 % 695,55" [ref=e125] [cursor=pointer]:
                - /url: /en/coin/binancecoin
                - generic [ref=e126]:
                  - generic [ref=e127]: BNB / BNB
                  - generic [ref=e128]: +0,98 %
                - generic [ref=e129]: 695,55
              - link "Trade on Axi" [ref=e136] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e137]:
              - link "TRON / TRX +0,13 % 0,3433" [ref=e138] [cursor=pointer]:
                - /url: /en/coin/tron
                - generic [ref=e139]:
                  - generic [ref=e140]: TRON / TRX
                  - generic [ref=e141]: +0,13 %
                - generic [ref=e142]: 0,3433
              - link "Trade on Axi" [ref=e149] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
          - alert [ref=e150]:
            - generic [ref=e154]:
              - paragraph [ref=e156]:
                - text: "\"Trade on Axi\" buttons are affiliate links. UNUM may receive compensation if you open an account or trade with Axi via our link. Quotes are displayed for informational purposes only and do not constitute an offer to buy or sell. All instruments on this page — cryptocurrencies, stocks, indices, and commodities — are traded via Axi as CFDs (Contracts for Difference). You do not acquire real assets — you speculate on price movements. Trading CFDs is not the same as buying a share, cryptocurrency, or index position. 72.4% of retail investor accounts lose money when trading CFDs with Axi. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Not financial advice. See:"
                - link "Advertising & Partnerships Policy" [ref=e157] [cursor=pointer]:
                  - /url: /en/public-offer
                - text: ·
                - link "Disclaimer" [ref=e158] [cursor=pointer]:
                  - /url: /en/disclaimer
              - button "Read more" [ref=e159] [cursor=pointer]
        - generic [ref=e161]:
          - generic [ref=e162]:
            - heading "Economic calendar" [level=2] [ref=e163]
            - link "Full calendar" [ref=e164] [cursor=pointer]:
              - /url: /en/tools/economic-calendar
          - generic [ref=e169]:
            - generic [ref=e170]:
              - generic [ref=e171]: Monday, August 24th, 2026
              - 'link "12:00 impact 3 of 3 FOMC 2026-08-20 Act: -For: -Prev: 3.75" [ref=e173] [cursor=pointer]':
                - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                - generic [ref=e175]:
                  - generic [ref=e176]:
                    - generic [ref=e177]:
                      - generic [ref=e178]: 12:00
                      - generic [ref=e179]: 🇺🇸
                    - generic "impact 3 of 3" [ref=e181]
                  - generic [ref=e200]:
                    - heading "FOMC" [level=4] [ref=e201]
                    - paragraph [ref=e202]: 2026-08-20
                    - generic [ref=e203]:
                      - generic [ref=e204]: "Act: -"
                      - generic [ref=e205]: "For: -"
                      - generic [ref=e206]: "Prev: 3.75"
            - generic [ref=e207]:
              - generic [ref=e208]: Tuesday, August 25th, 2026
              - generic [ref=e209]:
                - 'link "12:00 impact 3 of 3 FOMC 2026-08-20 Act: -For: -Prev: 3.75" [ref=e210] [cursor=pointer]':
                  - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                  - generic [ref=e212]:
                    - generic [ref=e213]:
                      - generic [ref=e214]:
                        - generic [ref=e215]: 12:00
                        - generic [ref=e216]: 🇺🇸
                      - generic "impact 3 of 3" [ref=e218]
                    - generic [ref=e237]:
                      - heading "FOMC" [level=4] [ref=e238]
                      - paragraph [ref=e239]: 2026-08-20
                      - generic [ref=e240]:
                        - generic [ref=e241]: "Act: -"
                        - generic [ref=e242]: "For: -"
                        - generic [ref=e243]: "Prev: 3.75"
                - 'link "12:00 impact 2 of 3 New Home Sales 2026-06-01 Act: -For: -Prev: 628.00" [ref=e244] [cursor=pointer]':
                  - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                  - generic [ref=e246]:
                    - generic [ref=e247]:
                      - generic [ref=e248]:
                        - generic [ref=e249]: 12:00
                        - generic [ref=e250]: 🇺🇸
                      - generic "impact 2 of 3" [ref=e252]
                    - generic [ref=e268]:
                      - heading "New Home Sales" [level=4] [ref=e269]
                      - paragraph [ref=e270]: 2026-06-01
                      - generic [ref=e271]:
                        - generic [ref=e272]: "Act: -"
                        - generic [ref=e273]: "For: -"
                        - generic [ref=e274]: "Prev: 628.00"
            - generic [ref=e275]:
              - generic [ref=e276]: Wednesday, August 26th, 2026
              - generic [ref=e277]:
                - 'link "12:00 impact 3 of 3 FOMC 2026-08-20 Act: -For: -Prev: 3.75" [ref=e278] [cursor=pointer]':
                  - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                  - generic [ref=e280]:
                    - generic [ref=e281]:
                      - generic [ref=e282]:
                        - generic [ref=e283]: 12:00
                        - generic [ref=e284]: 🇺🇸
                      - generic "impact 3 of 3" [ref=e286]
                    - generic [ref=e305]:
                      - heading "FOMC" [level=4] [ref=e306]
                      - paragraph [ref=e307]: 2026-08-20
                      - generic [ref=e308]:
                        - generic [ref=e309]: "Act: -"
                        - generic [ref=e310]: "For: -"
                        - generic [ref=e311]: "Prev: 3.75"
                - 'link "12:30 impact 1 of 3 Durable Goods Orders 2026-07-31 Act: -For: 335163.86Prev: 335418.00Change 0.00%" [ref=e312] [cursor=pointer]':
                  - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                  - generic [ref=e314]:
                    - generic [ref=e315]:
                      - generic [ref=e316]:
                        - generic [ref=e317]: 12:30
                        - generic [ref=e318]: 🇺🇸
                      - generic "impact 1 of 3" [ref=e320]
                    - generic [ref=e333]:
                      - heading "Durable Goods Orders" [level=4] [ref=e334]
                      - paragraph [ref=e335]: 2026-07-31
                      - generic [ref=e336]:
                        - generic [ref=e337]: "Act: -"
                        - generic [ref=e338]: "For: 335163.86"
                        - generic [ref=e339]: "Prev: 335418.00"
                        - generic [ref=e340]: Change 0.00%
        - generic [ref=e341]:
          - generic [ref=e342]:
            - generic [ref=e343]:
              - heading "Latest news" [level=2] [ref=e344]
              - paragraph [ref=e345]: Fresh editorial stories with market context and related assets.
            - link "All news" [ref=e346] [cursor=pointer]:
              - /url: /en/news
          - generic [ref=e350]:
            - generic [ref=e351]:
              - generic [ref=e352]:
                - link "11-year-old collector from Thailand lost over $30 000 due to a Pokemon card scammer" [ref=e353] [cursor=pointer]:
                  - /url: /en/news/read/11-year-old-collector-from-thailand-lost-over-30-000-due-pokemon-card-scammer
                  - img "11-year-old collector from Thailand lost over $30,000 due to a Pokemon card scammer" [ref=e355]
                - generic [ref=e356]:
                  - generic [ref=e357]:
                    - link "Finance" [ref=e358] [cursor=pointer]:
                      - /url: /en/news/finance
                    - generic [ref=e361]: 1 hour ago
                  - link "11-year-old collector from Thailand lost over $30 000 due to a Pokemon card scammer" [ref=e362] [cursor=pointer]:
                    - /url: /en/news/read/11-year-old-collector-from-thailand-lost-over-30-000-due-pokemon-card-scammer
                  - generic [ref=e363]:
                    - generic [ref=e364]:
                      - link "pokemon" [ref=e365] [cursor=pointer]:
                        - /url: /en/news/topic/pokemon
                      - link "karty" [ref=e366] [cursor=pointer]:
                        - /url: /en/news/topic/karty
                      - link "tailand" [ref=e367] [cursor=pointer]:
                        - /url: /en/news/topic/tailand
                    - generic [ref=e368]: Evgenia Sliv
              - generic [ref=e371]:
                - link "AMD has reported a fourfold increase in the energy efficiency of AI rack‑mounted systems" [ref=e372] [cursor=pointer]:
                  - /url: /en/news/read/amd-has-reported-a-fourfold-increase-in-the-energy-efficiency-of-ai-rackmounted-systems
                  - img "AMD рассказала о четырехкратном росте энергоэффективности стоечных ИИ-систем" [ref=e374]
                - generic [ref=e375]:
                  - generic [ref=e376]:
                    - link "Technology" [ref=e377] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e380]: 08/22/2026
                  - link "AMD has reported a fourfold increase in the energy efficiency of AI rack‑mounted systems" [ref=e381] [cursor=pointer]:
                    - /url: /en/news/read/amd-has-reported-a-fourfold-increase-in-the-energy-efficiency-of-ai-rackmounted-systems
                  - generic [ref=e382]:
                    - generic [ref=e383]:
                      - link "AI" [ref=e384] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Technology" [ref=e385] [cursor=pointer]:
                        - /url: /en/news/topic/technology
                    - generic [ref=e386]: Editor
              - generic [ref=e389]:
                - link "Sharplink has staked 39,219 ETH worth $91 million" [ref=e390] [cursor=pointer]:
                  - /url: /en/news/read/sharplink-has-staked-39219-eth-worth-91-million
                  - img "Sharplink разместила на стейкинге 39 319 ETH стоимостью $91 млн" [ref=e392]
                - generic [ref=e393]:
                  - generic [ref=e394]:
                    - link "Cryptocurrency" [ref=e395] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e398]: 08/21/2026
                  - link "Sharplink has staked 39,219 ETH worth $91 million" [ref=e399] [cursor=pointer]:
                    - /url: /en/news/read/sharplink-has-staked-39219-eth-worth-91-million
                  - generic [ref=e400]:
                    - generic [ref=e401]:
                      - link "Staking" [ref=e402] [cursor=pointer]:
                        - /url: /en/news/topic/staking
                      - link "Crypto" [ref=e403] [cursor=pointer]:
                        - /url: /en/news/topic/crypto
                      - link "Ethereum" [ref=e404] [cursor=pointer]:
                        - /url: /en/news/topic/ethereum
                    - generic [ref=e405]: Editor
              - generic [ref=e408]:
                - 'link "Bernstein: SpaceX''s mobile ambitions face serious physical limitations" [ref=e409] [cursor=pointer]':
                  - /url: /en/news/read/bernstein-spacexs-mobile-ambitions-face-serious-physical-limitations
                  - 'img "Bernstein: мобильные амбиции SpaceX сталкиваются с серьезными физическими ограничениями" [ref=e411]'
                - generic [ref=e412]:
                  - generic [ref=e413]:
                    - link "Technology" [ref=e414] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e417]: 08/21/2026
                  - 'link "Bernstein: SpaceX''s mobile ambitions face serious physical limitations" [ref=e418] [cursor=pointer]':
                    - /url: /en/news/read/bernstein-spacexs-mobile-ambitions-face-serious-physical-limitations
                  - generic [ref=e419]:
                    - generic [ref=e420]:
                      - link "SpaceX" [ref=e421] [cursor=pointer]:
                        - /url: /en/news/topic/spacex
                      - link "AI" [ref=e422] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Technology" [ref=e423] [cursor=pointer]:
                        - /url: /en/news/topic/technology
                    - generic [ref=e424]: Editor
              - generic [ref=e427]:
                - link "Anthropic has launched a free educational platform called Claude Academy" [ref=e428] [cursor=pointer]:
                  - /url: /en/news/read/anthropic-has-launched-a-free-educational-platform-called-claude-academy
                  - img "Anthropic запустила бесплатную образовательную платформу Claude Academy" [ref=e430]
                - generic [ref=e431]:
                  - generic [ref=e432]:
                    - link "Technology" [ref=e433] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e436]: 08/21/2026
                  - link "Anthropic has launched a free educational platform called Claude Academy" [ref=e437] [cursor=pointer]:
                    - /url: /en/news/read/anthropic-has-launched-a-free-educational-platform-called-claude-academy
                  - generic [ref=e438]:
                    - generic [ref=e439]:
                      - link "Innovation" [ref=e440] [cursor=pointer]:
                        - /url: /en/news/topic/innovation
                      - link "AI" [ref=e441] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Technology" [ref=e442] [cursor=pointer]:
                        - /url: /en/news/topic/technology
                    - generic [ref=e443]: Editor
            - complementary [ref=e446]:
              - generic [ref=e447]:
                - heading "Popular today" [level=3] [ref=e448]
                - list [ref=e449]:
                  - listitem [ref=e450]:
                    - generic [ref=e451]:
                      - link "The XRP cryptocurrency rose by 13% in a day and reached $1.24" [ref=e452] [cursor=pointer]:
                        - /url: /en/news/read/the-xrp-cryptocurrency-rose-by-13-in-a-day-and-reached-124
                      - generic [ref=e453]:
                        - link "Cryptocurrency" [ref=e454] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e457]: 08/21/2026
                  - listitem [ref=e458]:
                    - generic [ref=e459]:
                      - link "Solana has reduced the slot time in the network to 350 milliseconds" [ref=e460] [cursor=pointer]:
                        - /url: /en/news/read/solana-has-reduced-the-slot-time-in-the-network-to-350-milliseconds
                      - generic [ref=e461]:
                        - link "Cryptocurrency" [ref=e462] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e465]: 08/21/2026
                  - listitem [ref=e466]:
                    - generic [ref=e467]:
                      - link "MemeCore will go public on Nasdaq as part of a $1 billion deal with ZeroStack" [ref=e468] [cursor=pointer]:
                        - /url: /en/news/read/memecore-will-go-public-on-nasdaq-as-part-of-a-1-billion-deal-with-zerostack
                      - generic [ref=e469]:
                        - link "Cryptocurrency" [ref=e470] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e473]: 08/21/2026
                  - listitem [ref=e474]:
                    - generic [ref=e475]:
                      - link "Capital inflows into ether ETFs have reached their highest level in 10 months" [ref=e476] [cursor=pointer]:
                        - /url: /en/news/read/capital-inflows-into-ether-etfs-have-reached-their-highest-level-in-10-months
                      - generic [ref=e477]:
                        - link "Cryptocurrency" [ref=e478] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e481]: 08/21/2026
                  - listitem [ref=e482]:
                    - generic [ref=e483]:
                      - link "China’s DeepSeek has released an experimental model for image analysis" [ref=e484] [cursor=pointer]:
                        - /url: /en/news/read/chinas-deepseek-has-released-an-experimental-model-for-image-analysis
                      - generic [ref=e485]:
                        - link "AI" [ref=e486] [cursor=pointer]:
                          - /url: /en/news/ai
                        - time [ref=e489]: 08/21/2026
              - generic [ref=e490]:
                - heading "Today’s highlights" [level=3] [ref=e491]
                - paragraph [ref=e492]: AI agents consume 5 times more tokens than humans, Corporate clients increasingly choose budget AI models over flagship solutions, Nvidia invests $6 billion in startup Poolside to create an open AI model, Chinese video service Bilibili begins international expansion and opens offices in 6 cities
        - generic [ref=e493]:
          - generic [ref=e495]:
            - heading "Partners & ratings" [level=2] [ref=e496]
            - paragraph [ref=e497]: Trusted trading platforms we recommend — conditions, ratings, and reviews.
          - generic [ref=e498]:
            - generic [ref=e499]:
              - generic [ref=e500]:
                - generic [ref=e501]: Axi
                - generic [ref=e503]: "9.5"
              - generic [ref=e536]:
                - generic [ref=e537]:
                  - generic [ref=e538]: Min. deposit
                  - generic [ref=e539]: —
                - generic [ref=e540]:
                  - generic [ref=e541]: Spread from
                  - generic [ref=e542]: —
                - generic [ref=e543]:
                  - generic [ref=e544]: Max. leverage
                  - generic [ref=e545]: 1:1000
              - generic [ref=e546]:
                - link "Open account" [ref=e547] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeYourEdge
                - link "Broker review" [ref=e548] [cursor=pointer]:
                  - /url: /en/ratings/brokers/axi
            - generic [ref=e549]:
              - generic [ref=e550]:
                - generic [ref=e551]: Pepperstone
                - generic [ref=e553]: "9.2"
              - generic [ref=e586]:
                - generic [ref=e587]:
                  - generic [ref=e588]: Min. deposit
                  - generic [ref=e589]: —
                - generic [ref=e590]:
                  - generic [ref=e591]: Spread from
                  - generic [ref=e592]: —
                - generic [ref=e593]:
                  - generic [ref=e594]: Max. leverage
                  - generic [ref=e595]: 1:500
              - link "Broker review" [ref=e597] [cursor=pointer]:
                - /url: /en/ratings/brokers/pepperstone
            - generic [ref=e598]:
              - generic [ref=e599]:
                - generic [ref=e600]: IC Markets
                - generic [ref=e602]: "9"
              - generic [ref=e635]:
                - generic [ref=e636]:
                  - generic [ref=e637]: Min. deposit
                  - generic [ref=e638]: —
                - generic [ref=e639]:
                  - generic [ref=e640]: Spread from
                  - generic [ref=e641]: —
                - generic [ref=e642]:
                  - generic [ref=e643]: Max. leverage
                  - generic [ref=e644]: 1:1000
              - link "Broker review" [ref=e646] [cursor=pointer]:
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