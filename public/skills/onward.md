The user wants to get back up to speed — either after clearing context or after using /compact. Work through these steps in order:

**1. Where you are**
Read the current working directory. State the repo name and infer the project type (check package.json, Cargo.toml, go.mod, etc.). Pull any relevant one-liner description from your memory if it exists.

**2. Project context**
Your memory files are already loaded. Synthesize the most actionable context for the current project — what was in progress, key decisions, known constraints. Be selective: only surface things that would actually change what the user does next. Keep this section short.

**3. Open todos**
Read `.claude/todos.md` in the current directory. List all unchecked items (`- [ ]`). If the file doesn't exist or there are no open items, skip this section.

**4. Wrap up**
Ask: "Any of these todos done?" If the user says yes, update `.claude/todos.md` by marking the relevant items as `- [x]`.

---

Format with bold section headers. Be concise — the goal is to get the user oriented and working again as fast as possible, not to write a report.
