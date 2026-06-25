import { Link } from 'react-router-dom'
import { practice, photos, features } from '../data'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'

const values = [
  { icon: 'heart', title: 'Compassion First', desc: 'Every patient is treated with kindness, patience, and respect — never judgment.' },
  { icon: 'shield', title: 'Honest Dentistry', desc: 'We recommend only what you truly need and explain every option clearly.' },
  { icon: 'sparkle', title: 'Quality Care', desc: 'Meticulous, lasting work using proven techniques and modern materials.' },
  { icon: 'badge', title: 'Lifelong Relationships', desc: 'We’re here for your family’s smiles for years and decades to come.' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Caring for Goshen smiles for over a decade"
        subtitle={`Get to know ${practice.dentist} and the team behind ${practice.name}.`}
        crumbs={[{ label: 'About' }]}
      />

      {/* Dentist intro */}
      <section className="container-x py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <Img
              src={photos.dentistPortrait}
              alt={practice.dentist}
              className="aspect-[4/5] w-full rounded-[2rem] shadow-card ring-1 ring-brand-100"
            />
          </Reveal>
          <Reveal className="lg:col-span-3" delay={120}>
            <p className="eyebrow">Meet your dentist</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
              {practice.dentist}
            </h2>
            <div className="mt-5 space-y-4 text-brand-700">
              <p>
                For more than {practice.yearsServing} years, Dr. Torres has proudly served the
                families of Goshen and the surrounding Hudson Valley. He founded {practice.name} on a
                simple belief: that excellent dental care should also feel warm, personal, and
                stress-free.
              </p>
              <p>
                Dr. Torres takes the time to understand each patient as a person — not just a set of
                teeth. Whether you’re here for a routine cleaning, a smile makeover, or relief from a
                toothache, you’ll always be met with patience, clear explanations, and a steady,
                gentle hand.
              </p>
              <p>
                When he’s not in the office, Dr. Torres enjoys spending time with his family and
                staying active in the local community he’s called home for years.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                ['10+', 'Years experience'],
                ['1000s', 'Smiles cared for'],
                ['5★', 'Patient-rated care'],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-brand-50 px-4 py-5 text-center">
                  <p className="font-display text-2xl font-semibold text-brand-700">{n}</p>
                  <p className="mt-1 text-xs text-brand-500">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-brand-50/60 py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our philosophy</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
              Modern dentistry with an old-fashioned bedside manner
            </h2>
            <p className="mt-5 text-brand-700">
              Dentistry has come a long way — and so have we. We combine today’s technology and
              techniques with the kind of genuine, unhurried care that’s become rare. The result is
              treatment that’s more comfortable, more precise, and built around you.
            </p>
            <p className="mt-4 text-brand-700">
              We want every visit to leave you feeling heard, cared for, and confident in your smile.
            </p>
            <Link to="/services" className="btn-primary mt-8">
              Explore Our Services <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Img
              src={photos.chairside}
              alt="Gentle chairside dental care"
              className="aspect-[5/4] w-full rounded-[2rem] shadow-card ring-1 ring-brand-100"
            />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What we stand for</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">Our core values</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90} className="card p-7 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                <Icon name={v.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-brand-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us banner */}
      <section className="container-x pb-20">
        <Reveal className="grid gap-px overflow-hidden rounded-[2rem] bg-brand-100 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="bg-white p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-semibold text-brand-900">{f.title}</h3>
              <p className="mt-2 text-sm text-brand-600">{f.desc}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <CTABand />
      <div className="h-12" />
    </>
  )
}
