# Relay | E-commerce conversation QA

A prototype for support leads investigating bot failures. Start with a transfer reason, inspect the exchange and test a revised response. All 24 examples are synthetic. No affiliation with BiteSpeed.

## Windows quick start
Open the extracted Relay folder in VS Code. Use Node 22.9+ and a PowerShell terminal. No packages to install.

    Copy-Item .env.example .env.local
    npm test
    npm run dev

Open http://127.0.0.1:3000. To enable Gemini, create a key at https://aistudio.google.com/apikey and put it after GEMINI_API_KEY= in .env.local. Change GEMINI_MODEL if your project offers a different text model. Restart the server after edits. Never share or commit the key.

## Demo
1. Filter by Transferred and open a refund conversation. Identify whether the handoff was justified.
2. Select Edit & reanalyse, then Gemini. Only use synthetic chats. Check the quoted evidence and coaching advice. This sends the selected transcript to Google.
3. Import sample.csv. CSV uses local rules only. My reviews resets on reload. The last customer reply is optional but the third column is required.
4. Compare both methods using a sarcastic ending such as “Great, another useless reply.” Check for false resolution.

## GitHub and Vercel
Use VS Code Source Control to initialise Git and publish to GitHub. Check .env.local is excluded. Import the repo into Vercel as Other, root at repository level, public as static output, no build command. Keep api at the root. For an open demo leave the key unset so visitors can use rules without consuming quota. Before enabling paid model access online add access controls and rate limits. Set secrets only in server environment variables and redeploy. Test the URL signed out before submitting.

## Verification
npm test checks sample counts, missing credentials and mocked provider transport. No live accuracy or business impact claims. Scoring is illustrative and human review is essential.
