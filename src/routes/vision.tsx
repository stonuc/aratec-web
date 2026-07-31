import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://aratec.ng'

export const Route = createFileRoute('/vision')({
  head: () => ({
    meta: [
      { title: 'Vision & Mission — ARATEC' },
      {
        name: 'description',
        content:
          'ARATEC exists to make financial access effortless for every Nigerian. Our vision, mission, and the values that shape every decision we make.',
      },
      { property: 'og:title', content: 'Vision & Mission — ARATEC' },
      {
        property: 'og:description',
        content:
          "Built with purpose. The vision, mission, and values that drive ARATEC — Nigeria's mobile utility payment platform.",
      },
      { property: 'og:url', content: `${SITE_URL}/vision` },
      { name: 'twitter:title', content: 'Vision & Mission — ARATEC' },
      {
        name: 'twitter:description',
        content: 'The vision, mission, and values behind ARATEC — built to make financial access effortless for every Nigerian.',
      },
    ],
  }),
  component: VisionPage,
})

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay },
  }),
}

const values = [
  {
    index: '01',
    title: 'Reliability',
    statement: 'We ship what we promise.',
    body: 'Every transaction is a commitment. When a payment is initiated on ARATEC, it goes through — first time, every time. We have zero tolerance for failed payments and design every system to reflect that.',
  },
  {
    index: '02',
    title: 'Simplicity',
    statement: "If it takes more than a tap, we haven't done our job.",
    body: 'Complexity is a design failure. Our job is to absorb every edge case, every provider quirk, and every technical constraint — and present the user with one clean, obvious action.',
  },
  {
    index: '03',
    title: 'Trust',
    statement: 'Security is not a feature. It is the foundation.',
    body: 'People trust ARATEC with money that matters. That responsibility shapes every architecture decision, every data handling choice, and every line of code we write.',
  },
  {
    index: '04',
    title: 'Growth',
    statement: 'We build for Nigeria today and Africa tomorrow.',
    body: 'We start with the essentials — the eight services Nigerians use every day. But our infrastructure is built to scale: across services, across borders, and across the next decade.',
  },
]

