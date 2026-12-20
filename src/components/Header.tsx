import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ResumeLink } from './PageBits'

type NavItem = { label: string; hash: string }

const navItems: NavItem[] = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Certifications', hash: '#certifications' },
  { label: 'Contact', hash: '#contact' },
]

/** Sections observed for active highlighting on the home page. */
const sectionIds = navItems
  .map((n) => n.hash.replace('#', ''))
  .filter((id) => id !== 'home')

export default function Header() {
  const [open, setOpen] = useState(false)
  const [activeHash, setActiveHash] = useState('#home')
  const menuButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const isHome = location.pathname === '/'

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  // Active-section highlighting on the home page
  useEffect(() => {
    if (!isHome) return

    // If there's a hash in the URL, prefer it initially
    if (location.hash) setActiveHash(location.hash)

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (!elements.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) {
          setActiveHash('#' + visible[0].target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))

    // When scrolled to very top, highlight Home
    const onScroll = () => {
      if (window.scrollY < 80) setActiveHash('#home')
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [isHome, location.hash])

  // Determine which nav item is active
  function isActive(hash: string): boolean {
    if (!isHome) {
      // On subpages, map route → nav hash
      if (hash === '#skills' && location.pathname === '/skills') return true
      if (hash === '#experience' && location.pathname === '/experience') return true
      if (hash === '#projects' && location.pathname.startsWith('/projects')) return true
      if (hash === '#certifications' && location.pathname === '/certifications') return true
      return false
    }
    return activeHash === hash
  }

  function hrefFor(hash: string): string {
    return isHome ? hash : '/' + hash
  }

  function handleNavClick(hash: string) {
    setOpen(false)
    if (isHome) {
      // Smooth scroll handled by CSS scroll-behavior; also update hash
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        // Update the URL hash without triggering a jump
        history.replaceState(null, '', hash)
        setActiveHash(hash)
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-3">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-semibold tracking-tight text-[var(--color-text)]"
        >
          Vivek Rokadi
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {navItems.map(({ label, hash }) => {
              const active = isActive(hash)
              return (
                <li key={hash}>
                  {isHome ? (
                    <a
                      href={hash}
                      onClick={() => handleNavClick(hash)}
                      aria-current={active ? 'page' : undefined}
                      className={`rounded-md px-3 py-2 transition-colors ${
                        active
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {label}
                    </a>
                  ) : (
                    <Link
                      to={hrefFor(hash)}
                      aria-current={active ? 'page' : undefined}
                      className={`rounded-md px-3 py-2 transition-colors ${
                        active
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ResumeLink className="btn btn-secondary text-sm" />
        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          className="inline-flex min-h-11 items-center rounded-md border border-[var(--color-border-strong)] px-3 text-sm font-semibold text-[var(--color-text)] lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        {/* Mobile nav */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${
            open ? 'block' : 'hidden'
          } basis-full border-t border-[var(--color-border)] pt-3 lg:hidden`}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false)
              menuButton.current?.focus()
            }
          }}
        >
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {navItems.map(({ label, hash }) => {
              const active = isActive(hash)
              return (
                <li key={hash}>
                  {isHome ? (
                    <a
                      href={hash}
                      onClick={() => handleNavClick(hash)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-11 items-center rounded px-2 ${
                        active
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text)]'
                      }`}
                    >
                      {label}
                    </a>
                  ) : (
                    <Link
                      to={hrefFor(hash)}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-11 items-center rounded px-2 ${
                        active
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text)]'
                      }`}
                    >
                      {label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-3 pb-2">
            <ResumeLink className="btn btn-secondary w-full text-sm" />
          </div>
        </nav>
      </div>
    </header>
  )
}