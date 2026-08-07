import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef } from 'react'
import { joinWaitlist } from '../lib/waitlist'
import { motion, useInView } from 'framer-motion'
import {
  Smartphone,
  Wifi,
  Zap,
  Receipt,
  Tv,
  Monitor,
  GraduationCap,
  BookOpen,
  Shield,
  Lock,
  ArrowRight,
} from 'lucide-react'

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://aratec.ng'

// ── Splash loader (shows on page reload for ~2.2 s) ──────────────────────────

function SplashLoader() {
  return (
    <div className="fixed inset-0 z-[100] bg-[var(--bg)] flex flex-col items-center justify-center gap-8">
      <img
        src="/aratec%20logo2.png"
        alt="ARATEC"
        className="h-12 w-auto rounded-xl opacity-80"
      />
      <div className="flex items-center gap-2.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gold splash-dot"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
      <span className="font-condensed text-[0.55rem] font-bold uppercase tracking-[0.26em] text-[var(--fg-faint)]">
        Pay Your Way With No Delay
      </span>
    </div>
  )
}

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'ARATEC — One App. Every Bill. Coming Soon.' },
      {
        name: 'description',
        content:
          "ARATEC is Nigeria's mobile payment app — pay for airtime, data, electricity, cable TV, and exam cards from a single tap. Coming to iOS & Android.",
      },
      { property: 'og:title', content: 'ARATEC — One App. Every Bill. Coming Soon.' },
      {
        property: 'og:description',
        content:
          "Pay for airtime, data, electricity, cable TV, and exam cards from one tap. Nigeria's payment app — launching soon on iOS & Android.",
      },
      { property: 'og:url', content: SITE_URL },
      { name: 'twitter:title', content: 'ARATEC — One App. Every Bill. Coming Soon.' },
      {
        name: 'twitter:description',
        content:
          "Nigeria's mobile payment app — every bill from one tap. Coming to iOS & Android.",
      },
    ],
  }),
  loader: async () => ({}),
  pendingComponent: SplashLoader,
  pendingMs: 0,
  pendingMinMs: 2200,
  component: LandingPage,
})

// ── Animation variants ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const, delay },
  }),
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const cardIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
}

// ── Phone mockup (always dark — it's a device) ──────────────────────────────

function PhoneMockup() {
  return (
    <div className="relative flex-shrink-0">
      {/* Ambient glow behind the phone */}
      <div
        className="absolute pointer-events-none"
        style={{
          inset: '-40px',
          background: 'radial-gradient(ellipse 55% 65% at 50% 52%, rgba(13,13,107,0.65) 0%, transparent 70%)',
          filter: 'blur(32px)',
        }}
      />

      <img
        src="/hero.png"
        alt="ARATEC app dashboard preview"
        width={349}
        height={714}
        className="relative block h-auto w-[170px] sm:w-[218px] drop-shadow-[0_26px_50px_rgba(0,0,0,0.35)]"
        loading="eager"
        decoding="async"
      />
    </div>
  )
}

// ── App store badges ──────────────────────────────────────────────────────────

