import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { practice, services } from '../data'
import Icon from './Icon'
import Logo from './Logo'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services', children: services },
  { to: '/new-patients', label: 'New Patients' },
  { to: '/contact', label: 'Contact' },
]

// Routes that render a dark PageHero — the transparent header sits on a dark
// background here, so its text needs to be light until the user scrolls.
const DARK_HERO_ROUTES = ['/about', '/services', '/new-patients', '/contact']

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [location])

  const onDarkRoute =
    DARK_HERO_ROUTES.includes(location.pathname) || location.pathname.startsWith('/services/')
  const solid = scrolled || open
  // Light-colored header text: only when sitting on a dark hero and not solid yet.
  const onDark = onDarkRoute && !solid

  const linkBase = 'rounded-full px-4 py-2 text-sm font-medium transition'
  const linkColor = (isActive) =>
    onDark
      ? isActive
        ? 'text-white'
        : 'text-white/85 hover:text-white'
      : isActive
        ? 'text-brand-600'
        : 'text-brand-800 hover:text-brand-600'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'border-b border-brand-100 bg-white/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* top utility bar */}
      <div className="hidden bg-brand-950 text-brand-100 lg:block">
        <div className="container-x flex items-center justify-between py-2 text-xs">
          <span className="inline-flex items-center gap-2">
            <Icon name="pin" className="h-4 w-4 text-brand-400" />
            {practice.address.street}, {practice.address.city}, {practice.address.state} {practice.address.zip}
          </span>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Icon name="clock" className="h-4 w-4 text-brand-400" /> Mon–Thu 8–5 · Fri 8–2
            </span>
            <a href={practice.phoneHref} className="inline-flex items-center gap-2 font-semibold hover:text-accent-300">
              <Icon name="phone" className="h-4 w-4 text-brand-400" /> {practice.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="container-x flex items-center justify-between py-3">
        <Link to="/" aria-label={practice.name} className="group">
          <Logo tone={onDark ? 'dark' : 'light'} />
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `flex items-center gap-1 ${linkBase} ${linkColor(isActive)}`}
                >
                  {item.label}
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </NavLink>
                <div
                  className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 transition ${
                    servicesOpen ? 'visible opacity-100' : 'invisible opacity-0'
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white p-2">
                    {item.children.map((s) => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-brand-50"
                      >
                        <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-brand-900">{s.title}</span>
                          <span className="block text-xs text-brand-500">{s.short.slice(0, 46)}…</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `${linkBase} ${linkColor(isActive)}`}
              >
                {item.label}
              </NavLink>
            ),
          )}
          <Link to="/contact" className="btn-primary ml-2">
            Book Appointment
          </Link>
        </nav>

        {/* mobile toggle */}
        <button
          className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 transition lg:hidden ${
            onDark ? 'text-white ring-white/30' : 'text-brand-800 ring-brand-200'
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* mobile menu */}
      <div
        className={`overflow-hidden border-t border-brand-100 bg-white transition-all duration-300 lg:hidden ${
          open ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0'
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-4">
          {nav.map((item) => (
            <div key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-brand-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
              {item.children && (
                <div className="ml-3 border-l border-brand-100 pl-3">
                  {item.children.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-brand-600"
                    >
                      <Icon name={s.icon} className="h-4 w-4" />
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href={practice.phoneHref} className="btn-outline mt-2">
            <Icon name="phone" className="h-4 w-4" /> {practice.phone}
          </a>
          <Link to="/contact" className="btn-primary mt-1">
            Book Appointment
          </Link>
        </nav>
      </div>
    </header>
  )
}
