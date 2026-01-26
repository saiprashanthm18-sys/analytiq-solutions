import {
  FiBriefcase,
  FiCompass,
  FiFileText,
  FiLayers,
  FiMap,
  FiUsers,
} from 'react-icons/fi'
import Container from '../components/Container'
import FeatureCard from '../components/FeatureCard'
import SectionHeading from '../components/SectionHeading'

const features = [
  {
    icon: <FiCompass />,
    title: 'Idea Validation',
    description:
      'Clarify the problem, target user, and unique value so you build the right thing first.',
  },
  {
    icon: <FiMap />,
    title: 'AI Roadmap Generator',
    description:
      'Convert your concept into a structured plan with milestones, features, and launch steps.',
  },
  {
    icon: <FiLayers />,
    title: 'Prototype / App Creation Support',
    description:
      'Get guidance to design, build, and ship a prototype that is demo-ready and practical.',
  },
  {
    icon: <FiFileText />,
    title: 'Pitch Deck Builder',
    description:
      'Create a compelling pitch with clear storytelling, traction metrics, and a strong narrative.',
  },
  {
    icon: <FiBriefcase />,
    title: 'Business Model Guidance',
    description:
      'Choose the right pricing, go-to-market, and operating model for your stage and audience.',
  },
  {
    icon: <FiUsers />,
    title: 'Investor + Mentor Matching',
    description:
      'Connect with mentors, incubators, and investors aligned with your idea and progress.',
  },
]

export default function Features() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to move from idea to investor-ready"
          subtitle="Our feature set is built for speed, clarity, and real-world execution."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.description} />
          ))}
        </div>
      </Container>
    </div>
  )
}

