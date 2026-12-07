#!/usr/bin/env node
/**
 * Universal zero-dependency cross-agent skill installer for awesome-seo-geo-skills.
 * Supports Claude Code, OpenAI Codex, Gemini CLI, Cursor, Antigravity, and the
 * open .agents/skills standard (Windows, macOS, Linux).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SKILLS_SRC = path.join(ROOT, 'skills');
const PROFILES_PATH = path.join(ROOT, 'registry', 'profiles.json');

const AGENT_TARGETS = {
  claude: {
    label: 'Claude Code',
    project: '.claude/skills',
    global: path.join(os.homedir(), '.claude', 'skills'),
  },
  codex: {
    label: 'OpenAI Codex',
    project: '.agents/skills',
    global: path.join(os.homedir(), '.codex', 'skills'),
  },
  gemini: {
    label: 'Gemini CLI',
    project: '.gemini/skills',
    global: path.join(os.homedir(), '.gemini', 'skills'),
  },
  cursor: {
    label: 'Cursor',
    project: '.cursor/skills',
    global: path.join(os.homedir(), '.cursor', 'skills'),
  },
  antigravity: {
    label: 'Antigravity',
    project: '.agent/skills',
    global: path.join(os.homedir(), '.gemini', 'antigravity', 'skills'),
  },
  agents: {
    label: 'Open Agent Standard (.agents/skills)',
    project: '.agents/skills',
    global: path.join(os.homedir(), '.agents', 'skills'),
  },
};

function printHelp() {
  console.log(`
awesome-seo-geo-skills — Universal Cross-Agent Installer

Usage:
  node scripts/install.mjs [options]

Options:
  --agent <list>     Comma-separated agents: claude, codex, gemini, cursor, antigravity, agents, all
                     (default: agents)
  --profile <name>   Install profile from registry/profiles.json (default: all)
                     Profiles: all, geo-ai, seo-core, content-humanizer, local-ecom, research-intel
  --skills <list>    Comma-separated specific skill names (overrides --profile)
  --global           Install to user home directory instead of project directory
  --cwd <path>       Target project root directory for local install (default: process.cwd())
  --target <path>    Install directly into a custom directory (overrides --agent/--global)
  --mode <type>      copy (default) | symlink
  --dry-run          Preview installation paths without writing files
  --list             List all available profiles and skills
  --help, -h         Show this help message

Examples:
  node scripts/install.mjs --agent all --global
  node scripts/install.mjs --agent claude,codex,gemini --profile geo-ai --cwd /path/to/my-site
  node scripts/install.mjs --agent antigravity --skills geo-audit,humanizer-ai-cleanup --global
`);
}

function parseArgs(argv) {
  const args = {
    agent: 'agents',
    profile: 'all',
    skills: null,
    global: false,
    cwd: process.cwd(),
    target: null,
    mode: 'copy',
    dryRun: false,
    list: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--global' || a === '-g') args.global = true;
    else if (a === '--dry-run') args.dryRun = true;
    else if (a === '--list') args.list = true;
    else if (a === '--agent' && argv[i + 1]) args.agent = argv[++i];
    else if (a === '--profile' && argv[i + 1]) args.profile = argv[++i];
    else if (a === '--skills' && argv[i + 1]) args.skills = argv[++i];
    else if (a === '--cwd' && argv[i + 1]) args.cwd = path.resolve(argv[++i]);
    else if (a === '--target' && argv[i + 1]) args.target = path.resolve(argv[++i]);
    else if (a === '--mode' && argv[i + 1]) args.mode = argv[++i];
    else {
      console.error(`Unknown or incomplete argument: ${a}`);
      process.exit(1);
    }
  }
  return args;
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function installSkill(skillName, destRoot, mode, dryRun) {
  const srcDir = path.join(SKILLS_SRC, skillName);
  const destDir = path.join(destRoot, skillName);

  if (!fs.existsSync(srcDir)) {
    console.error(`✖ Skill not found: ${skillName}`);
    process.exit(1);
  }
  if (dryRun) return destDir;

  fs.mkdirSync(destRoot, { recursive: true });
  if (fs.existsSync(destDir)) {
    fs.rmSync(destDir, { recursive: true, force: true });
  }

  if (mode === 'symlink') {
    const type = process.platform === 'win32' ? 'junction' : 'dir';
    fs.symlinkSync(srcDir, destDir, type);
  } else {
    copyDirRecursive(srcDir, destDir);
  }
  return destDir;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const profilesData = JSON.parse(fs.readFileSync(PROFILES_PATH, 'utf8')).profiles;
  const availableSkills = fs
    .readdirSync(SKILLS_SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  if (args.list) {
    console.log('\nAvailable Profiles:');
    for (const [name, p] of Object.entries(profilesData)) {
      console.log(`  - ${name.padEnd(18)} (${p.skills.length} skills) — ${p.description}`);
    }
    console.log(`\nAvailable Super-Skills (${availableSkills.length}):`);
    for (const s of availableSkills) console.log(`  - ${s}`);
    console.log('');
    return;
  }

  let selectedSkills;
  if (args.skills) {
    selectedSkills = args.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    for (const s of selectedSkills) {
      if (!availableSkills.includes(s)) {
        console.error(`✖ Unknown skill '${s}'. Run with --list to see valid skill names.`);
        process.exit(1);
      }
    }
  } else {
    const profile = profilesData[args.profile];
    if (!profile) {
      console.error(`✖ Unknown profile '${args.profile}'. Valid profiles: ${Object.keys(profilesData).join(', ')}`);
      process.exit(1);
    }
    selectedSkills = profile.skills;
  }

  if (!['copy', 'symlink'].includes(args.mode)) {
    console.error(`✖ Invalid --mode '${args.mode}'. Use 'copy' or 'symlink'.`);
    process.exit(1);
  }

  const targetDirs = new Map();
  if (args.target) {
    targetDirs.set(args.target, ['Custom Target']);
  } else {
    const requestedAgents =
      args.agent === 'all'
        ? Object.keys(AGENT_TARGETS)
        : args.agent
            .split(',')
            .map((a) => a.trim().toLowerCase())
            .filter(Boolean);

    for (const agentKey of requestedAgents) {
      const cfg = AGENT_TARGETS[agentKey];
      if (!cfg) {
        console.error(`✖ Unknown agent '${agentKey}'. Valid agents: ${Object.keys(AGENT_TARGETS).join(', ')}, all`);
        process.exit(1);
      }
      const dir = args.global ? cfg.global : path.join(args.cwd, cfg.project);
      if (!targetDirs.has(dir)) targetDirs.set(dir, []);
      targetDirs.get(dir).push(cfg.label);
    }
  }

  console.log(`\nawesome-seo-geo-skills installer (${args.dryRun ? 'DRY RUN' : args.mode.toUpperCase()})`);
  console.log(`Skills selected (${selectedSkills.length}): ${selectedSkills.join(', ')}\n`);

  for (const [dir, labels] of targetDirs.entries()) {
    console.log(`→ Target: ${dir}  [${labels.join(', ')}]`);
    for (const skill of selectedSkills) {
      installSkill(skill, dir, args.mode, args.dryRun);
    }
    console.log(`  ✓ ${args.dryRun ? 'Would install' : 'Installed'} ${selectedSkills.length} skills\n`);
  }

  if (args.dryRun) {
    console.log('Dry run complete. Re-run without --dry-run to apply changes.\n');
  } else {
    console.log('Done! Restart or refresh your AI coding agent to load the new skills.\n');
  }
}

main();
