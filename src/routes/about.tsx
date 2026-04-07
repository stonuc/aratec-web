import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  Smartphone, Wifi, Zap, Receipt, Tv, Monitor, GraduationCap, BookOpen,
  ArrowRight, ShieldCheck, Clock, Globe,
} from 'lucide-react'

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://aratec.ng'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About — ARATEC' },
      {
        name: 'description',
        content:
          'ARATEC was built to eliminate the friction in Nigerian utility payments. Learn our story, mission, and the technology powering instant payments.',
      },
      { property: 'og:title', content: 'About — ARATEC' },
      {
        property: 'og:description',
        content:
          'Built to eliminate the friction in Nigerian utility payments. Learn the story and technology behind ARATEC.',
      },
      { property: 'og:url', content: `${SITE_URL}/about` },
      { name: 'twitter:title', content: 'About — ARATEC' },
      {
        name: 'twitter:description',
        content: 'The story behind ARATEC — built to make Nigerian utility payments effortless.',
      },
    ],
  }),
  component: AboutPage,
})

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay },
  }),
}

const services = [
  { icon: Smartphone, label: 'Airtime Purchase' },
  { icon: Wifi, label: 'Data Purchase' },
  { icon: Zap, label: 'Prepaid Electricity' },
  { icon: Receipt, label: 'Postpaid Bills' },
  { icon: Tv, label: 'DSTV Subscription' },
  { icon: Monitor, label: 'GOTV Subscription' },
  { icon: GraduationCap, label: 'WAEC Cards' },
  { icon: BookOpen, label: 'JAMB Cards' },
]

const pillars = [
  {
    icon: Clock,
    title: 'Speed',
    text: 'Every transaction is processed in under 5 seconds — no queues, no waiting, no refresh-and-pray.',
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    text: 'Bank-grade TLS encryption, multi-layer fraud detection, and real-time transaction monitoring on every payment.',
  },
  {
    icon: Globe,
    title: 'Reach',
    text: 'Covering all major Nigerian networks, all DisCos, DSTV, GOtv, WAEC, and JAMB — with more services coming.',
  },
]

