import { FiLinkedin } from 'react-icons/fi'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'

export default function Leadership() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Leadership"
          title="Meet our founder"
          subtitle="A leadership vision focused on helping first-time founders build real prototypes and unlock the right ecosystem support."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white shadow-sm ring-1 ring-indigo-600/20">
                SP
              </div>
              <div className="flex-1">
                <div className="text-xl font-bold text-slate-900">Sai Prashanth M</div>
                <div className="mt-1 text-sm font-semibold text-indigo-700">
                  Chief Head, ANALYTIQ Solutions
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  Passionate about building practical products and helping students and first-time
                  founders translate ideas into real prototypes. Focused on mentorship, execution,
                  and ecosystem connections that accelerate early startup growth.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <FiLinkedin className="text-indigo-700" />
                    LinkedIn (placeholder)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Core focus</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <span className="font-semibold text-slate-900">Prototyping:</span> moving from idea
                to demo quickly.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Guidance:</span> mentorship and
                structured execution.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Growth:</span> investor-readiness and
                ecosystem matching.
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  )
}

