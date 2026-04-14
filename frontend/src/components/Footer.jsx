import { Link } from "react-router-dom";
import { ArrowUpRight, LinkedinLogo, GithubLogo, XLogo } from "@phosphor-icons/react";

const FOOTER_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Team", path: "/team" },
  { label: "Contact", path: "/contact" },
];

const SERVICES_LINKS = [
  "Custom Software Development",
  "Cloud Solutions & Migration",
  "IT Strategy & Consulting",
  "Web & Mobile Development",
  "Data Analytics & AI",
  "DevOps & Infrastructure",
];

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-zinc-950 text-white">
      {/* CTA Band */}
      <div className="border-b border-zinc-800 px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">
          Ready to start?
        </p>
        <h2 className="font-black text-[12vw] md:text-[8vw] leading-none tracking-tighter uppercase">
          Let's Talk
        </h2>
        <div className="mt-8">
          <Link
            to="/contact"
            data-testid="footer-cta-button"
            className="inline-flex items-center gap-2 bg-[#002FA7] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#002FA7]/90 transition-colors"
          >
            Get in touch <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="px-6 md:px-12 lg:px-24 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Company */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-[#002FA7] flex items-center justify-center">
              <span className="text-white font-black text-sm font-mono">A</span>
            </div>
            <span className="font-black text-lg tracking-tight uppercase">Axiom</span>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
            Enterprise software consultancy delivering precision-engineered solutions
            since 2015. Based in San Francisco, operating globally.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" data-testid="footer-linkedin" className="text-zinc-500 hover:text-white transition-colors">
              <LinkedinLogo size={20} weight="bold" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" data-testid="footer-github" className="text-zinc-500 hover:text-white transition-colors">
              <GithubLogo size={20} weight="bold" />
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" data-testid="footer-twitter" className="text-zinc-500 hover:text-white transition-colors">
              <XLogo size={20} weight="bold" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">Navigation</p>
          <ul className="space-y-3">
            {FOOTER_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  data-testid={`footer-link-${link.label.toLowerCase()}`}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">Services</p>
          <ul className="space-y-3">
            {SERVICES_LINKS.map((service) => (
              <li key={service}>
                <span className="text-sm text-zinc-400">{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800 px-6 md:px-12 lg:px-24 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} Axiom Software Consulting. All rights reserved.
        </p>
        <p className="text-xs text-zinc-600 font-mono">
          For educational & study purposes only.
        </p>
      </div>
    </footer>
  );
}
