import {
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
} from 'react'
import { Link, useLocation, Routes, Route, Navigate } from 'react-router'
import { LuSun, LuMoon, LuX, LuMenu, LuArrowUp } from 'react-icons/lu'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion'
import type Lenis from 'lenis'
import { profile, projects } from './content'
import Intro from './components/Intro'
import Hero from './components/Hero'
import Home from './pages/Home'
import Work from './pages/Work'
import Case from './pages/Case'

const routes = [
  '/',
  '/about',
  '/work',
  '/experience',
  '/expertise',
  '/skills',
  '/certifications',
  '/contact',
]
function Header() {
  const [light, setLight] = useState(false)
  const [menu, open] = useState(false)
  const { pathname } = useLocation()
  const [section, setSection] = useState('')
  useEffect(() => {
    const update = () => {
      const items = [
        'about',
        'experience',
        'work',
        'expertise',
        'skills',
        'certifications',
        'contact',
      ]
      const hit = items
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.38,
        )
        .pop()
      setSection(
        pathname.startsWith('/projects')
          ? 'work'
          : scrollY + innerHeight >= document.documentElement.scrollHeight - 8
            ? 'contact'
            : hit || '',
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') open(false)
      }}
    >
      <div className="shell head">
        <Link className="logo" to="/" onClick={() => open(false)}>
          <span>{profile.initials}</span>
          {profile.name}
        </Link>
        <nav
          aria-label="Primary"
          id="main-nav"
          className={menu ? 'opened' : ''}
        >
          {['About', 'Work', 'Skills', 'Contact'].map((name) => {
            const id = name.toLowerCase()
            const active =
              section === id ||
              (id === 'about' && section === 'experience') ||
              (id === 'skills' &&
                ['expertise', 'certifications'].includes(section))
            return (
              <Link
                to={'/' + id}
                key={name}
                aria-current={active ? 'location' : undefined}
                onClick={() => open(false)}
              >
                {active && (
                  <motion.span
                    layoutId="nav-marker"
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                  />
                )}
                {name}
              </Link>
            )
          })}
        </nav>
        <div className="utility">
          <button
            aria-label={light ? 'Dark mode' : 'Light mode'}
            onClick={() => {
              document.documentElement.classList.toggle('light', !light)
              setLight(!light)
            }}
          >
            {light ? <LuMoon /> : <LuSun />}
          </button>
          <button
            className="menu"
            aria-label="Menu"
            aria-controls="main-nav"
            aria-expanded={menu}
            onClick={() => open(!menu)}
          >
            {menu ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
export default function App() {
  const { pathname, key } = useLocation()
  const reduced = useReducedMotion()
  const [loading, show] = useState(() => {
    if (reduced || pathname !== '/') return false
    try {
      return !sessionStorage.getItem('pipeline.intro')
    } catch {
      return true
    }
  })
  const end = useCallback(() => {
    try {
      sessionStorage.setItem('pipeline.intro', 'done')
    } catch {
      /* disabled */
    }
    show(false)
  }, [])
  const lenis = useRef<Lenis | null>(null)
  useEffect(() => {
    if (loading || reduced || matchMedia('(pointer:coarse)').matches) return
    let off = false
    import('lenis')
      .then(({ default: Scroll }) => {
        if (!off) lenis.current = new Scroll({ autoRaf: true, lerp: 0.115 })
      })
      .catch(() => {})
    return () => {
      off = true
      lenis.current?.destroy()
      lenis.current = null
    }
  }, [loading, reduced])
  const [, route, slug, chapter] = pathname.split('/')
  useLayoutEffect(() => {
    const project = projects.find((p) => p.slug === slug)
    document.title =
      (project?.title ||
        (route === 'projects' ? 'All projects' : profile.role)) +
      ' — ' +
      profile.name
    const id = route === 'projects' ? chapter : route
    const node = id ? document.getElementById(id) : null
    const l = lenis.current
    if (l) {
      l.resize()
      l.scrollTo(node || 0, { immediate: !node })
      return
    }
    if (!node) {
      window.scrollTo(0, 0)
      return
    }
    // Keep touch scrolling native. Deep links should land instantly on first paint.
    if (!reduced && key !== 'default') {
      node.scrollIntoView({ behavior: 'smooth' })
      return
    }
    node.scrollIntoView()
    let cancel = false
    document.fonts.ready.then(() => {
      if (!cancel) node.scrollIntoView()
    })
    return () => {
      cancel = true
    }
  }, [key, route, slug, chapter, reduced])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Intro end={end} />}</AnimatePresence>
      {!loading && (
        <>
          <Header />
          <main>
            <Routes>
              {routes.map((path) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <>
                      <Hero />
                      <Home />
                    </>
                  }
                />
              ))}
              <Route path="/projects" element={<Work all />} />
              <Route
                path="/projects/:slug/:chapter?"
                element={<Case key={slug} />}
              />
              <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
          </main>
          <footer className="shell">
            <small>
              © {new Date().getFullYear()} {profile.name}
            </small>
            <Link to="/">
              Back to top <LuArrowUp />
            </Link>
          </footer>
        </>
      )}
    </MotionConfig>
  )
}
