import { createFileRoute } from '@tanstack/react-router'
import {
  Box,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Cpu,
  Factory,
  FileUp,
  Gauge,
  Gem,
  Hammer,
  Headphones,
  Layers3,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wand2,
  X,
  Zap,
} from 'lucide-react'
import { type ChangeEvent, type FormEvent, type ReactNode, useMemo, useState } from 'react'

export const Route = createFileRoute('/')({
  component: LayerForgeHome,
})

const navItems = ['Home', 'Services', 'Materials', 'Gallery', 'FAQ', 'Contact']

const services = [
  {
    title: 'Custom 3D Printing',
    icon: Layers3,
    description:
      'One-off prints and small production runs tuned for clean detail, dependable fit, and the right material.',
  },
  {
    title: 'Rapid Prototyping',
    icon: Zap,
    description:
      'Move from CAD to physical test part quickly with practical guidance on strength, tolerances, and finish.',
  },
  {
    title: 'Cosplay Props',
    icon: ShieldCheck,
    description:
      'Armor pieces, helmets, greeblies, and display props printed with wearable scale and finishing in mind.',
  },
  {
    title: 'Lightsaber Parts & Accessories',
    icon: Sparkles,
    description:
      'Custom hilts, chassis parts, blade plugs, stands, and accessories for display or install-ready builds.',
  },
  {
    title: 'Functional Replacement Parts',
    icon: Hammer,
    description:
      'Durable brackets, clips, adapters, knobs, covers, and repair parts made to solve real-world problems.',
  },
  {
    title: 'Miniatures & Models',
    icon: Gem,
    description:
      'Crisp tabletop pieces, scale models, terrain, display parts, and decorative prints with tight visual detail.',
  },
  {
    title: 'CAD Design Assistance',
    icon: BrainCircuit,
    description:
      'Need help turning a sketch, measurement, or broken part into a printable model? We can assist.',
  },
  {
    title: 'Bulk Production',
    icon: Factory,
    description:
      'Repeatable batches for teams, shops, events, makers, and businesses that need consistent output.',
  },
  {
    title: 'Post Processing & Finishing',
    icon: Wand2,
    description:
      'Sanding, assembly prep, paint-ready cleanup, color choices, and finish planning for premium results.',
  },
]

const materials = [
  {
    name: 'PLA',
    strength: 'Moderate',
    heat: 'Low',
    flexibility: 'Low',
    uses: 'Decorative prints, miniatures, cosplay details, fast prototypes',
  },
  {
    name: 'PETG',
    strength: 'High',
    heat: 'Medium',
    flexibility: 'Medium',
    uses: 'Brackets, tool holders, outdoor-adjacent parts, durable prototypes',
  },
  {
    name: 'ABS',
    strength: 'High',
    heat: 'High',
    flexibility: 'Medium',
    uses: 'Functional parts, enclosures, parts needing sanding or smoothing',
  },
  {
    name: 'ASA',
    strength: 'High',
    heat: 'High',
    flexibility: 'Medium',
    uses: 'Outdoor parts, automotive pieces, UV-resistant fixtures',
  },
  {
    name: 'TPU Flexible',
    strength: 'Variable',
    heat: 'Medium',
    flexibility: 'Very High',
    uses: 'Gaskets, grips, bumpers, feet, flexible mounts',
  },
  {
    name: 'Nylon',
    strength: 'Very High',
    heat: 'High',
    flexibility: 'Medium-High',
    uses: 'Gears, hinges, clips, wear-resistant mechanical parts',
  },
  {
    name: 'Carbon Fiber Reinforced',
    strength: 'Very High',
    heat: 'High',
    flexibility: 'Low',
    uses: 'Rigid fixtures, drone and RC parts, engineering prototypes',
  },
]

const gallery = [
  ['Lightsabers', 'Precision hilt components with metallic finishing prep', 'from-blue-500 to-orange-400'],
  ['Helmets', 'Large-format cosplay shells with clean panel definition', 'from-cyan-400 to-blue-700'],
  ['Cosplay Armor', 'Segmented armor parts built for sizing and assembly', 'from-orange-300 to-red-500'],
  ['Mechanical Parts', 'Functional brackets, mounts, adapters, and tooling', 'from-slate-300 to-blue-500'],
  ['RC Components', 'Lightweight reinforced parts for repairs and upgrades', 'from-blue-400 to-emerald-400'],
  ['Miniatures', 'Detailed display pieces, terrain, and tabletop models', 'from-indigo-300 to-orange-300'],
  ['Custom Tools', 'Jigs, organizers, fixtures, and shop helpers', 'from-amber-300 to-blue-500'],
  ['Decorative Prints', 'Personalized gifts, home pieces, and display objects', 'from-sky-300 to-orange-500'],
]