function AppBadge({ platform }: { platform: 'ios' | 'android' }) {
  const isIOS = platform === 'ios'
  return (
    <div className="relative select-none cursor-not-allowed">
      <div className="flex items-center gap-3 border border-[var(--border-strong)] rounded-xl px-4 py-2.5 bg-[var(--bg-card)] transition-colors duration-200">
        <div className="flex-shrink-0">
          {isIOS ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256"><defs><linearGradient id="SVG5lqYietg" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#17c9fb" /><stop offset="100%" stop-color="#1a74e8" /></linearGradient></defs><path fill="url(#SVG5lqYietg)" d="M56.064 0h143.872C230.9 0 256 25.1 256 56.064v143.872C256 230.9 230.9 256 199.936 256H56.064C25.1 256 0 230.9 0 199.936V56.064C0 25.1 25.1 0 56.064 0" /><path fill="#fff" d="m82.042 185.81l.024.008l-8.753 15.16c-3.195 5.534-10.271 7.43-15.805 4.235s-7.43-10.271-4.235-15.805l6.448-11.168l.619-1.072c1.105-1.588 3.832-4.33 9.287-3.814c0 0 12.837 1.393 13.766 8.065c0 0 .126 2.195-1.351 4.391m124.143-38.72h-27.294c-1.859-.125-2.67-.789-2.99-1.175l-.02-.035l-29.217-50.606l-.038.025l-1.752-2.512c-2.872-4.392-7.432 6.84-7.432 6.84c-5.445 12.516.773 26.745 2.94 31.046l40.582 70.29c3.194 5.533 10.27 7.43 15.805 4.234c5.533-3.195 7.43-10.271 4.234-15.805l-10.147-17.576c-.197-.426-.539-1.582 1.542-1.587h13.787c6.39 0 11.57-5.18 11.57-11.57s-5.18-11.57-11.57-11.57m-53.014 15.728s1.457 7.411-4.18 7.411H48.092c-6.39 0-11.57-5.18-11.57-11.57s5.18-11.57 11.57-11.57h25.94c4.188-.242 5.18-2.66 5.18-2.66l.024.012l33.86-58.648l-.01-.002c.617-1.133.103-2.204.014-2.373l-11.183-19.369c-3.195-5.533-1.299-12.61 4.235-15.804s12.61-1.3 15.805 4.234l5.186 8.983l5.177-8.967c3.195-5.533 10.271-7.43 15.805-4.234s7.43 10.27 4.235 15.804l-47.118 81.61c-.206.497-.269 1.277 1.264 1.414h28.164l.006.275s16.278.253 18.495 15.454" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 283"><path fill="#ea4335" d="M119.553 134.916L1.06 259.061a32.14 32.14 0 0 0 47.062 19.071l133.327-75.934z" /><path fill="#fbbc04" d="M239.37 113.814L181.715 80.79l-64.898 56.95l65.162 64.28l57.216-32.67a31.345 31.345 0 0 0 0-55.537z" /><path fill="#4285f4" d="M1.06 23.487A30.6 30.6 0 0 0 0 31.61v219.327a32.3 32.3 0 0 0 1.06 8.124l122.555-120.966z" /><path fill="#34a853" d="m120.436 141.274l61.278-60.483L48.564 4.503A32.85 32.85 0 0 0 32.051 0C17.644-.028 4.978 9.534 1.06 23.399z" /></svg>
          )}
        </div>
        <div>
          <p className="font-condensed text-xs uppercase tracking-[0.18em] text-[var(--fg-faint)]">
            {isIOS ? 'Get it on' : 'Download on'}
          </p>
          <p className="font-heading font-bold text-[0.8rem] text-[var(--fg-muted)] leading-tight">
            {isIOS ? 'App Store' : 'Google Play'}
          </p>
        </div>
      </div>
      <span className="absolute -top-2 -right-1.5 bg-gold text-[#060618] font-condensed font-black text-[10px] uppercase tracking-wider px-2 py-[3px] rounded-full leading-none">
        Soon
      </span>
    </div>
  )
}

const APK_DOWNLOAD_URL =
  'https://expo.dev/artifacts/eas/B4p5b5Mjn5SS9Knv54H-w-2DjkIB_HF1r8Ho22JCaLI.apk'

function APKBadge() {
  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = APK_DOWNLOAD_URL
    a.download = 'aratec.apk'
    a.rel = 'noopener noreferrer'
    a.click()
  }

  return (
    <motion.button
      type="button"
      onClick={handleDownload}
      whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(201,168,76,0.22)' }}
      whileTap={{ scale: 0.96 }}
      className="relative inline-flex items-center gap-3 border border-gold/40 rounded-xl px-4 py-2.5 bg-gold/8 hover:bg-gold/14 transition-colors duration-200 cursor-pointer"
    >
      <div className="flex-shrink-0 text-gold">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      </div>
      <div>
        <p className="font-condensed text-xs uppercase tracking-[0.18em] text-gold/70">
          Download
        </p>
        <p className="font-heading font-bold text-[0.8rem] text-gold leading-tight">
          Android APK
        </p>
      </div>
      <span className="absolute -top-2 -right-1.5 bg-emerald-500 text-white font-condensed font-black text-[10px] uppercase tracking-wider px-2 py-[3px] rounded-full leading-none">
        Live
      </span>
    </motion.button>
  )
}

