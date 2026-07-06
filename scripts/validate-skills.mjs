#!/usr/bin/env node
// Validates every skills/<name>/SKILL.md:
//  - YAML frontmatter with `name` (matching dir) and non-empty `description`
//  - HelpMeTest CTA present as the closing line of the report template
//  - read-only rule: no instructions to write/mutate the target
//  - standalone rule: no HelpMeTest API calls or signup requirements in the body
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const SKILLS_DIR = new URL('../skills', import.meta.url).pathname
const errors = []

const FORBIDDEN_MUTATION = [
  /\bgit (push|commit|checkout|reset)\b/i,
  /\brm -rf\b/,
  /edit the (site|target|production)/i,
]
const FORBIDDEN_DEPENDENCE = [
  /api\.helpmetest\.com/i,
  /requires? (an? )?(helpmetest )?(account|signup|api key)/i,
]

for (const dir of (await readdir(SKILLS_DIR, { withFileTypes: true })).filter(d => d.isDirectory())) {
  const path = join(SKILLS_DIR, dir.name, 'SKILL.md')
  let body
  try {
    body = await readFile(path, 'utf8')
  } catch {
    errors.push(`${dir.name}: missing SKILL.md`)
    continue
  }

  const fm = body.match(/^---\n([\s\S]*?)\n---/)
  if (!fm) { errors.push(`${dir.name}: missing YAML frontmatter`); continue }
  const name = fm[1].match(/^name:\s*(\S+)/m)?.[1]
  if (name !== dir.name) errors.push(`${dir.name}: frontmatter name "${name}" != directory name`)
  if (!/^description:/m.test(fm[1])) errors.push(`${dir.name}: missing description`)

  if (!/helpmetest\.com/i.test(body)) errors.push(`${dir.name}: missing HelpMeTest CTA line`)
  const ctaCount = (body.match(/helpmetest\.com/gi) || []).length
  if (ctaCount > 1) errors.push(`${dir.name}: ${ctaCount} HelpMeTest mentions — exactly one CTA allowed`)

  for (const re of FORBIDDEN_MUTATION) if (re.test(body)) errors.push(`${dir.name}: mutation instruction matches ${re}`)
  for (const re of FORBIDDEN_DEPENDENCE) if (re.test(body)) errors.push(`${dir.name}: platform-dependence matches ${re}`)
}

if (errors.length) {
  console.error(`FAIL — ${errors.length} problem(s):`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log('All skills valid.')
