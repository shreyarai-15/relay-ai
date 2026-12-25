# Relay — AI Conversation Quality Intelligence

An AI-powered conversation quality analyser that helps e-commerce
support teams identify chatbot failures, evaluate customer outcomes,
investigate escalations and discover opportunities for improvement.

![Version](https://img.shields.io/badge/Version-V3-6547D9)
![AI](https://img.shields.io/badge/AI-Gemini-4285F4)
![Backend](https://img.shields.io/badge/Backend-Node.js-339933)
![Status](https://img.shields.io/badge/Status-Working%20Prototype-16A085)

## 01. Problem Statement

As e-commerce businesses adopt AI-powered customer support,
evaluating the quality of automated conversations becomes
increasingly important.

A chatbot may respond to a customer without resolving their issue.
It may incorrectly confirm an action, initiate unnecessary escalations
or overlook signals of purchase abandonment.

Support teams need visibility into questions such as:

- Are customer issues actually being resolved?
- Why are conversations being transferred to human agents?
- Where does the chatbot fail to understand customer intent?
- Which interactions indicate potential purchase abandonment?
- How reliable are automated quality assessments?

Relay explores how AI-assisted conversation evaluation can help
teams investigate these questions at scale.

## 02. Product Overview

Relay converts customer support transcripts into structured
quality assessments and actionable review recommendations.

The product supports individual conversation analysis, bulk CSV
processing, evidence extraction, human feedback and cross-model
evaluation.

### Target Users

| User | Primary Need |
|---|---|
| AI Product Manager | Identify recurring failures and prioritise improvements |
| Customer Support Manager | Monitor resolution and escalation patterns |
| Quality Analyst | Reduce repetitive conversation review effort |
| Prompt Engineer | Investigate incorrect or inadequate chatbot responses |
| E-commerce Operations Manager | Identify potential customer experience and purchase risks |

## 03. Core Features

| Feature | Capability |
|---|---|
| AI Conversation Analysis | Analyse transcripts using Gemini |
| Intent Classification | Categorise customer queries |
| Sentiment Detection | Identify positive, neutral and negative interactions |
| Resolution Tracking | Classify conversation outcomes |
| Escalation Detection | Distinguish different handoff stages |
| Quality Scoring | Evaluate applicable handling criteria |
| Evidence Extraction | Highlight supporting transcript excerpts |
| Failure Insights | Identify possible causes of unsuccessful interactions |
| Purchase Risk Detection | Flag potential purchase abandonment signals |
| Human Review | Allow reviewers to validate or correct predictions |
| Cross-Model Evaluation | Compare outcomes against a fixed Claude-labelled benchmark |
| Bulk Processing | Analyse CSV datasets with retry and resume support |
| CSV Export | Export structured evaluation results |

## 04. Product Workflow

```mermaid
flowchart TD
    A[Customer Conversation] --> B[Individual Input or CSV Upload]
    B --> C{Analysis Engine}
    C --> D[Keyword Rules]
    C --> E[Gemini API]
    E --> F[Structured Response Validation]
    F --> G[Classification Guardrails]
    D --> G
    G --> H[Quality Assessment]
    H --> I[Analytics Dashboard]
    H --> J[Human Review]
    H --> K[Failure Insights]
    J --> L[Evaluation Metrics]
```

## 05. Conversation Quality Framework

Relay evaluates chatbot responses across four dimensions.

| Dimension | Evaluation Criteria |
|---|---|
| Empathy | Does the bot acknowledge customer frustration when appropriate? |
| Relevance | Does the response address the actual customer query? |
| Concrete Action | Does the bot provide a meaningful next step? |
| Outcome or Handoff | Is there evidence of resolution or an initiated handoff? |

### Scoring Methodology

```text
Handling Score = (Passed Checks / Applicable Checks) × 100
```

Criteria marked as not applicable are excluded from the denominator.

For example, a successful address change may receive a full score
even when an empathetic response is unnecessary.

Handling quality and customer resolution are evaluated separately.
An appropriate escalation can receive a high handling score while
the underlying customer issue remains pending.

## 06. AI Evaluation Methodology

Relay uses a combination of:

- Gemini-based structured conversation evaluation
- Deterministic classification guardrails
- A fixed Claude-labelled comparison dataset
- Human-in-the-loop outcome validation

### Evaluation Dataset

A synthetic dataset of 20 e-commerce support conversations was
created to test scenarios including:

- Delayed refunds
- Duplicate payments
- Failed deliveries
- Customer sarcasm
- Incorrect confirmations
- Purchase abandonment
- Successful resolutions
- Human escalations
- Incomplete conversations

### Benchmark Results

| Metric | V2 | V3 |
|---|---:|---:|
| Completed benchmark cases | 20 | 18 |
| Agreement with Claude | 19/20 | 18/18 |
| Agreement rate | 95% | 100% |
| Pending cases | 0 | 2 |

On the same 18 completed cases, agreement increased from
94.44% in V2 to 100% in V3.

V3 results include deterministic classification guardrails.

### Interpretation

Cross-model agreement measures consistency between evaluators.
It does not establish model accuracy.

The benchmark is synthetic and informed subsequent product
improvements. Independent testing on unseen conversations and
additional human-labelled data are required to assess generalisation.

## 07. Product Iteration — An Identified AI Failure

### Scenario

> **Customer:** My replacement also arrived broken.
>
> **Bot:** Would you like to speak to a person?
>
> **Customer:** Yes, please.

### Observed Classification

| Evaluator | Outcome |
|---|---|
| Gemini — V2 | Transferred |
| Claude | Unresolved |
| Manual assessment | Unresolved |
| Relay — V3 | Unresolved |

### Problem Identified

The original evaluation incorrectly interpreted customer acceptance
of an escalation offer as evidence that a transfer had started.

This could inflate reported escalation counts and obscure unresolved
customer complaints.

### Product Improvement

V3 introduces explicit escalation stages.

| Stage | Definition |
|---|---|
| Requested | Customer requests human assistance |
| Offered | Bot offers human assistance |
| Accepted | Customer accepts the offer |
| Initiated | Transcript indicates that a transfer has started |
| Connected | Transcript reports a connection to a human agent |

The revised classification logic distinguishes customer acceptance
from transfer initiation.

### Result

The previously misclassified conversation was correctly identified
as unresolved during regression testing.

## 08. Product Evolution

| Version | Focus | Key Developments |
|---|---|---|
| V1 | Product feasibility | Keyword analysis, Gemini integration, quality scoring and dashboard |
| V2 | Evaluation and usability | Bulk AI processing, contextual scoring, evidence extraction and human feedback |
| V3 | Reliability and iteration | Escalation guardrails, cross-model benchmarking, retry logic and actionable recommendations |

### Engineering Challenge — API Rate Limits

During V2 testing, bulk processing stopped after 18 of 20
conversations due to an API quota limitation.

Restarting the original batch could result in duplicate processing
and unnecessary API consumption.

V3 introduced:

- Automatic retries with increasing delays
- Duplicate transcript detection
- Preservation of completed evaluations
- Resumable CSV processing
- Actionable quota error messages

Retry behaviour was observed during live testing. Interrupted batch
recovery was also tested using simulated API responses.

## 09. Business Value

Relay is designed to support three business objectives.

### Operational Efficiency

- Reduce repetitive manual quality review effort.
- Prioritise conversations requiring investigation.
- Identify potentially avoidable escalations.

### Customer Experience

- Detect unresolved customer complaints.
- Investigate incorrect chatbot confirmations.
- Improve response relevance and escalation handling.

### Revenue Protection

- Identify explicit purchase abandonment signals.
- Investigate payment and checkout friction.
- Prioritise conversations associated with potential sales risk.

Purchase-risk flags indicate opportunities for investigation.
Actual revenue impact requires transaction and conversion data.

## 10. Success Metrics

| Metric | Purpose |
|---|---|
| Verified Resolution Rate | Measure confirmed customer outcomes |
| False Resolution Rate | Identify incorrect resolution predictions |
| Human–AI Agreement | Evaluate consistency with human reviewers |
| Cross-Model Agreement | Investigate classification differences |
| Escalation Rate | Monitor human handoff frequency |
| Batch Completion Rate | Measure processing reliability |
| Review Time per Conversation | Evaluate potential operational efficiency |
| Repeat Contact Rate | Assess whether customer issues remain unresolved |

These metrics form the proposed evaluation framework.
Some require additional production data and integrations.

## 11. Technical Architecture

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js |
| AI Model Integration | Google Gemini API |
| Response Format | Structured JSON |
| Evaluation Logic | JavaScript rules and AI-assisted classification |
| Storage | Browser Local Storage |
| Data Import and Export | CSV |
| Version Control | Git and GitHub |

### AI Processing Pipeline

1. Validate the submitted transcript.
2. Send the transcript to the backend.
3. Request structured evaluation from Gemini.
4. Validate response fields and supporting evidence.
5. Apply classification and coaching guardrails.
6. Calculate the handling score.
7. Store and display the evaluation.
8. Allow human review and outcome correction.

## 12. Repository Structure

| File or Directory | Purpose |
|---|---|
| `api/analyse.js` | Gemini API integration and response validation |
| `public/index.html` | Dashboard, evaluation logic and user interface |
| `server.js` | Local development server |
| `test.js` | Automated application tests |
| `benchmark.csv` | 20 synthetic evaluation conversations |
| `sample.csv` | Example CSV input |
| `.env.example` | Environment configuration template |
| `package.json` | Project configuration and scripts |

## 13. Getting Started

### Prerequisites

- Node.js 22.9 or later
- Git
- Gemini API key for AI-powered analysis

### Clone the repository

```bash
git clone https://github.com/shreyarai-15/relay-ai.git
cd relay-ai
```

### Configure environment variables

Create a `.env.local` file using `.env.example` as a template.

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Use a model available to your Google AI Studio project.

Never commit your actual API key.

### Run automated tests

```bash
npm test
```

### Start the application

```bash
npm run dev
```

Open the application at http://127.0.0.1:3000.

The keyword-based demo can be explored without a Gemini API key.

### Run the evaluation benchmark

1. Select My workspace.
2. Navigate to Conversations.
3. Select Import CSV.
4. Upload `benchmark.csv`.
5. Select Gemini.
6. Start the analysis.
7. Open AI Evaluation to compare case outcomes.

Gemini analysis consumes API quota and may incur charges.

## 14. Privacy and Limitations

- Use fictional or anonymised conversations.
- Gemini analysis sends submitted transcripts to Google.
- Conversation history is stored in the current browser.
- The application does not verify actual backend transactions.
- Escalation detection relies on transcript evidence.
- English-language phrase rules may miss paraphrases or negation.
- AI-generated explanations require human verification.
- The current benchmark is small and synthetic.
- Public production deployment requires appropriate access controls,
  rate limiting and data protection measures.

## 15. Future Roadmap

- Independent evaluation using unseen conversations
- Expanded human-labelled evaluation datasets
- Multilingual and Hinglish conversation support
- Voice transcript analysis
- Prompt and model version comparison
- Historical performance analytics
- Role-based access and persistent cloud storage
- Integration with customer support platforms

## 16. Key Product Learnings

- A resolved conversation requires supporting evidence.
- Customer acceptance and transfer initiation are distinct events.
- High cross-model agreement does not guarantee correctness.
- AI-generated explanations can contain unsupported assumptions.
- API reliability directly affects product usability.
- Human oversight remains important when evaluating AI systems.

## Author

**Shreya Rai**

B.Tech — Electronics and Communication Engineering  
Indian Institute of Information Technology Bhagalpur  
Batch of 2028

[GitHub](https://github.com/shreyarai-15)

---

Relay is an independent AI product management portfolio project
developed with AI-assisted engineering tools. All benchmark
conversations are synthetic.