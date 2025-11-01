import { FormEvent } from "react";
import heroPrimary from "./assets/inv-hero.jpg";
import heroSecondary from "./assets/inv-hero-2.jpg";
import packedFoodImage from "./assets/inv3.jpg";
import cannedFoodImage from "./assets/inv4.jpg";
import citrusImage from "./assets/c-c.jpg";
import seedsImage from "./assets/c-seds.jpg";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const PRODUCTS = [
  {
    title: "Packed Food",
    description:
      "Curated assortment of packaged staples and specialty foods ready for global distribution.",
    image: packedFoodImage,
    alt: "Packed food assortment prepared for international shipping",
  },
  {
    title: "Canned Food",
    description:
      "Premium canned vegetables, fruits, and proteins tailored to diverse international markets.",
    image: cannedFoodImage,
    alt: "Selection of canned food products with quality labeling",
  },
  {
    title: "Citrus",
    description:
      "Seasonal citrus sourced from trusted growers, handled with precision for maximum freshness.",
    image: citrusImage,
    alt: "Fresh citrus fruits packed for export",
  },
  {
    title: "Seeds",
    description:
      "High-quality seeds selected for yield, resilience, and alignment with global food standards.",
    image: seedsImage,
    alt: "Premium seed varieties ready for agricultural partners",
  },
];

