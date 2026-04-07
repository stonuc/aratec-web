import { useState, useEffect } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

// Nav links: path links use TanStack Link, hash links use <a href="/#section">
const navLinks = [
  { label: 'Home', href: '/', isPath: true },
  { label: 'Services', href: '/#services', isPath: false },
  { label: 'About', href: '/about', isPath: true },
  { label: 'Vision', href: '/vision', isPath: true },
  { label: 'Contact', href: '/#contact', isPath: false },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Close overlay on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <>
      {/* ── Top bar ────────────────────────────────────────────────────────────── */}
      <header
        className={[
          'fixed top-0 left-0 right-0 z-[70] transition-all duration-300',
          scrolled && !mobileOpen
            ? 'backdrop-blur-md border-b border-[var(--border)]'
            : 'bg-transparent',
        ].join(' ')}
        style={scrolled && !mobileOpen ? { backgroundColor: 'var(--header-scrolled-bg)' } : {}}
      >
        <div className="page-wrap flex items-center justify-between py-4 sm:py-5">

          {/* Logo */}
          <Link to="/" aria-label="ARATEC home" className="shrink-0">
            <img
              src="/aratec%20logo2.png"
              alt="ARATEC"
              className="h-9 w-auto object-contain rounded-xl"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, href, isPath }) =>
              isPath ? (
                <Link
                  key={label}
                  to={href as '/'}
                  className="nav-link"
                  activeProps={{ className: 'nav-link [&::after]:scale-x-100 !text-[var(--fg)]' }}
                  activeOptions={{ exact: href === '/' }}
                >
                  {label}
                </Link>
              ) : (
                <a key={label} href={href} className="nav-link">
                  {label}
                </a>
              )
            )}
          </nav>

          {/* Desktop right: theme toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.06, boxShadow: '0 0 32px rgba(201,168,76,0.32)' }}
              whileTap={{ scale: 0.94 }}
              className="inline-flex items-center bg-gold text-[#060618] font-condensed font-bold text-[0.65rem] uppercase tracking-[0.18em] px-5 py-2.5 rounded-full cursor-pointer"
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[var(--fg)] p-1.5 cursor-pointer"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* ── Fullscreen mobile overlay ─────────────────────────────────────────── */}
      {/* Keep overlay dark navy — it's a deliberate brand accent */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-60 bg-navy flex flex-col md:hidden overflow-hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Dot-grid texture */}
            <div
              className="absolute top-0 right-0 w-72 h-72 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 1.2px, transparent 1.2px)',
                backgroundSize: '22px 22px',
                maskImage: 'radial-gradient(ellipse at top right, black 30%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(ellipse at top right, black 30%, transparent 75%)',
              }}
            />

            {/* Diagonal accent line */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <line x1="0" y1="100%" x2="60%" y2="0" stroke="rgba(201,168,76,0.07)" strokeWidth="1" />
            </svg>

            <div className="shrink-0 h-[68px]" />

            {/* Nav links */}
            <nav className="flex-1 flex flex-col justify-center px-8">
              {navLinks.map(({ label, href, isPath }, i) => {
                const linkClass = 'group flex items-baseline gap-4 py-5 border-b border-white/10 last:border-0 cursor-pointer'
                const inner = (
                  <>
                    <span className="font-condensed text-[0.5rem] font-bold uppercase tracking-[0.24em] text-white/22 tabular-nums shrink-0 w-5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-heading font-black text-[2.8rem] leading-[0.95] text-white/70 group-hover:text-white transition-colors duration-200">
                      {label}
                    </span>
                  </>
                )
                return isPath ? (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.075, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link to={href as '/'} className={linkClass}>
                      {inner}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.a
                    key={label}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.075, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className={linkClass}
                  >
                    {inner}
                  </motion.a>
                )
              })}
            </nav>

            {/* Bottom: CTA + theme toggle + tagline */}
            <div className="shrink-0 px-8 pb-12">
              <motion.a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold text-[#060618] font-condensed font-bold text-[0.68rem] uppercase tracking-[0.2em] px-7 py-3.5 rounded-full inline-block mb-5 cursor-pointer"
              >
                Get Started
              </motion.a>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="mb-6"
              >
                <ThemeToggle />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="font-condensed text-[0.54rem] font-bold uppercase tracking-[0.26em] text-white/18"
              >
                Pay Your Way With No Delay
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
