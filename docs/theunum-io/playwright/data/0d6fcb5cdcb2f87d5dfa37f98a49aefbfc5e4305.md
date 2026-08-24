# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sites/theunum-io/i18n.spec.ts >> i18n: /kk отдаёт свою локаль, а не подменяет её на en
- Location: tests/sites/theunum-io/i18n.spec.ts:9:3

# Error details

```
Error: /kk заявлена в sitemap, но уводит на /en

expect(received).toBe(expected) // Object.is equality

Expected: "kk"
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
        - button [disabled] [ref=e16]: en
  - main [ref=e17]:
    - generic [ref=e18]:
      - heading "UNUM" [level=1] [ref=e19]
      - generic [ref=e22]:
        - article [ref=e23]:
          - link [ref=e24] [cursor=pointer]:
            - /url: /en/news/read/ai-agents-consume-5-times-more-tokens-than-humans
          - generic:
            - generic:
              - link "AI" [ref=e25] [cursor=pointer]:
                - /url: /en/news/ai
              - time: 37 minutes ago
            - generic:
              - link "AI agents consume 5 times more tokens than humans" [ref=e26] [cursor=pointer]:
                - /url: /en/news/read/ai-agents-consume-5-times-more-tokens-than-humans
              - paragraph: AI agents use nearly 5 times more tokens than humans, and their consumption has grown approximately 14 times since February 2026.
            - generic [ref=e27]:
              - link "OpenAI" [ref=e28] [cursor=pointer]:
                - /url: /en/news/topic/openai
              - link "Token" [ref=e29] [cursor=pointer]:
                - /url: /en/news/topic/token
              - link "razvitie" [ref=e30] [cursor=pointer]:
                - /url: /en/news/topic/razvitie
        - generic [ref=e31]:
          - article [ref=e32]:
            - link [ref=e33] [cursor=pointer]:
              - /url: /en/news/read/corporate-clients-increasingly-choose-budget-ai-models-over-flagship-solutions
            - generic:
              - generic:
                - link "AI" [ref=e34] [cursor=pointer]:
                  - /url: /en/news/ai
                - time: 08/24/2026
              - link "Corporate clients increasingly choose budget AI models over flagship solutions" [ref=e35] [cursor=pointer]:
                - /url: /en/news/read/corporate-clients-increasingly-choose-budget-ai-models-over-flagship-solutions
              - generic [ref=e36]:
                - link "claude" [ref=e37] [cursor=pointer]:
                  - /url: /en/news/topic/claude
                - link "neyroset" [ref=e38] [cursor=pointer]:
                  - /url: /en/news/topic/neyroset
                - link "Anthropic" [ref=e39] [cursor=pointer]:
                  - /url: /en/news/topic/anthropic
          - article [ref=e40]:
            - link [ref=e41] [cursor=pointer]:
              - /url: /en/news/read/nvidia-invests-6-billion-startup-poolside-create-open-ai-model
            - generic:
              - generic:
                - link "Finance" [ref=e42] [cursor=pointer]:
                  - /url: /en/news/finance
                - time: 08/24/2026
              - link "Nvidia invests $6 billion in startup Poolside to create an open AI model" [ref=e43] [cursor=pointer]:
                - /url: /en/news/read/nvidia-invests-6-billion-startup-poolside-create-open-ai-model
              - generic [ref=e44]:
                - link "Startup" [ref=e45] [cursor=pointer]:
                  - /url: /en/news/topic/startup
                - link "DeepSeek" [ref=e46] [cursor=pointer]:
                  - /url: /en/news/topic/deepseek
                - link "LLM" [ref=e47] [cursor=pointer]:
                  - /url: /en/news/topic/llm
          - article [ref=e48]:
            - link [ref=e49] [cursor=pointer]:
              - /url: /en/news/read/chinese-video-service-bilibili-begins-international-expansion-opens-offices-6
            - generic:
              - generic:
                - link "Technology" [ref=e50] [cursor=pointer]:
                  - /url: /en/news/technology
                - time: 08/24/2026
              - link "Chinese video service Bilibili begins international expansion and opens offices in 6 cities" [ref=e51] [cursor=pointer]:
                - /url: /en/news/read/chinese-video-service-bilibili-begins-international-expansion-opens-offices-6
              - generic [ref=e52]:
                - link "Innovation" [ref=e53] [cursor=pointer]:
                  - /url: /en/news/topic/innovation
                - link "platforma" [ref=e54] [cursor=pointer]:
                  - /url: /en/news/topic/platforma
                - link "China" [ref=e55] [cursor=pointer]:
                  - /url: /en/news/topic/china
      - generic [ref=e56]:
        - generic [ref=e57]:
          - generic [ref=e58]:
            - generic [ref=e59]:
              - heading "Markets now" [level=2] [ref=e60]
              - paragraph [ref=e61]: Live prices across crypto, currency, equities, and indices.
            - tablist "Markets now" [ref=e62]:
              - tab "Crypto" [selected] [ref=e63] [cursor=pointer]
              - tab "Currency" [ref=e64] [cursor=pointer]
              - tab "Stocks" [ref=e65] [cursor=pointer]
              - tab "Indices" [ref=e66] [cursor=pointer]
          - generic [ref=e67]:
            - generic [ref=e68]:
              - link "Bitcoin / BTC +0,71 % 77 006,00" [ref=e69] [cursor=pointer]:
                - /url: /en/coin/bitcoin
                - generic [ref=e70]:
                  - generic [ref=e71]: Bitcoin / BTC
                  - generic [ref=e72]: +0,71 %
                - generic [ref=e73]: 77 006,00
              - link "Trade on Axi" [ref=e80] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e81]:
              - link "Ethereum / ETH +1,73 % 2 453,30" [ref=e82] [cursor=pointer]:
                - /url: /en/coin/ethereum
                - generic [ref=e83]:
                  - generic [ref=e84]: Ethereum / ETH
                  - generic [ref=e85]: +1,73 %
                - generic [ref=e86]: 2 453,30
              - link "Trade on Axi" [ref=e93] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e94]:
              - link "Tether / USDT -0,01 % 0,9998" [ref=e95] [cursor=pointer]:
                - /url: /en/coin/tether
                - generic [ref=e96]:
                  - generic [ref=e97]: Tether / USDT
                  - generic [ref=e98]: "-0,01 %"
                - generic [ref=e99]: 0,9998
              - link "Trade on Axi" [ref=e106] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e107]:
              - link "Solana / SOL +0,76 % 93,84" [ref=e108] [cursor=pointer]:
                - /url: /en/coin/solana
                - generic [ref=e109]:
                  - generic [ref=e110]: Solana / SOL
                  - generic [ref=e111]: +0,76 %
                - generic [ref=e112]: 93,84
              - link "Trade on Axi" [ref=e119] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e120]:
              - link "BNB / BNB +0,98 % 695,55" [ref=e121] [cursor=pointer]:
                - /url: /en/coin/binancecoin
                - generic [ref=e122]:
                  - generic [ref=e123]: BNB / BNB
                  - generic [ref=e124]: +0,98 %
                - generic [ref=e125]: 695,55
              - link "Trade on Axi" [ref=e132] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
            - generic [ref=e133]:
              - link "TRON / TRX +0,13 % 0,3433" [ref=e134] [cursor=pointer]:
                - /url: /en/coin/tron
                - generic [ref=e135]:
                  - generic [ref=e136]: TRON / TRX
                  - generic [ref=e137]: +0,13 %
                - generic [ref=e138]: 0,3433
              - link "Trade on Axi" [ref=e145] [cursor=pointer]:
                - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeNow
          - alert [ref=e146]:
            - paragraph [ref=e152]:
              - text: "\"Trade on Axi\" buttons are affiliate links. UNUM may receive compensation if you open an account or trade with Axi via our link. Quotes are displayed for informational purposes only and do not constitute an offer to buy or sell. All instruments on this page — cryptocurrencies, stocks, indices, and commodities — are traded via Axi as CFDs (Contracts for Difference). You do not acquire real assets — you speculate on price movements. Trading CFDs is not the same as buying a share, cryptocurrency, or index position. 72.4% of retail investor accounts lose money when trading CFDs with Axi. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Not financial advice. See:"
              - link "Advertising & Partnerships Policy" [ref=e153] [cursor=pointer]:
                - /url: /en/public-offer
              - text: ·
              - link "Disclaimer" [ref=e154] [cursor=pointer]:
                - /url: /en/disclaimer
        - generic [ref=e156]:
          - generic [ref=e157]:
            - heading "Economic calendar" [level=2] [ref=e158]
            - link "Full calendar" [ref=e159] [cursor=pointer]:
              - /url: /en/tools/economic-calendar
          - table [ref=e166]:
            - rowgroup [ref=e167]:
              - row [ref=e168]:
                - columnheader "Monday, August 24th, 2026" [ref=e169]
                - columnheader "Importance" [ref=e170]
                - columnheader "Actual" [ref=e171]
                - columnheader "Forecast" [ref=e172]
                - columnheader "Previous" [ref=e173]
                - columnheader "Change" [ref=e174]
              - row [ref=e175] [cursor=pointer]:
                - cell [ref=e176]:
                  - link "12:00" [ref=e177]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                - cell [ref=e178]:
                  - link "USD" [ref=e179]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                    - generic [ref=e180]: 🇺🇸
                - cell [ref=e182]:
                  - link "FOMC 2026-08-20" [ref=e183]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                    - generic [ref=e184]: FOMC
                    - generic [ref=e185]: 2026-08-20
                - cell [ref=e186]:
                  - link "impact 3 of 3" [ref=e187]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                - cell [ref=e207]:
                  - link "—" [ref=e208]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                - cell [ref=e209]:
                  - link "—" [ref=e210]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                - cell [ref=e211]:
                  - link "3.75" [ref=e212]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
                - cell [ref=e213]:
                  - link "—" [ref=e214]:
                    - /url: /en/events/economic/7733572c-df91-435b-9df3-8eff209e75af
              - row [ref=e215]:
                - columnheader "Tuesday, August 25th, 2026" [ref=e216]
                - columnheader "Importance" [ref=e217]
                - columnheader "Actual" [ref=e218]
                - columnheader "Forecast" [ref=e219]
                - columnheader "Previous" [ref=e220]
                - columnheader "Change" [ref=e221]
              - row [ref=e222] [cursor=pointer]:
                - cell [ref=e223]:
                  - link "12:00" [ref=e224]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                - cell [ref=e225]:
                  - link "USD" [ref=e226]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                    - generic [ref=e227]: 🇺🇸
                - cell [ref=e229]:
                  - link "FOMC 2026-08-20" [ref=e230]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                    - generic [ref=e231]: FOMC
                    - generic [ref=e232]: 2026-08-20
                - cell [ref=e233]:
                  - link "impact 3 of 3" [ref=e234]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                - cell [ref=e254]:
                  - link "—" [ref=e255]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                - cell [ref=e256]:
                  - link "—" [ref=e257]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                - cell [ref=e258]:
                  - link "3.75" [ref=e259]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
                - cell [ref=e260]:
                  - link "—" [ref=e261]:
                    - /url: /en/events/economic/86e57b71-e174-444d-8a3e-1a246a3bd967
              - row [ref=e262] [cursor=pointer]:
                - cell [ref=e263]:
                  - link "12:00" [ref=e264]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                - cell [ref=e265]:
                  - link "USD" [ref=e266]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                    - generic [ref=e267]: 🇺🇸
                - cell [ref=e269]:
                  - link "New Home Sales 2026-06-01" [ref=e270]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                    - generic [ref=e271]: New Home Sales
                    - generic [ref=e272]: 2026-06-01
                - cell [ref=e273]:
                  - link "impact 2 of 3" [ref=e274]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                - cell [ref=e291]:
                  - link "—" [ref=e292]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                - cell [ref=e293]:
                  - link "—" [ref=e294]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                - cell [ref=e295]:
                  - link "628.00" [ref=e296]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
                - cell [ref=e297]:
                  - link "—" [ref=e298]:
                    - /url: /en/events/economic/e2340ef1-642e-4955-93a8-096ad33738d3
              - row [ref=e299]:
                - columnheader "Wednesday, August 26th, 2026" [ref=e300]
                - columnheader "Importance" [ref=e301]
                - columnheader "Actual" [ref=e302]
                - columnheader "Forecast" [ref=e303]
                - columnheader "Previous" [ref=e304]
                - columnheader "Change" [ref=e305]
              - row [ref=e306] [cursor=pointer]:
                - cell [ref=e307]:
                  - link "12:00" [ref=e308]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                - cell [ref=e309]:
                  - link "USD" [ref=e310]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                    - generic [ref=e311]: 🇺🇸
                - cell [ref=e313]:
                  - link "FOMC 2026-08-20" [ref=e314]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                    - generic [ref=e315]: FOMC
                    - generic [ref=e316]: 2026-08-20
                - cell [ref=e317]:
                  - link "impact 3 of 3" [ref=e318]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                - cell [ref=e338]:
                  - link "—" [ref=e339]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                - cell [ref=e340]:
                  - link "—" [ref=e341]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                - cell [ref=e342]:
                  - link "3.75" [ref=e343]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
                - cell [ref=e344]:
                  - link "—" [ref=e345]:
                    - /url: /en/events/economic/20329480-65d1-4dbf-a859-ac4122a13633
              - row [ref=e346] [cursor=pointer]:
                - cell [ref=e347]:
                  - link "12:30" [ref=e348]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                - cell [ref=e349]:
                  - link "USD" [ref=e350]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                    - generic [ref=e351]: 🇺🇸
                - cell [ref=e353]:
                  - link "Durable Goods Orders 2026-07-31" [ref=e354]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                    - generic [ref=e355]: Durable Goods Orders
                    - generic [ref=e356]: 2026-07-31
                - cell [ref=e357]:
                  - link "impact 1 of 3" [ref=e358]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                - cell [ref=e372]:
                  - link "—" [ref=e373]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                - cell [ref=e374]:
                  - link "335163.86" [ref=e375]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                - cell [ref=e376]:
                  - link "335418.00" [ref=e377]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
                - cell [ref=e378]:
                  - link "0.00%" [ref=e379]:
                    - /url: /en/events/economic/6b7a6e21-497b-4381-9944-51638b70c24e
        - generic [ref=e380]:
          - generic [ref=e381]:
            - generic [ref=e382]:
              - heading "Latest news" [level=2] [ref=e383]
              - paragraph [ref=e384]: Fresh editorial stories with market context and related assets.
            - link "All news" [ref=e385] [cursor=pointer]:
              - /url: /en/news
          - generic [ref=e389]:
            - generic [ref=e390]:
              - generic [ref=e391]:
                - link "11-year-old collector from Thailand lost over $30 000 due to a Pokemon card scammer" [ref=e392] [cursor=pointer]:
                  - /url: /en/news/read/11-year-old-collector-from-thailand-lost-over-30-000-due-pokemon-card-scammer
                  - img "11-year-old collector from Thailand lost over $30,000 due to a Pokemon card scammer" [ref=e394]
                - generic [ref=e395]:
                  - generic [ref=e396]:
                    - link "Finance" [ref=e397] [cursor=pointer]:
                      - /url: /en/news/finance
                    - generic [ref=e400]: 1 hour ago
                  - link "11-year-old collector from Thailand lost over $30 000 due to a Pokemon card scammer" [ref=e401] [cursor=pointer]:
                    - /url: /en/news/read/11-year-old-collector-from-thailand-lost-over-30-000-due-pokemon-card-scammer
                  - generic [ref=e402]:
                    - generic [ref=e403]:
                      - link "pokemon" [ref=e404] [cursor=pointer]:
                        - /url: /en/news/topic/pokemon
                      - link "karty" [ref=e405] [cursor=pointer]:
                        - /url: /en/news/topic/karty
                      - link "tailand" [ref=e406] [cursor=pointer]:
                        - /url: /en/news/topic/tailand
                    - generic [ref=e407]: Evgenia Sliv
              - generic [ref=e410]:
                - link "AMD has reported a fourfold increase in the energy efficiency of AI rack‑mounted systems" [ref=e411] [cursor=pointer]:
                  - /url: /en/news/read/amd-has-reported-a-fourfold-increase-in-the-energy-efficiency-of-ai-rackmounted-systems
                  - img "AMD рассказала о четырехкратном росте энергоэффективности стоечных ИИ-систем" [ref=e413]
                - generic [ref=e414]:
                  - generic [ref=e415]:
                    - link "Technology" [ref=e416] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e419]: 08/22/2026
                  - link "AMD has reported a fourfold increase in the energy efficiency of AI rack‑mounted systems" [ref=e420] [cursor=pointer]:
                    - /url: /en/news/read/amd-has-reported-a-fourfold-increase-in-the-energy-efficiency-of-ai-rackmounted-systems
                  - generic [ref=e421]:
                    - generic [ref=e422]:
                      - link "AI" [ref=e423] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Technology" [ref=e424] [cursor=pointer]:
                        - /url: /en/news/topic/technology
                    - generic [ref=e425]: Editor
              - generic [ref=e428]:
                - link "Sharplink has staked 39,219 ETH worth $91 million" [ref=e429] [cursor=pointer]:
                  - /url: /en/news/read/sharplink-has-staked-39219-eth-worth-91-million
                  - img "Sharplink разместила на стейкинге 39 319 ETH стоимостью $91 млн" [ref=e431]
                - generic [ref=e432]:
                  - generic [ref=e433]:
                    - link "Cryptocurrency" [ref=e434] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e437]: 08/21/2026
                  - link "Sharplink has staked 39,219 ETH worth $91 million" [ref=e438] [cursor=pointer]:
                    - /url: /en/news/read/sharplink-has-staked-39219-eth-worth-91-million
                  - generic [ref=e439]:
                    - generic [ref=e440]:
                      - link "Staking" [ref=e441] [cursor=pointer]:
                        - /url: /en/news/topic/staking
                      - link "Crypto" [ref=e442] [cursor=pointer]:
                        - /url: /en/news/topic/crypto
                      - link "Ethereum" [ref=e443] [cursor=pointer]:
                        - /url: /en/news/topic/ethereum
                    - generic [ref=e444]: Editor
              - generic [ref=e447]:
                - 'link "Bernstein: SpaceX''s mobile ambitions face serious physical limitations" [ref=e448] [cursor=pointer]':
                  - /url: /en/news/read/bernstein-spacexs-mobile-ambitions-face-serious-physical-limitations
                  - 'img "Bernstein: мобильные амбиции SpaceX сталкиваются с серьезными физическими ограничениями" [ref=e450]'
                - generic [ref=e451]:
                  - generic [ref=e452]:
                    - link "Technology" [ref=e453] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e456]: 08/21/2026
                  - 'link "Bernstein: SpaceX''s mobile ambitions face serious physical limitations" [ref=e457] [cursor=pointer]':
                    - /url: /en/news/read/bernstein-spacexs-mobile-ambitions-face-serious-physical-limitations
                  - generic [ref=e458]:
                    - generic [ref=e459]:
                      - link "SpaceX" [ref=e460] [cursor=pointer]:
                        - /url: /en/news/topic/spacex
                      - link "AI" [ref=e461] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Technology" [ref=e462] [cursor=pointer]:
                        - /url: /en/news/topic/technology
                    - generic [ref=e463]: Editor
              - generic [ref=e466]:
                - link "Anthropic has launched a free educational platform called Claude Academy" [ref=e467] [cursor=pointer]:
                  - /url: /en/news/read/anthropic-has-launched-a-free-educational-platform-called-claude-academy
                  - img "Anthropic запустила бесплатную образовательную платформу Claude Academy" [ref=e469]
                - generic [ref=e470]:
                  - generic [ref=e471]:
                    - link "Technology" [ref=e472] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e475]: 08/21/2026
                  - link "Anthropic has launched a free educational platform called Claude Academy" [ref=e476] [cursor=pointer]:
                    - /url: /en/news/read/anthropic-has-launched-a-free-educational-platform-called-claude-academy
                  - generic [ref=e477]:
                    - generic [ref=e478]:
                      - link "Innovation" [ref=e479] [cursor=pointer]:
                        - /url: /en/news/topic/innovation
                      - link "AI" [ref=e480] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Technology" [ref=e481] [cursor=pointer]:
                        - /url: /en/news/topic/technology
                    - generic [ref=e482]: Editor
            - complementary [ref=e485]:
              - generic [ref=e486]:
                - heading "Popular today" [level=3] [ref=e487]
                - list [ref=e488]:
                  - listitem [ref=e489]:
                    - generic [ref=e490]:
                      - link "The XRP cryptocurrency rose by 13% in a day and reached $1.24" [ref=e491] [cursor=pointer]:
                        - /url: /en/news/read/the-xrp-cryptocurrency-rose-by-13-in-a-day-and-reached-124
                      - generic [ref=e492]:
                        - link "Cryptocurrency" [ref=e493] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e496]: 08/21/2026
                  - listitem [ref=e497]:
                    - generic [ref=e498]:
                      - link "Solana has reduced the slot time in the network to 350 milliseconds" [ref=e499] [cursor=pointer]:
                        - /url: /en/news/read/solana-has-reduced-the-slot-time-in-the-network-to-350-milliseconds
                      - generic [ref=e500]:
                        - link "Cryptocurrency" [ref=e501] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e504]: 08/21/2026
                  - listitem [ref=e505]:
                    - generic [ref=e506]:
                      - link "MemeCore will go public on Nasdaq as part of a $1 billion deal with ZeroStack" [ref=e507] [cursor=pointer]:
                        - /url: /en/news/read/memecore-will-go-public-on-nasdaq-as-part-of-a-1-billion-deal-with-zerostack
                      - generic [ref=e508]:
                        - link "Cryptocurrency" [ref=e509] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e512]: 08/21/2026
                  - listitem [ref=e513]:
                    - generic [ref=e514]:
                      - link "Capital inflows into ether ETFs have reached their highest level in 10 months" [ref=e515] [cursor=pointer]:
                        - /url: /en/news/read/capital-inflows-into-ether-etfs-have-reached-their-highest-level-in-10-months
                      - generic [ref=e516]:
                        - link "Cryptocurrency" [ref=e517] [cursor=pointer]:
                          - /url: /en/news/crypto
                        - time [ref=e520]: 08/21/2026
                  - listitem [ref=e521]:
                    - generic [ref=e522]:
                      - link "China’s DeepSeek has released an experimental model for image analysis" [ref=e523] [cursor=pointer]:
                        - /url: /en/news/read/chinas-deepseek-has-released-an-experimental-model-for-image-analysis
                      - generic [ref=e524]:
                        - link "AI" [ref=e525] [cursor=pointer]:
                          - /url: /en/news/ai
                        - time [ref=e528]: 08/21/2026
              - generic [ref=e529]:
                - heading "Today’s highlights" [level=3] [ref=e530]
                - paragraph [ref=e531]: AI agents consume 5 times more tokens than humans, Corporate clients increasingly choose budget AI models over flagship solutions, Nvidia invests $6 billion in startup Poolside to create an open AI model, Chinese video service Bilibili begins international expansion and opens offices in 6 cities
        - generic [ref=e532]:
          - generic [ref=e534]:
            - heading "Partners & ratings" [level=2] [ref=e535]
            - paragraph [ref=e536]: Trusted trading platforms we recommend — conditions, ratings, and reviews.
          - generic [ref=e537]:
            - generic [ref=e538]:
              - generic [ref=e539]:
                - generic [ref=e540]: Axi
                - generic [ref=e542]: "9.5"
              - generic [ref=e575]:
                - generic [ref=e576]:
                  - generic [ref=e577]: Min. deposit
                  - generic [ref=e578]: —
                - generic [ref=e579]:
                  - generic [ref=e580]: Spread from
                  - generic [ref=e581]: —
                - generic [ref=e582]:
                  - generic [ref=e583]: Max. leverage
                  - generic [ref=e584]: 1:1000
              - generic [ref=e585]:
                - link "Open account" [ref=e586] [cursor=pointer]:
                  - /url: https://records.axiaffiliates.com/visit/?bta=43354&nci=6771&afp=Axi&utm_campaign=TradeYourEdge
                - link "Broker review" [ref=e587] [cursor=pointer]:
                  - /url: /en/ratings/brokers/axi
            - generic [ref=e588]:
              - generic [ref=e589]:
                - generic [ref=e590]: Pepperstone
                - generic [ref=e592]: "9.2"
              - generic [ref=e625]:
                - generic [ref=e626]:
                  - generic [ref=e627]: Min. deposit
                  - generic [ref=e628]: —
                - generic [ref=e629]:
                  - generic [ref=e630]: Spread from
                  - generic [ref=e631]: —
                - generic [ref=e632]:
                  - generic [ref=e633]: Max. leverage
                  - generic [ref=e634]: 1:500
              - link "Broker review" [ref=e636] [cursor=pointer]:
                - /url: /en/ratings/brokers/pepperstone
            - generic [ref=e637]:
              - generic [ref=e638]:
                - generic [ref=e639]: IC Markets
                - generic [ref=e641]: "9"
              - generic [ref=e674]:
                - generic [ref=e675]:
                  - generic [ref=e676]: Min. deposit
                  - generic [ref=e677]: —
                - generic [ref=e678]:
                  - generic [ref=e679]: Spread from
                  - generic [ref=e680]: —
                - generic [ref=e681]:
                  - generic [ref=e682]: Max. leverage
                  - generic [ref=e683]: 1:1000
              - link "Broker review" [ref=e685] [cursor=pointer]:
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
     |                                                                                       ^ Error: /kk заявлена в sitemap, но уводит на /en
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