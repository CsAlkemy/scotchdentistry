import { useState } from 'react'
import { practice, hours, services } from '../data'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    // Front-end demo: a real deployment would POST this to a form handler / EHR.
    setSent(true)
  }

  const field =
    'w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-brand-900 outline-none transition placeholder:text-brand-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200'

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s get you scheduled"
        subtitle="Call us, stop by, or send a message — we’ll get back to you quickly and help you find a time that works."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Info cards */}
          <div className="space-y-4 lg:col-span-2">
            {[
              { icon: 'phone', label: 'Call us', value: practice.phone, href: practice.phoneHref },
              { icon: 'mail', label: 'Email', value: practice.email, href: `mailto:${practice.email}` },
              {
                icon: 'pin',
                label: 'Visit',
                value: `${practice.address.street}, ${practice.address.city}, ${practice.address.state} ${practice.address.zip}`,
                href: `https://www.google.com/maps/search/?api=1&query=${practice.mapsQuery}`,
              },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 80}>
                <a
                  href={c.href}
                  target={c.icon === 'pin' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-brand-100/70 transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-brand-500">
                      {c.label}
                    </span>
                    <span className="mt-1 block font-semibold text-brand-900">{c.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={240} className="rounded-2xl bg-brand-900 p-6 text-white">
              <h3 className="flex items-center gap-2 font-semibold">
                <Icon name="clock" className="h-5 w-5 text-accent-300" /> Office hours
              </h3>
              <ul className="mt-4 divide-y divide-brand-800 text-sm">
                {hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between py-2">
                    <span className="text-brand-200">{h.day}</span>
                    <span className={h.time === 'Closed' ? 'text-brand-400' : 'font-medium text-white'}>
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal className="lg:col-span-3" delay={120}>
            <div className="card p-8 sm:p-10">
              {sent ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <Icon name="check" className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold text-brand-900">Thank you!</h2>
                  <p className="mt-2 max-w-md text-brand-600">
                    Your request has been received. Our team will reach out shortly to confirm your
                    appointment. For anything urgent, please call us at{' '}
                    <a href={practice.phoneHref} className="font-semibold text-brand-700">
                      {practice.phone}
                    </a>
                    .
                  </p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }) }} className="btn-outline mt-8">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold text-brand-900">Request an appointment</h2>
                  <p className="mt-2 text-sm text-brand-600">
                    Fill out the form below and we’ll be in touch. Fields marked * are required.
                  </p>
                  <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-brand-800">Full name *</label>
                      <input name="name" required value={form.name} onChange={update} className={field} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-brand-800">Phone *</label>
                      <input name="phone" required type="tel" value={form.phone} onChange={update} className={field} placeholder="(845) 000-0000" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-brand-800">Email *</label>
                      <input name="email" required type="email" value={form.email} onChange={update} className={field} placeholder="you@email.com" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-brand-800">What can we help with?</label>
                      <select name="service" value={form.service} onChange={update} className={field}>
                        <option value="">Select a service…</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.title}>{s.title}</option>
                        ))}
                        <option value="Other">Something else</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-medium text-brand-800">Message</label>
                      <textarea name="message" rows="4" value={form.message} onChange={update} className={field} placeholder="Tell us a bit about what you need and your preferred days/times." />
                    </div>
                    <div className="sm:col-span-2">
                      <button type="submit" className="btn-primary w-full">
                        Send Request <Icon name="arrow" className="h-4 w-4" />
                      </button>
                      <p className="mt-3 text-center text-xs text-brand-500">
                        Prefer to talk? Call us at{' '}
                        <a href={practice.phoneHref} className="font-semibold text-brand-600">{practice.phone}</a>
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="container-x pb-20">
        <Reveal className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-brand-100">
          <iframe
            title="Map to Scotchtown Dentistry"
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${practice.mapsQuery}&output=embed`}
          />
        </Reveal>
      </section>
    </>
  )
}
