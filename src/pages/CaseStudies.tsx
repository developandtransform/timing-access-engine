import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Lock } from 'lucide-react';
import logoImg from '@/assets/logo.png';
import logoVention from '@/assets/logo-vention.png';
import logoFabulingua from '@/assets/logo-fabulingua.png';
import logoHippocratic from '@/assets/logo-hippocratic.png';
import logoHelpcare from '@/assets/logo-helpcare.png';
import logoElate from '@/assets/logo-elate.png';
import logoForplayers from '@/assets/logo-forplayers.png';
import logoCrawfordthomas from '@/assets/logo-crawfordthomas.png';
import logoConnectgroup from '@/assets/logo-connectgroup.png';

function FadeIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const [isVisible, setIsVisible] = useState(typeof window === 'undefined');
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    const current = domRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const caseStudies = [
  {
    slug: 'vention',
    company: 'Vention',
    market: 'Manufacturing Automation',
    logo: logoVention,
    logoAlt: 'Vention - Manufacturing Automation client',
    outcome: '$85K attributed revenue in one quarter.',
    blockage: 'Decision-makers were buried behind procurement layers and generic outreach noise.',
  },
  {
    slug: 'elate-staffing',
    company: 'Elate Staffing',
    market: 'UK Recruitment',
    logo: logoElate,
    logoAlt: 'Elate Staffing - UK Recruitment client',
    outcome: '22 placements in 55 days. 50% improvement in lead conversion.',
    blockage: 'Outreach was reaching the right job titles but arriving too late — after roles had already been assigned.',
  },
  {
    slug: 'crawford-thomas',
    company: 'Crawford Thomas',
    market: 'Manufacturing Recruitment',
    logo: logoCrawfordthomas,
    logoAlt: 'Crawford Thomas - Manufacturing Recruitment client',
    outcome: '39 placements and $100K attributed in one quarter.',
    blockage: 'Competitors with faster signal detection were already engaged before Crawford Thomas reached out.',
  },
  {
    slug: 'connect-group',
    company: 'Connect Group',
    market: 'AI Talent Recruitment',
    logo: logoConnectgroup,
    logoAlt: 'Connect Group - AI Talent Recruitment client',
    outcome: '$105K attributed revenue in one quarter.',
    blockage: 'Outreach arrived weeks after the post-funding hiring urgency had already peaked.',
  },
  {
    slug: 'hippocratic-ai',
    company: 'Hippocratic AI',
    market: 'Healthcare Technology',
    logo: logoHippocratic,
    logoAlt: 'Hippocratic AI - Healthcare Technology client',
    outcome: '2 new partnerships and $35K attributed within 60 days.',
    blockage: 'Hospital technology leaders were unreachable through standard inbound channels.',
  },
  {
    slug: 'helpcare-ai',
    company: 'HelpCare AI',
    market: 'Healthcare AI',
    logo: logoHelpcare,
    logoAlt: 'HelpCare AI - Healthcare AI client',
    outcome: '3–4 key healthcare clients secured.',
    blockage: 'Healthcare procurement required pre-established trust that cold introductions could not provide.',
  },
  {
    slug: 'fabulingua',
    company: 'FabuLingua',
    market: 'Education Technology',
    logo: logoFabulingua,
    logoAlt: 'FabuLingua - EdTech client',
    outcome: '5 new clients secured within 48 days.',
    blockage: 'Standard outreach consistently arrived after curriculum planning windows had already closed.',
  },
  {
    slug: 'forplayers',
    company: 'ForPlayers',
    market: 'Esports',
    logo: logoForplayers,
    logoAlt: 'ForPlayers - Esports client',
    outcome: '70,000 EUR attributed within three months.',
    blockage: 'Sponsorship budgets were allocated during narrow windows that were hard to predict.',
  },
];

const ctaLink = 'https://cal.com/develop-and-transform/30min?overlayCalendar=true';

