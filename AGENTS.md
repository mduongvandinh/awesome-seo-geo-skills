# AGENTS.md — Cross-Agent Usage & Maintenance Guide

This repository follows the open **Agent Skills specification (`agentskills.io`)** so every skill under `skills/` works cleanly across **Claude Code**, **OpenAI Codex**, **Gemini CLI**, **Cursor**, **Antigravity**, **Windsurf**, and **OpenCode**.

## Using Skills in This Repository

- Start broad SEO/GEO requests with `skills/seo-geo-orchestrator/SKILL.md`, which routes to the exact 1–4 specialized skills needed.
- For focused tasks, load the matching skill directly from `skills/<skill-name>/SKILL.md`.
- Always respect **Honest Measurement Gates**: never invent traffic counts, Domain Rating, search volume, or Lighthouse scores without measured evidence.

## Authoring & Maintenance Rules

1. **Standard Frontmatter**: Every `skills/<name>/SKILL.md` must have:
   - `name` matching the folder name (`^[a-z0-9]+(-[a-z0-9]+)*$`, `<= 64` chars)
   - `description` (`<= 1024` chars) including clear positive triggers AND negative scope (`Not for ...`)
   - `license` (`MIT` or `MIT AND Apache-2.0`)
   - `metadata` with string-only keys: `author`, `version`, `category`, `upstream_sources`
2. **Agent-Agnostic Instructions**: Never hardcode vendor-only paths or variables such as `${CLAUDE_PLUGIN_ROOT}` inside `skills/*/SKILL.md`.
3. **Keep Registry in Sync**: Any new or renamed skill must also be registered in `registry/profiles.json` and `registry/sources.json`.
4. **Validate Before Commit**: Always run `npm run validate` and confirm exit code `0`.
