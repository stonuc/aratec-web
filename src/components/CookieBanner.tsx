import { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

type Consent = 'accepted' | 'declined'
const STORAGE_KEY = 'aratec-cookie-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true)
    }
  }, [])

  const resolve = (decision: Consent) => {
    localStorage.setItem(STORAGE_KEY, decision)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie consent"
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '110%', opacity: 0 }}
          transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-0 right-0 z-[180] px-4 sm:px-6"
        >
          <div className="page-wrap">
            <div
              className="border border-[var(--border-strong)] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
              style={{
                backgroundColor: 'var(--bg-card)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {/* Icon + text */}
              <div className="flex items-start gap-3.5 flex-1 min-w-0">
                <span className="text-gold mt-0.5 flex-shrink-0 text-sm select-none">🍪</span>
                <div>
                  <p className="font-condensed text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold mb-1">
                    Cookie Notice
                  </p>
                  <p className="text-[var(--fg-muted)] text-[0.82rem] leading-relaxed">
                    We use essential cookies to keep the site working and analytics cookies to understand usage. Read our{' '}
                    <Link
                      to="/privacy"
                      className="text-[var(--fg)] underline underline-offset-2 decoration-[var(--border-strong)] hover:text-gold hover:decoration-gold transition-colors duration-150"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                <button
                  type="button"
                  onClick={() => resolve('declined')}
                  className="font-condensed font-semibold text-[0.63rem] uppercase tracking-[0.14em] px-4 py-2 rounded-full border border-[var(--border-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--fg-muted)] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => resolve('accepted')}
                  className="font-condensed font-bold text-[0.63rem] uppercase tracking-[0.14em] px-5 py-2 rounded-full bg-gold text-[#060618] cursor-pointer whitespace-nowrap"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => resolve('declined')}
                  aria-label="Dismiss cookie notice"
                  className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-150 cursor-pointer p-1 ml-0.5"
                >
                  <X size={15} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
