# Git Commit Message Guidelines
1. Use the Conventional Commits style:
    - `feat:` for new features
    - `fix:` for bug fixes
    - `refactor:` for code restructuring with no behavior change
    - `docs:` for documentation changes
    - `chore:` for maintenance tasks
    - `test:` for adding or updating tests
    - `build:` for CI/CD or build system changes
    - `perf:` for performance improvements

2. The first line (summary) must:
    - be ≤ 72 characters
    - start with the type (e.g., `feat:`, `fix:`)
    - be written in the imperative mood (e.g., "add", "fix", "update")
    - briefly describe what changed

3. After a blank line, include a detailed description:
    - Explain the reasoning behind the change
    - Mention any side effects or follow-up work
    - Bullet points are allowed

4. If the commit fixes an issue, append:
    - `"Refs #123"` or `"Fixes #123"`

5. Do NOT include auto-generated, ambiguous, or vague messages.
