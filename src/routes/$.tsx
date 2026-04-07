import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/$')({
  component: CatchAll,
})

function CatchAll() {
  return (
    <main className="bg-[var(--bg)] text-[var(--fg)] min-h-[82vh] flex items-center relative overflow-hidden">
      {/* Giant faded 404 */}
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-black leading-none text-[var(--fg)] select-none pointer-events-none tabular-nums"
        style={{ fontSize: 'clamp(9rem, 30vw, 24rem)', opacity: 0.04 }}
        aria-hidden="true"
      >
        404
      </span>

      <div className="page-wrap relative z-10 py-24">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
            Error — 404
          </span>
          <div className="w-12 h-px bg-[var(--border-strong)]" />
        </div>

        <h1 className="font-heading font-black text-5xl sm:text-7xl text-[var(--fg)] leading-[0.92] tracking-tight mb-6">
          Page Not Found.
        </h1>

        <p className="text-[var(--fg-muted)] text-base sm:text-lg leading-relaxed max-w-md mb-10">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full inline-flex items-center gap-2"
          >
            Back to Home <ArrowRight size={13} strokeWidth={2.5} />
          </Link>
          <Link
            to="/about"
            className="border border-[var(--border-strong)] text-[var(--fg-muted)] font-condensed font-semibold text-[0.7rem] uppercase tracking-[0.16em] px-8 py-3.5 rounded-full hover:text-[var(--fg)] hover:bg-[var(--bg-alt)] transition-colors"
          >
            About ARATEC
          </Link>
        </div>
      </div>
    </main>
  )
}
