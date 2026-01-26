import { Link } from 'react-router-dom'
import Container from '../components/Container'

export default function NotFound() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="text-sm font-semibold text-indigo-700">404</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">Page not found</div>
          <p className="mt-3 text-sm text-slate-600">
            The page you’re looking for doesn’t exist or has been moved.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-indigo-600/20 hover:bg-indigo-700"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}

