import { Link } from 'react-router-dom'
import Container from './Container'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Contact', to: '/contact' },
  { label: 'Appointment', to: '/appointment' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900">
              ANALYTIQ <span className="text-indigo-700">Solutions</span>
            </div>
            <div className="mt-2 max-w-sm text-sm text-slate-600">
              AI-powered startup launchpad helping students and first-time founders build prototypes
              and connect with investors, mentors, and incubators.
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-slate-900">Quick links</div>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {links.map((l) => (
                <Link key={l.to} to={l.to} className="text-slate-600 hover:text-slate-900">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} ANALYTIQ Solutions. All rights reserved.</div>
          <div className="text-slate-500">Built with React + Vite</div>
        </div>
      </Container>
    </footer>
  )
}

