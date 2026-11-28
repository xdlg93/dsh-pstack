/**
 * pstack skills for DeepSeek Harness.
 *
 * The repository ships pstack's 59 skills, its 22 playbooks and its 24
 * principles as static markdown. This plugin registers them as one bundled
 * skill provider, so the catalog lists them without copying files into a
 * project skill root. Each skill's own directory is its resource base, which
 * is what makes `playbooks/<title>.md`, `references/<file>.md` and
 * `../<skill>/SKILL.md` resolve when the model reads them.
 */

import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Cordis plugin name. */
export const name = 'dsh-pstack'

/** Service required by the bundled provider. */
export const inject = ['skills']

const HERE = dirname(fileURLToPath(import.meta.url))
const SKILLS_DIR = join(HERE, 'skills')
const MANIFEST_PATH = join(HERE, 'manifest.json')
const PROVIDER_NAME = 'dsh-pstack'

/** Standard precedence rank for packaged skill providers. */
const BUNDLED_SKILL_RANK = 600

/** Fall back to the manifest's flags when a field is missing. */
function invocationOf(entry) {
  return {
    modelInvocable: entry.modelInvocable !== false,
    userInvocable: entry.userInvocable !== false,
  }
}

/** Drop the YAML frontmatter; the registry owns name and description. */
function stripFrontmatter(raw) {
  const match = /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/u.exec(raw)
  return match === null ? raw : raw.slice(match[0].length)
}

/**
 * Register the bundled pstack provider on `ctx.skills`.
 *
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying the skill registry.
 */
export function apply(ctx) {
  let manifest

  const entries = async () => {
    manifest ??= JSON.parse(await readFile(MANIFEST_PATH, 'utf8'))
    return manifest
  }

  const toCandidate = entry => ({
    name: entry.name,
    description: entry.description,
    invocation: invocationOf(entry),
    provider: PROVIDER_NAME,
    source: 'bundled',
    path: join(HERE, entry.path),
    resourceBase: { kind: 'directory', path: join(SKILLS_DIR, entry.name) },
    rank: BUNDLED_SKILL_RANK,
    locator: entry,
  })

  const provider = {
    name: PROVIDER_NAME,
    async list() {
      return (await entries()).map(toCandidate)
    },
    async get(candidate) {
      const entry = candidate.locator ?? (await entries()).find(item => item.name === candidate.name)
      if (entry === undefined) throw new Error(`dsh-pstack: unknown skill "${candidate.name}"`)
      const raw = await readFile(join(HERE, entry.path), 'utf8')
      return {
        name: candidate.name,
        description: candidate.description,
        invocation: invocationOf(entry),
        provider: PROVIDER_NAME,
        source: 'bundled',
        path: join(HERE, entry.path),
        resourceBase: { kind: 'directory', path: join(SKILLS_DIR, entry.name) },
        content: stripFrontmatter(raw).trim(),
      }
    },
  }

  ctx.skills.registerProvider(() => provider)
}
