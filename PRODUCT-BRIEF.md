# Relay | Product brief

**Decision** Which bot behaviour should a commerce support team investigate first?

**Hypothesis** Reviewing handoffs by cause and checking transcript evidence can reduce review time without hiding unresolved issues. Some transfers are necessary for policy exceptions or customer requests.

**Workflow** Import synthetic conversations, filter the review queue, inspect a case, request a Gemini second opinion and compare the proposed response with the original. No automatic replies are sent.

**Baseline** Keyword rules label 12 of 24 fictional conversations resolved, six transferred and six unclear. These counts describe the fixture only. Average quality is 62.5/100 before display rounding. Equal weights for empathy, relevance, action and outcome are provisional.

**Validation plan** Have two reviewers independently label 30 unseen fictional chats, including sarcasm, abandoned sessions and explicit requests for a person. Resolve disagreements before comparing rules and Gemini. Measure false resolutions divided by all predicted resolutions, transfer recall and median review time. Track cost per review. A matched quote alone does not prove a correct interpretation.

**Limitations** English text only. CSV uses rules, Gemini processes one conversation at a time. No order-system verification, voice processing or persistent history. Sales risk is a hypothesis, not measured lost revenue.
