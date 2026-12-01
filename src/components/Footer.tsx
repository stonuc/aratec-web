import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '/', isPath: true },
  { label: 'Services', href: '/#services', isPath: false },
  { label: 'About', href: '/about', isPath: true },
  { label: 'Vision', href: '/vision', isPath: true },
  { label: 'Contact', href: '/#contact', isPath: false },
]

const legalLinks = [
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Delete Account', href: '/delete-account' },
]

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="bg-[var(--bg-alt)] border-t border-[var(--border)]"
    >
      <div className="page-wrap py-12 sm:py-14">

        {/* Top row: logo + nav */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">

          {/* Logo + tagline */}
          <div className="flex flex-col gap-3">
            <Link to="/">
              <img
                src="/aratec%20logo2.png"
                alt="ARATEC"
                className="h-9 w-auto object-contain rounded-xl"
              />
            </Link>
            <p className="font-condensed text-[0.6rem] font-bold uppercase tracking-[0.22em] text-[var(--fg-faint)]">
              Pay Your Way With No Delay
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-7 gap-y-2.5">
            {navLinks.map(({ label, href, isPath }) =>
              isPath ? (
                <Link
                  key={label}
                  to={href as '/'}
                  className="font-condensed text-[0.67rem] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-150"
                >
                  {label}
                </Link>
              ) : (
                <a
                  key={label}
                  href={href}
                  className="font-condensed text-[0.67rem] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-150"
                >
                  {label}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Bottom bar: copyright + legal */}
        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-condensed text-[0.58rem] font-medium uppercase tracking-[0.14em] text-[var(--fg-faint)]">
            © {new Date().getFullYear()} ARATEC. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {legalLinks.map(({ label, href }) => (
              <Link
                key={label}
                to={href as '/terms'}
                className="font-condensed text-[0.58rem] font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-150"
              >
                {label}
              </Link>
            ))}
            <span className="text-[var(--border-strong)] text-[0.6rem]">·</span>
            <p className="font-condensed text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold/38">
              Nigeria
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
