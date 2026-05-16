Review the current conversation and save anything worth keeping to long-term memory. Work through each memory type in order:

**1. User memories** — Did you learn anything new about the user's role, expertise, background, or preferences? If so, save or update a `user_*.md` memory file.

**2. Feedback memories** — Did the user correct your approach, confirm something non-obvious worked, or express a strong preference about how you should work? Save or update a `feedback_*.md` memory file. Include a **Why:** and **How to apply:** line.

**3. Project memories** — Did you learn about ongoing work, goals, decisions, constraints, or deadlines that aren't derivable from the code? Save or update a `project_*.md` memory file. Include a **Why:** and **How to apply:** line. Convert any relative dates to absolute dates.

**4. Reference memories** — Did you learn where things live in external systems (Linear, Notion, Grafana, Slack, etc.)? Save or update a `reference_*.md` memory file.

For each memory saved or updated, add or update its entry in `MEMORY.md` (one line, under ~150 chars: `- [Title](file.md) — one-line hook`).

**Rules:**
- Do NOT save: code patterns, file paths, git history, debugging recipes, or anything already in CLAUDE.md.
- Do NOT duplicate existing memories — check MEMORY.md first and update in place if relevant.
- If nothing new was learned in a category, skip it silently.

When done, respond with a single line listing what was saved (or "Nothing new to save." if the conversation had no memorable content).
