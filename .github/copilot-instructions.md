# GitHub Copilot instructions for Theboss ⚙️

Summary
- Repository currently contains only `README.md` and no source code or CI. The default branch is `main`.

Primary goal for an AI coding agent
- Clarify the intended language, runtime, and high-level project purpose with the owner before making large design decisions.
- If the owner confirms a language and goal, scaffold a minimal, idiomatic project layout and CI that makes it easy to iterate.

What you can safely do without confirmation ✅
- Create a repository scaffold (pick sensible defaults and call out choices in the PR):
  - For JavaScript/TypeScript: add `package.json`, `src/`, `test/`, `README.md` updates, and a simple `npm test` script (jest or vitest).
  - For Python: add `pyproject.toml` or `setup.cfg`, `src/`, `tests/`, and `pytest` config.
  - Add a simple `LICENSE` if asked.
- Add a GitHub Actions CI workflow at `.github/workflows/ci.yml` that runs lint + unit tests for the chosen platform.
- Add a README section that documents how to build, test, and run the project locally.

What to explicitly ask the maintainer before proceeding ❓
- Which programming language and runtime should be used?
- Are there preferred tools (test runner, linter, formatter, package manager)?
- Should we follow a specific project structure or frameworks already used by the team?

Project-specific notes discovered by inspection 🔎
- Only `README.md` is present. No obvious conventions, scripts, or services to follow.
- Default branch: `main`. Repository owner: `kirstiea70` (use when opening PRs).

Scaffolding examples (copy/adapt into the PR description) ✍️
- JS/TS minimal set:
  - files: `package.json`, `src/index.js` or `src/index.ts`, `test/index.test.js`, `.eslintrc.json`, `.prettierrc`
  - CI: run: `npm ci && npm test` on Node LTS
  - Scripts: `test`, `lint`, `format`
- Python minimal set:
  - files: `pyproject.toml`, `src/packagename/__init__.py`, `tests/test_basic.py`
  - CI: run: `python -m venv .venv && .venv/bin/pip install -e .[test] && pytest`

PR & commit guidance for the agent ✅
- Keep each PR focused and small. Use branch names like `feature/<short-desc>` or `fix/<short-desc>`.
- Include a short description of why changes are needed and how to validate them locally.
- If scaffolding, include a `TODO` list in the PR body for follow-up tasks (docs, additional tests, integration points).

When adding features or refactors
- Add at least one unit test that demonstrates the feature's expected behavior and a minimal test harness that runs in CI.
- Update `README.md` with explicit commands to reproduce the behavior locally.
- If adding external integrations, add mock or interface abstractions so unit tests don't call external services by default.

When you can't proceed
- If the required project language, scope, or expected behavior is ambiguous, open a short issue describing what you need and tag the owner.

Files and locations to reference in your PRs
- `README.md` - update with build/run/test instructions
- `.github/workflows/ci.yml` - CI config for tests and linters
- `src/` and `tests/` - canonical source and tests locations

Contact & feedback
- After opening a PR, request a review from `kirstiea70` (repo owner) and list the questions you asked during implementation.

---

If you want, I can:
- Propose a concrete scaffold for a language you choose and open a PR with the scaffold and CI, or
- Start by opening an issue that lists the decisions needed (language, test tools, CI) so we can get explicit guidance from the owner.

Please tell me which option you prefer or provide the intended language and purpose for this project.