import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import Container from './Container'
import { cn } from '../lib/cn'

type NavItem = { label: string; to: string }

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const items: NavItem[] = useMemo(
    () => [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Features', to: '/features' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Leadership', to: '/leadership' },
      { label: 'Contact', to: '/contact' },
    ],
    [],
  )

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/75 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="group inline-flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-600/20">
            A
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight text-slate-900">
              ANALYTIQ <span className="text-indigo-700">Solutions</span>
            </div>
            <div className="text-xs text-slate-500">AI-powered Startup Launchpad</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium text-slate-700 hover:text-slate-900',
                  isActive && 'text-indigo-700',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/appointment"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-indigo-600/20 hover:bg-indigo-700"
          >
            Appointment
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/appointment"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-indigo-600/20 hover:bg-indigo-700"
          >
            Appointment
          </Link>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm hover:bg-slate-50"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-200/60 bg-white md:hidden"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900',
                        isActive && 'bg-indigo-50 text-indigo-700',
                      )
                    }
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/appointment"
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50',
                      isActive && 'bg-indigo-50 text-indigo-700',
                    )
                  }
                  onClick={() => setOpen(false)}
                >
                  Appointment
                </NavLink>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