const reasons = [
  { label: 'High Precision Printing', icon: Gauge },
  { label: 'Fast Turnaround', icon: Clock3 },
  { label: 'Premium Materials', icon: Gem },
  { label: 'Competitive Pricing', icon: CheckCircle2 },
  { label: 'Secure File Uploads', icon: ShieldCheck },
  { label: 'Nationwide Shipping', icon: Truck },
  { label: 'Local Pickup Available', icon: MapPin },
  { label: 'Friendly Customer Support', icon: Headphones },
]

const testimonials = [
  {
    name: 'Marcus Avery',
    project: 'Prototype enclosure',
    quote:
      'LayerForge helped refine my STEP file and delivered a clean PETG enclosure that fit the board on the first try.',
  },
  {
    name: 'Elena Voss',
    project: 'Cosplay helmet kit',
    quote:
      'The helmet parts arrived well packed, accurately scaled, and ready for sanding. The communication was excellent.',
  },
  {
    name: 'Priya Coleman',
    project: 'RC suspension parts',
    quote:
      'The carbon fiber reinforced parts were rigid, lightweight, and much cleaner than the quick print I made at home.',
  },
]

const faqs = [
  [
    'What is the typical turnaround time?',
    'Most small and medium jobs are quoted within 24 hours and printed in a few business days. Larger or finished projects depend on complexity, material, and queue size.',
  ],
  [
    'Which materials can I choose from?',
    'PLA, PETG, ABS, ASA, TPU, Nylon, and carbon fiber reinforced materials are available. Material recommendations are based on strength, heat, flexibility, and use case.',
  ],
  [
    'Do you ship?',
    'Yes. LayerForge 3D offers nationwide shipping, and local pickup is available for nearby customers.',
  ],
  [
    'What file types do you accept?',
    'STL, 3MF, OBJ, and STEP files are accepted. STEP is preferred when design adjustments or mechanical review may be needed.',
  ],
  [
    'What is the maximum print size?',
    'Maximum size depends on the chosen material and machine availability. Oversized projects can often be split into sections for assembly.',
  ],
  [
    'Can I request custom colors?',
    'Yes. Common colors are available, and special-order colors can be discussed during quoting.',
  ],
  [
    'Which payment methods are accepted?',
    'Payment options are confirmed during quoting and invoicing before production begins.',
  ],
]

const materialMultipliers: Record<string, number> = {
  PLA: 1,
  PETG: 1.18,
  ABS: 1.28,
  ASA: 1.34,
  TPU: 1.42,
  Nylon: 1.58,
  'Carbon Fiber': 1.82,
}

