# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: generic/a11y.spec.ts >> a11y: /ar/news/read/former-openai-researcher-presents-plan-to-save-humanity-from-ai без нарушений уровня A и AA
- Location: tests/generic/a11y.spec.ts:12:3

# Error details

```
Error: критичные нарушения на /ar/news/read/former-openai-researcher-presents-plan-to-save-humanity-from-ai

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "color-contrast (4)",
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
        - navigation "breadcrumb" [ref=e75]:
          - list [ref=e76]:
            - listitem [ref=e77]:
              - link "Home" [ref=e78] [cursor=pointer]:
                - /url: /en
            - generic [ref=e79]: /
            - listitem [ref=e80]:
              - link "News" [ref=e81] [cursor=pointer]:
                - /url: /en/news
            - generic [ref=e82]: /
            - listitem [ref=e83]:
              - link "AI" [ref=e84] [cursor=pointer]:
                - /url: /en/news/ai
            - generic [ref=e85]: /
            - listitem [ref=e86]:
              - link "Former OpenAI researcher presents plan to save humanity from AI" [disabled] [ref=e87]
        - generic [ref=e88]:
          - link "AI" [ref=e89] [cursor=pointer]:
            - /url: /en/news/ai
          - heading "Former OpenAI researcher presents plan to save humanity from AI" [level=1] [ref=e90]
          - paragraph [ref=e91]: 7/13/2026, 11:31 AM • Editor
          - paragraph [ref=e92]: "(edited: 08/20/2026)"
        - article [ref=e94]:
          - generic [ref=e95]:
            - img "Former OpenAI researcher presents plan to save humanity from AI" [ref=e98] [cursor=pointer]
            - generic [ref=e99]:
              - paragraph [ref=e100]:
                - text: Former
                - link "OpenAI" [ref=e101] [cursor=pointer]:
                  - /url: /en/company/openai
                - text: "researcher Daniel Kokotajlo, who left the corporation in April 2024 due to fundamental disagreements with management regarding neural network safety issues, has presented a massive and meticulously crafted plan to prevent a potential catastrophe associated with the uncontrolled development of artificial intelligence. Together with the AI Futures Project organization, which he founded last year, Kokotajlo published a document titled AI 2040: Plan A, which serves as an optimistic alternative to his own grim AI 2027 forecast that predicted humanity's extinction or global dictatorship with a probability of up to thirty percent. The new scenario is positioned not as an inevitable prediction of the future, but as a practical recommendation containing a specific set of steps capable of significantly reducing existential risks. The key idea of the plan is the conclusion in 2029 of a historic international agreement between the United States and China to abandon the destructive race to create superintelligence, which without proper control would lead to the complete automation of AI development by 2030 and the total loss of human control over the technology."
              - paragraph [ref=e102]:
                - text: "The architecture of the proposed agreement relies on four fundamental principles: buying time for deep safety research, complete transparency of all AI developments, fair distribution of artificial intelligence among various companies and states, and the mandatory preservation of the reversibility of all technological processes. To ensure mutual trust between geopolitical rivals, the plan uses a unique verification system based on the fact that large computing clusters cannot be hidden from space satellites. Countries publicly declare all purchases of specialized AI chips, after which a temporary pause on new training runs is introduced, the observance of which is confirmed by special sensors installed directly at the data centers. The most radical element of the"
                - link "strategy" [ref=e103] [cursor=pointer]:
                  - /url: /en/company/microstrategy
                - text: becomes the concept of "mutually assured destruction of computing power," which the authors directly compare to the logic of nuclear deterrence during the Cold War. According to the developers' vision, new Chinese data centers should be physically built on Canadian territory, while American facilities should be located in Mongolia, that is, in places that are easiest for the opponent to attack in the event of a military conflict, creating a powerful deterrent against breaking the deal.
              - paragraph [ref=e104]: "The economic model of the plan assumes a colossal growth in global computing power from twenty million H100 equivalents in 2026 to sixty billion by 2034, which will allow the real US GDP in certain periods to reach fifty percent annual growth versus the usual three percent. However, inevitable automation will lead to a collapse in US employment from sixty-two percent in 2027 to just twelve percent by 2040. To compensate for massive job losses, experts propose introducing large-scale \"citizen dividends\" – regular payments to every adult citizen from revenues that the government will collect from corporations for permits on computations and the use of robots. According to calculations, by 2032 such a dividend will amount to forty-five thousand dollars per person, by 2035 it will grow to one million, and by 2039 it will reach a fantastic ten million dollars. Specialists also contrasted Plan A with four alternative scenarios: coalition pressure on China with the risk of war, attempts at internal regulation leading to oligarchy, minimal regulation with the threat of World War III, and a complete indefinite halt to development, which will inevitably lead to the collapse of the deal in the future."
            - generic [ref=e105]:
              - link "OpenAI" [ref=e106] [cursor=pointer]:
                - /url: /en/news/topic/openai
              - link "AI" [ref=e107] [cursor=pointer]:
                - /url: /en/news/topic/ai
              - link "hardware" [ref=e108] [cursor=pointer]:
                - /url: /en/news/topic/hardware
              - link "USA" [ref=e109] [cursor=pointer]:
                - /url: /en/news/topic/usa
              - link "Economy" [ref=e110] [cursor=pointer]:
                - /url: /en/news/topic/economy
          - button "Поделиться" [ref=e114] [cursor=pointer]
          - generic [ref=e117]:
            - heading "Popular news" [level=2] [ref=e118]
            - generic [ref=e119]:
              - generic [ref=e120]:
                - link "China’s DeepSeek has released an experimental model for image analysis" [ref=e121] [cursor=pointer]:
                  - /url: /en/news/read/chinas-deepseek-has-released-an-experimental-model-for-image-analysis
                  - img "China’s DeepSeek has released an experimental model for image analysis" [ref=e123]
                - generic [ref=e124]:
                  - generic [ref=e125]:
                    - link "AI" [ref=e126] [cursor=pointer]:
                      - /url: /en/news/ai
                    - generic [ref=e129]: 08/21/2026
                  - link "China’s DeepSeek has released an experimental model for image analysis" [ref=e130] [cursor=pointer]:
                    - /url: /en/news/read/chinas-deepseek-has-released-an-experimental-model-for-image-analysis
                  - generic [ref=e131]: DeepSeek has presented an experimental artificial intelligence model capable of processing visual queries. According to the company, its performance is approaching that of the leading model of its American competitor – Anthropic.
                  - generic [ref=e132]:
                    - generic [ref=e133]:
                      - link "Innovation" [ref=e134] [cursor=pointer]:
                        - /url: /en/news/topic/innovation
                      - link "DeepSeek" [ref=e135] [cursor=pointer]:
                        - /url: /en/news/topic/deepseek
                      - link "AI" [ref=e136] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                    - generic [ref=e137]: Editor
              - generic [ref=e139]:
                - link "The Ethereum Foundation has launched the better codes competition for AI agents" [ref=e140] [cursor=pointer]:
                  - /url: /en/news/read/the-ethereum-foundation-has-launched-the-better-codes-competition-for-ai-agents
                  - img "Ethereum Foundation запустила конкурс better codes для ИИ-агентов" [ref=e142]
                - generic [ref=e143]:
                  - generic [ref=e144]:
                    - link "AI" [ref=e145] [cursor=pointer]:
                      - /url: /en/news/ai
                    - generic [ref=e148]: 08/21/2026
                  - link "The Ethereum Foundation has launched the better codes competition for AI agents" [ref=e149] [cursor=pointer]:
                    - /url: /en/news/read/the-ethereum-foundation-has-launched-the-better-codes-competition-for-ai-agents
                  - generic [ref=e150]: The non-profit Ethereum Foundation has launched better codes – an open research competition in which AI agents will compete to improve the mathematically proven security of the koalaIRS12 cryptographic problem.
                  - generic [ref=e151]:
                    - generic [ref=e152]:
                      - link "Innovation" [ref=e153] [cursor=pointer]:
                        - /url: /en/news/topic/innovation
                      - link "AI" [ref=e154] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                      - link "Ethereum" [ref=e155] [cursor=pointer]:
                        - /url: /en/news/topic/ethereum
                    - generic [ref=e156]: Editor
              - generic [ref=e158]:
                - link "Google DeepMind Researcher introduces AI Agent to Test Scientific Hypotheses" [ref=e159] [cursor=pointer]:
                  - /url: /en/news/read/google-deepmind-researcher-introduces-ai-agent-to-test-scientific-hypotheses
                  - img "Исследователь Google DeepMind представил ИИ-агента для проверки научных гипотез" [ref=e161]
                - generic [ref=e162]:
                  - generic [ref=e163]:
                    - link "AI" [ref=e164] [cursor=pointer]:
                      - /url: /en/news/ai
                    - generic [ref=e167]: 08/13/2026
                  - link "Google DeepMind Researcher introduces AI Agent to Test Scientific Hypotheses" [ref=e168] [cursor=pointer]:
                    - /url: /en/news/read/google-deepmind-researcher-introduces-ai-agent-to-test-scientific-hypotheses
                  - generic [ref=e169]: Kevin Murphy, a researcher at Google DeepMind, introduced a new system called Model Discovery Agent. This innovative tool is a specialized AI agent designed to automate and accelerate the verification
                  - generic [ref=e170]:
                    - generic [ref=e171]:
                      - link "Innovation" [ref=e172] [cursor=pointer]:
                        - /url: /en/news/topic/innovation
                      - link "Google" [ref=e173] [cursor=pointer]:
                        - /url: /en/news/topic/google
                      - link "AI" [ref=e174] [cursor=pointer]:
                        - /url: /en/news/topic/ai
                    - generic [ref=e175]: Editor
    - contentinfo [ref=e177]:
      - generic [ref=e179]:
        - generic [ref=e180]:
          - generic [ref=e181]: Information
          - generic [ref=e182]:
            - generic [ref=e183]: Unum Innovations FZCO
            - generic [ref=e184]: IFZA License No. 40871
            - link "info@theunum.io" [ref=e185] [cursor=pointer]:
              - /url: mailto:info@theunum.io
        - navigation [ref=e186]:
          - generic [ref=e187]: Contacts
          - list [ref=e188]:
            - listitem [ref=e189]:
              - link "About" [ref=e190] [cursor=pointer]:
                - /url: /en/about
            - listitem [ref=e191]:
              - button "Support" [ref=e192] [cursor=pointer]
            - listitem [ref=e193]:
              - link "Advertising on the platform" [ref=e194] [cursor=pointer]:
                - /url: /en/advertising
        - navigation [ref=e195]:
          - generic [ref=e196]: Sections
          - list [ref=e197]:
            - listitem [ref=e198]:
              - link "News" [ref=e199] [cursor=pointer]:
                - /url: /en/news
            - listitem [ref=e200]:
              - link "Quotes" [ref=e201] [cursor=pointer]:
                - /url: /en/quotes
            - listitem [ref=e202]:
              - link "Charts" [ref=e203] [cursor=pointer]:
                - /url: /en/charts
            - listitem [ref=e204]:
              - link "Tools" [ref=e205] [cursor=pointer]:
                - /url: /en/tools
            - listitem [ref=e206]:
              - link "Broker Ratings" [ref=e207] [cursor=pointer]:
                - /url: /en/ratings/brokers
        - navigation [ref=e208]:
          - generic [ref=e209]: Legal information
          - list [ref=e210]:
            - listitem [ref=e211]:
              - link "Disclaimer" [ref=e212] [cursor=pointer]:
                - /url: /en/disclaimer
            - listitem [ref=e213]:
              - link "Terms of Use" [ref=e214] [cursor=pointer]:
                - /url: /en/terms-of-use
            - listitem [ref=e215]:
              - link "Privacy Policy" [ref=e216] [cursor=pointer]:
                - /url: /en/privacy-policy
            - listitem [ref=e217]:
              - link "Cookie Policy" [ref=e218] [cursor=pointer]:
                - /url: /en/cookie-policy
            - listitem [ref=e219]:
              - button "Cookie settings" [ref=e220] [cursor=pointer]
            - listitem [ref=e221]:
              - link "Personal Data Processing Policy" [ref=e222] [cursor=pointer]:
                - /url: /en/personal-data-policy
            - listitem [ref=e223]:
              - link "Public offer for advertising services" [ref=e224] [cursor=pointer]:
                - /url: /en/public-offer
      - generic [ref=e226]:
        - generic [ref=e227]:
          - text: Ⓒ 2026 UNUM. All Rights Reserved.
          - generic "site = package.json · api = GET /health/live" [ref=e228]: · v0.2.17 · api v0.0.6
        - generic [ref=e229]:
          - link "telegram" [ref=e230] [cursor=pointer]:
            - /url: https://t.me/unumeng
          - link "x" [ref=e233] [cursor=pointer]:
            - /url: https://x.com/unum_io
          - link "instagram" [ref=e236] [cursor=pointer]:
            - /url: https://www.instagram.com/theunum_io
          - link "tiktok" [ref=e239] [cursor=pointer]:
            - /url: https://www.tiktok.com/@theunum.io_eng
          - link "youtube" [ref=e242] [cursor=pointer]:
            - /url: https://www.youtube.com/@theunum.io_ENG
  - alert [ref=e245]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import AxeBuilder from '@axe-core/playwright';
  3  | import { attach, samplePages } from './helpers';
  4  | 
  5  | /**
  6  |  * Доступность: автоматический прогон axe по выборке страниц сайта (см.
  7  |  * samplePages в helpers — та же логика «по странице на секцию», что у
  8  |  * Lighthouse). Автопроверка ловит примерно треть проблем WCAG — провал
  9  |  * здесь означает «точно есть», зелёный не означает «всё хорошо».
  10 |  */
  11 | for (const url of samplePages()) {
  12 |   test(`a11y: ${url} без нарушений уровня A и AA`, async ({ page }, testInfo) => {
  13 |     await page.goto(url, { waitUntil: 'domcontentloaded' });
  14 |     await page.waitForLoadState('networkidle').catch(() => {});
  15 | 
  16 |     const results = await new AxeBuilder({ page })
  17 |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  18 |       .analyze();
  19 | 
  20 |     const serious = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
  21 |     await attach(testInfo, 'axe', results.violations.map((v) => ({
  22 |       id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length,
  23 |       sample: v.nodes[0]?.html?.slice(0, 160),
  24 |     })));
  25 | 
> 26 |     expect(serious.map((v) => `${v.id} (${v.nodes.length})`), `критичные нарушения на ${url}`).toEqual([]);
     |                                                                                                ^ Error: критичные нарушения на /ar/news/read/former-openai-researcher-presents-plan-to-save-humanity-from-ai
  27 |   });
  28 | }
  29 | 
```