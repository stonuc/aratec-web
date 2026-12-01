import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Clock, Trash2 } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/delete-account')({
  head: () => ({
    meta: [
      { title: 'Delete Your Account — ARATEC' },
      {
        name: 'description',
        content:
          'How to request deletion of your ARATEC account and associated data, what is deleted, and what is retained.',
      },
    ],
  }),
  component: DeleteAccountPage,
})

const PRIVACY_EMAIL = 'privacy@aratec.ng'
const ease = [0.16, 1, 0.3, 1] as const

const steps = [
  {
    title: 'Send a deletion request',
    text: `Fill in the form below, or email ${PRIVACY_EMAIL} from the email address registered to your ARATEC account with the subject “Account Deletion Request”.`,
  },
  {
    title: 'Include your account details',
    text: 'Provide the full name, email address and phone number on your ARATEC account so we can locate it.',
  },
  {
    title: 'Verify your identity',
    text: 'To protect your account, we will reply to confirm the request came from you. We may ask you to confirm details only the account holder would know.',
  },
  {
    title: 'Deletion is completed',
    text: 'We process verified requests within 30 days and email you once your account has been deleted. Any remaining wallet balance must be withdrawn before deletion.',
  },
]

const deleted = [
  'Your profile: full name, email address, phone number and profile photo',
  'Login credentials, PINs and saved authentication methods',
  'Saved beneficiaries, meter numbers, smartcard numbers and favourites',
  'Device identifiers, push notification tokens and app usage data',
  'Marketing and communication preferences',
]

const retained = [
  {
    item: 'Transaction records',
    detail: 'Amounts, dates, service type and recipient identifiers',
    period: '5 years',
  },
  {
    item: 'Identity verification (KYC) data',
    detail: 'BVN / NIN verification records, where provided',
    period: '5 years',
  },
  {
    item: 'Fraud and dispute records',
    detail: 'Only where an investigation or dispute is open',
    period: 'Until resolved',
  },
]

type RequestType = 'account' | 'data'

const inputCls =
  'bg-transparent border-b border-[var(--border)] py-2.5 text-[var(--fg)] text-sm placeholder:text-[var(--fg-faint)] focus:outline-none focus:border-gold transition-colors duration-200'
const labelCls =
  'font-condensed text-[0.58rem] font-bold uppercase tracking-[0.24em] text-[var(--fg-faint)]'

function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3 mb-6">
      <span className="font-condensed text-[0.52rem] font-bold tracking-[0.24em] text-[var(--fg-faint)] tabular-nums shrink-0">
        {n}
      </span>
      <h2 className="font-heading font-bold text-xl text-[var(--fg)]">{title}</h2>
    </div>
  )
}

