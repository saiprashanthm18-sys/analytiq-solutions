import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Timeline, { type TimelineStep } from '../components/Timeline'

const steps: TimelineStep[] = [
  {
    title: 'Submit idea',
    description: 'Share your concept, domain, and goals—prototype, mentorship, or funding support.',
  },
  {
    title: 'Validation',
    description: 'We refine the problem, user, and solution scope to reduce risk early.',
  },
  {
    title: 'Build prototype',
    description: 'Plan features, design flow, and build a demo-ready prototype or MVP.',
  },
  {
    title: 'Pitch',
    description: 'Craft a clear story and deck that communicates value, traction, and growth.',
  },
  {
    title: 'Investor match',
    description: 'Get connected to mentors, incubators, and investors aligned with your stage.',
  },
]

export default function HowItWorks() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="A simple, execution-first journey"
          subtitle="We guide you through the key steps from idea to prototype and beyond."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <Timeline steps={steps} />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">What we focus on</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <span className="font-semibold text-slate-900">Clarity:</span> define the right
                problem and user first.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Speed:</span> rapid iteration toward a
                demo.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Scope:</span> build what matters for
                validation and traction.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Connections:</span> mentorship and
                investor matching when ready.
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  )
}

