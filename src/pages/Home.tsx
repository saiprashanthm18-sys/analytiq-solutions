import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiActivity,
  FiCheckCircle,
  FiCpu,
  FiLayers,
  FiTarget,
  FiZap,
} from 'react-icons/fi'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import TestimonialCard from '../components/TestimonialCard'
import FAQAccordion, { type FAQItem } from '../components/FAQAccordion'

const why = [
  {
    icon: <FiZap />,
    title: 'AI-assisted clarity',
    description: 'Turn a raw idea into a structured roadmap, fast and confidently.',
  },
  {
    icon: <FiLayers />,
    title: 'Prototype to product',
    description: 'Get support to build real, demo-ready prototypes and apps.',
  },
  {
    icon: <FiTarget />,
    title: 'Investor-ready pitch',
    description: 'Create pitch materials and sharpen your story for the right audience.',
  },
  {
    icon: <FiActivity />,
    title: 'Network access',
    description: 'Get matched with mentors, incubators, and investor communities.',
  },
]

const faqs: FAQItem[] = [
  {
    q: 'Who is ANALYTIQ Solutions for?',
    a: 'College students and first-time founders who want to build prototypes, validate ideas, and prepare for mentorship or funding.',
  },
  {
    q: 'Do I need a finished idea to start?',
    a: 'No. We can start from a rough concept and help you refine the problem, user, and solution scope.',
  },
  {
    q: 'What outcomes can I expect?',
    a: 'A clearer roadmap, a prototype or MVP plan, and guidance toward a pitch-ready story with the right ecosystem connections.',
  },
  {
    q: 'How do we collaborate?',
    a: 'Book an appointment, share your context, and we’ll propose the next best step—validation, prototyping, or pitching.',
  },
]

export default function Home() {
  const scrollToWhy = () => document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.18),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(99,102,241,0.14),transparent_50%),radial-gradient(circle_at_40%_80%,rgba(14,165,233,0.08),transparent_55%)]" />
        <Container className="py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
                <FiCpu />
                AI-powered Startup Launchpad
              </div>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Turn Your Startup Idea Into a Real App &amp; Get Investor Support
              </h1>
              <p className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
                ANALYTIQ Solutions helps you validate your idea, build a working prototype, craft a
                pitch, and connect with mentors, incubators, and investors.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={scrollToWhy}
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
                >
                  Get Started
                </button>
                <Link
                  to="/appointment"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-indigo-600/20 hover:bg-indigo-700"
                >
                  Book Appointment
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
                <div className="inline-flex items-center gap-2">
                  <FiCheckCircle className="text-indigo-700" />
                  Prototype support
                </div>
                <div className="inline-flex items-center gap-2">
                  <FiCheckCircle className="text-indigo-700" />
                  Mentor matching
                </div>
                <div className="inline-flex items-center gap-2">
                  <FiCheckCircle className="text-indigo-700" />
                  Investor readiness
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="text-sm font-semibold text-slate-900">What you get</div>
              <div className="mt-4 grid gap-3">
                {[
                  {
                    icon: <FiTarget />,
                    title: 'Idea validation sprint',
                    desc: 'Define problem, user, and unique value.',
                  },
                  {
                    icon: <FiLayers />,
                    title: 'Prototype/MVP plan',
                    desc: 'Scope features and build a demo roadmap.',
                  },
                  {
                    icon: <FiZap />,
                    title: 'Pitch & partnerships',
                    desc: 'Story + deck support + ecosystem matching.',
                  },
                ].map((x) => (
                  <div
                    key={x.title}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                      {x.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{x.title}</div>
                      <div className="mt-1 text-sm text-slate-600">{x.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-indigo-50 p-4 text-sm text-indigo-900 ring-1 ring-indigo-100">
                <span className="font-semibold">Tip:</span> If you’re unsure where to start, book an
                appointment and we’ll guide you to the next best step.
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section id="why" className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why ANALYTIQ Solutions?"
            title="A launchpad designed for first-time founders"
            subtitle="We combine structured guidance, AI-assisted planning, and real-world ecosystem connections so you can build momentum quickly."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <FeatureCard key={w.title} icon={w.icon} title={w.title} description={w.description} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Testimonials"
            title="Founders love the clarity"
            subtitle="Dummy feedback below—replace with real testimonials anytime."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <TestimonialCard
              quote="ANALYTIQ helped me turn a messy idea into a clear MVP plan in days."
              name="Student Founder"
              role="B.Tech, Early-stage founder"
            />
            <TestimonialCard
              quote="The roadmap and pitch guidance made our demo day preparation stress-free."
              name="First-time Entrepreneur"
              role="Prototype to pitch in 4 weeks"
            />
            <TestimonialCard
              quote="Great mentorship direction—finally knew what to build and what to ignore."
              name="Aspiring Builder"
              role="Idea validation + prototype scope"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            subtitle="If you still have questions, use the Contact page or book an appointment."
          />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </Container>
      </section>
    </div>
  )
}

