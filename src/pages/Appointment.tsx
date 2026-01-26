import { type FormEvent, useState } from 'react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { appointmentGoogleForm } from '../config/googleForms'
import { submitGoogleForm } from '../lib/submitGoogleForm'

const reasons = [
  'Project Development',
  'Join Our Team',
  'Investor / Funding Support',
  'Mentorship / Guidance',
  'Other',
] as const

export type AppointmentFormValues = {
  fullName: string
  email: string
  phone: string
  reason: (typeof reasons)[number]
  datePreference: string
  message: string
}

export default function Appointment() {
  const initialValues: AppointmentFormValues = {
    fullName: '',
    email: '',
    phone: '',
    reason: 'Project Development',
    datePreference: '',
    message: '',
  }

  const [values, setValues] = useState<AppointmentFormValues>({
    ...initialValues,
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string>('')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setStatus('submitting')

    try {
      await submitGoogleForm(appointmentGoogleForm.actionUrl, {
        [appointmentGoogleForm.fields.fullName]: values.fullName,
        [appointmentGoogleForm.fields.email]: values.email,
        [appointmentGoogleForm.fields.phone]: values.phone,
        [appointmentGoogleForm.fields.reason]: values.reason,
        [appointmentGoogleForm.fields.datePreference]: values.datePreference,
        [appointmentGoogleForm.fields.message]: values.message,
      })

      setStatus('success')
      setValues(initialValues)
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Failed to submit. Please try again.')
    }
  }

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Appointment"
          title="Book an Appointment with ANALYTIQ Solutions"
          subtitle="Contact us for project development, collaboration, joining our team, mentorship, or investor support."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Appointment form</div>
            <p className="mt-2 text-sm text-slate-600">
              Submit your request—this form posts to Google Forms (no backend required).
            </p>

            {status === 'success' ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                ✅ Appointment request submitted! Our team will contact you soon.
              </div>
            ) : null}

            {status === 'error' ? (
              <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                {error}{' '}
                {appointmentGoogleForm.viewUrl ? (
                  <a
                    className="font-semibold underline"
                    href={appointmentGoogleForm.viewUrl}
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
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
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
                  <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <input
                    value={values.phone}
                    onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                    placeholder="+91 00000 00000"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Reason</label>
                  <select
                    value={values.reason}
                    onChange={(e) =>
                      setValues((v) => ({
                        ...v,
                        reason: e.target.value as AppointmentFormValues['reason'],
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                    required
                  >
                    {reasons.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">Date preference</label>
                  <input
                    type="date"
                    value={values.datePreference}
                    onChange={(e) => setValues((v) => ({ ...v, datePreference: e.target.value }))}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  className="mt-2 min-h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-indigo-200 focus:ring-4"
                  placeholder="Tell us more about your request..."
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

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">What happens next?</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <span className="font-semibold text-slate-900">1.</span> We review your request and
                context.
              </li>
              <li>
                <span className="font-semibold text-slate-900">2.</span> We contact you for a quick
                follow-up.
              </li>
              <li>
                <span className="font-semibold text-slate-900">3.</span> We propose the next best
                step: validation, prototyping, mentorship, or investor support.
              </li>
            </ul>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              Prefer email? Use the Contact page to send a message.
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

