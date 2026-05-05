import { createServerFn } from '@tanstack/react-start'

export type WaitlistInput = {
  name: string
  email: string
  message: string
}

export type WaitlistResult =
  | { ok: true }
  | { ok: false; error: string }

export const joinWaitlist = createServerFn({ method: 'POST' })
  .inputValidator((data: WaitlistInput) => data)
  .handler(async ({ data }): Promise<WaitlistResult> => {
    const apiKey = process.env.BUTTONDOWN_API_KEY
    if (!apiKey) {
      console.error('[waitlist] BUTTONDOWN_API_KEY is not set')
      return { ok: false, error: 'Service unavailable. Please try again later.' }
    }

    const notes = [
      `Name: ${data.name}`,
      data.message ? `\n${data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const res = await fetch('https://api.buttondown.email/v1/subscribers', {
      method: 'POST',
      headers: {
        Authorization: `Token ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: data.email,
        notes,
        tags: ['waitlist'],
      }),
    })

    if (res.status === 201) return { ok: true }

    // 409 = already subscribed — treat as success so users don't see errors
    if (res.status === 409) return { ok: true }

    const body = await res.text()
    console.error('[waitlist] Buttondown error', res.status, body)
    return { ok: false, error: 'Something went wrong. Please try again.' }
  })
