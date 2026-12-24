import { useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  motion,
  useMotionValue,
  useSpring,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  LuArrowRight,
  LuDownload,
  LuPause,
  LuPlay,
  LuWorkflow,
  LuFileText,
  LuDatabase,
  LuCloud,
  LuChartColumn,
  LuChevronRight,
} from 'react-icons/lu'
import { profile } from '../content'
import { Social } from './Common'

function Pipeline() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref)
  const reduced = useReducedMotion()
  const [pause, set] = useState(false)
  const rx = useMotionValue(0),
    ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 130, damping: 20 }),
    rotateY = useSpring(ry, { stiffness: 130, damping: 20 })
  return (
    <div className="instrument">
      <motion.div
        ref={ref}
        className={
          'console glass ' + (pause || !seen || reduced ? 'paused' : '')
        }
        style={{ rotateX, rotateY, transformPerspective: 980 }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || reduced || pause) return
          const b = e.currentTarget.getBoundingClientRect()
          rx.set((0.5 - (e.clientY - b.top) / b.height) * 10)
          ry.set(((e.clientX - b.left) / b.width - 0.5) * 13)
        }}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        <div className="console-head mono">
          <LuWorkflow />
          Data pipeline <span />
          {!reduced && (
            <button
              aria-label={pause ? 'Play animation' : 'Pause animation'}
              onClick={() => set(!pause)}
            >
              {pause ? <LuPlay /> : <LuPause />}
            </button>
          )}
        </div>
        <svg
          className="stream"
          viewBox="0 0 460 213"
          role="img"
          aria-label="Files, databases and cloud sources feed a transformation pipeline for analytics"
        >
          <defs>
            <linearGradient id="tile" x2=".92" y2=".94">
              <stop stopColor="var(--sand)" />
              <stop offset=".52" stopColor="var(--warm)" />
              <stop offset="1" stopColor="var(--bronze)" />
            </linearGradient>
            <linearGradient id="rim">
              <stop stopColor="var(--bronze)" />
              <stop offset=".48" stopColor="var(--sand)" />
              <stop offset="1" stopColor="var(--warm)" />
            </linearGradient>
            <pattern
              id="grid"
              width="15"
              height="15"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r=".85" fill="var(--muted)" opacity=".32" />
            </pattern>
            <path
              id="plate"
              d="M-54 -4 -7 -28Q0 -31 7 -28L54 -4Q62 0 54 4L7 28Q0 31 -7 28L-54 4Q-62 0 -54 -4Z"
            />
          </defs>
          <rect width="460" height="213" fill="url(#grid)" />
          {[
            'M53 39H96C136 39 123 106 166 106H230',
            'M53 106H230',
            'M53 173H96C136 173 123 106 166 106H230',
            'M230 106H409',
          ].map((d, i) => (
            <g key={d} fill="none" stroke="var(--warm)" strokeLinecap="round">
              <path d={d} opacity=".45" strokeWidth="1.4" />
              <path
                d={d}
                pathLength="100"
                strokeDasharray="3 97"
                strokeWidth="4"
                className="spark"
                style={{ animationDelay: -i * 0.61 + 's' }}
              />
            </g>
          ))}
          {[LuFileText, LuDatabase, LuCloud, LuChartColumn].map((Icon, i) => (
            <g
              key={i}
              transform={
                'translate(' +
                (i === 3 ? 410 : 46) +
                ' ' +
                (i === 3 ? 106 : 39 + i * 67) +
                ')'
              }
            >
              <rect
                x="-21"
                y="-21"
                width="42"
                height="42"
                rx="11"
                fill="var(--tile)"
                stroke="var(--border)"
              />
              <Icon
                x="-10.5"
                y="-10.5"
                size={21}
                color={i === 3 ? 'var(--warm)' : 'var(--text)'}
              />
            </g>
          ))}
          <g transform="translate(230 106)">
            {[1, 0, -1].map((n, i) => (
              <g key={i} transform={'translate(0 ' + n * 23 + ')'}>
                <g className="bob" style={{ animationDelay: -i * 0.5 + 's' }}>
                  <use
                    href="#plate"
                    y={6}
                    fill="url(#rim)"
                    stroke="var(--warm)"
                    fillOpacity=".46"
                  />
                  <use href="#plate" fill="var(--tile)" />
                  <use
                    href="#plate"
                    fill="url(#tile)"
                    fillOpacity={0.15 + 0.21 * i}
                    stroke="var(--sand)"
                    strokeWidth="1.2"
                  />
                  {i === 2 && (
                    <g transform="scale(1 .5) rotate(45)">
                      {[-14, 0, 14].map((x) =>
                        [-14, 0, 14].map((y) => (
                          <rect
                            x={x - 4}
                            y={y - 4}
                            key={x + ':' + y}
                            width="8"
                            height="8"
                            rx="1.5"
                            fill="var(--sand)"
                          />
                        )),
                      )}
                    </g>
                  )}
                </g>
              </g>
            ))}
          </g>
        </svg>
        <div className="pipeline-key mono">
          {['Ingest', 'Transform', 'Serve'].map((x, i) => (
            <span key={x} style={{ animationDelay: i * 1.15 + 's' }}>
              {x}
              {i < 2 && <LuChevronRight />}
            </span>
          ))}
        </div>
      </motion.div>
      <Social />
    </div>
  )
}
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  return (
    <section className="hero shell" ref={ref}>
      <motion.div className="copy" style={reduced ? {} : { opacity }}>
        <Link to="/contact" className="status-pill">
          <i />
          {profile.availability}
        </Link>
        <h1>
          <span>
            <b>I build data</b>
          </span>
          <span>
            <b>
              pipelines <em>that</em>
            </b>
          </span>
          <span>
            <b>
              <em>teams can</em>{' '}
              <strong>
                trust
                <svg
                  viewBox="0 0 230 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M3 16 Q65 -2 135 11 T226 8" />
                </svg>
              </strong>
              .
            </b>
          </span>
        </h1>
        <p>{profile.intro}</p>
        <div className="actions">
          <Link className="btn solid" to="/work">
            Explore projects <LuArrowRight />
          </Link>
          <a className="btn" download href={profile.resume}>
            Resume <LuDownload />
          </a>
        </div>
      </motion.div>
      <motion.div className="console-wrap" style={reduced ? {} : { y }}>
        <Pipeline />
      </motion.div>
    </section>
  )
}
