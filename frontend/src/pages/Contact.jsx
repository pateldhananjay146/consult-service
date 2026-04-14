import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, EnvelopeSimple, Clock, ArrowUpRight } from "@phosphor-icons/react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const OFFICES = [
  {
    city: "San Francisco",
    address: "455 Market Street, Suite 1200, San Francisco, CA 94105",
    phone: "+1 (415) 555-0142",
    email: "sf@axiom.consulting",
    hours: "Mon — Fri, 9:00 AM — 6:00 PM PST",
  },
  {
    city: "London",
    address: "71 Queen Victoria Street, London EC4V 4AY, United Kingdom",
    phone: "+44 20 7946 0958",
    email: "london@axiom.consulting",
    hours: "Mon — Fri, 9:00 AM — 6:00 PM GMT",
  },
  {
    city: "Singapore",
    address: "1 Raffles Place, #20-61, Tower 2, Singapore 048616",
    phone: "+65 6100 0142",
    email: "sg@axiom.consulting",
    hours: "Mon — Fri, 9:00 AM — 6:00 PM SGT",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you within 24 hours.", {
      duration: 4000,
    });
    setFormData({ name: "", email: "", company: "", service: "", budget: "", message: "" });
  };

  return (
    <div data-testid="contact-page" className="pt-16">
      <Toaster position="top-right" />

      {/* Hero */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-zinc-200">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6"
        >
          Contact Us
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-black tracking-tighter uppercase leading-none mb-8 max-w-4xl"
        >
          Let's build something together
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl"
        >
          Tell us about your project and we'll get back to you within 24 hours with a
          tailored proposal. No commitment required.
        </motion.p>
      </section>

      {/* Form + Info */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-zinc-200">
        {/* Form */}
        <div className="p-8 md:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-zinc-200">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-8">Send us a message</p>
          <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  data-testid="contact-name-input"
                  className="w-full border border-zinc-300 px-4 py-3 text-sm focus:border-[#002FA7] focus:ring-1 focus:ring-[#002FA7] outline-none transition-colors bg-transparent"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  data-testid="contact-email-input"
                  className="w-full border border-zinc-300 px-4 py-3 text-sm focus:border-[#002FA7] focus:ring-1 focus:ring-[#002FA7] outline-none transition-colors bg-transparent"
                  placeholder="jane@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                Company
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                data-testid="contact-company-input"
                className="w-full border border-zinc-300 px-4 py-3 text-sm focus:border-[#002FA7] focus:ring-1 focus:ring-[#002FA7] outline-none transition-colors bg-transparent"
                placeholder="Acme Corp"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                  Service Interested In
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  data-testid="contact-service-select"
                  className="w-full border border-zinc-300 px-4 py-3 text-sm focus:border-[#002FA7] focus:ring-1 focus:ring-[#002FA7] outline-none transition-colors bg-transparent appearance-none"
                >
                  <option value="">Select a service</option>
                  <option value="custom-software">Custom Software Development</option>
                  <option value="cloud">Cloud Solutions & Migration</option>
                  <option value="data-ai">Data Analytics & AI</option>
                  <option value="web-mobile">Web & Mobile Development</option>
                  <option value="devops">DevOps & Infrastructure</option>
                  <option value="strategy">IT Strategy & Consulting</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                  Estimated Budget
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  data-testid="contact-budget-select"
                  className="w-full border border-zinc-300 px-4 py-3 text-sm focus:border-[#002FA7] focus:ring-1 focus:ring-[#002FA7] outline-none transition-colors bg-transparent appearance-none"
                >
                  <option value="">Select a range</option>
                  <option value="25-50k">$25,000 — $50,000</option>
                  <option value="50-100k">$50,000 — $100,000</option>
                  <option value="100-250k">$100,000 — $250,000</option>
                  <option value="250k+">$250,000+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                Project Details *
              </label>
              <textarea
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={5}
                data-testid="contact-message-textarea"
                className="w-full border border-zinc-300 px-4 py-3 text-sm focus:border-[#002FA7] focus:ring-1 focus:ring-[#002FA7] outline-none transition-colors bg-transparent resize-none"
                placeholder="Tell us about your project, challenges, and goals..."
              />
            </div>

            <button
              type="submit"
              data-testid="contact-submit-button"
              className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7] transition-colors w-full sm:w-auto justify-center"
            >
              Send message <ArrowUpRight size={16} weight="bold" />
            </button>
          </form>
        </div>

        {/* Office Info */}
        <div className="p-8 md:p-12 lg:p-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-8">Our offices</p>
          <div className="space-y-10">
            {OFFICES.map((office) => (
              <div key={office.city} className="border border-zinc-200 p-6" data-testid={`office-${office.city.toLowerCase().replace(/\s/g, "-")}`}>
                <h3 className="text-lg font-bold tracking-tight mb-4">{office.city}</h3>
                <div className="space-y-3 text-sm text-zinc-600">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} weight="bold" className="text-[#002FA7] mt-0.5 flex-shrink-0" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={16} weight="bold" className="text-[#002FA7] flex-shrink-0" />
                    <span>{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <EnvelopeSimple size={16} weight="bold" className="text-[#002FA7] flex-shrink-0" />
                    <span>{office.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={16} weight="bold" className="text-[#002FA7] flex-shrink-0" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-zinc-50 border border-zinc-200">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">General inquiries</p>
            <a href="mailto:hello@axiom.consulting" className="text-[#002FA7] font-bold hover:underline" data-testid="general-email">
              hello@axiom.consulting
            </a>
            <p className="text-sm text-zinc-500 mt-2">
              We respond to all inquiries within one business day.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
