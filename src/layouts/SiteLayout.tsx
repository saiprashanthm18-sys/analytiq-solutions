import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function SiteLayout() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 via-white to-white text-slate-900">
      <Navbar />
      <main className="min-h-[calc(100dvh-4rem)]">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