function LayerForgeHome() {
  const [activeImage, setActiveImage] = useState<(typeof gallery)[number] | null>(null)
  const [quoteFile, setQuoteFile] = useState<File | null>(null)
  const [quote, setQuote] = useState({
    material: 'PLA',
    color: 'Matte Black',
    layerHeight: '0.20',
    infill: 25,
    quantity: 1,
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const estimate = useMemo(() => {
    const sizeMb = quoteFile ? Math.max(0.8, quoteFile.size / 1_000_000) : 2.4
    const multiplier = materialMultipliers[quote.material] ?? 1
    const layerFactor = quote.layerHeight === '0.12' ? 1.55 : quote.layerHeight === '0.28' ? 0.82 : 1
    const infillFactor = 0.76 + quote.infill / 100
    const hours = Math.max(1.6, sizeMb * 2.1 * layerFactor * infillFactor) * quote.quantity
    const grams = Math.round(Math.max(28, sizeMb * 42 * infillFactor) * quote.quantity)
    const cost = Math.round((18 + hours * 5.8 + grams * 0.12) * multiplier)

    return {
      time: `${Math.floor(hours)}h ${Math.round((hours % 1) * 60)}m`,
      grams,
      cost,
    }
  }, [quote, quoteFile])

  const updateQuote = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setQuote((current) => ({
      ...current,
      [name]: name === 'infill' || name === 'quantity' ? Number(value) : value,
    }))
  }

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setFormStatus('idle')

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        body: data,
      })

      if (!response.ok) throw new Error('Form submission failed')
      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b10] text-slate-100">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#080b10]/78 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Main navigation">
          <a href="#home" className="flex items-center gap-3 font-semibold tracking-wide">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-300/30 bg-blue-400/12 text-blue-200 shadow-[0_0_28px_rgba(59,130,246,.25)]">
              <Layers3 size={21} />
            </span>
            <span>LayerForge 3D</span>
          </a>
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[.04] p-1 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <a href="#quote" className="rounded-full bg-orange-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-200">
            Free Quote
          </a>
        </nav>
      </header>

      <section id="home" className="relative isolate min-h-[92vh] px-5 pb-20 pt-32 lg:px-8 lg:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(34,117,255,.28),transparent_34%),radial-gradient(circle_at_75%_22%,rgba(255,132,43,.18),transparent_32%),linear-gradient(135deg,#080b10_0%,#101928_52%,#090c12_100%)]" />
        <div className="absolute inset-0 -z-10 opacity-[.13] [background-image:linear-gradient(rgba(255,255,255,.24)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.24)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.92fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-4 py-2 text-sm text-blue-100">
              <Cpu size={16} /> Custom prints for makers, engineers, builders, and businesses
            </div>
            <h1 className="font-['Aptos_Display',ui-sans-serif] text-5xl font-black leading-[.95] tracking-normal text-white sm:text-7xl lg:text-8xl">
              Bring Your Ideas to Life
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              High-quality custom 3D printing for prototypes, cosplay, lightsabers, replacement parts, engineering projects, and personalized creations.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-400 px-6 py-4 font-bold text-slate-950 shadow-[0_18px_44px_rgba(59,130,246,.26)] transition hover:-translate-y-1 hover:bg-blue-300">
                Get a Free Quote <ChevronRight size={18} />
              </a>
              <a href="#gallery" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-6 py-4 font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:border-orange-300/45 hover:bg-orange-300/10">
                Browse Our Work
              </a>
            </div>
          </div>
          <PrinterStage />
        </div>
      </section>

      <Section id="services" label="Services" title="Built for clean prints, usable parts, and ambitious builds">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, icon: Icon, description }) => (
            <article key={title} className="group rounded-[1.35rem] border border-white/10 bg-white/[.055] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-blue-300/35 hover:bg-white/[.08]">
              <Icon className="mb-6 text-orange-300 transition group-hover:scale-110 group-hover:text-blue-200" size={30} />
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-300">{description}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-200 hover:text-orange-200">
                Learn More <ChevronRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section id="materials" label="Materials" title="Choose the right filament for the job">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-7">
          {materials.map((material) => (
            <article key={material.name} className="rounded-[1.2rem] border border-white/10 bg-slate-950/55 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-orange-300/35 md:col-span-1 xl:col-span-1">
              <h3 className="text-lg font-black text-white">{material.name}</h3>
              <dl className="mt-5 space-y-3 text-sm">
                <Metric label="Strength" value={material.strength} />
                <Metric label="Heat" value={material.heat} />
                <Metric label="Flex" value={material.flexibility} />
              </dl>
              <p className="mt-5 text-sm leading-6 text-slate-300">{material.uses}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="gallery" label="Gallery" title="A portfolio surface for practical and cinematic prints">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((item, index) => (
            <button
              key={item[0]}
              type="button"
              onClick={() => setActiveImage(item)}
              className={`group min-h-64 overflow-hidden rounded-[1.35rem] border border-white/10 bg-gradient-to-br ${item[2]} p-[1px] text-left transition hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-blue-200 ${index === 1 || index === 6 ? 'lg:row-span-2' : ''}`}
            >
              <span className="relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-[1.25rem] bg-slate-950/62 p-5">
                <span className="absolute inset-6 rounded-full bg-white/20 blur-3xl transition group-hover:scale-125" />
                <span className="absolute inset-0 opacity-60 [background-image:linear-gradient(135deg,transparent_35%,rgba(255,255,255,.24)_36%,transparent_37%),linear-gradient(45deg,rgba(255,255,255,.16)_10%,transparent_11%)] [background-size:38px_38px]" />
                <Box className="relative mb-auto text-white/70 transition group-hover:rotate-12 group-hover:scale-110" size={46} />
                <strong className="relative text-2xl font-black text-white">{item[0]}</strong>
                <span className="relative mt-2 text-sm leading-6 text-slate-100/82">{item[1]}</span>
              </span>
            </button>
          ))}
        </div>
      </Section>

      <Section id="quote" label="Instant Quote" title="Upload a model and get a practical starting estimate">
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[1.5rem] border border-blue-300/20 bg-blue-300/[.07] p-6 backdrop-blur-xl">
            <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-[1.2rem] border border-dashed border-blue-200/35 bg-slate-950/50 p-8 text-center transition hover:border-orange-200/70 hover:bg-slate-900/70">
              <FileUp className="mb-5 text-blue-200" size={46} />
              <span className="text-xl font-black text-white">{quoteFile ? quoteFile.name : 'Upload STL, 3MF, OBJ, or STEP'}</span>
              <span className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
                Estimates adjust from file size, material, infill, layer height, and quantity. Final pricing is confirmed after review.
              </span>
              <input
                className="sr-only"
                type="file"
                accept=".stl,.3mf,.obj,.step,.stp"
                onChange={(event) => setQuoteFile(event.target.files?.[0] ?? null)}
              />
            </label>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[.055] p-6 backdrop-blur-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="Material" name="material" value={quote.material} onChange={updateQuote} options={Object.keys(materialMultipliers)} />
              <Select label="Color" name="color" value={quote.color} onChange={updateQuote} options={['Matte Black', 'Arctic White', 'Forge Orange', 'Signal Blue', 'Silver', 'Custom']} />
              <Select label="Layer Height" name="layerHeight" value={quote.layerHeight} onChange={updateQuote} options={['0.12', '0.20', '0.28']} />
              <label className="block">
                <span className="text-sm font-bold text-slate-200">Quantity</span>
                <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-blue-200" name="quantity" type="number" min="1" max="250" value={quote.quantity} onChange={updateQuote} />
              </label>
              <label className="block sm:col-span-2">
                <span className="flex justify-between text-sm font-bold text-slate-200">
                  <span>Infill</span>
                  <span>{quote.infill}%</span>
                </span>
                <input className="mt-3 w-full accent-orange-300" name="infill" type="range" min="10" max="100" step="5" value={quote.infill} onChange={updateQuote} />
              </label>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <Estimate label="Estimated Print Time" value={estimate.time} />
              <Estimate label="Material Usage" value={`${estimate.grams}g`} />
              <Estimate label="Estimated Cost" value={`$${estimate.cost}`} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="why" label="Why Choose LayerForge 3D" title="Production-minded service without the industrial minimums">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/58 p-5">
              <Icon className="shrink-0 text-blue-200" size={24} />
              <span className="font-bold text-white">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="testimonials" label="Testimonials" title="Customers use LayerForge for parts that need to look good and work">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((review) => (
            <article key={review.name} className="rounded-[1.35rem] border border-white/10 bg-white/[.055] p-6 backdrop-blur-xl">
              <div className="mb-5 flex gap-1 text-orange-300" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-200">"{review.quote}"</p>
              <div className="mt-6">
                <strong className="block text-white">{review.name}</strong>
                <span className="text-sm text-blue-200">{review.project}</span>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="faq" label="FAQ" title="Answers before you send the file">
        <div className="grid gap-3 lg:grid-cols-2">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-white/10 bg-slate-950/58 p-5 open:border-blue-300/35">
              <summary className="cursor-pointer list-none text-lg font-bold text-white marker:hidden">
                {question}
              </summary>
              <p className="mt-4 leading-7 text-slate-300">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="contact" label="Contact" title="Send the project details and files">
        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <aside className="rounded-[1.5rem] border border-orange-300/20 bg-orange-300/[.07] p-6 backdrop-blur-xl">
            <h3 className="text-2xl font-black text-white">LayerForge 3D</h3>
            <div className="mt-6 space-y-5 text-slate-200">
              <a href="mailto:DanielBrown2667@gmail.com" className="flex items-center gap-3 hover:text-blue-200">
                <PackageCheck className="text-orange-300" size={22} /> DanielBrown2667@gmail.com
              </a>
              <a href="tel:+17577092231" className="flex items-center gap-3 hover:text-blue-200">
                <Phone className="text-orange-300" size={22} /> (757) 709-2231
              </a>
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/45 p-5">
              <h4 className="font-bold text-white">Business Hours</h4>
              <p className="mt-3 text-slate-300">Monday-Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-slate-300">Saturday: 10:00 AM - 4:00 PM</p>
              <p className="text-slate-300">Sunday: Closed</p>
            </div>
          </aside>
          <form name="quote-request" method="POST" data-netlify="true" netlify-honeypot="bot-field" encType="multipart/form-data" onSubmit={submitContact} className="rounded-[1.5rem] border border-white/10 bg-white/[.055] p-6 backdrop-blur-xl">
            <input type="hidden" name="form-name" value="quote-request" />
            <p className="hidden">
              <label>Do not fill this out: <input name="bot-field" /></label>
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <label className="block">
                <span className="text-sm font-bold text-slate-200">File Upload</span>
                <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition file:mr-3 file:rounded-full file:border-0 file:bg-blue-300 file:px-3 file:py-2 file:font-bold file:text-slate-950 focus:border-blue-200" name="project-file" type="file" accept=".stl,.3mf,.obj,.step,.stp" />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-bold text-slate-200">Project Description</span>
                <textarea className="mt-2 min-h-36 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-blue-200" name="project-description" required />
              </label>
            </div>
            <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-400 px-6 py-4 font-black text-slate-950 transition hover:bg-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-200 sm:w-auto" type="submit">
              Submit Quote Request <ChevronRight size={18} />
            </button>
            {formStatus === 'success' && <p className="mt-4 text-sm font-bold text-blue-200">Quote request submitted. LayerForge 3D will follow up by email or phone.</p>}
            {formStatus === 'error' && <p className="mt-4 text-sm font-bold text-orange-200">The form did not submit. Please email or call with your project details.</p>}
          </form>
        </div>
      </Section>

      <footer className="border-t border-white/10 px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <strong className="text-white">LayerForge 3D</strong>
            <p className="mt-2 text-sm text-slate-400">© 2026 LayerForge 3D. All Rights Reserved.</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-300">
            {[...navItems, 'Privacy Policy', 'Terms of Service'].map((item) => (
              <a key={item} href={item.includes('Policy') || item.includes('Terms') ? '#contact' : `#${item.toLowerCase()}`} className="hover:text-blue-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {activeImage && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/85 p-5 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={`${activeImage[0]} preview`}>
          <button type="button" className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/10 p-3 text-white hover:bg-white/20" onClick={() => setActiveImage(null)} aria-label="Close preview">
            <X size={22} />
          </button>
          <div className={`w-full max-w-3xl rounded-[1.6rem] bg-gradient-to-br ${activeImage[2]} p-[1px]`}>
            <div className="rounded-[1.5rem] bg-slate-950/88 p-8">
              <div className="grid min-h-80 place-items-center rounded-[1.2rem] bg-white/[.06]">
                <Box size={94} className="text-white/80" />
              </div>
              <h3 className="mt-6 text-3xl font-black text-white">{activeImage[0]}</h3>
              <p className="mt-2 text-slate-300">{activeImage[1]}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

function PrinterStage() {
  return (
    <div className="relative mx-auto h-[430px] w-full max-w-xl lg:h-[560px]" aria-hidden="true">
      <div className="printer-orbit absolute inset-0 rounded-full border border-blue-200/10 bg-blue-300/[.03]" />
      <div className="printer-model absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 sm:h-96 sm:w-96">
        <div className="printer-frame absolute inset-x-8 top-6 h-64 rounded-[2rem] border-[12px] border-blue-200/25 shadow-[0_0_60px_rgba(59,130,246,.22)]" />
        <div className="printer-gantry absolute left-16 right-16 top-28 h-4 rounded-full bg-blue-200/70 shadow-[0_0_26px_rgba(147,197,253,.4)]" />
        <div className="printer-head absolute left-[42%] top-20 h-20 w-16 rounded-xl border border-orange-200/50 bg-orange-300/80 shadow-[0_0_42px_rgba(251,146,60,.45)]" />
        <div className="printer-bed absolute bottom-16 left-10 right-10 h-14 skew-x-[-14deg] rounded-xl border border-white/20 bg-slate-300/20" />
        <div className="printed-part absolute bottom-[7.3rem] left-[39%] h-20 w-24 rounded-t-[2rem] border border-blue-100/30 bg-blue-300/40 shadow-[0_0_34px_rgba(96,165,250,.26)]" />
        <div className="printer-base absolute bottom-8 left-4 right-4 h-16 rounded-2xl border border-white/15 bg-white/10 backdrop-blur" />
      </div>
    </div>
  )
}

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[.28em] text-orange-300">{label}</p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-5xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-white/10 pb-2">
      <dt className="text-slate-400">{label}</dt>
      <dd className="font-bold text-blue-100">{value}</dd>
    </div>
  )
}

function Estimate({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
      <p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-black text-white">{value}</p>
    </div>
  )
}

function Select({ label, name, value, options, onChange }: { label: string; name: string; value: string; options: string[]; onChange: (event: ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-200">{label}</span>
      <select className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-blue-200" name={name} value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

function Field({ label, name, type = 'text', required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-200">{label}</span>
      <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-blue-200" name={name} type={type} required={required} />
    </label>
  )
}
