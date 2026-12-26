# Relay — AI quality review for e-commerce support

![Prototype V3.1](https://img.shields.io/badge/Prototype-V3.1-5546CB) ![AI Gemini](https://img.shields.io/badge/AI-Gemini-2765BD) ![Backend Node.js](https://img.shields.io/badge/Backend-Node.js-16735E) ![Hosted on Vercel](https://img.shields.io/badge/Hosted_on-Vercel-202638)

[**Try the live demo**](https://relay-ai-mocha.vercel.app/) · [Benchmark results](#benchmark-results) · [Pilot design](#proposed-pilot) · [Run locally](#run-locally)

**A customer accepts an offer to speak to a person. Did the chatbot actually start the transfer?**

Relay helps e-commerce support teams spot gaps between what a chatbot promised and what the conversation shows. Reviewers can inspect the exact lines behind a classification, correct an outcome and identify patterns worth investigating.

**Try it in a minute.** Open the [demo](https://relay-ai-mocha.vercel.app/) with 24 simulated chats. Select **Failure insights → Inspect example**. Which line supports the assigned outcome? The demo uses keyword rules. To try Gemini, select **My workspace → Analyse** and enter a fictional exchange.

![Relay overview showing conversation outcomes, handling scores and customer intent across 39 saved analysis runs](assets/screenshots/overview.png)

*The screenshots show a development workspace with 39 saved analysis runs, including repeated cases across versions. The public demo opens with a separate dataset.*

## Case 11 · When an accepted handoff went unconfirmed

This exchange from the synthetic benchmark changed how I defined a transfer.

> **Customer** — My replacement also arrived broken.  
> **Bot** — Would you like to speak to a person?  
> **Customer** — Yes, please.

V2 marked this conversation **Transferred**. A support lead relying on that label might assume someone had taken over. The transcript ends before the bot confirms any action.

I changed the classification rules to distinguish five stages of escalation.

| Stage | Evidence in the conversation |
|---|---|
| Requested | The customer asks for a person. |
| Offered | The bot offers human assistance. |
| Accepted | The customer agrees to the offer. |
| Initiated | The transcript indicates that a transfer has started. |
| Connected | The transcript reports that an agent has joined. |

Relay now requires evidence of at least **Initiated** to count a transfer. In this case, V3 records **Accepted**, leaves the issue **Unresolved** and flags **Handoff unconfirmed**. A reviewer can check routing logs to find out what happened after the transcript ended.

![Case 11 showing the accepted escalation, unresolved outcome and missing handoff evidence](assets/screenshots/ai-analysis.png)

The bot scored **75/100** because it passed three of four handling checks. The customer still had a broken replacement. That is why Relay scores the bot’s handling separately from the customer’s outcome.

<details>
<summary><strong>How Relay scores a conversation</strong></summary>

Relay classifies each outcome as **Resolved**, **Transferred**, **Unresolved** or **Unclear**. It separately checks the quality of the bot’s response.

| Check | Review question |
|---|---|
| Empathy | Did the bot acknowledge frustration when appropriate? |
| Relevance | Did it address the customer's actual request? |
| Concrete action | Did it provide a meaningful next step? |
| Outcome or handoff | Is there evidence of resolution or transfer initiation? |

**Handling score = 100 × passed checks ÷ applicable checks.** Each applicable check has equal weight. A routine address change can receive full marks when empathy is unnecessary.

</details>

## How support teams can use Relay

| Who | Question | What Relay helps them do |
|---|---|---|
| Support lead | Which conversations need attention first? | Filter by outcome, inspect the transcript and prioritise unresolved cases. |
| Quality analyst | Can I verify the AI's judgement? | Check the highlighted evidence, record a human outcome and review disagreements. |
| AI product manager | What should we change in the bot? | Group recurring issues, inspect examples and turn failures into regression tests. |

**Example review decision.** In the saved workspace, **11 runs showed purchase-risk signals**, including five related to payments. A useful next step would be to inspect those five conversations for checkout friction, then compare them with transaction outcomes. The flags alone cannot establish lost revenue.

![Failure insights showing possible causes across 29 open or transferred runs and 11 purchase-risk flags](assets/screenshots/failure-insights.png)

<details>
<summary><strong>See the conversation queue and human review workflow</strong></summary>

Search chats or filter by outcome and possible cause. Open a result to see the transcript and the analysis method.

![Conversation queue with Gemini labels, sentiment, outcome and handling score](assets/screenshots/conversations.png)

Review the evidence before saving a human outcome. Saved reviews take precedence in dashboard outcome counts. The original AI prediction remains available for comparison.

![Human review controls with the handoff explanation and coaching suggestion](assets/screenshots/human-review.png)

</details>

## Benchmark results

I compared Relay's outcome labels with fixed Claude-generated labels for [20 synthetic conversations](benchmark.csv). The cases cover refunds, duplicate payments, failed deliveries, sarcasm, escalation and incomplete conversations.

**V2 matched 19 of 20 Claude reference labels (95%). V3 matched all 20 (100%).** The five percentage point gain came from one change in outcome, the unconfirmed handoff in Case 11.

| Comparison with fixed Claude labels | V2 | V3 with classification rules |
|---|---:|---:|
| Completed cases | 20/20 | 20/20 |
| Matching outcomes | 19/20 (95%) | 20/20 (100%) |
| Disagreements | 1 | 0 |

I completed the last two V3 evaluations separately. In Case 19, the customer disputed the exchange confirmation, so Relay marked the issue unresolved. In Case 20, the bot reported starting a transfer to dispatch. The transcript does not confirm an agent joined.

**What this establishes.** The revised logic handled a known failure in the regression set. The same examples informed development, and Claude supplied reference labels. This comparison cannot establish accuracy on unseen customer conversations.

<details>
<summary><strong>See the evaluation dashboard and case-by-case comparison</strong></summary>

These screenshots predate the final two V3 runs. The table above reports the completed benchmark. The top cards track human reviews. The screenshot shows just one human decision. The separate benchmark panel compares Relay with Claude.

![Evaluation dashboard separating one human review from the synthetic benchmark](assets/screenshots/ai-evaluation.png)

In row 11, Claude and V3 classify the conversation as unresolved. V2 marked it transferred.

![Case comparison table with the V2 disagreement highlighted in row 11](assets/screenshots/benchmark-comparison.png)

</details>

## Business value and success metrics

The first use case I would test is missed handoffs. A support lead has limited review time, and an accepted request can fall out of sight if the dashboard already counts it as transferred. Routing records give the team a way to verify what happened.

**Primary pilot metric** — verified missed handoffs found per reviewer-hour. Counting flags alone would reward a system that sends every conversation to review.

| Priority | Measure | How to calculate it |
|---|---|---|
| Primary | Review yield | Unique verified misses found ÷ total review hours, including false-alarm investigations |
| Guardrail | Missed-case rate | Verified misses reviewers overlooked ÷ all verified misses in the assigned sample |
| Guardrail | False-alarm share | Incorrectly flagged cases ÷ all flagged cases with known outcomes |
| Follow-up | Repeat contact rate | Customers returning about the same issue within seven days ÷ customers in the follow-up cohort |

These are proposed measures. The prototype has no production data on time saved, repeat contacts or revenue.

## Proposed pilot

**Would Relay help reviewers find more missed handoffs in the same amount of time?**

1. **Define a miss.** Agree on a time window with the support lead. Count a miss when the customer accepted a handoff and complete routing logs show no transfer started within that window. Keep cases with missing logs separate.
2. **Create an independent reference.** Have two reviewers label unseen, anonymised chats before seeing Relay’s output. Resolve disagreements using routing records. Include unflagged chats so missed cases can be measured.
3. **Compare workflows.** Randomly assign comparable batches to manual or Relay-assisted review. Rotate reviewers across both workflows with fresh cases and equal time budgets.
4. **Decide whether to expand.** Set acceptable error limits before the pilot. Expand to a second queue only if reviewers find more verified misses per hour and both guardrails stay within those limits. Otherwise, inspect disagreements and revise the rules.

## Product choices and trade-offs

| Decision | Benefit | Cost or limitation |
|---|---|---|
| Combine Gemini with explicit handoff rules | Handle known escalation errors consistently | Phrase rules can miss paraphrases, negation and multilingual chats. |
| Keep an **Unclear** outcome | Avoid forcing a judgement when evidence is missing | More cases require human inspection. |
| Store history in the browser | Let users explore without creating an account | Workspaces are tied to the browser profile and site address. |
| Offer a keyword demo and limit public Gemini requests | Keep the demo available when API quota is limited | Keyword analysis has less context. Only the local app supports Gemini batches. |

## How the product evolved

| Release | Product question | What changed |
|---|---|---|
| [V1](https://github.com/shreyarai-15/relay-ai/tree/v1.0.0) | Can we turn transcripts into a useful review queue? | Keyword and Gemini analysis, scoring and dashboard |
| [V2](https://github.com/shreyarai-15/relay-ai/tree/v2.0.0) | Can reviewers inspect and challenge the output? | CSV batches, evidence excerpts, contextual scoring and human feedback |
| [V3](https://github.com/shreyarai-15/relay-ai/tree/v3.0.0) | What happens when the model or API fails? | Escalation rules, benchmark comparison, coaching, retries and resume |
| [V3.1](https://github.com/shreyarai-15/relay-ai/tree/v3.1.0) | How can the public demo manage limited API capacity? | Redis-backed rate limits, public API safeguards and local-only Gemini batches |

During an early batch run, an API quota limit interrupted processing after 18 of 20 conversations. Restarting from scratch risked spending more quota on completed work. V3 preserves completed evaluations, detects duplicate transcripts and lets users resume. I observed retries during live testing and tested interrupted-batch recovery with simulated responses.

## How Relay works

<details>
<summary><strong>View the analysis and review workflow</strong></summary>

```mermaid
flowchart TD
    A[Single transcript or CSV] --> B{Analysis method}
    B -->|Keyword| C[Apply keyword rules]
    B -->|Gemini| D[Server requests Gemini analysis]
    D --> E[Validate fields and evidence]
    E --> F[Apply classification rules]
    C --> G[Score handling and show outcome]
    F --> G
    G --> H[Review evidence and save judgement]
    H --> I[Compare human and AI outcomes]
```

The public Vercel endpoint uses Upstash Redis for rate limiting. Gemini batch analysis is available through the local server and still sends transcripts to Google. The browser stores the review history. The Claude labels are fixed benchmark data.

</details>

## Run locally

Use Node.js 22.9 or later and Git. The keyword demo works without a Gemini key.

```bash
git clone https://github.com/shreyarai-15/relay-ai.git
cd relay-ai
npm test
npm run dev
```

Keep the terminal open and visit [http://127.0.0.1:3000](http://127.0.0.1:3000). Use the same browser profile and address to return to saved results.

**Enable Gemini.** Copy `.env.example` to `.env.local` in the project root. Set `GEMINI_API_KEY` and choose a `GEMINI_MODEL` available to your Google AI Studio project. Restart the local server. Keep credentials out of Git.

**Run the benchmark.** In **My workspace**, open **Conversations → Import CSV**, select `benchmark.csv`, choose Gemini and start the analysis. Open **AI evaluation → Compare case outcomes** to inspect individual results. Gemini calls consume quota and may incur charges. Model outputs can vary between runs.

<details>
<summary><strong>Repository map and test coverage</strong></summary>

The HTML and JavaScript dashboard connects to a Node.js backend. Use [sample.csv](sample.csv) to check the input format before importing your own fictional examples.

| Path | Responsibility |
|---|---|
| [public/index.html](public/index.html) | Dashboard, scoring, review workflow and browser storage |
| [api/analyse.js](api/analyse.js) | Server-side Gemini requests, response validation and public API safeguards |
| [server.js](server.js) | Local Node.js server |
| [test.js](test.js) | Automated checks, including simulated quota and storage failures |
| [benchmark.csv](benchmark.csv) | Synthetic evaluation set |
| [sample.csv](sample.csv) | Example import format |
| [.env.example](.env.example) | Local configuration template |
| [package.json](package.json) | Project scripts |
| [assets/screenshots](assets/screenshots/) | Product walkthrough images |

The test suite covers CSV handling, saved labels, scoring, evidence checks, handoffs, deduplication and batch recovery. Public-limit and storage-outage checks use mocked REST responses. Live provider behaviour requires separate verification.

</details>

## Privacy and limitations

Use fictional or anonymised transcripts. Gemini analysis sends submitted text to Google. Workspace history stays in the current browser and can be lost if site data is cleared. Relay cannot independently verify that a refund, delivery or transfer actually occurred. Review excerpts against the original transcript before acting on a flag.

## Roadmap

| Priority | Next step | Why this comes next |
|---|---|---|
| Now | Keep the 20 original cases and reference labels fixed for future regression tests. | Keep version comparisons consistent. |
| Next | Test unseen English and Hinglish examples, including negation and indirect requests. | Check where the current phrase rules break before expanding use. |
| Then | Pilot one support queue with access-controlled routing data. | Verify real handoffs and measure reviewer effort before building a shared workspace. |

---

Built by [Shreya Rai](https://github.com/shreyarai-15) · B.Tech, Electronics and Communication Engineering · IIIT Bhagalpur, Class of 2028

Independent AI product management portfolio project developed with AI-assisted engineering tools. All benchmark conversations are synthetic.
