// Central content for Scotchtown Dentistry
// Business facts sourced from the practice's public listing:
//   Dr. Tomas A. Torres, Jr. — 301 Main St, Suite C, Goshen, NY 10924 — (845) 294-7040

export const practice = {
  name: 'Scotchtown Dentistry',
  dentist: 'Dr. Tomas A. Torres, Jr.',
  tagline: 'Gentle, modern dentistry for the whole family.',
  phone: '(845) 294-7040',
  phoneHref: 'tel:+18452947040',
  email: 'hello@scotchtowndentistry.com',
  address: {
    street: '301 Main St, Suite C',
    city: 'Goshen',
    state: 'NY',
    zip: '10924',
  },
  mapsQuery: '301+Main+St+Suite+C,+Goshen,+NY+10924',
  yearsServing: '10+',
  // New patient intake form (PDF). Swap for a self-hosted /forms copy when available.
  newPatientFormUrl:
    'https://cdn.hibuwebsites.com/2aec8195ee2d40098dea0d5c4de75f43/files/uploaded/Dr.%20Torres_New_Patient_Form.pdf',
}

export const hours = [
  { day: 'Monday', time: '8:00 AM – 5:00 PM' },
  { day: 'Tuesday', time: '9:00 AM – 6:00 PM' },
  { day: 'Wednesday', time: '8:00 AM – 5:00 PM' },
  { day: 'Thursday', time: '8:00 AM – 5:00 PM' },
  { day: 'Friday', time: '8:00 AM – 2:00 PM' },
  { day: 'Saturday', time: 'Closed' },
  { day: 'Sunday', time: 'Closed' },
]

// Unsplash photos (loaded by the visitor's browser). Each <Img> falls back to a
// branded gradient if a photo is unavailable, so the layout never breaks.
const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const photos = {
  heroSmile: img('1438761681033-6461ffad8d80', 1600),
  office: img('1629909613654-28e377c37b09', 1400),
  dentistPortrait: img('1612349317150-e413f6a5b16d', 1000),
  chairside: img('1588776814546-1ffcf47267a5', 1400),
  smilingPatient: img('1601049541289-9b1b7bbbfe19', 1200),
  family: img('1576091160550-2173dba999ef', 1200),
  toolsFlatlay: img('1609840114035-3c981b782dfe', 1200),
  reception: img('1551601651-2a8555f1a136', 1200),
  whitening: img('1606811841689-23dfddce3e95', 1000),
  consultation: img('1666214280557-f1b5022eb634', 1000),
}

