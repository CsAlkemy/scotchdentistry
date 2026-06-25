import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-100 text-brand-600">
        <Icon name="tooth" className="h-10 w-10" filled />
      </span>
      <p className="mt-8 font-display text-6xl font-semibold text-brand-200">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-brand-900">This page took a little vacation</h1>
      <p className="mt-3 max-w-md text-brand-600">
        The page you’re looking for doesn’t exist or may have moved. Let’s get you back to your smile.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/contact" className="btn-outline">Contact Us</Link>
      </div>
    </section>
  )
}