function VisionPage() {
  return (
    <main className="bg-[var(--bg)] text-[var(--fg)]">

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative pt-40 pb-28 px-4 overflow-hidden" style={{ backgroundColor: 'var(--hero-bg)', color: 'var(--hero-fg)' }}>
        {/* Structured dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, var(--hero-dot) 1.2px, transparent 1.2px)`,
            backgroundSize: '30px 30px',
            maskImage: 'radial-gradient(ellipse 70% 55% at 20% 50%, black 0%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 55% at 20% 50%, black 0%, transparent 100%)',
          }}
        />
        {/* Navy glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '8%', left: '0%', width: '52%', height: '80%',
            background: `radial-gradient(ellipse, var(--hero-glow) 0%, transparent 70%)`,
            filter: 'blur(80px)',
          }}
        />
        {/* Diagonal accent */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <line x1="0" y1="100%" x2="55%" y2="0" stroke="rgba(201,168,76,0.06)" strokeWidth="1" />
        </svg>

        <div className="page-wrap relative z-10">
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp}
            className="flex items-center gap-4 mb-6"
          >
            <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
              Vision &amp; Mission
            </span>
            <div className="w-12 h-px" style={{ background: 'var(--hero-border)' }} />
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={0.08}
            className="font-heading font-black text-5xl sm:text-7xl lg:text-[6rem] leading-[0.9] tracking-tight mb-8 max-w-3xl"
            style={{ color: 'var(--hero-fg)' }}
          >
            Built with
            <br />
            <span className="text-gold">Purpose.</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={0.17}
            className="text-base sm:text-xl leading-relaxed max-w-xl"
            style={{ color: 'var(--hero-muted)' }}
          >
            ARATEC is not a payments app. It is an argument — that financial access
            in Nigeria should be instant, reliable, and within reach of everyone.
          </motion.p>
        </div>
      </section>

      {/* ── Vision ───────────────────────────────────────────────────────────── */}
      <section className="py-28 px-4 bg-[var(--bg)]">
        <div className="page-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 lg:gap-20 items-start">

            {/* Label column */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-4 mb-5">
                <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                  01 — Vision
                </span>
                <div className="flex-1 h-px bg-[var(--border)]" />
              </div>
              <p className="font-condensed text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[var(--fg-faint)] leading-loose">
                Where we are going
              </p>
            </motion.div>

            {/* Statement column */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp} custom={0.1}
            >
              <blockquote
                className="font-heading font-black text-[var(--fg)] leading-[1.3] tracking-normal"
                style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.4rem)' }}
              >
                To become the infrastructure layer for everyday financial transactions
                across{' '}
                <span className="text-[var(--fg-faint)]">Africa</span>
                {' '}— starting with the{' '}
                <span className="text-gold">8 services</span>
                {' '}every Nigerian needs today.
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────────────────────── */}
      <section className="py-28 px-4 relative overflow-hidden" style={{ backgroundColor: 'var(--accent-bg)', color: 'var(--accent-fg)' }}>
        {/* Decorative large "M" */}
        <span
          className="absolute right-0 top-1/2 -translate-y-1/2 font-heading font-black select-none pointer-events-none leading-none"
          style={{ fontSize: 'clamp(12rem, 32vw, 28rem)', opacity: 0.04, lineHeight: 1, color: 'var(--accent-faint)' }}
          aria-hidden="true"
        >
          M
        </span>

        <div className="page-wrap relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14 lg:gap-20 items-start">

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-4 mb-5">
                <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                  02 — Mission
                </span>
                <div className="flex-1 h-px" style={{ background: 'var(--accent-border)' }} />
              </div>
              <p className="font-condensed text-[0.6rem] font-bold uppercase tracking-[0.2em] leading-loose" style={{ color: 'var(--accent-muted)' }}>
                How we get there
              </p>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp} custom={0.1}
            >
              <blockquote
                className="font-heading font-black leading-[1.3] tracking-normal"
                style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.4rem)', color: 'var(--accent-fg)' }}
              >
                To give every Nigerian{' '}
                <span className="text-gold">instant, reliable, and secure</span>
                {' '}access to the utility payments that power daily life —
                with{' '}
                <span style={{ color: 'var(--accent-muted)' }}>zero friction</span>
                {' '}and absolute trust.
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────────── */}
      <section className="py-28 px-4 bg-[var(--bg)]">
        <div className="page-wrap">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                03 — Values
              </span>
              <div className="flex-1 h-px bg-[var(--border)]" />
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-[var(--fg)] leading-[1.3] tracking-tight">
              What We
              <br />
              <span className="text-[var(--fg-faint)]">Stand For.</span>
            </h2>
          </motion.div>

          <div className="divide-y divide-[var(--border)]">
            {values.map(({ index, title, statement, body }, i) => (
              <motion.div
                key={title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                custom={i * 0.06}
                className="grid grid-cols-1 lg:grid-cols-[6rem_16rem_1fr] gap-5 lg:gap-10 py-10 group"
              >
                {/* Index number */}
                <span className="font-heading font-black leading-none text-[var(--fg-accent)] tabular-nums select-none"
                  style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', opacity: 0.25 }}>
                  {index}
                </span>

                {/* Title + statement */}
                <div className='md:ml-12'>
                  <h3 className="font-heading font-black text-2xl text-[var(--fg)] mb-2 leading-tight">
                    {title}
                  </h3>
                  <p className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold/60 leading-relaxed">
                    {statement}
                  </p>
                </div>

                {/* Body */}
                <p className="text-[var(--fg-muted)] text-sm leading-relaxed max-w-lg pt-1">
                  {body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-4" style={{ backgroundColor: 'var(--accent-bg)', color: 'var(--accent-fg)' }}>
        <div className="page-wrap">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pt-14" style={{ borderTop: '1px solid var(--accent-border)' }}
          >
            <div>
              <p className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70 mb-4">
                Ready to experience it?
              </p>
              <h2 className="font-heading font-black text-4xl sm:text-6xl leading-[1.3] tracking-tight" style={{ color: 'var(--accent-fg)' }}>
                One App.
                <br />
                <span style={{ color: 'var(--accent-faint)' }}>Every Bill.</span>
              </h2>
            </div>
            <Link
              to="/"
              hash="contact"
              className="bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-9 py-4 rounded-full inline-flex items-center gap-2 shrink-0"
            >
              Get Notified <ArrowRight size={13} strokeWidth={2.5} />
            </Link>
          </motion.div>
        </div>
      </section>

    </main>
  )
}
