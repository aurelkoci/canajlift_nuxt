import { z } from 'zod'
import sq from '../../i18n/locales/sq.json'
import { createContactFormSchema } from '../../shared/utils/contactValidation'

const contactSchema = createContactFormSchema(sq.contactForm.form.validation).extend({
  cf_turnstile_response: z
    .string()
    .min(1, 'Mungon verifikimi i sigurisë (Turnstile).'),
})

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => null)
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || 'Të dhënat e dërguara nuk janë të vlefshme.'
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: firstIssue,
    })
  }

  const data = parsed.data

  // 1. Verifikimi server-side i Cloudflare Turnstile
  const turnstileResult = await verifyTurnstileToken(data.cf_turnstile_response, event)

  if (!turnstileResult.success) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'Verifikimi i sigurisë dështoi. Ju lutem rifreskoni dhe provoni përsëri.',
    })
  }

  // 2. Leximi i konfigurimit server-side
  const config = useRuntimeConfig(event)

  if (!config.resendApiKey || !config.contactFromEmail || !config.contactToEmail) {
    console.error('[contact.post] Mungon konfigurimi i email-it në mjedisin e serverit.')
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Shërbimi i email-it nuk është konfiguruar. Ju lutem na kontaktoni me telefon.',
    })
  }

  const safeFullName = sanitizeHeaderValue(data.name)
  const safeEmail = sanitizeHeaderValue(data.email)
  const safePhone = sanitizeHeaderValue(data.phone)
  const submittedAt = new Date().toLocaleString('sq-AL', {
    timeZone: 'Europe/Tirane',
  })

  const textBody = [
    'Kërkesë e re nga forma e kontaktit në canajlift.al',
    '--------------------------------------------------',
    `Emri: ${safeFullName}`,
    `Email: ${safeEmail}`,
    `Telefon: ${safePhone}`,
    `Shërbimi: ${data.subject}`,
    `Data: ${submittedAt}`,
    '',
    'Mesazhi:',
    data.message,
  ].join('\n')

  const htmlBody = `
    <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; color: #252729; max-width: 650px; margin: 0 auto;">
      <!-- Header Section -->
      <div style="background: linear-gradient(135deg, #252729 0%, #1a1b1d 100%); padding: 32px 24px; border-bottom: 4px solid #FF1F20; text-align: center;">
        <div style="margin-bottom: 16px;">
          <div style="display: inline-block; background-color: #FF1F20; color: #F4F2ED; padding: 8px 16px; border-radius: 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">
            Kërkesë e Re
          </div>
        </div>
        <h1 style="margin: 0 0 8px; font-size: 28px; font-weight: 700; color: #F4F2ED; line-height: 1.2;">
          CANAJ LIFT
        </h1>
        <p style="margin: 8px 0 0; font-size: 13px; color: #E5E4DF; letter-spacing: 0.05em;">
          Kërkesë për ${escapeHtml(data.subject)}
        </p>
      </div>

      <!-- Content Section -->
      <div style="padding: 32px 24px; background-color: #F4F2ED; border: 1px solid #E5E4DF; border-top: none;">
        <!-- Contact Information -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
          <tr>
            <td style="padding: 12px 0 12px 0; border-bottom: 1px solid #E5E4DF; color: #767D80; width: 140px; font-weight: 600;">Emri</td>
            <td style="padding: 12px 0 12px 16px; border-bottom: 1px solid #E5E4DF; color: #252729; font-weight: 500;">${escapeHtml(safeFullName)}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #E5E4DF; color: #767D80; font-weight: 600;">Shërbimi</td>
            <td style="padding: 12px 0 12px 16px; border-bottom: 1px solid #E5E4DF; color: #252729; font-weight: 500;">${escapeHtml(data.subject)}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #E5E4DF; color: #767D80; font-weight: 600;">Email</td>
            <td style="padding: 12px 0 12px 16px; border-bottom: 1px solid #E5E4DF; color: #252729;">
              <a href="mailto:${escapeHtml(safeEmail)}" style="color: #FF1F20; text-decoration: none; font-weight: 500;">${escapeHtml(safeEmail)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #E5E4DF; color: #767D80; font-weight: 600;">Telefon</td>
            <td style="padding: 12px 0 12px 16px; border-bottom: 1px solid #E5E4DF; color: #252729;">
              <a href="tel:${escapeHtml(safePhone)}" style="color: #FF1F20; text-decoration: none; font-weight: 500;">${escapeHtml(safePhone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0 0 0; color: #767D80; font-weight: 600;">Data</td>
            <td style="padding: 12px 0 0 16px; color: #252729; font-size: 13px;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>

        <!-- Message Section -->
        <div style="margin-top: 24px; padding: 20px; background-color: #FFFFFF; border: 2px solid #FF1F20; border-radius: 8px; border-left: 5px solid #FF1F20;">
          <p style="margin: 0 0 12px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #FF1F20; letter-spacing: 0.08em;">
            💬 Mesazhi
          </p>
          <p style="margin: 0; font-size: 14px; line-height: 1.8; color: #252729; white-space: pre-wrap; word-break: break-word;">${escapeHtml(data.message)}</p>
        </div>
      </div>

      <!-- Footer Section -->
      <div style="padding: 20px 24px; background-color: #252729; text-align: center; border-top: 4px solid #FF1F20;">
        <p style="margin: 0 0 8px; font-size: 12px; color: #E5E4DF;">
          <strong style="color: #F4F2ED;">CANAJ LIFT</strong> | Ashensorë & Platformë Ngjitëse
        </p>
        <p style="margin: 0; font-size: 11px; color: #767D80; letter-spacing: 0.05em;">
          Kërkesa u pranua në ${escapeHtml(submittedAt)}
        </p>
      </div>

      <!-- Responsive Note -->
      <div style="padding: 16px 24px; background-color: #E5E4DF; text-align: center; font-size: 12px; color: #767D80;">
        <p style="margin: 0;">
          Faleminderit që na kontaktuat. Përgjigja juaj pritet brenda 24 orësh.
        </p>
      </div>
    </div>
  `

  // 3. Dërgimi me Resend REST API
  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        from: config.contactFromEmail,
        to: [config.contactToEmail],
        reply_to: safeEmail,
        subject: `[CANAJ LIFT] ${data.subject} – ${safeFullName}`,
        text: textBody,
        html: htmlBody,
      },
    })
  } catch (err) {
    console.error('[contact.post] Dërgimi me Resend dështoi:', err)
    throw createError({
      statusCode: 502,
      statusMessage: 'Bad Gateway',
      message: 'Nuk u arrit dërgimi i mesazhit. Ju lutem provoni përsëri ose na kontaktoni me telefon.',
    })
  }

  return {
    ok: true,
    message: 'Kërkesa u dërgua me sukses.',
  }
})