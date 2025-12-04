# Git Commit Convention (Conventional Commits)

All AI-generated and human-generated commits must follow this strict format: `type(scope): description`

## Allowed Types

`feat:`: A new feature (e.g., `feat(auth): add login endpoint`)

`fix:`: A bug fix (e.g., `fix(orders): calculate total correctly`)

`docs:`: Documentation only changes

`style:`: Formatting, missing semi-colons, etc. (no code change)

`refactor:`: A code change that neither fixes a bug nor adds a feature

`perf:`: A code change that improves performance

`test:`: Adding missing tests or correcting existing tests

`chore:`: Changes to the build process or auxiliary tools (e.g., eslint config)

`revert:`: Reverting a previous commit

`ci:`: Changes to our CI configuration files and scripts (e.g., GitHub Actions, Docker)

## Rules

`Scope`: Optional, but recommended. Use the module name (e.g., `auth`, `payment`, `ui`).

Description: Use the imperative, present tense: `"change"` not `"changed"` nor `"changes"`.

Length: The subject line should be no longer than 72 characters.

Body: (Optional) Motivation for the change. Wrap lines at 72 characters.

Footer: (Optional) Reference breaking changes or issue IDs.

## Breaking Changes

If a commit introduces a breaking change, append a `!` after the type/scope, or include `BREAKING CHANGE:` in the footer.

Example: `feat(api)!: remove v1 search endpoint`


Example Footer:

BREAKING CHANGE: The `graphQL` API has changed the `user` type definition.


## Issue References

If the commit resolves a specific issue, include the reference at the end of the subject or in the footer.

Example: `feat(auth): add Google OAuth support (#142)`

## Examples

Good:

`feat(users): add password hashing service`
`fix(frontend): resolve hydration error on dashboard (#45)`
`chore(deps): upgrade nestjs to v10`

Bad:

`Added login` (Wrong tense, no type)
`Fixed bug` (Vague)
`feat: update` (Too short, no context)

## AI-Specific Instructions

Do not invent types: Only use the types listed above.

Do not use emojis: Commits should be text-only to ensure compatibility with all terminal tools.

Squash commits: If the AI generates multiple steps for a single logical change, squash them into one coherent commit message before finalizing.