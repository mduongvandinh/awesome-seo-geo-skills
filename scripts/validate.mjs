#!/usr/bin/env node
/**
 * Validates all super-skills (agentskills.io compliance), registry manifests,
 * install profiles, and Claude Code plugin manifests.
 * Zero external dependencies.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SKILLS_DIR = path.join(ROOT, 'skills');

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function parseFrontmatter(content, filePath) {
  const normalized = content.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    fail(`${filePath}: missing opening YAML frontmatter delimiter '---'`);
    return null;
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    fail(`${filePath}: missing closing YAML frontmatter delimiter '---'`);
    return null;
  }
  const raw = normalized.slice(4, endIdx);
  const lines = raw.split('\n');
  const data = {};
  let currentKey = null;
  let inMetadata = false;
  let multilineKey = null;
  let multilineBuf = [];

  const flushMultiline = () => {
    if (multilineKey) {
      data[multilineKey] = multilineBuf.join(' ').trim();
      multilineKey = null;
      multilineBuf = [];
    }
  };

  for (const line of lines) {
    if (multilineKey) {
      if (/^\s+/.test(line) || line.trim() === '') {
        multilineBuf.push(line.trim());
        continue;
      } else {
        flushMultiline();
      }
    }
    if (inMetadata) {
      if (/^\s{2,}[a-zA-Z0-9_-]+\s*:/.test(line)) {
        const idx = line.indexOf(':');
        const mk = line.slice(0, idx).trim();
        let mv = line.slice(idx + 1).trim();
        mv = mv.replace(/^["']|["']$/g, '');
        data.metadata[mk] = mv;
        continue;
      } else if (line.trim() === '') {
        continue;
      } else {
        inMetadata = false;
      }
    }

    const match = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (!match) continue;
    const [, key, val] = match;
    currentKey = key;
    if (key === 'metadata' && val === '') {
      data.metadata = {};
      inMetadata = true;
    } else if (val === '>' || val === '|') {
      multilineKey = key;
      multilineBuf = [];
    } else {
      data[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  flushMultiline();
  return { data, body: normalized.slice(endIdx + 5) };
}

function validateSkills() {
  if (!fs.existsSync(SKILLS_DIR)) {
    fail('Missing skills/ directory');
    return [];
  }
  const dirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  if (dirs.length === 0) {
    fail('No skill directories found inside skills/');
    return [];
  }

  for (const dirName of dirs) {
    const skillFile = path.join(SKILLS_DIR, dirName, 'SKILL.md');
    const relPath = `skills/${dirName}/SKILL.md`;
    if (!fs.existsSync(skillFile)) {
      fail(`${relPath}: missing SKILL.md`);
      continue;
    }
    const content = fs.readFileSync(skillFile, 'utf8');
    const parsed = parseFrontmatter(content, relPath);
    if (!parsed) continue;

    const { data, body } = parsed;

    // 1. agentskills.io name constraints
    if (!data.name) {
      fail(`${relPath}: missing required frontmatter 'name'`);
    } else {
      if (data.name !== dirName) {
        fail(`${relPath}: frontmatter name '${data.name}' must match folder '${dirName}'`);
      }
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.name)) {
        fail(`${relPath}: invalid name '${data.name}' (must be lowercase alphanumeric + hyphens)`);
      }
      if (data.name.length > 64) {
        fail(`${relPath}: name exceeds 64 chars (${data.name.length})`);
      }
    }

    // 2. agentskills.io description constraints
    if (!data.description || data.description.trim().length < 20) {
      fail(`${relPath}: missing or too-short 'description'`);
    } else if (data.description.length > 1024) {
      fail(`${relPath}: description exceeds 1024 chars (${data.description.length})`);
    }

    // 3. license & metadata checks
    if (!data.license) {
      fail(`${relPath}: missing 'license'`);
    }
    if (!data.metadata || typeof data.metadata !== 'object') {
      fail(`${relPath}: missing 'metadata' block`);
    } else {
      for (const req of ['author', 'version', 'category', 'upstream_sources']) {
        if (!data.metadata[req] || typeof data.metadata[req] !== 'string') {
          fail(`${relPath}: metadata.${req} must be a non-empty string`);
        }
      }
    }

    // 4. Cross-agent portability checks
    if (body.includes('${CLAUDE_PLUGIN_ROOT}')) {
      fail(`${relPath}: contains non-portable '\${CLAUDE_PLUGIN_ROOT}' path`);
    }
    if (body.trim().length < 500) {
      warn(`${relPath}: body is unusually short (${body.trim().length} chars)`);
    }
  }

  return dirs;
}

function validateJsonFile(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    fail(`Missing required file: ${relPath}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (e) {
    fail(`${relPath}: invalid JSON (${e.message})`);
    return null;
  }
}

function main() {
  const skillNames = validateSkills();
  const skillSet = new Set(skillNames);

  // Validate registry/sources.json
  const sources = validateJsonFile('registry/sources.json');
  if (sources) {
    if (!Array.isArray(sources.sources) || sources.sources.length < 11) {
      fail(`registry/sources.json: expected >= 11 upstream sources, got ${sources.sources?.length}`);
    } else {
      for (const src of sources.sources) {
        for (const req of ['id', 'repo', 'url', 'license', 'pinnedSha', 'mappedSuperSkills']) {
          if (!src[req]) fail(`registry/sources.json (${src.id || 'unknown'}): missing '${req}'`);
        }
        for (const mapped of src.mappedSuperSkills || []) {
          if (!skillSet.has(mapped)) {
            fail(`registry/sources.json (${src.id}): mappedSuperSkill '${mapped}' does not exist in skills/`);
          }
        }
      }
    }
  }

  // Validate registry/profiles.json
  const profiles = validateJsonFile('registry/profiles.json');
  if (profiles && profiles.profiles) {
    if (!profiles.profiles.all) {
      fail(`registry/profiles.json: missing 'all' profile`);
    }
    for (const [profileName, cfg] of Object.entries(profiles.profiles)) {
      if (!Array.isArray(cfg.skills) || cfg.skills.length === 0) {
        fail(`registry/profiles.json (${profileName}): empty skills array`);
        continue;
      }
      for (const s of cfg.skills) {
        if (!skillSet.has(s)) {
          fail(`registry/profiles.json (${profileName}): unknown skill '${s}'`);
        }
      }
    }
    const allSet = new Set(profiles.profiles.all?.skills || []);
    for (const s of skillNames) {
      if (!allSet.has(s)) {
        fail(`registry/profiles.json (all): missing skill '${s}'`);
      }
    }
  }

  // Validate plugin & package manifests
  validateJsonFile('package.json');
  validateJsonFile('.claude-plugin/plugin.json');
  validateJsonFile('.claude-plugin/marketplace.json');

  // Report
  console.log(`\nValidated ${skillNames.length} super-skills in skills/`);
  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  ⚠ ${w}`);
  }
  if (errors.length > 0) {
    console.error(`\nValidation FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  ✖ ${e}`);
    process.exit(1);
  }
  console.log('✓ All super-skills, registry manifests, profiles, and plugin configs are valid!\n');
}

main();
