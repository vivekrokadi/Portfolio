import { type ReactNode, useRef, useEffect } from 'react'
import { motion, useInView, useReducedMotion, animate } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { LuMail } from 'react-icons/lu'
import { profile, type Project } from '../content'
export function Reveal({
  children,
  cls = '',
  delay = 0,
}: {
  children: ReactNode
  cls?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={cls}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -4% 0px' }}
      transition={{ duration: 0.74, delay, ease: [0.16, 0.8, 0.24, 1] }}
    >
      {children}
    </motion.div>
  )
}
export function Kicker({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="kicker mono">
      <b>{n}</b>
      <span>/</span>
      {children}
    </div>
  )
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  )
}
export function Social({ icons = false }: { icons?: boolean }) {
  return (
    <div className="social">
      {[
        { name: 'GitHub', url: profile.github, Icon: FaGithub },
        { name: 'LinkedIn', url: profile.linkedin, Icon: FaLinkedin },
        { name: 'Email', url: 'mailto:' + profile.email, Icon: LuMail },
      ]
        .slice(0, icons ? 2 : 3)
        .map(({ name, url, Icon }) => (
          <a
            key={name}
            href={url}
            aria-label={name}
            target={name === 'Email' ? undefined : '_blank'}
            rel="noreferrer"
          >
            <Icon />
            {!icons && name}
          </a>
        ))}
    </div>
  )
}
const integer = new Intl.NumberFormat('en-US')
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.8 })
  const reduced = useReducedMotion()
  const target = Number(value.replaceAll(',', ''))
  const formatted = value.includes(',')
  const countUp =
    !reduced &&
    Number.isSafeInteger(target) &&
    value.length > 1 &&
    (formatted ? value === integer.format(target) : /^\d+$/.test(value))
  useEffect(() => {
    const el = ref.current
    if (!el || !seen || !countUp) return
    const cells = Array.from(el.children)
    function render(text: string) {
      const digits = text.padStart(cells.length)
      cells.forEach((cell, i) => {
        if (cell.textContent !== digits[i]) cell.textContent = digits[i]
      })
    }
    const animation = animate(0, target, {
      duration: target >= 1000 ? 2.05 : 1.15,
      ease: target >= 1000 ? [0.42, 0.06, 0.3, 1] : 'easeOut',
      onUpdate: (v) =>
        render(
          formatted ? integer.format(Math.round(v)) : String(Math.round(v)),
        ),
      onComplete: () => render(value),
    })
    return () => animation.stop()
  }, [seen, value, target, countUp, formatted])
  if (!countUp) return <b>{value}</b>
  // DM Sans uses proportional numerals. Fixed cells keep the digits and pills still.
  const size = value.length
  return (
    <b>
      <i ref={ref} aria-hidden="true">
        {Array.from(value).map((c, i) => (
          <u className={c === ',' ? 'comma' : undefined} key={i}>
            {i === size - 1 ? '0' : ' '}
          </u>
        ))}
      </i>
      <small>{value}</small>
    </b>
  )
}
export function Metrics({
  p,
  compact = false,
}: {
  p: Project
  compact?: boolean
}) {
  return p.metrics?.length ? (
    <div className="metrics">
      {p.metrics.map((m) => (
        <span key={m.label}>
          <Counter value={m.value} />
          {compact ? (m.short ?? m.label) : m.label}
        </span>
      ))}
    </div>
  ) : null
}
export function Tabs({
  options,
  value,
  select,
  id,
}: {
  options: string[]
  value: string
  select: (v: string) => void
  id: string
}) {
  return (
    <div className="tabs" role="group" aria-label={id}>
      {options.map((t) => (
        <button key={t} aria-pressed={value === t} onClick={() => select(t)}>
          {value === t && (
            <motion.span
              layoutId={id}
              transition={{ type: 'spring', stiffness: 345, damping: 32 }}
            />
          )}
          {t}
        </button>
      ))}
    </div>
  )
}
