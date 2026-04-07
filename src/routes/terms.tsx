import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/terms')({
  head: () => ({
    meta: [
      { title: 'Terms of Service — ARATEC' },
      { name: 'description', content: "Terms of Service for ARATEC — Nigeria's instant utility payments platform." },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: TermsPage,
})

const EFFECTIVE_DATE = 'January 1, 2025'

const sections = [
  {
    title: 'Acceptance of Terms',
    body: [
      'By accessing or using the ARATEC platform (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service.',
      'ARATEC reserves the right to update or modify these Terms at any time. Continued use of the Service after changes constitutes acceptance of the revised Terms. We will notify users of material changes via email or in-app notification.',
    ],
  },
  {
    title: 'Description of Service',
    body: [
      'ARATEC is a digital utility payments platform that enables users in Nigeria to purchase airtime, data bundles, prepaid and postpaid electricity, cable TV subscriptions (DSTV and GOtv), and examination cards (WAEC and JAMB) through a single interface.',
      'The Service is provided on an "as-is" basis. ARATEC acts as an aggregator and intermediary between users and third-party service providers (networks, DisCos, cable operators, examination bodies). Fulfillment of services is ultimately dependent on these third parties.',
    ],
  },
  {
    title: 'Eligibility',
    body: [
      'You must be at least 18 years old and a resident of Nigeria to use the Service. By using ARATEC, you represent and warrant that you meet these requirements.',
      'Accounts may not be created on behalf of another person without explicit authorisation. Corporate or business accounts are subject to additional verification requirements.',
    ],
  },
  {
    title: 'Account Registration',
    body: [
      'To access certain features, you must create an account by providing accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials.',
      'You agree to notify ARATEC immediately of any unauthorised access to your account. ARATEC will not be liable for any loss arising from your failure to safeguard your credentials.',
    ],
  },
  {
    title: 'Payments and Fees',
    body: [
      'All transactions are processed in Nigerian Naira (NGN). Service fees, where applicable, will be clearly disclosed before you confirm any transaction. ARATEC reserves the right to adjust fees with reasonable notice.',
      'Payments are processed through secure, PCI-DSS compliant payment processors. ARATEC does not store full card details on its servers.',
      'Transaction confirmations are not guarantees of fulfilment where third-party providers experience outages. ARATEC will make commercially reasonable efforts to complete all confirmed transactions.',
    ],
  },
  {
    title: 'Refund Policy',
    body: [
      "If a transaction fails after payment has been deducted, ARATEC will initiate a refund to your wallet or original payment method within 24–72 hours, depending on your bank or card provider's processing time.",
      'Completed transactions (where value has been delivered — airtime topped up, token generated, etc.) are non-refundable. For disputes, contact support@aratec.ng within 7 days of the transaction date.',
      'ARATEC is not liable for losses arising from incorrect details provided by the user (e.g., wrong phone number, meter number, or smartcard number).',
    ],
  },
  {
    title: 'Prohibited Conduct',
    body: [
      'You agree not to: use the Service for any unlawful purpose; attempt to gain unauthorised access to any part of the platform; use automated tools to make bulk purchases without written permission; resell ARATEC services without an authorised reseller agreement.',
      'ARATEC reserves the right to suspend or terminate accounts found in violation of these terms without prior notice.',
    ],
  },
  {
    title: 'Intellectual Property',
    body: [
      'All content, trademarks, logos, and software comprising the ARATEC platform are the intellectual property of ARATEC and its licensors. You may not copy, modify, distribute, or create derivative works without explicit written consent.',
    ],
  },
  {
    title: 'Limitation of Liability',
    body: [
      'To the maximum extent permitted by Nigerian law, ARATEC shall not be liable for indirect, incidental, special, or consequential damages arising from your use of the Service, including but not limited to loss of profits, data, or business opportunities.',
      "ARATEC's total liability for any claim arising under these Terms shall not exceed the total amount you paid to ARATEC in the 30 days preceding the event giving rise to the claim.",
    ],
  },
  {
    title: 'Governing Law',
    body: [
      'These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes arising from or relating to these Terms shall be subject to the exclusive jurisdiction of the courts of Nigeria.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'For questions or concerns regarding these Terms, please contact us at: legal@aratec.ng',
    ],
  },
]

function TermsPage() {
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
              Terms of Service
            </h1>
            <p className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              Effective Date: {EFFECTIVE_DATE}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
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
            <Link to="/privacy" className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)] hover:text-gold transition-colors">
              Privacy Policy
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
