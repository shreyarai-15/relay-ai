# Relay V2 • Conversation quality review
A local Node.js prototype for e-commerce support teams. Independent project using fictional data.

## Start
Use Node 22.9+ and open this folder in VS Code. Stop V1 with Ctrl+C. Copy your existing .env.local alongside package.json. Never commit or share it. No dependencies to install.

    npm test
    npm run dev

Open http://127.0.0.1:3000 and hard refresh. Reviews persist locally per browser origin until cleared. Use anonymised or fictional data only. Export before clearing browser data. Reanalysis creates a separate observation. V1 session history is not migrated.

## 60-second demo
1. Begin on Demo. The 24 fictional examples use simple keyword rules. Inspect a transferred case and explain why a good handoff differs from resolution.
2. Import sample.csv with Gemini. Confirm three sequential requests. Check quotas before running larger samples. Stop after current preserves completed rows. Retrying a whole batch may duplicate rows.
3. Open a result. Compare exact quotes with model judgements. Empathy is excluded when unnecessary. Each remaining check carries equal weight.
4. Save a human outcome, then open AI evaluation. Agreement compares human outcomes with original predictions. Labels are visible to reviewers, so this is an assisted audit, not blind validation.
5. Inspect Failure insights and export CSV. Cause labels are hypotheses. No lost sales or financial savings are measured.

## Boundaries
The Gemini mode sends text to Google using your server key. The model can still infer unsupported actions. Verify recommendations. Only expose a rules demo without a key publicly until the server has authentication, usage limits and abuse controls. Keep .env.local private. No production deployment is included.

## First evaluation
V1-results.csv records five distinct scripted examples from the initial Gemini run. All five outcomes matched the expected categories. For the resolved address change, empathy was irrelevant. V2 makes this conditional. Repeat the same scenarios before claiming any improvement. Tests use simulated provider responses and mock browser elements.
