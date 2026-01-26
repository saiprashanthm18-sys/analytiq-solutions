import { type FormEvent, useState } from 'react'
import { FiInstagram, FiLinkedin, FiMail, FiMessageCircle, FiPhone } from 'react-icons/fi'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { contactGoogleForm } from '../config/googleForms'
import { submitGoogleForm } from '../lib/submitGoogleForm'

export default function Contact() {
  const [values, setValues] = useState({ fullName: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string>('')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setStatus('submitting')

    try {
      await submitGoogleForm(contactGoogleForm.actionUrl, {
        [contactGoogleForm.fields.fullName]: values.fullName,
        [contactGoogleForm.fields.email]: values.email,
        [contactGoogleForm.fields.message]: values.message,
      })
      setStatus('success')
      setValues({ fullName: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Failed to submit. Please try again.')
    }
  }

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something real"
          subtitle="Send us a message for project development, collaboration, mentorship, or investor support."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Contact form</div>
            <p className="mt-2 text-sm text-slate-600">
              Send a message—this form posts to Google Forms (no backend required).
            </p>

            {status === 'success' ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                ✅ Message submitted! Our team will contact you soon.
              </div>
            ) : null}

            {status === 'error' ? (
              <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                {error}{' '}
                {contactGoogleForm.viewUrl ? (
                  <a
                    className="font-semibold underline"
                    href={contactGoogleForm.viewUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open the form
                  </a>
                ) : null}
              </div>
            ) : null}

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  value={values.fullName}
                  onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">Email</label>
                <input
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  className="mt-2 min-h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                  placeholder="Tell us what you need..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-indigo-600/20 hover:bg-indigo-700"
              >
                {status === 'submitting' ? 'Submitting…' : 'Submit'}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Reach us</div>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <FiMail className="text-indigo-700" />
                  <span>Email: (placeholder)</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiPhone className="text-indigo-700" />
                  <span>Phone: (placeholder)</span>
                </div>
              </div>

              <button
                type="button"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50"
              >
                <FiMessageCircle className="text-green-600" />
                WhatsApp (placeholder)
              </button>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Social</div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <FiLinkedin className="text-indigo-700" />
                  LinkedIn (placeholder)
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <FiInstagram className="text-pink-600" />
                  Instagram (placeholder)
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