const CaseStudies = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased">

      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-base md:text-lg shrink-0">
            <img src={logoImg} alt="Develop and Transform" className="w-8 h-8" width="32" height="32" loading="eager" />
            <span className="hidden sm:inline">Develop and Transform</span>
          </Link>
          <div className="flex-1" />
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/case-studies" className="text-white font-medium transition-colors">
              Case Studies
            </Link>
            <a href="/#how-we-work" className="text-gray-300 hover:text-white transition-colors">
              How We Work
            </a>
            <a href="/#faq" className="text-gray-300 hover:text-white transition-colors">
              FAQ
            </a>
          </nav>
          <a
            href={ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs md:text-sm bg-white text-black px-3 md:px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors shrink-0"
          >
            Request Access
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-black to-black" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs md:text-sm mb-6">
              <Lock className="w-4 h-4 shrink-0" />
              <span>Verified Results Across Markets</span>
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Staffing Agency Case Studies
            </h1>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
              Real results from staffing firms and B2B businesses that used signal-timed market access to reach verified decision-makers at the exact moment of hiring need.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-10 md:py-14 border-y border-white/5 px-4 md:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          {[
            { value: '+$360K', label: 'Revenue Generated' },
            { value: '8', label: 'Markets Accessed' },
            { value: '90+', label: 'Placements Made' },
            { value: '90-Day', label: 'Proof Period' },
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 80}>
              <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{stat.label}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CASE STUDY GRID */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
            {caseStudies.map((study, i) => (
              <FadeIn key={study.slug} delay={i * 60}>
                <Link
                  to={`/case-study/${study.slug}`}
                  className="group p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-cyan-500/40 hover:bg-white/[0.04] transition-all duration-300 flex flex-col gap-5 block"
                >
                  <div className="flex items-center justify-between gap-4">
                    <img
                      src={study.logo}
                      alt={study.logoAlt}
                      className="h-8 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                      width="120"
                      height="32"
                      loading="lazy"
                    />
                    <span className="text-xs uppercase tracking-widest text-cyan-400 shrink-0">{study.market}</span>
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg md:text-xl font-bold mb-2 group-hover:text-cyan-300 transition-colors">
                      {study.company}
                      <span className="block text-xs font-normal text-gray-500 mt-0.5">{study.market} Case Study</span>
                    </h2>
                    <p className="text-sm text-gray-400 leading-relaxed">{study.blockage}</p>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Outcome</p>
                      <p className="text-sm font-semibold text-green-400 leading-relaxed">{study.outcome}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[800px] h-[200px] md:h-[400px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[150px]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">
              Ready to be the next case study?
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-8">
              Join the staffing agencies using the Connector Model to bypass the client drought and access active hiring committees.
            </p>
            <a
              href={ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="shiny-cta-link"
            >
              <span>Request Access</span>
            </a>
            <p className="text-xs md:text-sm text-gray-500 mt-4">
              Secure, zero-commitment relevance check. 90-Day Proof Period included.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 md:px-6 pt-12 md:pt-16 pb-6 md:pb-8 border-t border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-10 md:mb-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <img src={logoImg} alt="Develop and Transform" className="w-8 h-8" width="32" height="32" loading="lazy" />
                <span className="font-bold text-white text-base">Develop and Transform</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                Exclusive Market Access Agency for Staffing firms. Bypass the client drought and access active hiring committees.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold text-white uppercase tracking-widest">Quick Links</p>
              <div className="flex flex-col gap-3">
                <Link to="/case-studies" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">
                  Case Studies
                </Link>
                <a href="/#faq" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">
                  FAQs
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold text-white uppercase tracking-widest">Contact</p>
              <a href="mailto:tushar@developandtransform.com" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">
                tushar@developandtransform.com
              </a>
              <a
                href={ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors w-fit"
              >
                Request Access
              </a>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6">
            <p className="text-xs text-gray-600">© 2026 Develop and Transform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CaseStudies;
