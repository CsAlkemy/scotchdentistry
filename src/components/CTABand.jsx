import { Link } from 'react-router-dom'
import { practice } from '../data'
import Icon from './Icon'
import Reveal from './Reveal'

export default function CTABand() {
  return (
    <section className="container-x">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-brand-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/40 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <p className="eyebrow text-accent-300">Ready when you are</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Let’s get you smiling with confidence.
          </h2>
          <p className="mt-4 text-brand-100">
            New patients are always welcome. Request an appointment online or give us a call — we’ll
            take care of the rest.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-accent">
              Request an Appointment <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <a href={practice.phoneHref} className="btn-outline border-white/30 bg-white/10 text-white hover:bg-white/20">
              <Icon name="phone" className="h-4 w-4" /> {practice.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
