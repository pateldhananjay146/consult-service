import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Code, Cloud, ChartLineUp, DeviceMobile, Lightning, ShieldCheck } from "@phosphor-icons/react";

const STATS = [
  { value: "150+", label: "Projects Delivered" },
  { value: "40+", label: "Enterprise Clients" },
  { value: "98%", label: "Client Retention" },
  { value: "9", label: "Years in Business" },
];

const SERVICES_PREVIEW = [
  { icon: Code, title: "Custom Software", desc: "Bespoke applications built for your exact business requirements." },
  { icon: Cloud, title: "Cloud Solutions", desc: "Migration, optimization, and management across AWS, Azure, and GCP." },
  { icon: ChartLineUp, title: "Data & AI", desc: "Transform raw data into actionable intelligence with ML pipelines." },
  { icon: DeviceMobile, title: "Web & Mobile", desc: "Performant, accessible digital products across all platforms." },
  { icon: Lightning, title: "DevOps", desc: "CI/CD, infrastructure as code, and automated deployment workflows." },
  { icon: ShieldCheck, title: "IT Strategy", desc: "Technology roadmaps aligned with long-term business goals." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <div data-testid="home-page" className="pt-16">
      {/* Hero */}
      <section data-testid="hero-section" className="relative min-h-[90vh] flex items-center border-b border-zinc-200">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 px-6 md:px-12 lg:px-24 py-24 md:py-32 w-full">
          <div className="md:col-span-7 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6"
            >
              Software Consultancy &mdash; Est. 2015
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-none mb-8"
            >
              We engineer<br />
              <span className="text-[#002FA7]">software</span> that<br />
              scales business
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-lg mb-10"
            >
              Axiom is an enterprise software consultancy that partners with
              ambitious organizations to design, build, and scale technology
              solutions that deliver measurable results.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                data-testid="hero-cta-primary"
                className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7] transition-colors"
              >
                Start a project <ArrowUpRight size={16} weight="bold" />
              </Link>
              <Link
                to="/portfolio"
                data-testid="hero-cta-secondary"
                className="inline-flex items-center gap-2 border-2 border-[#0A0A0A] text-[#0A0A0A] px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                View work
              </Link>
            </motion.div>
          </div>
          <div className="md:col-span-5 flex items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-full aspect-square relative overflow-hidden"
            >
              <img
                src="https://static.prod-images.emergentagent.com/jobs/f388c2a3-e64d-41fa-abd4-0bd4cd780a7e/images/cbd635961c55faf0cad6400c72eebf6a003e0ce0985d26a4faa087a6f98a15c6.png"
                alt="Abstract 3D geometric shapes"
                className="w-full h-full object-cover"
                data-testid="hero-image"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-zinc-200" data-testid="stats-section">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 md:p-12 border-r border-b border-zinc-200 last:border-r-0"
            >
              <p className="text-4xl sm:text-5xl font-black tracking-tighter">{stat.value}</p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="services-preview">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">What we do</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            End-to-end software<br />consulting services
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
          {SERVICES_PREVIEW.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 md:p-12 border-r border-b border-zinc-200 group hover:bg-zinc-50 transition-colors"
                data-testid={`service-card-${svc.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <Icon size={32} weight="bold" className="text-[#002FA7] mb-6" />
                <h3 className="text-xl font-bold tracking-tight mb-3">{svc.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{svc.desc}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-12">
          <Link
            to="/services"
            data-testid="services-cta"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#002FA7] hover:text-[#0A0A0A] transition-colors"
          >
            Explore all services <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </section>

      {/* Clients Band */}
      <section className="bg-zinc-950 text-white py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="clients-section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Trusted by</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Industry leaders choose<br />Axiom for critical systems
            </h2>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-zinc-400 leading-relaxed mb-8">
              From Series A startups to Fortune 500 enterprises, we've partnered with
              organizations across fintech, healthcare, logistics, and SaaS to deliver
              mission-critical software that drives growth and operational excellence.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {["Fintech", "Healthcare", "Logistics", "SaaS", "E-Commerce", "Education"].map((ind) => (
                <div key={ind} className="border border-zinc-800 p-4 text-center">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">{ind}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200" data-testid="cta-section">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Let's collaborate</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
            Have a project in mind?
          </h2>
          <p className="text-zinc-600 leading-relaxed mb-8">
            Whether you need a full product build, a technical audit, or strategic consulting,
            our team is ready to help you move faster with confidence.
          </p>
          <Link
            to="/contact"
            data-testid="bottom-cta-button"
            className="inline-flex items-center gap-2 bg-[#002FA7] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7]/90 transition-colors"
          >
            Schedule a consultation <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
