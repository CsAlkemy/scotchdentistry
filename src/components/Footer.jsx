import { Link } from 'react-router-dom'
import { practice, services, hours } from '../data'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="mt-24 bg-brand-900 text-brand-100">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <Icon name="tooth" className="h-6 w-6" filled />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg text-white">Scotchtown</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-brand-300">
                Dentistry
              </span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-brand-300">
            Gentle general, cosmetic, and restorative dental care for the Goshen community — led by{' '}
            {practice.dentist}.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ['/', 'Home'],
              ['/about', 'About Us'],
              ['/services', 'Services'],
              ['/new-patients', 'New Patients'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-brand-300 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="text-brand-300 transition hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Visit Us</h4>
          <ul className="mt-5 space-y-4 text-sm text-brand-300">
            <li className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 h-5 w-5 flex-none text-brand-400" />
              <span>
                {practice.address.street}
                <br />
                {practice.address.city}, {practice.address.state} {practice.address.zip}
              </span>
            </li>
            <li>
              <a href={practice.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Icon name="phone" className="h-5 w-5 flex-none text-brand-400" />
                {practice.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="clock" className="mt-0.5 h-5 w-5 flex-none text-brand-400" />
              <span>
                {hours
                  .filter((h) => h.time !== 'Closed')
                  .map((h) => `${h.day.slice(0, 3)}`)
                  .join(', ')}
                <br />
                Sat & Sun: Closed
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-800">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {practice.name}. All rights reserved.</p>
          <p>{practice.dentist} · Goshen, NY</p>
        </div>
      </div>
    </footer>
  )
}
