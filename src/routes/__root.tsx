import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { AlertTriangle, ArrowRight, Home } from 'lucide-react'
import CookieBanner from '../components/CookieBanner'
import Footer from '../components/Footer'
import Header from '../components/Header'
import appCss from '../styles.css?url'

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://aratec-theta.vercel.app'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'ARATEC',
      url: SITE_URL,
      logo: `${SITE_URL}/aratec%20logo2.png`,
      description: "Nigeria's mobile utility payment platform — airtime, data, electricity, cable TV, and exam cards in one tap.",
      areaServed: 'NG',
      foundingLocation: { '@type': 'Country', name: 'Nigeria' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'ARATEC',
      description: 'Pay Your Way With No Delay',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'MobileApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'ARATEC',
      operatingSystem: 'iOS, Android',
      applicationCategory: 'FinanceApplication',
      description: "Nigeria's mobile utility payment app — pay for airtime, data, electricity, cable TV, and exam cards from a single tap.",
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

// Inline script: reads localStorage before first paint to avoid flash
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='dark'){d.classList.add('dark');d.style.colorScheme='dark';}else if(t==='auto'){var dark=window.matchMedia('(prefers-color-scheme: dark)').matches;d.classList.add(dark?'dark':'light');d.style.colorScheme=dark?'dark':'light';}else{d.classList.add('light');d.style.colorScheme='light';}}catch(e){}})();`

// ── Not found (404) ────────────────────────────────────────────────────────────

function NotFoundPage() {
  return (
    <main className="bg-(--bg) text-(--fg) min-h-[82vh] flex items-center relative overflow-hidden">
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-black leading-none text-[var(--fg)] select-none pointer-events-none tabular-nums"
        style={{ fontSize: 'clamp(9rem, 30vw, 24rem)', opacity: 0.04 }}
        aria-hidden="true"
      >
        404
      </span>

      <div className="page-wrap relative z-10 py-24">
        <div className="flex items-center gap-4 mb-6">
          <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
            Error — 404
          </span>
          <div className="w-12 h-px bg-[var(--border-strong)]" />
        </div>

        <h1 className="font-heading font-black text-5xl sm:text-7xl text-[var(--fg)] leading-[1.3] tracking-tight mb-6">
          Page Not Found.
        </h1>

        <p className="text-[var(--fg-muted)] text-base sm:text-lg leading-relaxed max-w-md mb-10">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <Link
          to="/"
          className="bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full inline-flex items-center gap-2"
        >
          Back to Home <ArrowRight size={13} strokeWidth={2.5} />
        </Link>
      </div>
    </main>
  )
}

// ── Error boundary ─────────────────────────────────────────────────────────────

function ErrorPage({ error, reset }: { error: unknown; reset: () => void }) {
  return (
    <main className="bg-[var(--bg)] text-[var(--fg)] min-h-[82vh] flex items-center relative overflow-hidden">
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-black leading-none text-[var(--fg)] select-none pointer-events-none tabular-nums"
        style={{ fontSize: 'clamp(9rem, 30vw, 24rem)', opacity: 0.04 }}
        aria-hidden="true"
      >
        500
      </span>

      <div className="page-wrap relative z-10 py-24">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle size={13} className="text-gold/70" />
          <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
            Error — 500
          </span>
        </div>

        <h1 className="font-heading font-black text-5xl sm:text-7xl text-[var(--fg)] leading-[1.3] tracking-tight mb-6">
          Something Went Wrong.
        </h1>

        <p className="text-[var(--fg-muted)] text-base leading-relaxed max-w-md mb-4">
          An unexpected error occurred. Please try again or return home.
        </p>

        {import.meta.env.DEV && (
          <pre className="text-red-400/60 text-xs font-mono mb-8 max-w-lg bg-red-500/5 border border-red-500/10 rounded-xl p-4 overflow-auto whitespace-pre-wrap">
            {error instanceof Error ? error.message : String(error)}
          </pre>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            onClick={reset}
            className="bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full cursor-pointer"
          >
            Try Again
          </button>
          <Link
            to="/"
            className="border border-[var(--border-strong)] text-[var(--fg-muted)] font-condensed font-semibold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full inline-flex items-center gap-2 hover:text-[var(--fg)] hover:bg-[var(--bg-alt)] transition-colors"
          >
            <Home size={12} /> Go Home
          </Link>
        </div>
      </div>
    </main>
  )
}

// ── Page loader (pending) ──────────────────────────────────────────────────────

function PageLoader() {
  return (
    <div className="bg-[var(--bg)] min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-7">
        <img
          src="/aratec%20logo2.png"
          alt="ARATEC"
          className="h-11 w-auto rounded-xl opacity-70"
        />
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-gold splash-dot"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Root route ─────────────────────────────────────────────────────────────────

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ARATEC — Pay Your Way With No Delay' },
      {
        name: 'description',
        content:
          'ARATEC makes Nigerian utility payments effortless — airtime, data, electricity, cable TV, and exam cards all in one secure platform. No stress, no delays.',
      },
      { name: 'theme-color', content: '#0D0D6B' },
      { name: 'robots', content: 'index, follow' },
      { name: 'application-name', content: 'ARATEC' },
      {
        name: 'google-site-verification',
        content: 'x_395V0WwaQC1vknigrBXcKCTPJCu-_zu4X8-Svw0zw',
      },
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'ARATEC' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:title', content: 'ARATEC — Pay Your Way With No Delay' },
      {
        property: 'og:description',
        content:
          'One app for every bill. Airtime, data, electricity, cable TV, and exam card payments — built for Nigeria. Coming to iOS & Android.',
      },
      { property: 'og:image', content: `${SITE_URL}/512x512.png` },
      { property: 'og:image:width', content: '512' },
      { property: 'og:image:height', content: '512' },
      { property: 'og:image:alt', content: 'ARATEC logo' },
      { property: 'og:locale', content: 'en_NG' },
      // Twitter
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: 'ARATEC — Pay Your Way With No Delay' },
      {
        name: 'twitter:description',
        content: "One app for every bill. Nigeria's mobile payment app — coming to iOS & Android.",
      },
      { name: 'twitter:image', content: `${SITE_URL}/512x512.png` },
      { name: 'twitter:image:alt', content: 'ARATEC logo' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/manifest.json' },
    ],
  }),

  notFoundComponent: NotFoundPage,
  errorComponent: ({ error, reset }) => <ErrorPage error={error} reset={reset} />,
  pendingComponent: PageLoader,

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Blocking theme script — must run before stylesheet to avoid flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--bg)] text-[var(--fg)]">
        {/* CSS-only splash — server-rendered, fades out via CSS animation, never blocks interaction */}
        <div
          className="splash-screen fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8"
          style={{ backgroundColor: 'var(--bg)' }}
          aria-hidden="true"
        >
          <img
            src="/aratec%20logo2.png"
            alt=""
            className="h-14 w-auto rounded-xl"
            style={{ opacity: 0.88 }}
          />
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {[0, 0.2, 0.4].map((delay, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-gold splash-dot"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>
          <p
            className="font-condensed font-bold uppercase"
            style={{ fontSize: '0.55rem', letterSpacing: '0.26em', color: 'var(--fg-muted)' }}
          >
            Pay Your Way With No Delay
          </p>
        </div>
        <Header />
        {children}
        <Footer />
        <CookieBanner />
        <Scripts />
      </body>
    </html>
  )
}
