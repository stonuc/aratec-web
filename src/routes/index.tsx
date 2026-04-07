import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef } from 'react'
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

// ── Splash loader (shows on page reload for ~2.2 s) ──────────────────────────

function SplashLoader() {
  return (
    <div className="fixed inset-0 z-[100] bg-[#050508] flex flex-col items-center justify-center gap-8">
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
      <span className="font-condensed text-[0.55rem] font-bold uppercase tracking-[0.26em] text-white/18">
        Pay Your Way With No Delay
      </span>
    </div>
  )
}

export const Route = createFileRoute('/')({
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
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay },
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
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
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

      {/* Structured dot grid */}
      <g mask="url(#bgMask)">
        {dots.map(({ x, y, i }) => (
          <circle key={i} cx={x} cy={y} r="1.4" fill="white" />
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
        stroke="rgba(255,255,255,0.022)"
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
    <div className="overflow-hidden border-y border-white/8">
      <div className="marquee-track flex" style={{ width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 px-7 py-3.5 font-condensed text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/28 whitespace-nowrap"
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
}: {
  id: string
  children: React.ReactNode
  className?: string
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
    >
      {children}
    </motion.section>
  )
}

// ── Section label (number + rule) ─────────────────────────────────────────────

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
        {number} — {label}
      </span>
      <div className="flex-1 h-px bg-white/8" />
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

const heroStats = [
  { value: '8+', label: 'Services' },
  { value: '99.9%', label: 'Uptime' },
  { value: '<5s', label: 'Per Payment' },
]

// ── Landing page ──────────────────────────────────────────────────────────────

function LandingPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 4000)
    }, 1400)
  }

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <main className="bg-[#050508] text-white overflow-x-hidden">

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col overflow-hidden bg-[#060618]"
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
            background:
              'radial-gradient(ellipse, rgba(13,13,107,0.55) 0%, transparent 70%)',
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
                  className="inline-flex items-center gap-2.5 border border-gold/20 rounded-full px-4 py-1.5 mb-8"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                  <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold/72">
                    Nigeria's Utility Payment Platform
                  </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.09 }}
                  className="font-heading font-black leading-[0.9] tracking-tight mb-7 text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] xl:text-[6.8rem]"
                >
                  Pay Your Way
                  <br />
                  <span className="text-white/16">With No</span>
                  {' '}
                  <span className="text-gold">Delay.</span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.19 }}
                  className="text-white/44 text-base sm:text-lg leading-relaxed max-w-[400px] mb-10"
                >
                  Airtime, data, electricity, cable TV, and exam cards —
                  one secure platform built for Nigeria.
                </motion.p>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.29 }}
                  className="flex flex-wrap gap-3.5"
                >
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 0 48px rgba(201,168,76,0.38)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollTo('contact')}
                    className="bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full cursor-pointer inline-flex items-center gap-2"
                  >
                    Start Paying <ArrowRight size={13} strokeWidth={2.5} />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.04, borderColor: 'rgba(255,255,255,0.28)' }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollTo('services')}
                    className="border border-white/12 text-white/65 font-condensed font-semibold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full cursor-pointer hover:text-white hover:bg-white/5 transition-colors"
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>

              {/* Right: stat cards (desktop only) */}
              <motion.div
                initial={{ opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="hidden lg:flex flex-col gap-2 flex-shrink-0 mt-10 lg:mt-0"
              >
                {heroStats.map(({ value, label }) => (
                  <div
                    key={label}
                    className="border border-white/7 rounded-2xl px-9 py-6 bg-white/3"
                  >
                    <p className="font-heading font-black text-[2.5rem] leading-none text-white mb-1.5">
                      {value}
                    </p>
                    <p className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/30">
                      {label}
                    </p>
                  </div>
                ))}
              </motion.div>

            </div>
          </div>
        </div>

        <ServiceMarquee />
      </section>

      {/* ── Services ─────────────────────────────────────────────────────────── */}
      <Section id="services" className="py-24 px-4 bg-[#050508]">
        <div className="page-wrap">
          <motion.div variants={fadeUp}>
            <SectionLabel number="01" label="Services" />
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white leading-[0.92] tracking-tight mb-14">
              All Your Payments,
              <br />
              <span className="text-white/16">One Platform.</span>
            </h2>
          </motion.div>

          {/* Grid with 1px hairline separators */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            style={{ gap: '1px', background: 'rgba(255,255,255,0.07)' }}
          >
            {services.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                variants={cardIn}
                whileHover={{ backgroundColor: '#0D0D6B' }}
                className="group bg-[#050508] p-7 relative overflow-hidden cursor-default transition-colors duration-300"
              >
                {/* Sequence number */}
                <span className="font-condensed text-[0.52rem] font-bold tracking-[0.24em] text-white/15 uppercase block mb-5">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Icon */}
                <Icon
                  size={18}
                  strokeWidth={1.75}
                  className="text-white/28 group-hover:text-gold mb-5 transition-colors duration-300"
                />

                <h3 className="text-white/88 text-sm font-semibold mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-white/33 text-xs leading-relaxed">{desc}</p>

                {/* Gold reveal bar on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ── Why ARATEC ───────────────────────────────────────────────────────── */}
      <Section id="why-aratec" className="py-24 px-4 bg-navy">
        <div className="page-wrap">
          <motion.div variants={fadeUp}>
            <SectionLabel number="02" label="Why Aratec" />
            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white leading-[0.92] tracking-tight mb-14">
              Built for Nigeria,
              <br />
              <span className="text-white/16">Trusted by Nigerians.</span>
            </h2>
          </motion.div>

          {/* Horizontal editorial bands */}
          <div className="divide-y divide-white/10">
            {valueProps.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                variants={cardIn}
                className="flex items-start sm:items-center gap-5 sm:gap-8 py-9"
              >
                {/* Large decorative number */}
                <span
                  className="font-heading font-black leading-none select-none flex-shrink-0 text-white/5 tabular-nums"
                  style={{
                    fontSize: 'clamp(3.2rem, 8vw, 5.5rem)',
                    width: '2.8ch',
                    textAlign: 'right',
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
                    <h3 className="font-heading font-bold text-base text-white">{title}</h3>
                  </div>

                  <p className="text-white/40 text-sm leading-relaxed sm:max-w-sm">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Contact ──────────────────────────────────────────────────────────── */}
      <Section id="contact" className="py-24 px-4 bg-[#050508]">
        <div className="page-wrap">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 xl:gap-28">

            {/* Left: statement */}
            <motion.div variants={fadeUp} className="lg:max-w-[290px] flex-shrink-0">
              <SectionLabel number="03" label="Contact" />
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-white leading-[0.92] tracking-tight mb-5">
                Let's Get You
                <br />
                <span className="text-white/16">Started.</span>
              </h2>
              <p className="text-white/40 text-sm leading-relaxed mb-10">
                Questions or partnership inquiries? Our team responds within 24 hours.
              </p>

              {/* Response time callout */}
              <div className="border-l border-gold/30 pl-5">
                <p className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/26 mb-2">
                  Avg. Response Time
                </p>
                <p className="font-heading font-black leading-none text-white" style={{ fontSize: '3.2rem' }}>
                  24<span className="text-gold">h</span>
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
                    className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/26"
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
                    className="bg-transparent border-b border-white/10 py-2.5 text-white text-sm placeholder:text-white/16 focus:outline-none focus:border-gold transition-colors duration-200"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/26"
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
                    className="bg-transparent border-b border-white/10 py-2.5 text-white text-sm placeholder:text-white/16 focus:outline-none focus:border-gold transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-white/26"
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
                  className="bg-transparent border-b border-white/10 py-2.5 text-white text-sm placeholder:text-white/16 resize-none focus:outline-none focus:border-gold transition-colors duration-200"
                />
              </div>

              <div>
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
                    'Message Sent ✓'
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
              </div>
            </motion.form>

          </div>
        </div>
      </Section>

    </main>
  )
}