function DeleteAccountPage() {
  const [type, setType] = useState<RequestType>('account')
  const [form, setForm] = useState({ name: '', email: '', phone: '', details: '' })
  const [opened, setOpened] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const subject =
      type === 'account' ? 'Account Deletion Request' : 'Data Deletion Request'
    const body = [
      type === 'account'
        ? 'I would like my ARATEC account and associated data to be deleted.'
        : 'I would like some of my data deleted without deleting my ARATEC account.',
      '',
      `Full name: ${form.name}`,
      `Account email: ${form.email}`,
      `Phone number: ${form.phone}`,
      form.details ? `\nDetails:\n${form.details}` : '',
    ]
      .filter((l) => l !== '')
      .join('\n')
    window.location.href = `mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <main className="bg-[var(--bg)] text-[var(--fg)] min-h-screen">
      {/* Hero */}
      <section className="pt-40 pb-16 px-4 border-b border-[var(--border)]">
        <div className="page-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                Account
              </span>
              <div className="w-12 h-px bg-[var(--border-strong)]" />
            </div>
            <h1 className="font-heading font-black text-4xl sm:text-6xl text-[var(--fg)] leading-[1.3] tracking-tight mb-4">
              Delete Your ARATEC Account
            </h1>
            <p className="text-[var(--fg-muted)] text-base leading-relaxed max-w-2xl">
              This page explains how to request deletion of your <span className="text-[var(--fg)] font-medium">ARATEC</span> account
              and the data associated with it, which data is deleted, and which data we are legally
              required to keep and for how long.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="page-wrap max-w-3xl space-y-20">
          {/* Steps */}
          <div>
            <SectionHeading n="01" title="How to request account deletion" />
            <ol className="space-y-6">
              {steps.map(({ title, text }, i) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease, delay: 0.05 * i }}
                  className="flex gap-5"
                >
                  <span className="shrink-0 w-8 h-8 rounded-full border border-gold/40 text-gold font-condensed font-bold text-xs flex items-center justify-center tabular-nums">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-heading font-bold text-base text-[var(--fg)] mb-1">{title}</h3>
                    <p className="text-[var(--fg-muted)] text-sm leading-relaxed">{text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* What's deleted / kept */}
          <div>
            <SectionHeading n="02" title="What happens to your data" />
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <p className={`${labelCls} mb-4 flex items-center gap-2`}>
                  <Trash2 size={12} /> Deleted
                </p>
                <ul className="space-y-3">
                  {deleted.map((d) => (
                    <li key={d} className="flex gap-3 text-sm text-[var(--fg-muted)] leading-relaxed">
                      <Check size={14} className="text-gold shrink-0 mt-1" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={`${labelCls} mb-4 flex items-center gap-2`}>
                  <Clock size={12} /> Retained, then deleted
                </p>
                <ul className="space-y-4">
                  {retained.map(({ item, detail, period }) => (
                    <li key={item} className="border-l border-[var(--border-strong)] pl-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-medium text-[var(--fg)]">{item}</span>
                        <span className="font-condensed text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold shrink-0">
                          {period}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--fg-muted)] leading-relaxed mt-1">{detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-[var(--fg-muted)] text-sm leading-relaxed mt-8">
              Retained records are kept only to meet our obligations under Central Bank of Nigeria
              regulations, anti-money laundering laws and Nigerian tax law. They are not used for
              marketing, and are securely deleted or anonymised at the end of the retention period,
              counted from the date your account is deleted. See our{' '}
              <Link to="/privacy" className="text-gold hover:underline">
                Privacy Policy
              </Link>{' '}
              for details.
            </p>
          </div>

          {/* Partial deletion */}
          <div>
            <SectionHeading n="03" title="Delete some data, keep your account" />
            <p className="text-[var(--fg-muted)] text-sm leading-relaxed">
              You can ask us to delete specific data — such as saved beneficiaries, your device and
              usage data, or your marketing preferences — without closing your account. Choose
              “Delete some data only” in the form below and tell us what you want removed. Data we
              are legally required to keep, listed above, cannot be deleted while it is under a
              retention obligation.
            </p>
          </div>

          {/* Form */}
          <div>
            <SectionHeading n="04" title="Submit your request" />

            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <fieldset className="flex flex-wrap gap-3">
                <legend className={`${labelCls} mb-3`}>Request type</legend>
                {(
                  [
                    ['account', 'Delete my account and data'],
                    ['data', 'Delete some data only'],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={[
                      'cursor-pointer rounded-full border px-5 py-2.5 font-condensed text-[0.65rem] font-bold uppercase tracking-[0.14em] transition-colors',
                      type === value
                        ? 'border-gold text-gold bg-gold/10'
                        : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)]',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={value}
                      checked={type === value}
                      onChange={() => setType(value)}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className={labelCls}>Full name</label>
                  <input
                    id="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Chidi Okafor"
                    className={inputCls}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className={labelCls}>Account email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="chidi@example.com"
                    className={inputCls}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className={labelCls}>Phone number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="0803 000 0000"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="details" className={labelCls}>
                  {type === 'data' ? 'What data should we delete?' : 'Anything else? (optional)'}
                </label>
                <textarea
                  id="details"
                  rows={3}
                  required={type === 'data'}
                  value={form.details}
                  onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                  placeholder={
                    type === 'data'
                      ? 'e.g. my saved beneficiaries and marketing preferences'
                      : 'Reason for leaving, or any questions'
                  }
                  className={`${inputCls} resize-none`}
                />
              </div>

              <div className="flex flex-col gap-3">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(201,168,76,0.32)' }}
                  whileTap={{ scale: 0.96 }}
                  className="self-start bg-gold text-[#060618] font-condensed font-bold text-[0.7rem] uppercase tracking-[0.16em] px-10 py-3.5 rounded-full cursor-pointer inline-flex items-center gap-2"
                >
                  Send request <ArrowRight size={12} strokeWidth={2.5} />
                </motion.button>
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
                  {opened ? (
                    <>
                      Your email app should now be open with the request filled in — press send to
                      submit it. If nothing opened, email{' '}
                      <a href={`mailto:${PRIVACY_EMAIL}`} className="text-gold hover:underline">
                        {PRIVACY_EMAIL}
                      </a>{' '}
                      directly.
                    </>
                  ) : (
                    <>
                      This opens your email app with a pre-filled message to{' '}
                      <a href={`mailto:${PRIVACY_EMAIL}`} className="text-gold hover:underline">
                        {PRIVACY_EMAIL}
                      </a>
                      . Send it from the email address on your ARATEC account.
                    </>
                  )}
                </p>
              </div>
            </form>
          </div>

          {/* Footer nav */}
          <div className="pt-8 border-t border-[var(--border)] flex flex-wrap gap-5">
            <Link to="/privacy" className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)] hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)] hover:text-gold transition-colors">
              Terms of Service
            </Link>
            <Link to="/" className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
