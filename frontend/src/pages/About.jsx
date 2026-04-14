import { motion } from "framer-motion";
import { Target, Eye, Handshake, Lightbulb } from "@phosphor-icons/react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

const VALUES = [
  { icon: Target, title: "Precision", desc: "Every line of code is intentional. We obsess over quality, performance, and maintainability because the details compound into outcomes." },
  { icon: Eye, title: "Transparency", desc: "No black boxes. We share our process, progress, and roadblocks openly so you always know where your project stands." },
  { icon: Handshake, title: "Partnership", desc: "We don't build for you — we build with you. Deep collaboration produces better software and stronger organizations." },
  { icon: Lightbulb, title: "Innovation", desc: "We stay at the frontier of technology so our clients don't have to. Continuous learning drives every engagement." },
];

const TIMELINE = [
  { year: "2015", event: "Founded in San Francisco by Mira Okonkwo and James Hartley with a focus on fintech custom software." },
  { year: "2017", event: "Expanded into cloud consulting, helping 12 enterprise clients migrate to AWS and Azure." },
  { year: "2019", event: "Launched the Data & AI practice. Opened the London office to serve European markets." },
  { year: "2021", event: "Crossed 100 projects delivered. Recognized by Clutch as a Top B2B Company." },
  { year: "2023", event: "Expanded DevOps and platform engineering services. Team grew to 85+ professionals." },
  { year: "2024", event: "Opened Singapore office. Launched Axiom Labs — our internal R&D initiative." },
];

export default function About() {
  return (
    <div data-testid="about-page" className="pt-16">
      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6"
        >
          About Axiom
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-black tracking-tighter uppercase leading-none mb-8 max-w-4xl"
        >
          Built on the belief that great software changes everything
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl"
        >
          Axiom was founded in 2015 with a clear thesis: organizations deserve technology
          partners who care as deeply about their business outcomes as they do about
          engineering excellence. Nine years later, that belief drives everything we do.
        </motion.p>
      </section>

      {/* Image + Story */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-zinc-200">
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkaXZlcnNlJTIwdGVhbSUyMG9mZmljZXxlbnwwfHx8fDE3NzYxODAwNTJ8MA&ixlib=rb-4.1.0&q=85"
            alt="Axiom team collaborating"
            className="w-full h-full object-cover"
            data-testid="about-hero-image"
          />
        </div>
        <div className="p-8 md:p-16 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Our story</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
            From two founders to a global consultancy
          </h2>
          <div className="space-y-4 text-zinc-600 leading-relaxed">
            <p>
              Mira Okonkwo and James Hartley met while solving an impossible integration
              problem at a Fortune 500 bank. They realized that most consultancies optimized
              for billable hours, not outcomes. Axiom was born to fix that.
            </p>
            <p>
              Starting with a team of five in a coworking space in SoMa, Axiom earned its
              reputation by shipping production-grade software ahead of schedule — and making
              sure it actually worked in the real world, not just in demos.
            </p>
            <p>
              Today, Axiom employs 85+ engineers, architects, and strategists across San
              Francisco, London, and Singapore. We've delivered 150+ projects for clients
              ranging from Y Combinator startups to multinational enterprises.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200" data-testid="values-section">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Core values</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Principles that guide<br />every engagement
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-zinc-200">
          {VALUES.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 border-r border-b border-zinc-200"
                data-testid={`value-${val.title.toLowerCase()}`}
              >
                <Icon size={28} weight="bold" className="text-[#002FA7] mb-4" />
                <h3 className="text-lg font-bold tracking-tight mb-2">{val.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{val.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-zinc-50 border-b border-zinc-200" data-testid="timeline-section">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Milestones</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Our journey so far
          </h2>
        </div>
        <div className="space-y-0">
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.year}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="grid grid-cols-12 border-t border-zinc-300 py-8"
            >
              <div className="col-span-3 md:col-span-2">
                <span className="text-2xl md:text-3xl font-black tracking-tighter">{item.year}</span>
              </div>
              <div className="col-span-9 md:col-span-10">
                <p className="text-zinc-600 leading-relaxed">{item.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="bg-zinc-950 text-white py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="mission-section">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">Our mission</p>
          <blockquote className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
            "To empower organizations with software that is not just functional,
            but fundamentally better — faster to build, easier to maintain, and designed
            to evolve with the business it serves."
          </blockquote>
          <p className="text-zinc-500 mt-6 font-mono text-sm">
            — Mira Okonkwo, Co-founder & CEO
          </p>
        </div>
      </section>
    </div>
  );
}
