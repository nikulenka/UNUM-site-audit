# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sites/theunum-io/a11y.spec.ts >> a11y: котировки без нарушений уровня A и AA
- Location: tests/sites/theunum-io/a11y.spec.ts:19:3

# Error details

```
Error: критичные нарушения на /en/quotes/crypto

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "color-contrast (5)",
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
        - generic [ref=e17]:
          - generic [ref=e18]:
            - button "Search" [ref=e19] [cursor=pointer]
            - button "English" [ref=e20] [cursor=pointer]:
              - img "English" [ref=e21]
              - generic [ref=e22]: EN
          - button "Open menu" [ref=e23] [cursor=pointer]
      - dialog "Open menu" [ref=e24]:
        - generic [ref=e25]:
          - generic [ref=e26]:
            - link "Sign in" [ref=e27] [cursor=pointer]:
              - /url: /en/login
            - link "Create account" [ref=e28] [cursor=pointer]:
              - /url: /en/register
          - navigation "Open menu" [ref=e29]:
            - generic [ref=e31]:
              - link "News" [ref=e32] [cursor=pointer]:
                - /url: /en/news
              - button "Expand News submenu" [ref=e35] [cursor=pointer]
            - generic [ref=e39]:
              - button "Markets" [ref=e40] [cursor=pointer]
              - button "Expand Markets submenu" [ref=e43] [cursor=pointer]
            - generic [ref=e47]:
              - button "Charts" [ref=e48] [cursor=pointer]
              - button "Expand Charts submenu" [ref=e52] [cursor=pointer]
            - generic [ref=e56]:
              - link "Tools" [ref=e57] [cursor=pointer]:
                - /url: /en/tools
              - button "Expand Tools submenu" [ref=e62] [cursor=pointer]
            - generic [ref=e66]:
              - link "Ratings" [ref=e67] [cursor=pointer]:
                - /url: /en/ratings
              - button "Expand Ratings submenu" [ref=e70] [cursor=pointer]
          - group "Theme" [ref=e73]:
            - generic [ref=e81]:
              - button "Switch to dark theme" [pressed] [ref=e83] [cursor=pointer]
              - button "Switch to light theme" [ref=e86] [cursor=pointer]
          - generic [ref=e93]:
            - generic [ref=e94]:
              - link "telegram" [ref=e95] [cursor=pointer]:
                - /url: https://t.me/unumeng
              - link "x" [ref=e98] [cursor=pointer]:
                - /url: https://x.com/unum_io
              - link "instagram" [ref=e101] [cursor=pointer]:
                - /url: https://www.instagram.com/theunum_io
              - link "tiktok" [ref=e104] [cursor=pointer]:
                - /url: https://www.tiktok.com/@theunum.io_eng
              - link "youtube" [ref=e107] [cursor=pointer]:
                - /url: https://www.youtube.com/@theunum.io_ENG
            - paragraph [ref=e110]: Ⓒ 2026 UNUM. All Rights Reserved.
      - dialog "Profile sections" [ref=e111]
    - link "Axi · Сквозной — фон контента (skin) · 16 кат." [ref=e113] [cursor=pointer]:
      - /url: https://go.theunum.io/tpgltbyy
    - button "Open helper" [ref=e116] [cursor=pointer]
    - main:
      - generic [ref=e123]:
        - generic [ref=e124]:
          - navigation "breadcrumb" [ref=e125]:
            - list [ref=e126]:
              - listitem [ref=e127]:
                - link "Home" [ref=e128] [cursor=pointer]:
                  - /url: /en
              - listitem [ref=e129]:
                - generic "Cryptocurrency Quotes" [ref=e131]
          - generic [ref=e132]:
            - heading "Cryptocurrency Quotes" [level=1] [ref=e133]
            - paragraph [ref=e134]: Live cryptocurrency prices, market caps, and 24h changes across major digital assets.
        - generic [ref=e135]:
          - generic [ref=e136]:
            - tablist "Quotes" [ref=e139]:
              - tab "Crypto" [selected] [ref=e140] [cursor=pointer]
              - tab "Stocks" [ref=e141] [cursor=pointer]
              - tab "Indices" [ref=e142] [cursor=pointer]
              - tab "Currency" [ref=e143] [cursor=pointer]
              - tab "Commodities" [ref=e144] [cursor=pointer]
            - generic [ref=e147]:
              - generic [ref=e149]:
                - group "1 / 5" [ref=e150]:
                  - generic [ref=e152]:
                    - link "BTC Bitcoin / BTC $77,618.53 -3.50%" [ref=e153] [cursor=pointer]:
                      - /url: /en/coin/bitcoin
                      - generic [ref=e154]:
                        - img "BTC" [ref=e156]
                        - generic [ref=e157]:
                          - generic [ref=e158]: Bitcoin
                          - generic [ref=e159]: / BTC
                      - generic [ref=e160]:
                        - generic [ref=e161]: $77,618.53
                        - generic [ref=e162]: "-3.50%"
                    - group "Chart range" [ref=e167]:
                      - button "1W" [pressed] [ref=e168] [cursor=pointer]
                      - button "1M" [ref=e169] [cursor=pointer]
                - group "2 / 5" [ref=e170]:
                  - generic [ref=e172]:
                    - link "ETH Ethereum / ETH $2,295.51 -2.07%" [ref=e173] [cursor=pointer]:
                      - /url: /en/coin/ethereum
                      - generic [ref=e174]:
                        - img "ETH" [ref=e176]
                        - generic [ref=e177]:
                          - generic [ref=e178]: Ethereum
                          - generic [ref=e179]: / ETH
                      - generic [ref=e180]:
                        - generic [ref=e181]: $2,295.51
                        - generic [ref=e182]: "-2.07%"
                    - group "Chart range" [ref=e187]:
                      - button "1W" [pressed] [ref=e188] [cursor=pointer]
                      - button "1M" [ref=e189] [cursor=pointer]
                - group "3 / 5" [ref=e190]:
                  - generic [ref=e192]:
                    - link "USDT Tether / USDT $0.9989 -0.01%" [ref=e193] [cursor=pointer]:
                      - /url: /en/coin/tether
                      - generic [ref=e194]:
                        - img "USDT" [ref=e196]
                        - generic [ref=e197]:
                          - generic [ref=e198]: Tether
                          - generic [ref=e199]: / USDT
                      - generic [ref=e200]:
                        - generic [ref=e201]: $0.9989
                        - generic [ref=e202]: "-0.01%"
                    - group "Chart range" [ref=e207]:
                      - button "1W" [pressed] [ref=e208] [cursor=pointer]
                      - button "1M" [ref=e209] [cursor=pointer]
                - group "4 / 5" [ref=e210]:
                  - generic [ref=e212]:
                    - link "SOL Solana / SOL $93.45 -7.19%" [ref=e213] [cursor=pointer]:
                      - /url: /en/coin/solana
                      - generic [ref=e214]:
                        - img "SOL" [ref=e216]
                        - generic [ref=e217]:
                          - generic [ref=e218]: Solana
                          - generic [ref=e219]: / SOL
                      - generic [ref=e220]:
                        - generic [ref=e221]: $93.45
                        - generic [ref=e222]: "-7.19%"
                    - group "Chart range" [ref=e227]:
                      - button "1W" [pressed] [ref=e228] [cursor=pointer]
                      - button "1M" [ref=e229] [cursor=pointer]
                - group "5 / 5" [ref=e230]:
                  - generic [ref=e232]:
                    - link "BNB BNB / BNB $696.98 -6.96%" [ref=e233] [cursor=pointer]:
                      - /url: /en/coin/binancecoin
                      - generic [ref=e234]:
                        - img "BNB" [ref=e236]
                        - generic [ref=e237]:
                          - generic [ref=e238]: BNB
                          - generic [ref=e239]: / BNB
                      - generic [ref=e240]:
                        - generic [ref=e241]: $696.98
                        - generic [ref=e242]: "-6.96%"
                    - group "Chart range" [ref=e247]:
                      - button "1W" [pressed] [ref=e248] [cursor=pointer]
                      - button "1M" [ref=e249] [cursor=pointer]
              - generic [ref=e250]:
                - button [ref=e251] [cursor=pointer]
                - button [ref=e252] [cursor=pointer]
                - button [ref=e253] [cursor=pointer]
                - button [ref=e254] [cursor=pointer]
                - button [ref=e255] [cursor=pointer]
            - generic [ref=e256]:
              - textbox "Search symbol or name…" [ref=e258]:
                - /placeholder: Search...
              - generic [ref=e259]:
                - button "All" [pressed] [ref=e260] [cursor=pointer]
                - button "Layer 1" [ref=e261] [cursor=pointer]
                - button "DeFi" [ref=e262] [cursor=pointer]
                - button "Solana" [ref=e263] [cursor=pointer]
                - button "Meme" [ref=e264] [cursor=pointer]
                - button "Stablecoins" [ref=e265] [cursor=pointer]
            - generic [ref=e270]:
              - generic [ref=e271] [cursor=pointer]:
                - generic [ref=e272]:
                  - link "BTC Bitcoin BTC" [ref=e273]:
                    - /url: /en/coin/bitcoin
                    - img "BTC" [ref=e275]
                    - generic [ref=e276]:
                      - generic [ref=e277]: Bitcoin
                      - generic [ref=e278]: BTC
                  - generic [ref=e279]: 77,615.99 USD
                  - button "Hide quote details" [expanded] [ref=e280]
                - generic [ref=e284]:
                  - generic [ref=e285]:
                    - generic [ref=e286]: 24h change
                    - generic [ref=e287]: +0.79%
                  - generic [ref=e288]: 06:30:02 PM UTC
                - generic [ref=e292]:
                  - img "7d Range" [ref=e293]
                  - generic [ref=e295]:
                    - generic [ref=e296]: 76,488.41
                    - generic [ref=e297]: 7d Range
                    - generic [ref=e298]: 81,691.74
                - link "Trade on Axi" [ref=e301]:
                  - /url: https://go.theunum.io/tpgltbyy
              - generic [ref=e303] [cursor=pointer]:
                - link "ETH Ethereum ETH" [ref=e304]:
                  - /url: /en/coin/ethereum
                  - img "ETH" [ref=e306]
                  - generic [ref=e307]:
                    - generic [ref=e308]: Ethereum
                    - generic [ref=e309]: ETH
                - generic [ref=e310]: 2,295.49 USD
                - button "Show quote details" [ref=e311]
              - generic [ref=e315] [cursor=pointer]:
                - link "USDT Tether USDT" [ref=e316]:
                  - /url: /en/coin/tether
                  - img "USDT" [ref=e318]
                  - generic [ref=e319]:
                    - generic [ref=e320]: Tether
                    - generic [ref=e321]: USDT
                - generic [ref=e322]: 0.9989 USD
                - button "Show quote details" [ref=e323]
              - generic [ref=e327] [cursor=pointer]:
                - link "BNB BNB" [ref=e328]:
                  - /url: /en/coin/binancecoin
                  - img "BNB" [ref=e330]
                  - generic [ref=e331]: BNB
                - generic [ref=e333]: 696.98 USD
                - button "Show quote details" [ref=e334]
              - generic [ref=e338] [cursor=pointer]:
                - link "XRP XRP" [ref=e339]:
                  - /url: /en/coin/ripple
                  - img "XRP" [ref=e341]
                  - generic [ref=e342]: XRP
                - generic [ref=e344]: 1.28 USD
                - button "Show quote details" [ref=e345]
              - generic [ref=e349] [cursor=pointer]:
                - link "USDC USDC" [ref=e350]:
                  - /url: /en/coin/usd-coin
                  - img "USDC" [ref=e352]
                  - generic [ref=e353]: USDC
                - generic [ref=e355]: 0.9998 USD
                - button "Show quote details" [ref=e356]
              - generic [ref=e360] [cursor=pointer]:
                - link "SOL Solana SOL" [ref=e361]:
                  - /url: /en/coin/solana
                  - img "SOL" [ref=e363]
                  - generic [ref=e364]:
                    - generic [ref=e365]: Solana
                    - generic [ref=e366]: SOL
                - generic [ref=e367]: 93.45 USD
                - button "Show quote details" [ref=e368]
              - generic [ref=e372] [cursor=pointer]:
                - link "TRX TRON TRX" [ref=e373]:
                  - /url: /en/coin/tron
                  - img "TRX" [ref=e375]
                  - generic [ref=e376]:
                    - generic [ref=e377]: TRON
                    - generic [ref=e378]: TRX
                - generic [ref=e379]: 0.3233 USD
                - button "Show quote details" [ref=e380]
              - generic [ref=e384] [cursor=pointer]:
                - link "FIGR_HELOC Figure Heloc FIGR_HELOC" [ref=e385]:
                  - /url: /en/coin/figure-heloc
                  - img "FIGR_HELOC" [ref=e387]
                  - generic [ref=e388]:
                    - generic [ref=e389]: Figure Heloc
                    - generic [ref=e390]: FIGR_HELOC
                - generic [ref=e391]: 1.03 USD
                - button "Show quote details" [ref=e392]
              - generic [ref=e396] [cursor=pointer]:
                - link "HYPE Hyperliquid HYPE" [ref=e397]:
                  - /url: /en/coin/hyperliquid
                  - img "HYPE" [ref=e399]
                  - generic [ref=e400]:
                    - generic [ref=e401]: Hyperliquid
                    - generic [ref=e402]: HYPE
                - generic [ref=e403]: 86.43 USD
                - button "Show quote details" [ref=e404]
          - generic [ref=e407]:
            - button "Show more" [ref=e408] [cursor=pointer]
            - navigation "Pagination" [ref=e410]:
              - list [ref=e411]:
                - listitem [ref=e412]:
                  - button "Previous" [disabled]
                - listitem [ref=e413]:
                  - generic [ref=e414]: "1"
                - listitem [ref=e415]:
                  - button "2" [ref=e416] [cursor=pointer]
                - listitem [ref=e417]:
                  - button "3" [ref=e418] [cursor=pointer]
                - listitem [ref=e419]:
                  - generic "More pages" [ref=e420]: ...
                - listitem [ref=e421]:
                  - button "947" [ref=e422] [cursor=pointer]
                - listitem [ref=e423]:
                  - button "948" [ref=e424] [cursor=pointer]
                - listitem [ref=e425]:
                  - button "Next" [ref=e426] [cursor=pointer]
          - alert [ref=e429]:
            - generic [ref=e433]:
              - paragraph [ref=e435]:
                - text: "\"Trade on Axi\" buttons are affiliate links. UNUM may receive compensation if you open an account or trade with Axi via our link. Quotes are displayed for informational purposes only and do not constitute an offer to buy or sell. All instruments on this page — cryptocurrencies, stocks, indices, and commodities — are traded via Axi as CFDs (Contracts for Difference). You do not acquire real assets — you speculate on price movements. Trading CFDs is not the same as buying a share, cryptocurrency, or index position. 72.4% of retail investor accounts lose money when trading CFDs with Axi. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. Not financial advice. See:"
                - link "Advertising & Partnerships Policy" [ref=e436] [cursor=pointer]:
                  - /url: /en/public-offer
                - text: ·
                - link "Disclaimer" [ref=e437] [cursor=pointer]:
                  - /url: /en/disclaimer
              - button "Read more" [ref=e438] [cursor=pointer]
          - generic [ref=e439]:
            - heading "Key cryptocurrency market indicators" [level=2] [ref=e440]
            - generic [ref=e441]:
              - generic "Key cryptocurrency market indicators" [ref=e442]:
                - generic [ref=e443]:
                  - group "1 / 5" [ref=e444]:
                    - generic [ref=e445]:
                      - generic [ref=e446]: Total market cap
                      - generic [ref=e447]:
                        - generic [ref=e448]: 2.6T $
                        - generic [ref=e449]: "-2.29%"
                  - group "2 / 5" [ref=e455]:
                    - generic [ref=e456]:
                      - generic [ref=e457]: Trading volume
                      - generic [ref=e458]:
                        - generic [ref=e459]: 66.5B $
                        - generic [ref=e460]: "-32.87%"
                  - group "3 / 5" [ref=e466]:
                    - generic [ref=e467]:
                      - generic [ref=e468]: Cryptocurrencies on the market
                      - generic [ref=e469]: 22,751
                  - group "4 / 5" [ref=e496]:
                    - generic [ref=e497]:
                      - generic [ref=e498]: Fear & Greed Index
                      - generic [ref=e499]:
                        - img [ref=e500]:
                          - generic [ref=e503]: "0"
                          - generic [ref=e504]: "100"
                        - generic:
                          - generic: "26"
                          - generic: Fear
                  - group "5 / 5" [ref=e505]:
                    - generic [ref=e506]:
                      - generic [ref=e507]: BTC dominance
                      - generic [ref=e508]:
                        - generic [ref=e509]: 59.3%
                        - generic [ref=e510]: +0.06%
              - generic [ref=e516]:
                - button [ref=e517] [cursor=pointer]
                - button [ref=e518] [cursor=pointer]
                - button [ref=e519] [cursor=pointer]
                - button [ref=e520] [cursor=pointer]
                - button [ref=e521] [cursor=pointer]
            - generic [ref=e522]:
              - generic [ref=e523]:
                - generic [ref=e524]:
                  - heading "Top gainers" [level=3] [ref=e525]
                  - generic [ref=e526]:
                    - link "PUMP Pump.fun +6.94%" [ref=e527] [cursor=pointer]:
                      - /url: /en/coin/pump-fun
                      - generic [ref=e528]:
                        - img "PUMP" [ref=e530]
                        - generic [ref=e531]: Pump.fun
                      - generic [ref=e532]: +6.94%
                    - link "RAIN Rain +5.98%" [ref=e533] [cursor=pointer]:
                      - /url: /en/coin/rain
                      - generic [ref=e534]:
                        - img "RAIN" [ref=e536]
                        - generic [ref=e537]: Rain
                      - generic [ref=e538]: +5.98%
                    - link "XMR Monero +4.63%" [ref=e539] [cursor=pointer]:
                      - /url: /en/coin/monero
                      - generic [ref=e540]:
                        - img "XMR" [ref=e542]
                        - generic [ref=e543]: Monero
                      - generic [ref=e544]: +4.63%
                    - link "PEPE Pepe +4.42%" [ref=e545] [cursor=pointer]:
                      - /url: /en/coin/pepe
                      - generic [ref=e546]:
                        - img "PEPE" [ref=e548]
                        - generic [ref=e549]: Pepe
                      - generic [ref=e550]: +4.42%
                    - link "ZEC Zcash +4.40%" [ref=e551] [cursor=pointer]:
                      - /url: /en/coin/zcash
                      - generic [ref=e552]:
                        - img "ZEC" [ref=e554]
                        - generic [ref=e555]: Zcash
                      - generic [ref=e556]: +4.40%
                - generic [ref=e557]:
                  - heading "Top losers" [level=3] [ref=e558]
                  - generic [ref=e559]:
                    - link "QNT Quant -1.88%" [ref=e560] [cursor=pointer]:
                      - /url: /en/coin/quant-network
                      - generic [ref=e561]:
                        - img "QNT" [ref=e563]
                        - generic [ref=e564]: Quant
                      - generic [ref=e565]: "-1.88%"
                    - link "NEAR NEAR Protocol -1.64%" [ref=e566] [cursor=pointer]:
                      - /url: /en/coin/near
                      - generic [ref=e567]:
                        - img "NEAR" [ref=e569]
                        - generic [ref=e570]: NEAR Protocol
                      - generic [ref=e571]: "-1.64%"
                    - link "OKB OKB -1.60%" [ref=e572] [cursor=pointer]:
                      - /url: /en/coin/okb
                      - generic [ref=e573]:
                        - img "OKB" [ref=e575]
                        - generic [ref=e576]: OKB
                      - generic [ref=e577]: "-1.60%"
                    - link "LEO LEO Token -1.32%" [ref=e578] [cursor=pointer]:
                      - /url: /en/coin/leo-token
                      - generic [ref=e579]:
                        - img "LEO" [ref=e581]
                        - generic [ref=e582]: LEO Token
                      - generic [ref=e583]: "-1.32%"
                    - link "XLM Stellar -1.08%" [ref=e584] [cursor=pointer]:
                      - /url: /en/coin/stellar
                      - generic [ref=e585]:
                        - img "XLM" [ref=e587]
                        - generic [ref=e588]: Stellar
                      - generic [ref=e589]: "-1.08%"
              - generic [ref=e590]:
                - heading "Category market caps" [level=3] [ref=e591]
                - paragraph [ref=e592]: Shares among top CoinGecko categories (categories overlap; not an exclusive market partition).
                - generic [ref=e593]:
                  - generic [ref=e605]:
                    - generic [ref=e606]: 2.6T $
                    - generic [ref=e607]: Total cap
                  - list [ref=e608]:
                    - listitem [ref=e609]:
                      - generic [ref=e611]: Smart Contract Platform
                      - generic [ref=e612]: 27.8%
                    - listitem [ref=e613]:
                      - generic [ref=e615]: Layer 1 (L1)
                      - generic [ref=e616]: 27.4%
                    - listitem [ref=e617]:
                      - generic [ref=e619]: Proof of Work (PoW)
                      - generic [ref=e620]: 20%
                    - listitem [ref=e621]:
                      - generic [ref=e623]: World Liberty Financial Portfolio
                      - generic [ref=e624]: 7.2%
                    - listitem [ref=e625]:
                      - generic [ref=e627]: Proof of Stake (PoS)
                      - generic [ref=e628]: 6.3%
                    - listitem [ref=e629]:
                      - generic [ref=e631]: Made in USA
                      - generic [ref=e632]: 4.1%
                    - listitem [ref=e633]:
                      - generic [ref=e635]: Stablecoins
                      - generic [ref=e636]: 3.6%
                    - listitem [ref=e637]:
                      - generic [ref=e639]: USD Stablecoin
                      - generic [ref=e640]: 3.6%
          - generic [ref=e641]:
            - generic [ref=e642]:
              - heading "Latest news" [level=2] [ref=e643]
              - link "See all" [ref=e644] [cursor=pointer]:
                - /url: /en/news
            - generic [ref=e648]:
              - generic [ref=e649]:
                - 'link "BCG Institute: By 2030, the AI ecosystem will require $2.6 trillion in annual spending" [ref=e650] [cursor=pointer]':
                  - /url: /en/news/read/bcg-institute-by-2030-ai-ecosystem-will-require-26-trillion-annual-spending
                  - 'img "BCG Institute: By 2030, the AI ecosystem will require $2.6 trillion in annual spending" [ref=e652]'
                - generic [ref=e653]:
                  - generic [ref=e654]:
                    - link "Technology" [ref=e655] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e659]: 3 hours ago
                  - 'link "BCG Institute: By 2030, the AI ecosystem will require $2.6 trillion in annual spending" [ref=e660] [cursor=pointer]':
                    - /url: /en/news/read/bcg-institute-by-2030-ai-ecosystem-will-require-26-trillion-annual-spending
              - generic [ref=e661]:
                - link "Tom Lee Calls Binance Hack Constructive for Ethereum" [ref=e662] [cursor=pointer]:
                  - /url: /en/news/read/tom-lee-calls-binance-hack-constructive-ethereum
                  - img "Tom Lee Calls Binance Hack Constructive for Ethereum" [ref=e664]
                - generic [ref=e665]:
                  - generic [ref=e666]:
                    - link "Cryptocurrency" [ref=e667] [cursor=pointer]:
                      - /url: /en/news/crypto
                    - generic [ref=e671]: 4 hours ago
                  - link "Tom Lee Calls Binance Hack Constructive for Ethereum" [ref=e672] [cursor=pointer]:
                    - /url: /en/news/read/tom-lee-calls-binance-hack-constructive-ethereum
              - generic [ref=e673]:
                - link "OpenAI and Other AI Developers Begin Implementing New Approaches Threatening Startups" [ref=e674] [cursor=pointer]:
                  - /url: /en/news/read/openai-other-ai-developers-begin-implementing-new-approaches-threatening
                  - img "OpenAI and Other AI Developers Begin Implementing New Approaches Threatening Startups" [ref=e676]
                - generic [ref=e677]:
                  - generic [ref=e678]:
                    - link "Technology" [ref=e679] [cursor=pointer]:
                      - /url: /en/news/technology
                    - generic [ref=e683]: 4 hours ago
                  - link "OpenAI and Other AI Developers Begin Implementing New Approaches Threatening Startups" [ref=e684] [cursor=pointer]:
                    - /url: /en/news/read/openai-other-ai-developers-begin-implementing-new-approaches-threatening
    - contentinfo [ref=e685]:
      - generic [ref=e686]:
        - generic [ref=e687]:
          - generic [ref=e688]:
            - link "UNUM" [ref=e689] [cursor=pointer]:
              - /url: /en
            - paragraph [ref=e691]: The world of finance in one place
            - link "Create account" [ref=e692] [cursor=pointer]:
              - /url: /en/register
          - generic [ref=e693]:
            - navigation "Information" [ref=e694]:
              - button "Information" [ref=e695] [cursor=pointer]
            - navigation "Contacts" [ref=e697]:
              - button "Contacts" [ref=e698] [cursor=pointer]
            - navigation "Sections" [ref=e700]:
              - button "Sections" [ref=e701] [cursor=pointer]
            - navigation "Legal information" [ref=e703]:
              - button "Legal information" [ref=e704] [cursor=pointer]
        - generic [ref=e706]:
          - generic [ref=e707]:
            - link "x" [ref=e708] [cursor=pointer]:
              - /url: https://x.com/unum_io
            - link "telegram" [ref=e711] [cursor=pointer]:
              - /url: https://t.me/unumeng
            - link "tiktok" [ref=e714] [cursor=pointer]:
              - /url: https://www.tiktok.com/@theunum.io_eng
            - link "instagram" [ref=e717] [cursor=pointer]:
              - /url: https://www.instagram.com/theunum_io
            - link "youtube" [ref=e720] [cursor=pointer]:
              - /url: https://www.youtube.com/@theunum.io_ENG
          - generic [ref=e723]: Ⓒ 2026 UNUM. All Rights Reserved.
  - alert [ref=e724]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import AxeBuilder from '@axe-core/playwright';
  3  | import { attach } from './helpers';
  4  | 
  5  | /**
  6  |  * Доступность: автоматический прогон axe по ключевым шаблонам.
  7  |  * Автопроверка ловит примерно треть проблем WCAG — остальное только руками,
  8  |  * поэтому провал здесь означает «точно есть», а зелёный не означает «всё хорошо».
  9  |  */
  10 | const PAGES = [
  11 |   ['главная', '/en'],
  12 |   ['новости', '/en/news'],
  13 |   ['котировки', '/en/quotes/crypto'],
  14 |   ['конвертер', '/en/tools/converter'],
  15 |   ['календарь', '/en/tools/economic-calendar'],
  16 | ];
  17 | 
  18 | for (const [name, url] of PAGES) {
  19 |   test(`a11y: ${name} без нарушений уровня A и AA`, async ({ page }, testInfo) => {
  20 |     await page.goto(url, { waitUntil: 'domcontentloaded' });
  21 |     await page.waitForLoadState('networkidle').catch(() => {});
  22 | 
  23 |     const results = await new AxeBuilder({ page })
  24 |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  25 |       .analyze();
  26 | 
  27 |     const serious = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  28 |     await attach(testInfo, 'axe', results.violations.map((v) => ({
  29 |       id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length,
  30 |       sample: v.nodes[0]?.html?.slice(0, 160),
  31 |     })));
  32 | 
> 33 |     expect(serious.map((v) => `${v.id} (${v.nodes.length})`), `критичные нарушения на ${url}`).toEqual([]);
     |                                                                                                ^ Error: критичные нарушения на /en/quotes/crypto
  34 |   });
  35 | }
  36 | 
```