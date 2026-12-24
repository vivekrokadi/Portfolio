import { readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
const folder = 'src/content/'
function read(name) {
  return JSON.parse(readFileSync(folder + name, 'utf8'))
}
const slugs = new Set()
const valid = (v) => typeof v === 'string' && v.trim() !== ''
const list = (v) => Array.isArray(v) && v.length && v.every(valid)
for (const file of readdirSync(folder + 'projects').filter((f) =>
  f.endsWith('.json'),
)) {
  const p = read('projects/' + file)
  function check(ok, message) {
    assert(ok, file + ' — ' + message)
  }
  check(
    /^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(file),
    'Use a lowercase, hyphenated filename',
  )
  slugs.add(file.slice(0, -5))
  for (const field of [
    'title',
    'category',
    'label',
    'summary',
    'problem',
    'solution',
  ])
    check(valid(p[field]), 'Missing ' + field)
  check(Number.isFinite(p.order), 'order must be a number')
  check(
    p.featured === undefined || typeof p.featured === 'boolean',
    'featured must be true or false',
  )
  check(list(p.stack), 'stack needs technology names')
  check(!p.repo || /^https:\/\//.test(p.repo), 'Invalid repository URL')
  check(
    Array.isArray(p.pipeline) &&
      p.pipeline.length === 6 &&
      p.pipeline.every((n) => list(n) && n.length === 2),
    'Use six [title, subtitle] nodes',
  )
  check(
    p.flows?.length &&
      new Set(p.flows.map((f) => f.label)).size === p.flows.length,
    'Add at least one uniquely named flow',
  )
  for (const f of p.flows)
    check(
      valid(f.label) &&
        f.stages?.length &&
        f.stages.every((s) => list([s.label, s.title, s.detail])),
      'Each flow needs a label and complete stages',
    )
  for (const m of p.metrics || [])
    check(list([m.value, m.label]), 'Metric values and labels must be strings')
  for (const d of [...(p.decisions || []), ...(p.checks || [])])
    check(list([d.title, d.detail]), 'Missing detail')
}
const skills = read('skills.json')
assert(
  skills.expertise.length && skills.groups.length,
  'Add expertise and skill categories',
)
for (const x of skills.expertise)
  assert(
    !x.project || slugs.has(x.project),
    'Unknown expertise project ' + x.project,
  )
for (const g of skills.groups)
  assert(
    valid(g.label) && g.label !== 'All' && list(g.items),
    'Invalid skill group',
  )
console.log(
  'Validated ' +
    slugs.size +
    ' projects and ' +
    skills.groups.length +
    ' skill categories.',
)