const FEATURES = [
  {
    title: "Efficient & Committed",
    description:
      "We ensure on-time deliveries and cultivate long-term trust with every shipment.",
  },
  {
    title: "Quality Assurance",
    description:
      "Every product meets rigorous international food safety and quality benchmarks.",
  },
  {
    title: "Global Reach",
    description:
      "A dependable network that connects key markets across the Middle East, Europe, and Africa.",
  },
  {
    title: "Sustainable Vision",
    description:
      "Partnering with growers and processors that share our commitment to a greener food future.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Nile Valley Trade consistently delivers premium produce on schedule, strengthening our retail offering.",
    author: "Retail Buyer, Europe",
  },
  {
    quote:
      "Their expertise in compliance and logistics makes international sourcing seamless for our team.",
    author: "Food Service Director, GCC",
  },
  {
    quote:
      "A trusted partner who understands quality expectations and adapts to market demand quickly.",
    author: "Import Manager, North Africa",
  },
];

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-900 p-1">
              <img src="https://public.youware.com/image/634224a6-e3bb-487a-88a1-98cc5ba251fe/qtfq0htndo.svg" alt="Nile Valley Trade" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <p className="text-base font-semibold text-slate-900">Nile Valley Trade</p>
              <p className="text-sm text-slate-500">Quality Driven to Your Door</p>
            </div>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 transition-colors hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full border border-slate-900 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white"
          >
            Contact Us
          </a>
        </div>
      </header>

      <main>
        <section
          id="hero"
          className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mb-6 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                International Food Trading Experts
              </p>
              <h1 className="mb-6 text-4xl font-semibold text-slate-900 sm:text-5xl lg:text-6xl">
                Delivering Quality Food from Nature to the World.
              </h1>
              <p className="mb-10 max-w-xl text-lg text-slate-600">
                Experience freshness, efficiency, and trust in every shipment. Nile Valley Trade connects top-tier growers and producers with global markets through seamless logistics and uncompromising standards.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Explore Products
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-yellow-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-400/90"
                >
                  Contact Us
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-yellow-300/40 blur-3xl" />
              <div className="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-blue-300/30 blur-3xl" />
              <div className="relative space-y-6">
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
                  <img
                    src={heroPrimary}
                    alt="Nile Valley Trade team overseeing quality assurance"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur">
                  <div className="flex items-center gap-4">
                    <img
                      src={heroSecondary}
                      alt="Fresh produce in cold storage ready for export"
                      className="h-20 w-28 rounded-xl object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Global Supply Partners
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Trusted relationships across 25+ countries with compliance-first logistics.
                      </p>
                    </div>
                  </div>
                  <dl className="grid grid-cols-2 gap-4 text-sm text-slate-600">
                    <div className="rounded-xl border border-slate-200 p-4">
                      <dt className="text-xs uppercase tracking-wide text-slate-400">
                        On-time fulfillment
                      </dt>
                      <dd className="mt-2 text-2xl font-semibold text-slate-900">98%</dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4">
                      <dt className="text-xs uppercase tracking-wide text-slate-400">
                        Quality audits
                      </dt>
                      <dd className="mt-2 text-2xl font-semibold text-slate-900">100%</dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4">
                      <dt className="text-xs uppercase tracking-wide text-slate-400">
                        Markets served
                      </dt>
                      <dd className="mt-2 text-2xl font-semibold text-slate-900">30+</dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4">
                      <dt className="text-xs uppercase tracking-wide text-slate-400">
                        Export licenses
                      </dt>
                      <dd className="mt-2 text-2xl font-semibold text-slate-900">Fully compliant</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-slate-100 bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                About Nile Valley Trade
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Global food trading with excellence at every step.
              </h2>
              <p className="mt-6 text-lg text-slate-600">
                Nile Valley Trade is a trusted international partner specializing in sourcing, packing, and delivering premium agricultural and food products. We align with growers, processors, and distributors who share our commitment to excellence, efficiency, and sustainability.
              </p>
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <h3 className="text-lg font-semibold text-slate-900">Our Expertise</h3>
                <p className="mt-2 text-sm text-slate-600">
                  From citrus groves to packaged goods, we oversee the entire value chain—vetting suppliers, managing compliance, and coordinating logistics to deliver consistent quality.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">Our Commitment</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Sustainability underpins our operations. We prioritize environmentally responsible sourcing and transparent collaboration with partners worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="border-t border-slate-100 bg-slate-50/60">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Products & Services
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Diverse food categories tailored to global demand.
              </h2>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {PRODUCTS.map((product) => (
                <article
                  key={product.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0" />
                    <div className="absolute left-6 bottom-6 text-white">
                      <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                        {product.title}
                      </p>
                      <h3 className="text-2xl font-semibold">{product.title}</h3>
                    </div>
                  </div>
                  <div className="relative z-10 space-y-4 p-8 text-sm text-slate-600">
                    <p>{product.description}</p>
                    <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
                      <span>Explore sourcing details</span>
                      <span aria-hidden className="text-lg">→</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why-us" className="border-t border-slate-100 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Why Choose Us
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Built on reliability, powered by partnerships.
              </h2>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-8"
                >
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 text-sm text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-slate-100 bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Let’s discuss your sourcing and distribution needs.
              </h2>
              <p className="mt-6 text-lg text-slate-600">
                Share your requirements and our team will tailor a solution that aligns with your supply chain goals and quality expectations.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-600">
                <p>
                  <strong className="text-slate-900">Email:</strong> info@nilevalleytrade.com
                </p>
                <p>
                  <strong className="text-slate-900">WhatsApp:</strong> +971552029146
                </p>
                <p>
                  <strong className="text-slate-900">Office:</strong> Dubai, United Arab Emirates
                </p>
              </div>
              <div className="mt-10 h-56 overflow-hidden rounded-2xl border border-slate-200">
                <img
                  src={heroSecondary}
                  alt="Dubai office representative for Nile Valley Trade"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <form
              className="rounded-3xl border border-slate-200 bg-slate-50/60 p-10 shadow-sm"
              onSubmit={handleSubmit}
            >
              <div className="space-y-6">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-semibold text-slate-700">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-sm font-semibold text-slate-700">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-sm font-semibold text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                    placeholder="Tell us how we can help"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Send Message
                </button>
                <p className="text-xs text-slate-500">
                  We respond within one business day. By submitting this form, you agree to our communication policy.
                </p>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">Nile Valley Trade</p>
            <p className="mt-2 text-sm text-slate-400">
              Delivering quality food from nature to the world with integrity and precision.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-slate-400">
            <a href="#hero" className="transition hover:text-white">
              Back to top
            </a>
            <a href="#products" className="transition hover:text-white">
              Explore products
            </a>
            <a href="mailto:info@nilevalleytrade.com" className="transition hover:text-white">
              info@nilevalleytrade.com
            </a>
            <a href="https://wa.me/971552029146" className="transition hover:text-white">
              WhatsApp +971552029146
            </a>
          </div>
        </div>
        <div className="border-t border-slate-800 bg-slate-950/80">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-2 px-6 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Nile Valley Trade. All rights reserved.</p>
            <p>Crafted for global partnerships with sustainability in mind.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
