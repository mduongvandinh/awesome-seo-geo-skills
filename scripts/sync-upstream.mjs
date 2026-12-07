#!/usr/bin/env node
/**
 * Upstream registry inspector & on-demand sync tool for the 11 source repositories.
 * Commands:
 *   status                                 Compare pinned SHAs vs live GitHub HEAD
 *   list [--repo <id>] [--query <text>]    Browse all 121 curated upstream skills
 *   pull <repo-id> <skill-path> [--out d]  Download a raw upstream SKILL.md on demand
 *   update-pins                            Refresh pinnedSha values in registry/sources.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SOURCES_PATH = path.join(ROOT, 'registry', 'sources.json');

function loadRegistry() {
  return JSON.parse(fs.readFileSync(SOURCES_PATH, 'utf8'));
}

async function fetchLatestCommit(repo, branch) {
  // Prefer authenticated gh CLI when available to avoid GitHub rate limits
  try {
    const out = execFileSync('gh', ['api', `repos/${repo}/commits/${branch}`], {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    const parsed = JSON.parse(out);
    return {
      sha: parsed.sha,
      date: parsed.commit?.committer?.date || '',
      message: (parsed.commit?.message || '').split('\n')[0].slice(0, 60),
    };
  } catch {
    const headers = { 'User-Agent': 'awesome-seo-geo-skills-sync' };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(`https://api.github.com/repos/${repo}/commits/${branch}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = await res.json();
    return {
      sha: parsed.sha,
      date: parsed.commit?.committer?.date || '',
      message: (parsed.commit?.message || '').split('\n')[0].slice(0, 60),
    };
  }
}

async function cmdStatus(updatePins = false) {
  const reg = loadRegistry();
  console.log(`\nChecking ${reg.sources.length} upstream repositories against registry/sources.json...\n`);
  console.log(
    `${'REPO'.padEnd(42)} ${'PINNED'.padEnd(9)} ${'LATEST'.padEnd(9)} ${'STATUS'.padEnd(14)} LATEST COMMIT`
  );
  console.log('-'.repeat(110));

  let updates = 0;
  for (const src of reg.sources) {
    try {
      const latest = await fetchLatestCommit(src.repo, src.defaultBranch);
      const changed = latest.sha !== src.pinnedSha;
      if (changed) updates++;
      const status = changed ? 'UPDATE AVAIL' : 'UP TO DATE';
      console.log(
        `${src.repo.padEnd(42)} ${src.pinnedSha.slice(0, 7).padEnd(9)} ${latest.sha.slice(0, 7).padEnd(9)} ${status.padEnd(14)} ${latest.message}`
      );
      if (updatePins && changed) {
        src.pinnedSha = latest.sha;
        if (latest.date) src.lastPushedAt = latest.date;
      }
    } catch (e) {
      console.log(`${src.repo.padEnd(42)} ${src.pinnedSha.slice(0, 7).padEnd(9)} ${'ERROR'.padEnd(9)} ${e.message}`);
    }
  }

  console.log('');
  if (updatePins) {
    reg.generatedAt = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(SOURCES_PATH, JSON.stringify(reg, null, 2) + '\n');
    console.log(`✓ Updated registry/sources.json (${updates} repo pin(s) refreshed).\n`);
  } else {
    console.log(
      updates === 0
        ? '✓ All 11 upstream repositories match pinned commits.\n'
        : `ℹ ${updates} upstream repository(ies) have newer commits. Review changes and run 'node scripts/sync-upstream.mjs update-pins' after updating super-skills.\n`
    );
  }
}

function cmdList(argv) {
  const reg = loadRegistry();
  let repoFilter = null;
  let queryFilter = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--repo' && argv[i + 1]) repoFilter = argv[++i].toLowerCase();
    else if (argv[i] === '--query' && argv[i + 1]) queryFilter = argv[++i].toLowerCase();
  }

  let total = 0;
  for (const src of reg.sources) {
    if (repoFilter && !src.id.toLowerCase().includes(repoFilter) && !src.repo.toLowerCase().includes(repoFilter)) {
      continue;
    }
    const matching = src.curatedSkills.filter((p) => !queryFilter || p.toLowerCase().includes(queryFilter));
    if (matching.length === 0) continue;

    console.log(`\n[${src.id}] ${src.repo} (${src.license}) — mapped to: ${src.mappedSuperSkills.join(', ')}`);
    for (const p of matching) {
      console.log(`  - ${p}`);
      total++;
    }
  }
  console.log(`\nTotal matching curated upstream skills: ${total}\n`);
}

async function cmdPull(argv) {
  const repoId = argv[0];
  const skillPath = argv[1];
  let outBase = path.join(ROOT, 'upstream-cache');
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--out' && argv[i + 1]) outBase = path.resolve(argv[++i]);
  }

  if (!repoId || !skillPath) {
    console.error('Usage: node scripts/sync-upstream.mjs pull <repo-id> <skill-path> [--out <dir>]');
    console.error('Example: node scripts/sync-upstream.mjs pull claude-seo skills/seo-agentic/SKILL.md');
    process.exit(1);
  }

  const reg = loadRegistry();
  const src = reg.sources.find((s) => s.id === repoId || s.repo === repoId);
  if (!src) {
    console.error(`✖ Unknown repo-id '${repoId}'. Valid IDs: ${reg.sources.map((s) => s.id).join(', ')}`);
    process.exit(1);
  }

  const url = `https://raw.githubusercontent.com/${src.repo}/${src.pinnedSha}/${skillPath}`;
  console.log(`Fetching ${url} ...`);
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`✖ Failed to fetch (${res.status}): ${url}`);
    process.exit(1);
  }
  const content = await res.text();
  const destFile = path.join(outBase, src.id, skillPath);
  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.writeFileSync(destFile, content, 'utf8');
  console.log(`✓ Saved raw upstream skill to: ${destFile}\n`);
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (!cmd || cmd === '--help' || cmd === '-h') {
    console.log(`
awesome-seo-geo-skills — Upstream Registry & Sync CLI

Commands:
  status                                  Check all 11 upstream repos for new commits vs pinned SHAs
  list [--repo <id>] [--query <keyword>]  List curated upstream skills across all 11 repos
  pull <repo-id> <skill-path> [--out dir] Download an original upstream SKILL.md on demand
  update-pins                             Update pinnedSha in registry/sources.json to live HEAD
`);
    return;
  }

  if (cmd === 'status') await cmdStatus(false);
  else if (cmd === 'update-pins') await cmdStatus(true);
  else if (cmd === 'list') cmdList(rest);
  else if (cmd === 'pull') await cmdPull(rest);
  else {
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
  }
}

main();
