import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, LinkedinLogo } from "@phosphor-icons/react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

const LEADERSHIP = [
  {
    name: "Mira Okonkwo",
    role: "Co-founder & CEO",
    bio: "Former VP of Engineering at Goldman Sachs. 18 years in financial technology. Mira leads Axiom's strategic direction and client partnerships, with a focus on building long-term relationships that go beyond individual projects.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "James Hartley",
    role: "Co-founder & CTO",
    bio: "Ex-Principal Engineer at Stripe. Author of 'Distributed Systems at Scale.' James oversees all technical architecture decisions and leads Axiom Labs, the company's internal R&D initiative focused on emerging technologies.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Dr. Priya Sharma",
    role: "VP of Engineering",
    bio: "PhD in Computer Science from MIT. Former tech lead at Google Cloud. Priya manages our engineering teams and ensures delivery excellence across all client engagements. She introduced our peer review and pair programming culture.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Marcus Chen",
    role: "Head of Cloud & Infrastructure",
    bio: "AWS Hero and 3x certified solutions architect. Previously built the cloud platform team at Datadog. Marcus leads our cloud practice, specializing in large-scale migrations and Kubernetes orchestration.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Elena Vasquez",
    role: "Head of Data & AI",
    bio: "Former lead data scientist at Spotify. MSc in Machine Learning from Stanford. Elena directs our data practice, building ML pipelines and analytics platforms for clients across healthcare, logistics, and fintech.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "David Kim",
    role: "Head of Design",
    bio: "Previously Design Director at IDEO. 12 years of product design experience. David ensures every product we build isn't just functional, but intuitive and delightful. He champions user research in every engagement.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
];

const CULTURE_STATS = [
  { value: "85+", label: "Team Members" },
  { value: "3", label: "Global Offices" },
  { value: "23", label: "Countries Represented" },
  { value: "4.8", label: "Glassdoor Rating" },
];

export default function Team() {
  return (
    <div data-testid="team-page" className="pt-16">
      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6"
        >
          Our Team
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-black tracking-tighter uppercase leading-none mb-8 max-w-4xl"
        >
          The people behind the code
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl"
        >
          Axiom is only as good as its people. We hire senior engineers and strategists
          who've built systems at scale — then give them the autonomy to do their best work.
        </motion.p>
      </section>

      {/* Team Photo */}
      <section className="border-b border-zinc-200">
        <img
          src="https://images.unsplash.com/photo-1758873268663-5a362616b5a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBkaXZlcnNlJTIwdGVhbSUyMG9mZmljZXxlbnwwfHx8fDE3NzYxODAwNTJ8MA&ixlib=rb-4.1.0&q=85"
          alt="Axiom team"
          className="w-full h-64 md:h-96 object-cover"
          data-testid="team-group-photo"
        />
      </section>

      {/* Culture Stats */}
      <section className="border-b border-zinc-200" data-testid="culture-stats">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {CULTURE_STATS.map((stat, i) => (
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

      {/* Leadership */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200" data-testid="leadership-section">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Leadership</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Meet the leadership team
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-zinc-200">
          {LEADERSHIP.map((person, i) => (
            <motion.div
              key={person.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="border-r border-b border-zinc-200 group"
              data-testid={`team-member-${person.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-bold tracking-tight">{person.name}</h3>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#002FA7] transition-colors">
                    <LinkedinLogo size={18} weight="bold" />
                  </a>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#002FA7] mb-4">{person.role}</p>
                <p className="text-sm text-zinc-600 leading-relaxed">{person.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Culture */}
      <section className="bg-zinc-950 text-white py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="culture-section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Culture</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
              How we work together
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              We believe in ownership over hierarchy, transparency over politics, and
              craftsmanship over speed. Our teams are small, autonomous, and empowered to
              make decisions close to the problem.
            </p>
          </div>
          <div className="space-y-6">
            {[
              { title: "Remote-first, globally distributed", desc: "Work from anywhere. We have team members across 23 countries, connected by shared standards and async-first communication." },
              { title: "Continuous learning", desc: "Every engineer gets a $5,000 annual learning budget, conference days, and 20% time for open-source contribution." },
              { title: "No-ego collaboration", desc: "Code reviews are learning opportunities. We pair program weekly. The best idea wins, regardless of who suggests it." },
            ].map((item) => (
              <div key={item.title} className="border border-zinc-800 p-6">
                <h3 className="font-bold tracking-tight mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200" data-testid="careers-cta">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">Join us</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-6">
            We're always hiring great engineers
          </h2>
          <p className="text-zinc-600 leading-relaxed mb-8">
            If you're passionate about building excellent software and want to work with
            a team that values craft, reach out. We're currently looking for senior
            engineers, solution architects, and DevOps specialists.
          </p>
          <Link
            to="/contact"
            data-testid="team-contact-cta"
            className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7] transition-colors"
          >
            View open positions <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
