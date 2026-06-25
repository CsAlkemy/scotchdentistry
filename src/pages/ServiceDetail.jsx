import { useParams, Link } from 'react-router-dom'
import { services, practice, faqs } from '../data'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)
  if (!service) return <NotFound />

  const others = services.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        subtitle={service.short}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <Reveal>
              <Img
                src={service.image}
                alt={service.title}
                className="aspect-[16/9] w-full rounded-[2rem] shadow-card ring-1 ring-brand-100"
              />
            </Reveal>
            <Reveal className="mt-10" delay={80}>
              <h2 className="text-2xl font-semibold text-brand-900 sm:text-3xl">
                What to expect with {service.title.toLowerCase()}
              </h2>
              <p className="mt-4 text-lg text-brand-700">{service.intro}</p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {service.points.map((p, i) => (
                <Reveal key={p.title} delay={i * 70} className="rounded-2xl bg-brand-50 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-soft">
                    <Icon name="check" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-brand-900">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-600">{p.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <Reveal className="card p-7">
                <h3 className="text-lg font-semibold text-brand-900">Ready to get started?</h3>
                <p className="mt-2 text-sm text-brand-600">
                  Schedule a consultation and we’ll create a plan that’s right for you.
                </p>
                <Link to="/contact" className="btn-primary mt-5 w-full">
                  Request Appointment
                </Link>
                <a href={practice.phoneHref} className="btn-outline mt-3 w-full">
                  <Icon name="phone" className="h-4 w-4" /> {practice.phone}
                </a>
              </Reveal>

              <Reveal className="card p-7" delay={80}>
                <h3 className="text-lg font-semibold text-brand-900">Other services</h3>
                <ul className="mt-4 space-y-1">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-700 transition hover:bg-brand-50"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                          <Icon name={s.icon} className="h-4 w-4" />
                        </span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-50/60 py-20">
        <div className="container-x mx-auto max-w-3xl">
          <Reveal className="text-center">
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900">Common questions</h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {faqs.slice(0, 4).map((f, i) => (
              <Reveal key={f.q} delay={i * 70}>
                <details className="group rounded-2xl bg-white p-6 shadow-soft ring-1 ring-brand-100/70 open:ring-brand-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-900">
                    {f.q}
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-100 text-brand-600 transition group-open:rotate-45">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-brand-600">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="py-12">
        <CTABand />
      </div>
    </>
  )
}