// ── Geometric dot-grid background ────────────────────────────────────────────

function GeometricBackground() {
  const cols = 22
  const rows = 11
  const W = 1400
  const H = 680
  const dots: { x: number; y: number; i: number }[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push({
        x: ((c + 0.5) / cols) * W,
        y: ((r + 0.5) / rows) * H,
        i: r * cols + c,
      })
    }
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bgGlow" cx="22%" cy="58%" r="52%">
          <stop offset="0%" stopColor="white" stopOpacity="0.13" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="bgMask">
          <rect width="100%" height="100%" fill="url(#bgGlow)" />
        </mask>
      </defs>

      {/* Structured dot grid — fill uses --hero-dot so it adapts to light/dark */}
      <g mask="url(#bgMask)" style={{ fill: 'var(--hero-dot)' }}>
        {dots.map(({ x, y, i }) => (
          <circle key={i} cx={x} cy={y} r="1.4" />
        ))}
      </g>

      {/* Diagonal gold accent lines */}
      <line
        x1="0"
        y1={H * 0.85}
        x2={W * 0.5}
        y2="0"
        stroke="rgba(201,168,76,0.09)"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1={H * 1.3}
        x2={W * 0.65}
        y2="0"
        stroke="rgba(201,168,76,0.055)"
        strokeWidth="1"
      />
      <line
        x1={W * 0.05}
        y1={H}
        x2={W * 0.72}
        y2="0"
        style={{ stroke: 'var(--hero-dot)' }}
        strokeWidth="1"
      />
    </svg>
  )
}

// ── Scrolling service marquee ─────────────────────────────────────────────────

function ServiceMarquee() {
  const items = [
    'Airtime',
    'Mobile Data',
    'Prepaid Electricity',
    'Postpaid Bills',
    'DSTV',
    'GOtv',
    'WAEC Cards',
    'JAMB Cards',
  ]
  return (
    <div className="overflow-hidden border-y border-[var(--border)]">
      <div className="marquee-track flex" style={{ width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 px-7 py-3.5 font-condensed text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[var(--fg-muted)] whitespace-nowrap"
          >
            {item}
            <span className="text-gold opacity-50 text-[0.44rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Scroll-triggered section wrapper ─────────────────────────────────────────

function Section({
  id,
  children,
  className = '',
  style,
}: {
  id: string
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
      style={style}
    >
      {children}
    </motion.section>
  )
}

// ── Section label (number + rule) ─────────────────────────────────────────────

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <span className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-gold/70">
        {number} — {label}
      </span>
      <div className="flex-1 h-px bg-[var(--border)]" />
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: Smartphone,
    title: 'Airtime Purchase',
    desc: 'Top up MTN, Airtel, Glo, and 9mobile instantly from anywhere.',
  },
  {
    icon: Wifi,
    title: 'Data Purchase',
    desc: 'Best-rate data bundles for any network, delivered in seconds.',
  },
  {
    icon: Zap,
    title: 'Prepaid Services',
    desc: 'Recharge electricity meters across all Nigerian DisCos with ease.',
  },
  {
    icon: Receipt,
    title: 'Postpaid Services',
    desc: 'Pay your postpaid electricity bills on time, every time.',
  },
  {
    icon: Tv,
    title: 'DSTV Subscription',
    desc: 'Renew DSTV in seconds — never miss another episode.',
  },
  {
    icon: Monitor,
    title: 'GOTV Subscription',
    desc: 'Quick GOtv renewals with zero stress, anytime.',
  },
  {
    icon: GraduationCap,
    title: 'WAEC Card Purchase',
    desc: 'Get your WAEC result checker PIN without leaving home.',
  },
  {
    icon: BookOpen,
    title: 'JAMB Card Purchase',
    desc: 'Buy JAMB e-pins and registration cards securely.',
  },
]

const valueProps = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    text: 'Transactions complete in seconds. No queues, no waiting — instant results delivered to your device.',
  },
  {
    icon: Shield,
    title: 'Always Reliable',
    text: '99.9% uptime with automatic provider failover ensures every payment goes through, first time.',
  },
  {
    icon: Lock,
    title: 'Bank-Grade Security',
    text: 'End-to-end encryption and multi-layer fraud detection protect every transaction on ARATEC.',
  },
]

