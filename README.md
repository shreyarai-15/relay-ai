# Relay — AI quality review for e-commerce support

[**Try the live demo**](https://relay-ai-mocha.vercel.app/) · [See the benchmark](#benchmark-results) · [Run locally](#run-locally) · [V3.1 source](https://github.com/shreyarai-15/relay-ai/tree/v3.1.0)

**When a customer says “Yes, please” to an offer of human support, has the bot actually transferred them?**

Relay helps support leads and AI product managers investigate questions like this. It classifies conversation outcomes, highlights the evidence behind each decision and groups potential failures for human review.

**Try it in a minute.** Open the demo with 24 simulated chats. Select **Failure insights → Inspect example** and look for the line that supports the assigned outcome. The demo uses keyword rules and makes no AI calls. For Gemini analysis, choose **My workspace → Analyse** and use a fictional conversation.

![Relay overview showing conversation outcomes, handling scores and customer intent across 39 saved analysis runs](assets/screenshots/overview.png)

*The screenshots show a development workspace with 39 saved analysis runs, including repeated cases across versions. The public demo opens with a separate dataset.*

## The decision that changed Relay

A synthetic test case exposed a gap in how Relay counted transfers.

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

The bot scored **75/100** because it passed three of four handling checks. The customer still had a broken replacement. Keeping response quality and customer outcome separate makes that gap visible.

## From a dashboard signal to a product decision

| Who | Question | What Relay helps them do |
|---|---|---|
| Support lead | Which conversations need attention first? | Filter by outcome, inspect the transcript and prioritise unresolved cases. |
| Quality analyst | Can I verify the AI's judgement? | Check the highlighted evidence, record a human outcome and review disagreements. |
| AI product manager | What should we change in the bot? | Group recurring issues, inspect examples and turn failures into regression tests. |

In the saved workspace, **11 runs showed purchase-risk signals**, including five related to payments. A useful next step would be to inspect those five conversations for checkout friction, then compare them with transaction outcomes. The flags alone cannot establish lost revenue.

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

**On the same 18 cases, agreement rose from 17/18 in V2 to 18/18 in V3.** The difference was the handoff case above.

| Comparison with Claude | V2 | V3 with classification rules |
|---|---:|---:|
| Agreement on the 18 shared cases | 17/18 (94.4%) | 18/18 (100%) |
| Completed cases out of 20 | 20 | 18 |
| Agreement across all completed cases | 19/20 (95%) | 18/18 (100%) |
| Pending cases | 0 | 2 |

**What this establishes.** The revised logic handled a known failure in the regression set. The same examples informed development, and Claude supplied reference labels. This comparison cannot establish accuracy on unseen customer conversations.

<details>
<summary><strong>See the evaluation dashboard and case-by-case comparison</strong></summary>

The top cards track human reviews. The screenshot shows just one human decision. The separate benchmark panel compares Relay with Claude.

![Evaluation dashboard separating one human review from the synthetic benchmark](assets/screenshots/ai-evaluation.png)

In row 11, Claude and V3 classify the conversation as unresolved. V2 marked it transferred.

![Case comparison table with the V2 disagreement highlighted in row 11](assets/screenshots/benchmark-comparison.png)

</details>

## What I would test next

**Can Relay help reviewers catch more missed handoffs per hour without overwhelming them with false alarms?**

1. Collect unseen, anonymised conversations across intents. Have two reviewers independently label them before seeing Relay’s predictions. Resolve disagreements and verify actual handoffs against routing logs where available.
2. Randomly assign comparable batches to manual review or Relay-assisted review. Rotate reviewers across both workflows using different conversations.
3. Compare **verified missed handoffs found per reviewer-hour**. Track false alarms and missed cases alongside speed, so the team can tell whether prioritisation improves review quality.
4. If the assisted workflow finds more verified failures without increasing the missed-case rate, pilot it with one support queue. Otherwise, inspect disagreements before expanding.

These are proposed validation steps. No production efficiency or revenue gains have been measured.

## Product choices and trade-offs

| Decision | Benefit | Cost or limitation |
|---|---|---|
| Combine Gemini with explicit handoff rules | Handle known escalation errors consistently | Phrase rules can miss paraphrases, negation and multilingual chats. |
| Keep an **Unclear** outcome | Avoid forcing a judgement when evidence is missing | More cases require human inspection. |
| Store history in the browser | Let users explore without creating an account | Workspaces are tied to the browser profile and site address. |
| Offer a keyword demo and limit public Gemini requests | Keep the demo available when API quota is limited | Keyword analysis has less context. Bulk Gemini analysis runs locally. |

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

## How the product evolved

| Release | Product question | What changed |
|---|---|---|
| [V1](https://github.com/shreyarai-15/relay-ai/tree/v1.0.0) | Can we turn transcripts into a useful review queue? | Keyword and Gemini analysis, scoring and dashboard |
| [V2](https://github.com/shreyarai-15/relay-ai/tree/v2.0.0) | Can reviewers inspect and challenge the output? | CSV batches, evidence excerpts, contextual scoring and human feedback |
| [V3](https://github.com/shreyarai-15/relay-ai/tree/v3.0.0) | What happens when the model or API fails? | Escalation rules, benchmark comparison, coaching, retries and resume |
| [V3.1](https://github.com/shreyarai-15/relay-ai/tree/v3.1.0) | How can the public demo manage limited API capacity? | Redis-backed rate limits, public API safeguards and local-only Gemini batches |

During an early batch run, an API quota limit interrupted processing after 18 of 20 conversations. Restarting from scratch risked spending more quota on completed work. V3 preserves completed evaluations, detects duplicate transcripts and lets users resume. I observed retries during live testing and tested interrupted-batch recovery with simulated responses.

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
<summary><strong>Architecture, repository map and testing</strong></summary>

The HTML and JavaScript dashboard supports a keyword path and a Gemini path. The public Vercel API uses Upstash Redis for rate limiting. The server validates Gemini's structured response and supporting excerpts. Relay applies classification rules and displays the results for human review.

| Path | Responsibility |
|---|---|
| [public/index.html](public/index.html) | Dashboard, scoring, review workflow and browser storage |
| [api/analyse.js](api/analyse.js) | Server-side Gemini requests, response validation and public API safeguards |
| [server.js](server.js) | Local Node.js server |
| [test.js](test.js) | Automated checks, including simulated quota and storage failures |
| [benchmark.csv](benchmark.csv) | Synthetic evaluation set |
| [sample.csv](sample.csv) | Example import format |
| [package.json](package.json) | Project scripts |
| [assets/screenshots](assets/screenshots/) | Product walkthrough images |

The test suite covers CSV handling, saved labels, scoring, evidence checks, handoffs, deduplication and batch recovery. Public-limit and storage-outage checks use mocked REST responses. Live provider behaviour requires separate verification.

</details>

## Privacy and limitations

Use fictional or anonymised transcripts. Gemini analysis sends submitted text to Google. Workspace history stays in the current browser and can be lost if site data is cleared. Relay cannot independently verify that a refund, delivery or transfer actually occurred. Review excerpts against the original transcript before acting on a flag.

---

Built by [Shreya Rai](https://github.com/shreyarai-15) · B.Tech, Electronics and Communication Engineering · IIIT Bhagalpur, Class of 2028

Independent AI product management portfolio project developed with AI-assisted engineering tools. All benchmark conversations are synthetic.
