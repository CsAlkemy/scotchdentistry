import { Link } from 'react-router-dom'
import { practice, photos, faqs, hours } from '../data'
import Icon from '../components/Icon'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'

const steps = [
  { n: '01', title: 'Reach out', desc: 'Call us or request an appointment online. We’ll find a time that works for you.' },
  { n: '02', title: 'Share your info', desc: 'Let us know your insurance and any concerns so we can prepare for your visit.' },
  { n: '03', title: 'Your first visit', desc: 'A friendly exam, any needed X-rays, and an honest conversation about your smile.' },
  { n: '04', title: 'Your care plan', desc: 'Together we’ll map out next steps that fit your goals, timeline, and budget.' },
]

export default function NewPatients() {
  return (
    <>
      <PageHero
        eyebrow="New Patients"
        title="Your first visit, made easy"
        subtitle="We’re thrilled you’re considering us. Here’s everything you need to know to feel right at home."
        crumbs={[{ label: 'New Patients' }]}
      />

      {/* Steps */}
      <section className="container-x py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
            Four simple steps to a healthier smile
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90} className="relative card p-7">
              <span className="font-display text-4xl font-semibold text-brand-200">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-brand-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What to expect */}
      <section className="bg-brand-50/60 py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Img
              src={photos.consultation}
              alt="Welcoming dental consultation"
              className="aspect-[5/4] w-full rounded-[2rem] ring-1 ring-brand-100"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">What to expect</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
              Relax — you’re in good hands
            </h2>
            <p className="mt-5 text-brand-700">
              Your comfort is our priority from the moment you walk in. Your first appointment is all
              about getting to know you and your smile — no rushing, no pressure.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'A warm welcome and a tour if you’d like one',
                'A thorough but gentle exam and digital X-rays',
                'Time to ask questions and share your concerns',
                'A clear, honest plan with upfront costs',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-brand-800">
                  <Icon name="check" className="mt-0.5 h-5 w-5 flex-none text-brand-500" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-white p-5 text-sm text-brand-600 ring-1 ring-brand-100">
              <strong className="text-brand-900">Please bring:</strong> a photo ID, your insurance card,
              and a list of any medications you take. Arriving 10 minutes early helps us get your
              paperwork sorted.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Patient forms */}
      <section className="container-x py-16 sm:py-20">
        <Reveal className="overflow-hidden rounded-[2rem] bg-brand-900 text-white ring-1 ring-brand-800">
          <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="eyebrow text-accent-300">Save time at your visit</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">New patient forms</h2>
              <p className="mt-4 max-w-xl text-brand-200">
                Get a head start by downloading and completing your new patient form before you
                arrive. Print it, fill it out at home, and bring it with you — it helps us get you
                seen faster.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={practice.newPatientFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-accent"
                >
                  <Icon name="download" className="h-4 w-4" /> Download Form (PDF)
                </a>
                <a
                  href={practice.newPatientFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <Icon name="print" className="h-4 w-4" /> View &amp; Print
                </a>
              </div>
              <p className="mt-4 text-xs text-brand-400">
                Can’t print at home? No problem — arrive about 10 minutes early and we’ll have the
                forms ready for you.
              </p>
            </div>
            <div className="lg:col-span-2">
              <div className="mx-auto flex max-w-xs items-center gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-accent-400 text-brand-950">
                  <Icon name="doc" className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-semibold text-white">Dr. Torres — New Patient Form</p>
                  <p className="text-sm text-brand-300">PDF · opens in a new tab</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Insurance & financing */}
      <section className="container-x py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Insurance & financing</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
            Quality care that fits your budget
          </h2>
          <p className="mt-4 text-brand-600">
            We believe cost should never stand between you and a healthy smile. That’s why we work
            with most major plans and offer flexible ways to pay.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: 'shield',
              title: 'Most Insurance Accepted',
              desc: 'We accept most major dental insurance plans and will gladly file your claims for you. Not sure if we take yours? Just ask — we’ll verify your benefits.',
            },
            {
              icon: 'wallet',
              title: 'CareCredit Financing',
              desc: 'Spread the cost of treatment into manageable monthly payments with CareCredit — a simple, low-stress way to invest in your smile.',
            },
            {
              icon: 'heart',
              title: 'Flexible Payment Plans',
              desc: 'We offer in-house payment options and accept all major credit cards. Talk to us and we’ll find a solution that works for you.',
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="card p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-brand-900">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ + hours */}
      <section className="bg-brand-50/60 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-900 sm:text-4xl">
              Questions, answered
            </h2>
            <div className="mt-8 space-y-4">
              {faqs.map((f, i) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-white p-6 ring-1 ring-brand-100 open:ring-brand-200"
                  open={i === 0}
                >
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
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card overflow-hidden">
              <Img src={photos.reception} alt="Our front desk" className="aspect-[16/9] w-full" />
              <div className="p-8">
                <h3 className="text-xl font-semibold text-brand-900">Office hours</h3>
                <ul className="mt-5 divide-y divide-brand-100">
                  {hours.map((h) => (
                    <li key={h.day} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="text-brand-600">{h.day}</span>
                      <span className={h.time === 'Closed' ? 'text-brand-400' : 'font-semibold text-brand-900'}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary mt-6 w-full">
                  Book an Appointment <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="py-12">
        <CTABand />
      </div>
    </>
  )
}
