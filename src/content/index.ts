export { default as profile } from './profile.json'
export { default as skills } from './skills.json'

type Detail = { title: string; detail: string }
export type Project = {
  slug: string
  order: number
  featured?: boolean
  category: string
  label: string
  title: string
  summary: string
  problem: string
  solution: string
  stack: string[]
  repo?: string
  metrics?: { value: string; label: string; short?: string }[]
  pipeline: [string, string][]
  flows: { label: string; stages: (Detail & { label: string })[] }[]
  model?: string
  entities?: string[]
  sources?: string
  quality?: string
  checks?: Detail[]
  decisions?: Detail[]
  result?: string
}
const modules = import.meta.glob<Omit<Project, 'slug'>>('./projects/*.json', {
  eager: true,
  import: 'default',
})
export const projects = Object.entries(modules)
  .map(([path, data]) => ({
    ...data,
    slug: path
      .split('/')
      .pop()!
      .replace(/\.json$/, ''),
  }))
  .sort((a, b) => a.order - b.order)
export const number = (n: number) => String(n).padStart(2, '0')