export const services = [
  {
    slug: 'general-dentistry',
    title: 'General Dentistry',
    short: 'Routine exams, cleanings, and preventive care that keep your smile healthy for life.',
    icon: 'tooth',
    image: img('1588776813677-77aaf5595b83', 1200),
    intro:
      'Consistent preventive care is the foundation of a healthy mouth. Our general dentistry visits catch small problems before they become big ones — so you spend less time (and money) in the chair down the road.',
    points: [
      { title: 'Comprehensive Exams', desc: 'Thorough evaluations of your teeth, gums, bite, and oral tissues, including digital X-rays.' },
      { title: 'Professional Cleanings', desc: 'Gentle removal of plaque and tartar to prevent cavities and gum disease.' },
      { title: 'Tooth-Colored Fillings', desc: 'Durable, natural-looking composite fillings that blend seamlessly with your smile.' },
      { title: 'Gum Disease Therapy', desc: 'Deep cleanings and periodontal care to protect the foundation of your teeth.' },
      { title: 'Oral Cancer Screenings', desc: 'Quick, painless screenings included with your regular checkups.' },
      { title: 'Sealants & Fluoride', desc: 'Extra protection for kids and cavity-prone adults.' },
    ],
  },
  {
    slug: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    short: 'Veneers, bonding, and smile makeovers designed around your face and goals.',
    icon: 'sparkle',
    image: img('1606811841689-23dfddce3e95', 1200),
    intro:
      'A confident smile changes how you show up in the world. We combine artistry with proven techniques to enhance the shape, color, and balance of your teeth — always looking natural, never overdone.',
    points: [
      { title: 'Porcelain Veneers', desc: 'Thin, custom shells that correct chips, gaps, and discoloration in just a few visits.' },
      { title: 'Dental Bonding', desc: 'A fast, affordable fix for chips, cracks, and minor gaps.' },
      { title: 'Smile Makeovers', desc: 'A personalized plan combining treatments to transform your full smile.' },
      { title: 'Tooth Reshaping', desc: 'Subtle contouring to create a more even, harmonious look.' },
      { title: 'Gum Recontouring', desc: 'Balancing your gum line to frame your teeth beautifully.' },
    ],
  },
  {
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    short: 'Professional whitening that lifts years of stains for a brighter, camera-ready smile.',
    icon: 'sun',
    image: img('1571772996211-2f02c9727629', 1200),
    intro:
      'Coffee, tea, and time leave their mark. Professional whitening is safer and far more effective than store-bought kits — with results customized to the shade you want.',
    points: [
      { title: 'In-Office Whitening', desc: 'Dramatic results in a single appointment under professional supervision.' },
      { title: 'Custom Take-Home Trays', desc: 'Whiten on your schedule with trays molded precisely to your teeth.' },
      { title: 'Enamel-Safe Formulas', desc: 'Professional-grade gels that protect your enamel and reduce sensitivity.' },
      { title: 'Lasting Results', desc: 'Guidance and touch-up options to keep your smile bright.' },
    ],
  },
  {
    slug: 'restorative-dentistry',
    title: 'Restorative Dentistry',
    short: 'Crowns, bridges, and tooth repairs that rebuild strength and function.',
    icon: 'shield',
    image: img('1609840114035-3c981b782dfe', 1200),
    intro:
      'Damaged or missing teeth affect more than your smile — they impact how you eat and speak. Our restorative treatments rebuild your teeth to look, feel, and function naturally.',
    points: [
      { title: 'Dental Crowns', desc: 'Custom caps that restore strength and shape to damaged or weakened teeth.' },
      { title: 'Bridges', desc: 'Replace one or more missing teeth with a fixed, natural-looking solution.' },
      { title: 'Tooth Repairs', desc: 'Expert repair of chips, cracks, and worn teeth.' },
      { title: 'Root Canal Therapy', desc: 'Comfortable treatment that saves infected teeth and relieves pain.' },
      { title: 'Dentures & Partials', desc: 'Comfortable, well-fitting options to restore a complete smile.' },
    ],
  },
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    short: 'The gold standard for replacing missing teeth — permanent, stable, and natural.',
    icon: 'anchor',
    image: img('1598256989800-fe5f95da9787', 1200),
    intro:
      'Implants replace the entire tooth — root and crown — for a replacement that looks and feels like your own. They preserve bone, protect neighboring teeth, and can last a lifetime with proper care.',
    points: [
      { title: 'Single Tooth Implants', desc: 'Replace one tooth without affecting the healthy teeth beside it.' },
      { title: 'Implant-Supported Bridges', desc: 'A stable solution for several missing teeth in a row.' },
      { title: 'Implant Restorations', desc: 'Custom crowns crafted to match your natural teeth.' },
      { title: 'Guided Planning', desc: 'Precise, technology-assisted planning for predictable results.' },
    ],
  },
  {
    slug: 'emergency-dentistry',
    title: 'Emergency Dentistry',
    short: 'Same-day relief for toothaches, broken teeth, and dental emergencies.',
    icon: 'bolt',
    image: img('1666214280557-f1b5022eb634', 1200),
    intro:
      'Dental emergencies never happen at a convenient time. When you’re in pain, call us right away — we make every effort to see you the same day and get you out of discomfort fast.',
    points: [
      { title: 'Severe Toothaches', desc: 'Fast diagnosis and relief for persistent or sharp tooth pain.' },
      { title: 'Broken or Chipped Teeth', desc: 'Prompt repair to protect the tooth and restore your smile.' },
      { title: 'Knocked-Out Teeth', desc: 'Time-sensitive care to give your tooth the best chance of being saved.' },
      { title: 'Lost Fillings or Crowns', desc: 'Quick replacement to keep your tooth protected.' },
      { title: 'Abscesses & Infections', desc: 'Treatment to stop infection and ease pain.' },
    ],
  },
]

export const features = [
  {
    icon: 'heart',
    title: 'Gentle, Judgment-Free Care',
    desc: 'We take the time to listen and make every visit calm and comfortable — even if it’s been a while.',
  },
  {
    icon: 'badge',
    title: '10+ Years of Experience',
    desc: 'Dr. Torres has cared for Goshen smiles for over a decade with skill and a steady, gentle hand.',
  },
  {
    icon: 'tech',
    title: 'Modern Technology',
    desc: 'Digital X-rays and up-to-date techniques mean safer, faster, more precise treatment.',
  },
  {
    icon: 'wallet',
    title: 'Insurance & Financing',
    desc: 'We accept most major plans and offer CareCredit and flexible payment options.',
  },
]

export const testimonials = [
  {
    quote:
      'Dr. Torres and his team are wonderful. I’ve always been nervous about the dentist, but they made me feel completely at ease. Best dental experience I’ve had.',
    name: 'Maria S.',
    detail: 'Goshen, NY',
  },
  {
    quote:
      'Friendly, professional, and gentle. My whole family comes here now — from my kids to my parents. Highly recommend to anyone in the area.',
    name: 'James R.',
    detail: 'Patient since 2019',
  },
  {
    quote:
      'I came in with a broken tooth and they fit me in the same day. The work was painless and my smile looks better than ever. Thank you!',
    name: 'Denise T.',
    detail: 'Middletown, NY',
  },
]

export const faqs = [
  {
    q: 'Are you accepting new patients?',
    a: 'Yes! We’re always happy to welcome new patients and families. Call us at (845) 294-7040 or request an appointment online to get started.',
  },
  {
    q: 'Do you accept my insurance?',
    a: 'We accept most major dental insurance plans. If you’re not sure whether we work with your provider, give us a call and our team will gladly verify your benefits.',
  },
  {
    q: 'What if I can’t pay all at once?',
    a: 'We offer flexible payment options and accept CareCredit, which lets you break treatment into manageable monthly payments. We’ll help you find a plan that works for your budget.',
  },
  {
    q: 'How often should I visit the dentist?',
    a: 'For most people, a checkup and cleaning every six months is ideal. We’ll recommend a schedule that’s right for your individual needs.',
  },
  {
    q: 'I’m nervous about the dentist. Can you help?',
    a: 'Absolutely. Dental anxiety is very common and nothing to be embarrassed about. We go at your pace, explain everything, and do all we can to keep you comfortable.',
  },
]