// ── Landing page ──────────────────────────────────────────────────────────────

function LandingPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setFormError('')
    const result = await joinWaitlist({ data: form })
    setSubmitting(false)
    if (result.ok) {
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } else {
      setFormError(result.error)
    }
  }

  return (
    <main className="bg-[var(--bg)] text-[var(--fg)] overflow-x-hidden">

      <section
        id="home"
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{ backgroundColor: 'var(--hero-bg)', color: 'var(--hero-fg)' }}
      >
        <GeometricBackground />

        {/* Soft navy radial glow — sits behind the headline */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '15%',
            left: '3%',
            width: '58%',
            height: '65%',
            background: `radial-gradient(ellipse, var(--hero-glow) 0%, transparent 70%)`,
            filter: 'blur(70px)',
          }}
        />

        <div className="relative z-10 flex-1 flex items-center">
          <div className="page-wrap w-full pt-40 pb-20">
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-14 xl:gap-24">

              {/* Left: main content */}
              <div className="flex-1 min-w-0">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2.5 border rounded-full px-4 py-1.5 mb-8"
                  style={{ borderColor: 'rgba(201,168,76,0.3)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <span className="font-condensed text-sm font-bold uppercase tracking-[0.22em] text-gold/72">
                    Coming to iOS &amp; Android
                  </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.09 }}
                  className="font-heading font-black leading-[1.2] tracking-tight mb-7 text-[3rem] sm:text-[4.5rem] lg:text-[4.5rem]"
                  style={{ color: 'var(--hero-fg)' }}
                >
                  Pay Your Way.
                  <br />
                  <span style={{ color: 'var(--hero-faint)' }}>With No</span>
                  {' '}
                  <span className="text-gold">Delay.</span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.19 }}
                  className="text-base sm:text-lg leading-relaxed max-w-100 mb-10"
                  style={{ color: 'var(--hero-muted)' }}
                >
                  Airtime, data, electricity, cable TV, and exam cards —
                  all from a single tap. Built for Nigeria, launching soon.
                </motion.p>

                {/* App store badges */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.29 }}
                  className="flex flex-wrap gap-3 mb-7"
                >
                  <AppBadge platform="ios" />
                  <AppBadge platform="android" />
                  <APKBadge />
                </motion.div>

                {/* Notify CTA */}
                {/* <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.42 }}
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center gap-2 font-condensed text-[0.62rem] font-bold uppercase tracking-[0.18em] text-black! dark:text-white! hover:text-gold! transition-colors duration-200 cursor-pointer"
                >
                  Notify me at launch <ArrowRight size={11} strokeWidth={2.5} />
                </motion.button> */}
              </div>

              {/* Right: phone mockup */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
                className="flex justify-center shrink-0 mt-12 lg:mt-0"
              >
                <PhoneMockup />
              </motion.div>

            </div>
          </div>
        </div>

        <ServiceMarquee />
      </section>

      {/* ── Services ─────────────────────────────────────────────────────────── */}
      <Section id="services" className="py-24 px-4 bg-[var(--bg)]">
        <div className="page-wrap">
          <motion.div variants={fadeUp}>
            <SectionLabel number="01" label="Services" />
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-[var(--fg)] leading-[1.3] tracking-tight mb-14">
              Everything in
              <br />
              <span style={{ color: 'var(--fg-faint)' }}>One App.</span>
            </h2>
          </motion.div>

          {/* Grid with 1px hairline separators */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            style={{ gap: '1px', background: 'var(--border)' }}
          >
            {services.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                variants={cardIn}
                className="group bg-[var(--bg)] [@media(hover:hover)]:hover:bg-navy p-7 relative overflow-hidden cursor-default transition-colors duration-300"
              >
                {/* Sequence number */}
                <span className="font-condensed text-sm font-bold tracking-[0.24em] text-[var(--fg-faint)] uppercase block mb-5">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Icon */}
                <Icon
                  size={18}
                  strokeWidth={1.75}
                  className="text-[var(--fg-muted)] [@media(hover:hover)]:group-hover:text-gold mb-5 transition-colors duration-300"
                />

                <h3 className="text-[var(--fg)] text-base font-semibold mb-2 leading-snug [@media(hover:hover)]:group-hover:text-white transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-[var(--fg-muted)] text-sm leading-relaxed [@media(hover:hover)]:group-hover:text-white/50 transition-colors duration-300">{desc}</p>

                {/* Gold reveal bar on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gold origin-left scale-x-0 [@media(hover:hover)]:group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ── How It Works ─────────────────────────────────────────────────────── */}
      <Section id="how-it-works" className="py-24 px-4 bg-[var(--bg)]">
        <div className="page-wrap">
          <motion.div variants={fadeUp}>
            <SectionLabel number="02" label="How It Works" />
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-[var(--fg)] leading-[1.3] tracking-tight mb-14">
              Four Steps
              <br />
              <span style={{ color: 'var(--fg-faint)' }}>To Any Bill.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0" style={{ gap: '1px', background: 'var(--border)' }}>
            {[
              {
                step: '01',
                title: 'Download the App',
                desc: 'Get ARATEC from the App Store or Google Play — free, fast, and lightweight.',
              },
              {
                step: '02',
                title: 'Create Your Account',
                desc: 'Sign up in under a minute with just your phone number and email.',
              },
              {
                step: '03',
                title: 'Fund Your Wallet',
                desc: 'Top up via bank transfer, card, or USSD — your balance is ready instantly.',
              },
              {
                step: '04',
                title: 'Pay Any Bill',
                desc: 'Airtime, data, electricity, TV, or exam cards — done in a single tap.',
              },
            ].map(({ step, title, desc }) => (
              <motion.div
                key={step}
                variants={cardIn}
                className="group bg-[var(--bg)] [@media(hover:hover)]:hover:bg-navy p-7 relative overflow-hidden cursor-default transition-colors duration-300"
              >
                {/* Step number */}
                <span
                  className="font-heading font-black leading-none select-none block mb-6 tabular-nums"
                  style={{ fontSize: '3rem', color: 'var(--fg-faint)', opacity: 0.18 }}
                >
                  {step}
                </span>

                {/* Gold connector dot */}
                <div className="w-2 h-2 rounded-full bg-gold mb-5" />

                <h3 className="text-[var(--fg)] text-base font-semibold mb-2 leading-snug [@media(hover:hover)]:group-hover:text-white transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-[var(--fg-muted)] text-sm leading-relaxed [@media(hover:hover)]:group-hover:text-white/50 transition-colors duration-300">{desc}</p>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gold origin-left scale-x-0 [@media(hover:hover)]:group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="why-aratec" className="py-24 px-4" style={{ backgroundColor: 'var(--accent-bg)', color: 'var(--accent-fg)' }}>
        <div className="page-wrap">
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                03 — Why Aratec
              </span>
              <div className="flex-1 h-px" style={{ background: 'var(--accent-border)' }} />
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-6xl leading-[1.3] tracking-tight mb-14" style={{ color: 'var(--accent-fg)' }}>
              Built for Nigeria,
              <br />
              <span style={{ color: 'var(--fg-faint)' }}>Trusted by Nigerians.</span>
            </h2>
          </motion.div>

          {/* Horizontal editorial bands */}
          <div className="divide-y" style={{ borderColor: 'var(--accent-border)' }}>
            {valueProps.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                variants={cardIn}
                className="flex items-start sm:items-center gap-5 sm:gap-8 py-9"
                style={{ borderColor: 'var(--accent-border)' }}
              >
                {/* Large decorative number */}
                <span
                  className="font-heading font-black leading-none select-none flex-shrink-0 tabular-nums"
                  style={{
                    fontSize: 'clamp(3.2rem, 8vw, 5.5rem)',
                    width: '2.8ch',
                    textAlign: 'right',
                    color: 'var(--accent-faint)'
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                  {/* Icon + title */}
                  <div className="flex items-center gap-3 sm:w-52 flex-shrink-0">
                    <div className="w-9 h-9 rounded-lg border border-gold/18 bg-gold/9 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-gold" />
                    </div>
                    <h3 className="font-heading font-bold text-base" style={{ color: 'var(--accent-fg)' }}>{title}</h3>
                  </div>

                  <p className="text-sm leading-relaxed sm:max-w-sm" style={{ color: 'var(--accent-muted)' }}>{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Contact ──────────────────────────────────────────────────────────── */}
      <Section id="contact" className="py-24 px-4 bg-[var(--bg)]">
        <div className="page-wrap">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 xl:gap-28">

            {/* Left: statement */}
            <motion.div variants={fadeUp} className="lg:max-w-72.5 shrink-0">
              <SectionLabel number="04" label="Stay in the Loop" />
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-[var(--fg)] leading-[1.3] tracking-tight mb-5">
                Be First
                <br />
                <span style={{ color: 'var(--fg-faint)' }}>To Know.</span>
              </h2>
              <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-10">
                Drop us your details and we'll reach out the moment the app is ready — plus early access perks.
              </p>

              {/* Launch callout */}
              <div className="border-l border-gold/30 pl-5">
                <p className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] mb-2" style={{ color: 'var(--fg-faint)' }}>
                  Launch Status
                </p>
                <p className="font-heading font-black leading-none text-[var(--fg)]" style={{ fontSize: '2.2rem' }}>
                  Coming <span className="text-gold">Soon</span>
                </p>
              </div>
            </motion.div>

            {/* Right: minimal underline form */}
            <motion.form
              variants={fadeUp}
              custom={0.1}
              onSubmit={handleSubmit}
              className="flex-1 flex flex-col gap-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-[var(--fg-faint)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Chidi Okafor"
                    className="bg-transparent border-b border-[var(--border)] py-2.5 text-[var(--fg)] text-sm placeholder:text-[var(--fg-faint)] focus:outline-none focus:border-gold transition-colors duration-200"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-[var(--fg-faint)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="chidi@example.com"
                    className="bg-transparent border-b border-[var(--border)] py-2.5 text-[var(--fg)] text-sm placeholder:text-[var(--fg-faint)] focus:outline-none focus:border-gold transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-[var(--fg-faint)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us how we can help..."
                  className="bg-transparent border-b border-[var(--border)] py-2.5 text-[var(--fg)] text-sm placeholder:text-[var(--fg-faint)] resize-none focus:outline-none focus:border-gold transition-colors duration-200"
                />
              </div>

              <div className="flex flex-col gap-3">
                <motion.button
                  type="submit"
                  disabled={submitting || submitted}
                  whileHover={
                    !submitting && !submitted
                      ? { scale: 1.04, boxShadow: '0 0 40px rgba(201,168,76,0.32)' }
                      : {}
                  }
                  whileTap={!submitting && !submitted ? { scale: 0.96 } : {}}
                  className={[
                    'font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-10 py-3.5 rounded-full cursor-pointer inline-flex items-center gap-2 transition-all duration-200',
                    submitted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gold text-[#060618]',
                  ].join(' ')}
                >
                  {submitted ? (
                    "You're on the list ✓"
                  ) : submitting ? (
                    <>
                      <motion.span
                        className="inline-block w-3 h-3 border-[1.5px] border-current/30 border-t-current rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
                      />
                      Sending
                    </>
                  ) : (
                    <>
                      Send Message <ArrowRight size={12} strokeWidth={2.5} />
                    </>
                  )}
                </motion.button>
                {formError && (
                  <p className="font-condensed text-[0.62rem] uppercase tracking-[0.14em] text-red-500">
                    {formError}
                  </p>
                )}
              </div>
            </motion.form>

          </div>
        </div>
      </Section>

    </main>
  )
}
