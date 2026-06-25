import { Link } from 'react-router-dom'
import { practice, services, features, testimonials, photos, hours } from '../data'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import CTABand from '../components/CTABand'

export default function Home() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white pt-28 sm:pt-36">
        <div className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-brand-100/70 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 pb-16 lg:grid-cols-2 lg:pb-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700">
              <Icon name="pin" className="h-4 w-4" /> Now welcoming new patients in Goshen, NY
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] text-brand-950 sm:text-5xl lg:text-6xl">
              Your healthiest, <span className="text-brand-600">most confident</span> smile starts here.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-700">
              At {practice.name}, {practice.dentist} and our team deliver gentle, modern dental care
              for every member of your family — backed by {practice.yearsServing} years of experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Book Your Visit <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <a href={practice.phoneHref} className="btn-outline">
                <Icon name="phone" className="h-4 w-4" /> {practice.phone}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-brand-600">
              <span className="inline-flex items-center gap-2">
                <Icon name="check" className="h-5 w-5 text-brand-500" /> Most insurance accepted
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="check" className="h-5 w-5 text-brand-500" /> CareCredit financing
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="check" className="h-5 w-5 text-brand-500" /> Same-day emergencies
              </span>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: '120ms' }}>
            <Img
              src={photos.heroSmile}
              alt="Happy patient with a healthy smile"
              className="aspect-[4/5] w-full rounded-[2.5rem] shadow-card ring-1 ring-brand-100 sm:aspect-square"
            />
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-4 shadow-card ring-1 ring-brand-100 sm:flex sm:items-center sm:gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-600">
                <Icon name="star" className="h-6 w-6" filled />
              </span>
              <div>
                <p className="text-sm font-semibold text-brand-900">Loved by families</p>
                <p className="text-xs text-brand-500">Goshen’s gentle dental team</p>
              </div>
            </div>
            <div className="absolute -right-4 top-8 hidden rounded-2xl bg-brand-700 p-4 text-white shadow-card lg:block">
              <p className="font-display text-2xl font-semibold">{practice.yearsServing}</p>
              <p className="text-xs text-brand-200">years caring for smiles</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Features ───────── */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 90}
              className="card p-7 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-brand-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">{f.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── About teaser ───────── */}
      <section className="container-x py-12 sm:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <Img
              src={photos.office}
              alt="Inside the Scotchtown Dentistry office"
              className="aspect-[5/4] w-full rounded-[2rem] shadow-card ring-1 ring-brand-100"
            />
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-white px-6 py-4 shadow-card ring-1 ring-brand-100">
              <p className="text-3xl font-display font-semibold text-brand-700">100%</p>
              <p className="text-xs text-brand-500">focused on your comfort</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={120}>
            <p className="eyebrow">Welcome to Scotchtown Dentistry</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
              Dental care that feels personal — because it is.
            </h2>
            <p className="mt-5 text-brand-700">
              We believe great dentistry begins with listening. From your very first call, our team
              gets to know you, understands your goals, and builds a plan that fits your life and your
              budget. No pressure, no judgment — just honest care from people who genuinely want to
              help.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'A calm, welcoming environment for nervous patients',
                'Clear explanations and transparent pricing',
                'Care for every age, from little ones to grandparents',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-brand-800">
                  <Icon name="check" className="mt-0.5 h-5 w-5 flex-none text-brand-500" />
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary mt-8">
              Meet {practice.dentist.split(',')[0]} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="bg-brand-50/60 py-20">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
              Complete care under one roof
            </h2>
            <p className="mt-4 text-brand-600">
              From routine cleanings to full smile makeovers, we offer the services your family needs
              — all in one comfortable place.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 90}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-brand-100/70 transition hover:-translate-y-1.5 hover:shadow-soft"
                >
                  <div className="relative">
                    <Img src={s.image} alt={s.title} className="aspect-[16/10] w-full" imgClassName="transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-brand-600 shadow-soft">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-brand-900">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-600">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:gap-2.5">
                      Learn more <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Testimonials ───────── */}
      <section className="container-x py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Patient stories</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
            Trusted by our Goshen neighbors
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 110} className="card flex flex-col p-8">
              <div className="flex gap-1 text-accent-400">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Icon key={j} name="star" className="h-5 w-5" filled />
                ))}
              </div>
              <p className="mt-5 flex-1 text-brand-700">“{t.quote}”</p>
              <div className="mt-6 border-t border-brand-100 pt-4">
                <p className="font-semibold text-brand-900">{t.name}</p>
                <p className="text-sm text-brand-500">{t.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Hours strip ───────── */}
      <section className="container-x pb-20">
        <Reveal className="overflow-hidden rounded-[2rem] bg-brand-900 text-white">
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow text-accent-300">Plan your visit</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Office hours</h2>
              <p className="mt-3 text-brand-200">
                Conveniently located at {practice.address.street} in {practice.address.city}. Free,
                easy parking right outside.
              </p>
              <Link to="/contact" className="btn-accent mt-6">
                Get Directions <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
            <ul className="divide-y divide-brand-800 rounded-2xl bg-brand-800/40">
              {hours.map((h) => (
                <li key={h.day} className="flex items-center justify-between px-5 py-3 text-sm">
                  <span className="text-brand-200">{h.day}</span>
                  <span className={h.time === 'Closed' ? 'text-brand-400' : 'font-semibold text-white'}>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <CTABand />
      <div className="h-12" />
    </>
  )
}
