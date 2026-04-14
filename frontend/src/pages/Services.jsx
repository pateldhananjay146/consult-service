import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code, Cloud, ChartLineUp, DeviceMobile, Lightning, ShieldCheck,
  ArrowUpRight, CheckCircle,
} from "@phosphor-icons/react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

const SERVICES = [
  {
    icon: Code,
    title: "Custom Software Development",
    tagline: "Purpose-built applications for complex business problems",
    desc: "We design, architect, and build bespoke software systems from the ground up. From monolithic enterprise platforms to microservices architectures, we deliver production-grade code that meets rigorous quality and security standards.",
    capabilities: [
      "Full-stack application development (React, Angular, Node.js, Python, Go)",
      "Microservices and API design",
      "Legacy system modernization",
      "Third-party system integration",
      "Quality assurance and automated testing",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions & Migration",
    tagline: "Accelerate your cloud journey with confidence",
    desc: "We help organizations plan, execute, and optimize their cloud strategy across AWS, Azure, and Google Cloud Platform. Whether you're migrating from on-premise or optimizing an existing cloud footprint, we ensure zero-downtime transitions and cost efficiency.",
    capabilities: [
      "Cloud readiness assessment and roadmapping",
      "Lift-and-shift and re-architecture migrations",
      "Multi-cloud and hybrid cloud strategies",
      "Cost optimization and FinOps",
      "Cloud security and compliance (SOC 2, HIPAA, GDPR)",
    ],
  },
  {
    icon: ChartLineUp,
    title: "Data Analytics & AI",
    tagline: "Turn data into your competitive advantage",
    desc: "We build end-to-end data pipelines, analytics platforms, and machine learning models that help organizations make better decisions faster. From real-time dashboards to predictive models, we make your data work for you.",
    capabilities: [
      "Data warehouse and lakehouse architecture",
      "ETL/ELT pipeline development",
      "Business intelligence dashboards (Tableau, Power BI, custom)",
      "Machine learning model development and deployment",
      "Natural language processing and computer vision",
    ],
  },
  {
    icon: DeviceMobile,
    title: "Web & Mobile Development",
    tagline: "Digital products people actually want to use",
    desc: "We create high-performance, accessible web and mobile applications that delight users and drive business metrics. Our product teams combine UX research, visual design, and engineering to ship products that stand out in crowded markets.",
    capabilities: [
      "Progressive web applications (PWA)",
      "Native iOS and Android development",
      "Cross-platform development (React Native, Flutter)",
      "UX research and interface design",
      "Performance optimization and accessibility auditing",
    ],
  },
  {
    icon: Lightning,
    title: "DevOps & Infrastructure",
    tagline: "Ship faster, break less, recover instantly",
    desc: "We implement DevOps practices and infrastructure automation that reduce deployment friction, improve reliability, and accelerate your release cadence. From CI/CD pipelines to Kubernetes orchestration, we build the platform your engineering team deserves.",
    capabilities: [
      "CI/CD pipeline design and implementation",
      "Infrastructure as Code (Terraform, Pulumi, CloudFormation)",
      "Container orchestration (Kubernetes, ECS)",
      "Monitoring, alerting, and observability (Datadog, Grafana)",
      "Site reliability engineering (SRE) practices",
    ],
  },
  {
    icon: ShieldCheck,
    title: "IT Strategy & Consulting",
    tagline: "Technology decisions that compound over time",
    desc: "We provide executive-level technology consulting that aligns your IT investments with long-term business objectives. Our strategists help you evaluate build-vs-buy decisions, select technology stacks, and design organizational structures that support sustainable growth.",
    capabilities: [
      "Technology roadmap and architecture review",
      "Build vs. buy analysis",
      "Vendor evaluation and selection",
      "Technology due diligence (for M&A)",
      "Engineering team structure and process optimization",
    ],
  },
];

export default function Services() {
  return (
    <div data-testid="services-page" className="pt-16">
      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6"
        >
          Our Services
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-black tracking-tighter uppercase leading-none mb-8 max-w-4xl"
        >
          Full-spectrum software consulting
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl"
        >
          From strategy to deployment and beyond. We cover every stage of the software
          lifecycle so you can focus on running your business.
        </motion.p>
      </section>

      {/* Services Detail */}
      <section data-testid="services-list">
        {SERVICES.map((svc, i) => {
          const Icon = svc.icon;
          return (
            <motion.div
              key={svc.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="border-b border-zinc-200"
              data-testid={`service-detail-${i}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 px-6 md:px-12 lg:px-24 py-16 md:py-24 gap-12">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Icon size={28} weight="bold" className="text-[#002FA7]" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                    {svc.title}
                  </h2>
                  <p className="text-lg text-[#002FA7] font-medium mb-4">{svc.tagline}</p>
                  <p className="text-zinc-600 leading-relaxed">{svc.desc}</p>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">
                    Key capabilities
                  </p>
                  <ul className="space-y-3">
                    {svc.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-3">
                        <CheckCircle size={18} weight="bold" className="text-[#002FA7] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-zinc-700 leading-relaxed">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Process */}
      <section className="bg-zinc-50 py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200" data-testid="process-section">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">How we work</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            A proven engagement process
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border-t border-l border-zinc-300">
          {[
            { step: "01", title: "Discovery", desc: "We deep-dive into your business, technology, and goals through stakeholder interviews and technical audits." },
            { step: "02", title: "Strategy", desc: "We define the architecture, technology stack, timeline, and success metrics for your engagement." },
            { step: "03", title: "Execution", desc: "Agile sprints with continuous delivery. You see working software every two weeks." },
            { step: "04", title: "Support", desc: "Post-launch monitoring, optimization, and knowledge transfer to your internal teams." },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="p-8 md:p-10 border-r border-b border-zinc-300"
              data-testid={`process-step-${item.step}`}
            >
              <span className="text-4xl font-black tracking-tighter text-zinc-300">{item.step}</span>
              <h3 className="text-lg font-bold tracking-tight mt-4 mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="services-cta">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Get started</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
            Not sure which service fits?
          </h2>
          <p className="text-zinc-600 leading-relaxed mb-8">
            Book a free 30-minute consultation. We'll assess your needs and recommend
            the right engagement model — no strings attached.
          </p>
          <Link
            to="/contact"
            data-testid="services-contact-cta"
            className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7] transition-colors"
          >
            Book a consultation <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