function AboutPage() {
  return (
    <main className="bg-[#050508] text-white">

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative pt-40 pb-24 px-4 overflow-hidden bg-[#060618]">
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.055) 1.2px, transparent 1.2px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 15% 50%, black 0%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 15% 50%, black 0%, transparent 100%)',
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            top: '10%', left: '2%', width: '50%', height: '70%',
            background: 'radial-gradient(ellipse, rgba(13,13,107,0.5) 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />

        <div className="page-wrap relative z-10">
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp}
            className="flex items-center gap-4 mb-6"
          >
            <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
              Our Story
            </span>
            <div className="w-12 h-px bg-white/8" />
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={0.08}
            className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl text-white leading-[0.92] tracking-tight mb-7 max-w-3xl"
          >
            Built for Nigeria,
            <br />
            <span className="text-gold">By Design.</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={0.17}
            className="text-white/44 text-base sm:text-xl leading-relaxed max-w-xl"
          >
            ARATEC was born from a simple frustration: paying for utilities in Nigeria
            was unnecessarily hard. We built the platform we always wished existed.
          </motion.p>
        </div>
      </section>

      {/* ── Story ─────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#050508]">
        <div className="page-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-4 mb-5">
                <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                  01 — The Problem
                </span>
                <div className="flex-1 h-px bg-white/8" />
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-white leading-[0.93] tracking-tight mb-6">
                Too Many Apps,
                <br />
                <span className="text-white/20">Too Much Friction.</span>
              </h2>
              <div className="space-y-4 text-white/45 text-base leading-relaxed">
                <p>
                  For too long, Nigerians have navigated a fragmented utility payments
                  landscape — a separate app for airtime, a different portal for electricity,
                  queues at cable TV stations, and bank branches for exam cards.
                </p>
                <p>
                  Every payment meant a different account, a different interface, and another
                  chance for a failed transaction. The cost wasn't just money — it was time,
                  energy, and trust eroded with every spinning loader.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp} custom={0.12}
            >
              <div className="flex items-center gap-4 mb-5">
                <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                  02 — Our Response
                </span>
                <div className="flex-1 h-px bg-white/8" />
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-white leading-[0.93] tracking-tight mb-6">
                One Platform.
                <br />
                <span className="text-white/20">Every Payment.</span>
              </h2>
              <div className="space-y-4 text-white/45 text-base leading-relaxed">
                <p>
                  ARATEC consolidates every essential utility payment into a single,
                  fast, and reliable platform. One login, one interface, one trusted partner
                  for everything from airtime to exam cards.
                </p>
                <p>
                  We obsess over reliability so you don't have to. When you initiate a payment
                  on ARATEC, it goes through — every time, in seconds.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission ───────────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-navy">
        <div className="page-wrap">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                03 — Mission
              </span>
              <div className="flex-1 h-px bg-white/15" />
            </div>
            <blockquote className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white leading-[0.95] tracking-tight">
              "To give every Nigerian instant, reliable, and secure access to the utility
              payments that power daily life."
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* ── Phase 1 services ──────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#050508]">
        <div className="page-wrap">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mb-14"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                04 — Phase 1
              </span>
              <div className="flex-1 h-px bg-white/8" />
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white leading-[0.92] tracking-tight">
              What We Offer
              <br />
              <span className="text-white/18">Right Now.</span>
            </h2>
          </motion.div>

          <div
            className="grid grid-cols-2 sm:grid-cols-4"
            style={{ gap: '1px', background: 'rgba(255,255,255,0.07)' }}
          >
            {services.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i * 0.05}
                className="bg-[#050508] p-6 flex flex-col gap-4"
              >
                <span className="font-condensed text-[0.5rem] font-bold tracking-[0.24em] text-white/15 uppercase">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon size={17} strokeWidth={1.75} className="text-white/28" />
                <p className="text-white/75 text-xs font-semibold leading-snug">{label}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0.1}
            className="mt-6 text-white/30 text-sm font-condensed font-semibold uppercase tracking-widest"
          >
            More services coming in Phase 2 — savings, bill splitting &amp; business payments
          </motion.p>
        </div>
      </section>

      {/* ── Technology pillars ────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-navy">
        <div className="page-wrap">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mb-14"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                05 — Technology
              </span>
              <div className="flex-1 h-px bg-white/15" />
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white leading-[0.92] tracking-tight">
              Enterprise Grade,
              <br />
              <span className="text-white/18">From Day One.</span>
            </h2>
          </motion.div>

          <div className="divide-y divide-white/10">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i * 0.08}
                className="flex items-start sm:items-center gap-5 sm:gap-10 py-8"
              >
                <span
                  className="font-heading font-black leading-none select-none flex-shrink-0 text-white/5 tabular-nums"
                  style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', width: '2.8ch', textAlign: 'right' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                  <div className="flex items-center gap-3 sm:w-44 flex-shrink-0">
                    <div className="w-9 h-9 rounded-lg border border-gold/18 bg-gold/9 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-gold" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-white">{title}</h3>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed sm:max-w-sm">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-[#050508]">
        <div className="page-wrap">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-white/8 pt-14"
          >
            <div>
              <p className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70 mb-4">
                Ready to start?
              </p>
              <h2 className="font-heading font-black text-4xl sm:text-6xl text-white leading-[0.92] tracking-tight">
                Pay Your Way,
                <br />
                <span className="text-white/18">With No Delay.</span>
              </h2>
            </div>
            <Link
              to="/"
              hash="contact"
              className="bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-9 py-4 rounded-full inline-flex items-center gap-2 flex-shrink-0"
            >
              Get Started <ArrowRight size={13} strokeWidth={2.5} />
            </Link>
          </motion.div>
        </div>
      </section>

    </main>
  )
}
