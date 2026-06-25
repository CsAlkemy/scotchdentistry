import { Link } from 'react-router-dom'
import { services } from '../data'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive dental care for every smile"
        subtitle="Preventive, cosmetic, and restorative dentistry — all delivered with a gentle touch and your comfort in mind."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-8">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <div
                className={`grid items-center gap-8 overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-brand-100/70 lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <Img src={s.image} alt={s.title} className="aspect-[16/11] w-full lg:h-full" />
                <div className="p-8 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold text-brand-900 sm:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-brand-700">{s.intro}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {s.points.slice(0, 4).map((p) => (
                      <li key={p.title} className="flex items-center gap-2 text-sm text-brand-700">
                        <Icon name="check" className="h-4 w-4 flex-none text-brand-500" />
                        {p.title}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services/${s.slug}`} className="btn-primary mt-7">
                    Learn More <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand />
      <div className="h-12" />
    </>
  )
}
