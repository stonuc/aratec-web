import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [
      { title: 'Privacy Policy — ARATEC' },
      { name: 'description', content: 'Privacy Policy for ARATEC — how we collect, use, and protect your data.' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: PrivacyPage,
})

const EFFECTIVE_DATE = 'January 1, 2025'

const sections = [
  {
    title: 'Information We Collect',
    body: [
      'Account information: When you register, we collect your full name, email address, phone number, and (where applicable) BVN or NIN for identity verification as required by the Central Bank of Nigeria (CBN).',
      'Transaction data: We record details of every transaction you initiate — including service type, recipient identifiers (phone numbers, meter numbers, smartcard numbers), amounts, and timestamps.',
      'Device and usage data: We collect IP address, device type, operating system, browser type, and usage patterns to improve the Service and detect fraud.',
      'Payment information: Card or bank account details are processed by our PCI-DSS compliant payment partners. ARATEC does not store full card numbers on its servers.',
    ],
  },
  {
    title: 'How We Use Your Data',
    body: [
      'To provide and operate the Service — processing your transactions, generating receipts, and maintaining your account history.',
      'To comply with regulatory obligations under the Nigeria Data Protection Act (NDPA), CBN directives, and applicable anti-money laundering (AML) requirements.',
      'To communicate with you — sending transaction confirmations, service updates, and (with your consent) promotional communications.',
      'To detect, investigate, and prevent fraudulent transactions and other illegal activities.',
      'To improve and personalise the Service through analysis of aggregated, anonymised usage data.',
    ],
  },
  {
    title: 'Legal Basis for Processing',
    body: [
      'We process your personal data under the following legal bases as defined in the Nigeria Data Protection Act 2023: (a) Performance of a contract — processing necessary to provide the Service you requested; (b) Legal obligation — compliance with applicable Nigerian laws and regulations; (c) Legitimate interests — fraud prevention, security, and service improvement; (d) Consent — where you have explicitly opted in to marketing communications.',
    ],
  },
  {
    title: 'Data Sharing',
    body: [
      'We do not sell your personal data. We share data only as necessary to provide the Service:',
      'Service providers: Third-party utility providers (telcos, DisCos, cable operators, examination bodies) receive the minimum data required to fulfil your transaction (e.g., phone number for airtime top-up).',
      'Payment processors: Your payment information is shared with our licensed payment processing partners.',
      'Regulatory bodies: We may disclose data to the CBN, EFCC, FIRS, or other regulatory authorities as required by law.',
      'Legal proceedings: We may disclose data in response to lawful court orders or legal processes.',
    ],
  },
  {
    title: 'Data Security',
    body: [
      'ARATEC implements industry-standard security measures including TLS 1.3 encryption for data in transit, AES-256 encryption for sensitive data at rest, multi-factor authentication options, and continuous intrusion detection monitoring.',
      'Despite our best efforts, no system is 100% secure. In the event of a data breach that affects your rights, we will notify you within 72 hours as required by the NDPA.',
    ],
  },
  {
    title: 'Data Retention',
    body: [
      'We retain account and transaction data for a minimum of 5 years as required by Nigerian financial regulations and tax laws. After this period, data is securely deleted or anonymised.',
      'If you close your account, we retain data for the regulatory minimum period before deletion. You may request a copy of your data at any time.',
    ],
  },
  {
    title: 'Your Rights',
    body: [
      'Under the Nigeria Data Protection Act 2023, you have the right to: access your personal data; correct inaccurate data; request deletion (subject to legal retention obligations); object to processing; and data portability.',
      'To exercise any of these rights, email privacy@aratec.ng. We will respond within 30 days. Identity verification may be required before processing your request.',
    ],
  },
  {
    title: 'Cookies',
    body: [
      'We use essential cookies to maintain your session and security state. We use analytics cookies (with your consent) to understand how users interact with the platform. You can manage cookie preferences in your browser settings.',
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      'The Service is not directed at individuals under 18 years of age. We do not knowingly collect personal data from minors. If you believe a minor has provided us with data, please contact privacy@aratec.ng immediately.',
    ],
  },
  {
    title: 'Changes to This Policy',
    body: [
      'We may update this Privacy Policy periodically. Material changes will be communicated via email or in-app notification at least 30 days before taking effect. Continued use of the Service after the effective date constitutes acceptance of the updated policy.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'For privacy-related enquiries or to exercise your data rights, contact our Data Protection Officer at: privacy@aratec.ng',
      'Postal address: ARATEC Ltd, Lagos, Nigeria.',
    ],
  },
]

function PrivacyPage() {
  return (
    <main className="bg-[var(--bg)] text-[var(--fg)] min-h-screen">

      {/* Hero */}
      <section className="pt-40 pb-16 px-4 border-b border-[var(--border)]">
        <div className="page-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="font-condensed text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold/70">
                Legal
              </span>
              <div className="w-12 h-px bg-[var(--border-strong)]" />
            </div>
            <h1 className="font-heading font-black text-4xl sm:text-6xl text-[var(--fg)] leading-[0.92] tracking-tight mb-4">
              Privacy Policy
            </h1>
            <p className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              Effective Date: {EFFECTIVE_DATE}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="pt-12 pb-0 px-4">
        <div className="page-wrap max-w-2xl">
          <p className="text-[var(--fg-muted)] text-base leading-relaxed">
            At ARATEC, your privacy is a core principle — not an afterthought. This policy
            explains what data we collect, why we collect it, how we protect it, and the
            rights you have over it under the{' '}
            <span className="text-[var(--fg)] font-medium">Nigeria Data Protection Act 2023</span>.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="page-wrap">
          <div className="max-w-2xl">
            {sections.map(({ title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.04 * (i % 4) }}
                className="mb-10 pb-10 border-b border-[var(--border)] last:border-0 last:mb-0"
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-condensed text-[0.52rem] font-bold tracking-[0.24em] text-[var(--fg-faint)] tabular-nums flex-shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-heading font-bold text-lg text-[var(--fg)]">{title}</h2>
                </div>
                <div className="space-y-3 pl-7">
                  {body.map((para, j) => (
                    <p key={j} className="text-[var(--fg-muted)] text-sm leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer nav */}
          <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-wrap gap-5">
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
