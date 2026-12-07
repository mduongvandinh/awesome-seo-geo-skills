# Contributing to `awesome-seo-geo-skills`

Contributions are welcome — whether you are updating a skill to reflect 2026+ search/AI changes, syncing new improvements from the 11 upstream repositories, or proposing a new specialized SEO/GEO skill.

## Quick Setup

```bash
git clone https://github.com/mduongvandinh/awesome-seo-geo-skills.git
cd awesome-seo-geo-skills
npm run validate
```

No `npm install` is required — all tooling uses zero-dependency Node.js (>= 18).

## Syncing Upstream Improvements

Check if any of the 11 tracked upstream repos have new commits:

```bash
npm run sync:status
```

Pull any specific upstream `SKILL.md` locally into `upstream-cache/` (gitignored) to review diffs before synthesizing improvements into our super-skills:

```bash
node scripts/sync-upstream.mjs pull <repo-id> <skill-path>
```

After updating the relevant super-skill(s), refresh the pinned SHA:

```bash
node scripts/sync-upstream.mjs update-pins
```

## Skill Authoring Checklist

- [ ] Follows `agentskills.io` spec (`skills/<name>/SKILL.md`, matching `name`, `description <= 1024` chars with clear triggers & negative scope).
- [ ] Completely agent-agnostic (works in Claude Code, Codex, Gemini CLI, Cursor, and Antigravity — no `${CLAUDE_PLUGIN_ROOT}` or vendor lock-in).
- [ ] Preserves upstream attribution (`metadata.upstream_sources`, `ATTRIBUTIONS.md`, and `NOTICE` if Apache-2.0 concepts are added).
- [ ] Includes honest-measurement guardrails (never instructs agents to fabricate metrics).
- [ ] Registered in `registry/profiles.json` (including `all`).
- [ ] Passes `npm run validate` with zero errors.
