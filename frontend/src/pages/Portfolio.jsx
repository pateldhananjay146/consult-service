import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" },
  }),
};

const PROJECTS = [
  {
    title: "NovaPay — Real-Time Payment Processing Platform",
    client: "NovaPay (Series B Fintech)",
    industry: "Fintech",
    year: "2023",
    image: "https://images.unsplash.com/photo-1720135885007-454165745e21?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwcGF5bWVudCUyMGRhc2hib2FyZCUyMGRhcmslMjBVSXxlbnwwfHx8fDE3NzYxODA3Mzh8MA&ixlib=rb-4.1.0&q=85",
    challenge: "NovaPay needed to rebuild their monolithic payment engine to handle 10x transaction volume after securing Series B funding. The existing system had a 2-second average latency and couldn't support real-time fraud detection.",
    solution: "We re-architected the platform into event-driven microservices using Go and Kafka, deployed on Kubernetes. We implemented a real-time fraud scoring engine using ML models trained on 3 years of transaction data.",
    results: ["Latency reduced from 2s to 85ms", "99.99% uptime over 12 months", "Fraud detection accuracy improved by 340%", "$2.1M annual infrastructure cost savings"],
    services: ["Custom Software Development", "Cloud Solutions", "Data & AI"],
  },
  {
    title: "MediSync — Healthcare Data Interoperability Hub",
    client: "MediSync Health Systems",
    industry: "Healthcare",
    year: "2023",
    image: "https://images.unsplash.com/photo-1686061592689-312bbfb5c055?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwzfHxkYXNoYm9hcmQlMjB1aSUyMG1vZGVybnxlbnwwfHx8fDE3NzYxODAwNTJ8MA&ixlib=rb-4.1.0&q=85",
    challenge: "MediSync operated 14 hospitals with 7 different EHR systems that couldn't communicate. Patient data was siloed, causing delays in care coordination and compliance risks with new federal interoperability mandates.",
    solution: "We built a FHIR-compliant interoperability hub using Node.js and PostgreSQL, with HL7 and FHIR adapters for each EHR system. The platform includes role-based access control and full audit logging for HIPAA compliance.",
    results: ["14 hospital systems unified in 8 months", "Patient data retrieval time: 12 min → 3 sec", "Full HIPAA and 21st Century Cures Act compliance", "30% reduction in duplicate diagnostic tests"],
    services: ["Custom Software Development", "IT Strategy"],
  },
  {
    title: "TrackFleet — Global Logistics Intelligence Platform",
    client: "Meridian Logistics Group",
    industry: "Logistics",
    year: "2022",
    image: "https://static.prod-images.emergentagent.com/jobs/f388c2a3-e64d-41fa-abd4-0bd4cd780a7e/images/ab473bc3bace2d69e2d71ae831a62e01915416b0846d49249e0247f0486217aa.png",
    challenge: "Meridian managed a fleet of 3,200 vehicles across 11 countries using spreadsheets and legacy GPS tools. They had no real-time visibility into fleet performance and were losing 15% of revenue to inefficient routing.",
    solution: "We developed a real-time fleet intelligence platform with React dashboards, Python-based route optimization algorithms, and IoT integrations for live vehicle telemetry. The system processes 50M+ data points daily.",
    results: ["Real-time tracking for 3,200+ vehicles", "Route optimization reduced fuel costs by 22%", "Delivery on-time rate improved from 78% to 96%", "ROI achieved within 5 months of launch"],
    services: ["Web & Mobile Development", "Data & AI", "Cloud Solutions"],
  },
  {
    title: "ScaleOps — SaaS Platform Engineering Overhaul",
    client: "ScaleOps (YC W21)",
    industry: "SaaS",
    year: "2024",
    image: "https://images.unsplash.com/photo-1758691737158-18ffa31c0a46?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBkaXZlcnNlJTIwdGVhbSUyMG9mZmljZXxlbnwwfHx8fDE3NzYxODAwNTJ8MA&ixlib=rb-4.1.0&q=85",
    challenge: "ScaleOps' CI/CD pipeline took 45 minutes per deploy, their staging environment was constantly broken, and their team was spending 40% of engineering time on operational toil instead of product development.",
    solution: "We implemented a complete DevOps transformation: GitOps workflows with ArgoCD, Kubernetes-based preview environments for every PR, comprehensive monitoring with Datadog, and automated rollback capabilities.",
    results: ["Deploy time: 45 min → 6 min", "Staging environment availability: 60% → 99.5%", "Engineering toil reduced by 65%", "Release frequency: weekly → multiple daily deploys"],
    services: ["DevOps & Infrastructure", "IT Strategy"],
  },
];

export default function Portfolio() {
  return (
    <div data-testid="portfolio-page" className="pt-16">
      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6"
        >
          Case Studies
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-black tracking-tighter uppercase leading-none mb-8 max-w-4xl"
        >
          Work that speaks for itself
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl"
        >
          Selected projects that demonstrate our approach to solving complex
          business challenges through technology. Real clients, real outcomes.
        </motion.p>
      </section>

      {/* Projects */}
      {PROJECTS.map((project, i) => (
        <motion.section
          key={project.title}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-b border-zinc-200"
          data-testid={`project-${i}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="overflow-hidden aspect-video lg:aspect-auto">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-12 lg:p-16">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">{project.industry}</span>
                <span className="w-1 h-1 bg-zinc-400 rounded-full"></span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">{project.year}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight mb-2">
                {project.title}
              </h2>
              <p className="text-sm text-zinc-500 mb-6">{project.client}</p>

              <div className="space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">Challenge</p>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.challenge}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">Solution</p>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.solution}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">Results</p>
                  <ul className="space-y-1">
                    {project.results.map((r) => (
                      <li key={r} className="text-sm text-zinc-700 font-medium flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#002FA7] flex-shrink-0"></span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.services.map((s) => (
                    <span key={s} className="text-xs font-mono uppercase tracking-wider text-zinc-500 border border-zinc-300 px-3 py-1">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      {/* CTA */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="portfolio-cta">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Your project next</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
            Let's build something worth showcasing
          </h2>
          <p className="text-zinc-600 leading-relaxed mb-8">
            These case studies represent a fraction of our work. Tell us about your challenge
            and we'll show you how we'd approach it.
          </p>
          <Link
            to="/contact"
            data-testid="portfolio-contact-cta"
            className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7] transition-colors"
          >
            Discuss your project <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
