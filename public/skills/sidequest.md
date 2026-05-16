The user wants to capture a tangent idea as a todo without losing their current flow.

1. Get the current working directory to identify the project root.
2. Check if `.claude/todos.md` exists there. If not, create it with this header:
   ```
   # Todos
   ```
3. Append this line under the existing items:
   `- [ ] $ARGUMENTS — added YYYY-MM-DD`
   Use today's actual date.
4. Confirm with a single short line, e.g. "Sidequest saved."

Nothing else. Keep it fast and frictionless — the user is in the middle of something else.
