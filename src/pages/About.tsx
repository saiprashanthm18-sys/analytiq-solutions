import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Mission, Vision, and why we exist"
          subtitle="ANALYTIQ Solutions is an AI-powered Startup Launchpad built to help students and first-time founders go from idea to prototype—and connect with mentors, incubators, and investors."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Mission</div>
            <p className="mt-3 text-sm text-slate-600">
              Empower college students and first-time founders to validate ideas, build working
              prototypes, and become pitch-ready through structured guidance and AI-assisted tools.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Vision</div>
            <p className="mt-3 text-sm text-slate-600">
              Create a world where any promising idea can become a real product—regardless of
              background—by unlocking mentorship, resources, and investor opportunities.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Why we exist</div>
            <p className="mt-3 text-sm text-slate-600">
              Many founders get stuck between an idea and a prototype. We help you move forward with
              the right scope, the right roadmap, and the right network—without wasting time.
            </p>
          </div>
        </div>
      </Container>
    </div>
  )
}

