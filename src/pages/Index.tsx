import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, TrendingDown, Users, Activity, ChevronDown, Target, Lock, Zap, CircleCheck as CheckCircle2, ChevronRight, Search, Filter, ArrowRightLeft } from 'lucide-react';
import logoImg from '@/assets/logo.png';
import logoVention from '@/assets/logo-vention.png';
import logoFabulingua from '@/assets/logo-fabulingua.png';
import logoHippocratic from '@/assets/logo-hippocratic.png';
import logoHelpcare from '@/assets/logo-helpcare.png';
import logoElate from '@/assets/logo-elate.png';
import logoForplayers from '@/assets/logo-forplayers.png';
import logoCrawfordthomas from '@/assets/logo-crawfordthomas.png';
import logoConnectgroup from '@/assets/logo-connectgroup.png';
import videoThumbnail from '@/assets/video-thumbnail.gif';

// Scroll reveal - renders opacity-0 server-side, transitions in on client
function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [isVisible, setIsVisible] = useState(typeof window === 'undefined');
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "50px" });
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

function AnimatedShinyButton({ children, className = "", url }: { children: ReactNode; className?: string; url?: string }) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`shiny-cta-link ${className}`}>
      <span>{children}</span>
    </a>
  ) : (
    <button className={`shiny-cta ${className}`}>
      <span>{children}</span>
    </button>
  );
}

const Index = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index: number) => setOpenFaq(openFaq === index ? null : index);

  const ctaLink = "https://cal.com/develop-and-transform/30min?overlayCalendar=true";

  // Fix 4: Descriptive alt text on each partner logo
  const logoData = [
    { src: logoVention, alt: "Vention - Manufacturing Automation client" },
    { src: logoFabulingua, alt: "FabuLingua - EdTech client" },
    { src: logoHippocratic, alt: "Hippocratic AI - Healthcare Technology client" },
    { src: logoHelpcare, alt: "HelpCare AI - Healthcare AI client" },
    { src: logoElate, alt: "Elate Staffing - UK Recruitment client" },
    { src: logoForplayers, alt: "ForPlayers - Esports client" },
    { src: logoCrawfordthomas, alt: "Crawford Thomas - Manufacturing Recruitment client" },
    { src: logoConnectgroup, alt: "Connect Group - AI Talent Recruitment client" },
  ];

  const caseStudies = [
    { slug: "vention", company: "Vention", market: "Manufacturing Automation", blockage: "Decision makers were hard to reach at the exact moment operational pressure became actionable.", outcome: "~$85,000 attributed revenue. Zero Sales Burnout." },
    { slug: "fabulingua", company: "FabuLingua", market: "Education Technology", blockage: "Decision authority surfaced only briefly during strict curriculum planning cycles.", outcome: "5 new clients secured within 48 days." },
    { slug: "hippocratic-ai", company: "Hippocratic AI", market: "Healthcare Technology", blockage: "Difficulty accessing hospital decision makers at the exact moment of readiness.", outcome: "2 new partnerships within 60 days. ~$35K attributed." },
    { slug: "helpcare-ai", company: "HelpCare AI", market: "Healthcare AI", blockage: "Trust and authority access barriers with healthcare organizations.", outcome: "3 - 4 key healthcare clients secured." },
    { slug: "elate-staffing", company: "Elate Staffing", market: "UK Recruitment", blockage: "Poor timing and lack of hiring signal visibility.", outcome: "22 placements in 55 days. Faster engagement cycles." },
    { slug: "forplayers", company: "ForPlayers", market: "Esports", blockage: "Timing aligned access to brand decision makers during campaign launches.", outcome: "70,000 EUR attributed within three months." },
    { slug: "crawford-thomas", company: "Crawford Thomas", market: "Manufacturing Recruitment", blockage: "Poorly timed outreach and lack of authority access during labor shortages.", outcome: "39 placements within one quarter. Reduced reliance on PPC." },
    { slug: "connect-group", company: "Connect Group", market: "AI Talent Recruitment", blockage: "Timing and authority misalignment after funding events.", outcome: "~$105K attributed. Improved sales efficiency." }
  ];

  const processSteps = [
    { icon: <Search className="w-6 h-6" />, title: "Continuous Signal Monitoring", desc: "We monitor verifiable actions like funding rounds, capacity expansion announcements, and backend team scaling before the need goes public." },
    { icon: <Filter className="w-6 h-6" />, title: "Strict Qualification", desc: "We filter exclusively for real hiring demand. That means identifying decision makers with the track record and authority to pay placement fees." },
    { icon: <ArrowRightLeft className="w-6 h-6" />, title: "Controlled Introductions", desc: "There is no pitching. We introduce you at the exact moment of decision as a timely partner capable of absorbing their production pressure." }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to main content
      </a>

      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center gap-4">
          <a href="/" className="flex items-center gap-2 text-white font-bold text-base md:text-lg shrink-0">
            <img src={logoImg} alt="Develop and Transform" className="w-8 h-8" width="32" height="32" loading="eager" fetchPriority="high" />
            <span className="hidden sm:inline">Develop and Transform</span>
          </a>
          <div className="flex-1" />
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/case-studies" className="text-gray-300 hover:text-white transition-colors">
              Case Studies
            </Link>
            <a href="#how-we-work" className="text-gray-300 hover:text-white transition-colors">
              How We Work
            </a>
            <a href="#faq" className="text-gray-300 hover:text-white transition-colors">
              FAQ
            </a>
          </nav>
          <button
            className="md:hidden text-gray-400 hover:text-white transition-colors p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
          <Link
            to="/roi-calculator"
            className="hidden sm:inline-flex items-center text-xs md:text-sm border border-white/15 bg-white/[0.03] text-gray-200 px-3 md:px-4 py-2 rounded-lg font-medium hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-100 transition-colors shrink-0"
          >
            ROI Calculator
          </Link>
          <a href={ctaLink} target="_blank" rel="noopener noreferrer" className="text-xs md:text-sm bg-white text-black px-3 md:px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors shrink-0">
            Request Access
          </a>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-b border-white/10 px-4 py-4 flex flex-col gap-4">
            <Link to="/case-studies" onClick={() => setMobileMenuOpen(false)} className="text-sm text-gray-300 hover:text-white transition-colors py-1">Case Studies</Link>
            <Link to="/roi-calculator" onClick={() => setMobileMenuOpen(false)} className="text-sm text-cyan-300 hover:text-white transition-colors py-1">ROI Calculator</Link>
            <a href="#how-we-work" onClick={() => setMobileMenuOpen(false)} className="text-sm text-gray-300 hover:text-white transition-colors py-1">How We Work</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-sm text-gray-300 hover:text-white transition-colors py-1">FAQ</a>
          </div>
        )}
      </header>

      {/* HERO -- Fix 8: H1 rewritten with keyword-bearing copy */}
      <section id="main-content" className="relative min-h-screen flex items-center justify-center pt-24 md:pt-20 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-black to-black" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs md:text-sm mb-6 md:mb-8">
              <Lock className="w-4 h-4 shrink-0" />
              <span className="text-xs md:text-sm">Exclusive Market Access for Staffing Agencies</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            {/* Fix 8: Primary keyword in H1 */}

            {/*
              Fix 6: Hero tagline with three layered effects:
              1. "Client Drought" gets an animated red strike-through line (h-[6px], -rotate-2, 0 to 110%)
              2. "Access Active Hiring Committees." gets an under-glow aura behind it
              3. "Access Active Hiring Committees." gets a metallic shimmer gradient sweep
            */}
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6 md:mb-8">
              <span className="block text-3xl md:text-5xl lg:text-6xl">Bypass the{' '}
                <span className="relative inline-block text-white">
                  Client Drought.
                  <span
                    aria-hidden="true"
                    className="animate-strike absolute left-[-5%] top-1/2 -translate-y-1/2 h-[4px] md:h-[6px] bg-red-500 rounded-full -rotate-2"
                  />
                </span>
              </span>
              <span className="block">
                <span className="relative inline-block">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-blue-500 blur-2xl opacity-25 rounded-full"
                  />
                  <span className="relative text-shimmer text-3xl md:text-5xl lg:text-6xl">
                    Access Active Hiring
                  </span>
                </span>
              </span>
              <span className="block">
                <span className="relative inline-block">
                  <span className="relative text-shimmer text-3xl md:text-5xl lg:text-6xl">
                    Committees.
                  </span>
                </span>
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-base md:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto mb-8 md:mb-10">
              We facilitate controlled introductions between staffing firms and companies under real hiring pressure. You enter as a timely partner, not another cold recruiter.
            </p>
          </FadeIn>

          <FadeIn delay={600}>
            <div className="flex flex-col items-center gap-4">
              <AnimatedShinyButton url={ctaLink}>
                Request Access
              </AnimatedShinyButton>
              <p className="text-xs md:text-sm text-gray-500 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-500" />
                Secure your territory. 90-Day Proof Period included.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* LOGO BAR -- Fix 4: Descriptive alt text on each logo */}
      <section id="wall-of-success" className="py-12 md:py-16 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <FadeIn>
            <p className="text-center text-xs uppercase tracking-[0.3em] text-gray-500 mb-8">
              Facilitating introductions to teams scaling at:
            </p>
            <div className="relative overflow-hidden">
              <div className="flex animate-marquee items-center gap-8 md:gap-16 w-max">
                {[...logoData, ...logoData].map((logo, i) => (
                  <img key={i} src={logo.src} alt={logo.alt} loading={i < 4 ? "eager" : "lazy"} width="160" height="64" sizes="(max-width: 768px) 96px, 160px" className="h-12 md:h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity" />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* TRACK RECORD */}
      <section className="py-20 md:py-32 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-950/10 to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[700px] h-[400px] md:h-[700px] bg-cyan-500/5 rounded-full blur-[120px]" />

        <div className="relative max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12 md:mb-16">
              <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">Track Record</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Proven Results Across Markets</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
            <FadeIn delay={200}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                <div className="relative p-8 md:p-10 rounded-2xl border border-cyan-500/30 bg-black/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
                  <div className="text-center">
                    <p className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-br from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">
                      +$360k
                    </p>
                    <p className="text-base md:text-lg text-gray-300 font-medium">New Revenue Generated</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                <div className="relative p-8 md:p-10 rounded-2xl border border-cyan-500/30 bg-black/40 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
                  <div className="text-center">
                    <p className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-br from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3">
                      +$10M
                    </p>
                    <p className="text-base md:text-lg text-gray-300 font-medium">Sales Pipeline Created</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="video-glow overflow-hidden rounded-xl">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                {!isVideoPlaying ? (
                  <>
                    <img
                      src={videoThumbnail}
                      alt="How the Connector Model works — staffing agency market access explainer video"
                      className="absolute inset-0 w-full h-full object-cover rounded-xl"
                      width="800"
                      height="450"
                      loading="lazy"
                    />
                    <button
                      onClick={() => setIsVideoPlaying(true)}
                      className="absolute inset-0 flex items-center justify-center z-10 group cursor-pointer"
                      aria-label="Play video"
                    >
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center play-button-glow group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </button>
                  </>
                ) : (
                  <iframe
                    className="absolute inset-0 w-full h-full rounded-xl"
                    src="https://www.youtube.com/embed/4hn5sVNsHrc?autoplay=1&rel=0"
                    title="The Connector Model"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PROBLEM AGITATION -- Fix 8: H2 rewritten with search-intent copy */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Why Staffing Agencies Struggle to Find Clients</h2>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
              Candidates are not the bottleneck anymore. The structural crisis in modern staffing is acquiring verified access to decision makers who are actually buying.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {[
              { icon: <Users className="w-7 h-7" />, title: "The Saturated Inbox", desc: "By the time a role hits the job boards, you are competing with 50 other agencies. The hiring manager's inbox is already closed to cold pitches." },
              { icon: <TrendingDown className="w-7 h-7" />, title: "The Feast or Famine Cycle", desc: "Relying on random referrals and unpredictable outbound efforts leads to violent revenue volatility. Your pipeline lacks a systemic engine." },
              { icon: <Activity className="w-7 h-7" />, title: "Wasted 'Ghost' Effort", desc: "Chasing unverified openings and ghost jobs burns your team out. You need a system that filters for actual budget and executive authority." }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 150}>
                <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 mb-5">
                    {item.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="how-we-work" className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-black via-cyan-950/5 to-black">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs md:text-sm mb-3 md:mb-4">
              The Connector Model
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              Referrals Are Luck. A Signal System Is a Strategy.
            </h2>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
              We operate like referrals, but backed by a rigorous data architecture. Hover over the steps to see how we bypass the noise.
            </p>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
            <div className="space-y-4">
              {processSteps.map((step, i) => (
                <FadeIn key={i} delay={i * 100}>
                  <div
                    onMouseEnter={() => setActiveProcessStep(i)}
                    onClick={() => setActiveProcessStep(i)}
                    className={`p-4 md:p-6 rounded-xl border transition-all duration-300 cursor-pointer ${
                      activeProcessStep === i
                        ? 'bg-blue-900/20 border-blue-500/50 shadow-lg md:translate-x-2'
                        : 'bg-transparent border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-3 md:gap-4">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="text-base md:text-lg font-semibold mb-1">{step.title}</h3>
                        <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={200}>
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/5 blur-3xl rounded-full" />
                <div className="relative bg-gray-950 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/60" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                      <div className="w-3 h-3 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      connector-engine.exe
                    </span>
                  </div>

                  <div className="p-6 min-h-[280px]">
                    {activeProcessStep === 0 && (
                      <div className="space-y-4">
                        <p className="text-xs uppercase tracking-widest text-cyan-400 font-mono">Scanning Market Signals...</p>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm text-green-400">
                            <CheckCircle2 className="w-4 h-4" />
                            Series A Funding: DETECTED
                          </div>
                          <div className="flex items-center gap-2 text-sm text-yellow-400">
                            <Activity className="w-4 h-4 animate-pulse" />
                            Team Expansion: Scanning...
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Target className="w-4 h-4" />
                            Job Board Activity: Ignored
                          </div>
                        </div>
                      </div>
                    )}

                    {activeProcessStep === 1 && (
                      <div className="space-y-4">
                        <p className="text-xs uppercase tracking-widest text-cyan-400 font-mono">Qualification Matrix</p>
                        <div className="space-y-3">
                          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                            <div className="flex justify-between items-center mb-2">
                              <p className="text-sm font-medium">Authority Check</p>
                              <p className="text-xs text-green-400">VP Engineering Identified</p>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full"><div className="h-full w-4/5 bg-green-500 rounded-full" /></div>
                          </div>
                          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                            <div className="flex justify-between items-center mb-2">
                              <p className="text-sm font-medium">Budget Verification</p>
                              <p className="text-xs text-green-400">Historical Agency Spend: TRUE</p>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full"><div className="h-full w-full bg-cyan-500 rounded-full" /></div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeProcessStep === 2 && (
                      <div className="space-y-4">
                        <div className="text-center py-4">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/10 flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8 text-green-400" />
                          </div>
                          <p className="text-lg font-semibold text-green-400">Match Verified</p>
                          <p className="text-sm text-gray-400">Timing aligns perfectly with capacity.</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4 border border-cyan-500/30 flex items-center justify-between">
                          <div>
                            <p className="text-xs uppercase tracking-widest text-cyan-400">Action Required</p>
                            <p className="text-sm font-medium">Initiate Relevance Check Intro</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-cyan-400" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CASE STUDIES -- cards link to individual case study pages */}
      <section id="wall-of-success-detail" className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">Proof of Architecture.</h2>
            <p className="text-base md:text-lg text-gray-400">How the Connector Model translates timing into revenue across markets.</p>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors group mt-2"
            >
              View all case studies
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
            {caseStudies.map((study, i) => (
              <FadeIn key={i} delay={i * 80}>
                <Link
                  to={`/case-study/${study.slug}`}
                  className="group p-4 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-cyan-500/40 hover:bg-white/[0.04] transition-all duration-300 flex flex-col gap-4 md:gap-6 block"
                >
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-cyan-400 mb-2">{study.market}</p>
                    <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 group-hover:text-cyan-300 transition-colors">
                      {study.company}
                      <span className="block text-xs font-normal text-gray-500 mt-0.5">{study.market}</span>
                    </h3>
                    <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{study.blockage}</p>
                  </div>
                  <div className="border-t border-white/10 pt-4 md:pt-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase mb-2">Outcome</p>
                      <p className="text-sm md:text-base font-semibold text-green-400 leading-relaxed">{study.outcome}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE FIND BUYERS — VIDEO SECTION */}
      <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/10 via-black to-cyan-950/10" />
        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <FadeIn>
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                  How We Find Ready-to-Buy B2B Buyers
                  <span className="block text-cyan-400 mt-1">(before anyone else)</span>
                </h2>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  Watch how our signal-monitoring infrastructure identifies companies with activated budgets and urgent hiring needs..
                </p>
                <a
                  href={ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shiny-cta-link inline-block"
                >
                  <span>Request Access</span>
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-cyan-400/10 to-cyan-500/20 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500 animate-glow-border" />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video">
                  <iframe
                    src="https://www.youtube.com/embed/cJuQjsXPJPg?rel=0"
                    title="How We Find Ready-to-Buy B2B Buyers"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full absolute inset-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/10 via-black to-cyan-950/10" />
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <ShieldCheck className="w-10 md:w-12 h-10 md:h-12 text-cyan-400 mx-auto mb-4 md:mb-6" />
            <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">The 90-Day Proof Period</h2>
            <p className="text-base md:text-lg text-gray-400 mb-6 md:mb-8">
              We know adopting a new acquisition channel is a massive organizational risk. We take that risk off your shoulders entirely.
            </p>
            <div className="bg-white/[0.03] border border-cyan-500/20 rounded-2xl p-4 md:p-8">
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                If we do not deliver a highly intentional, verified flow of introductions with actual decision makers who possess proven budgets and urgency within your first 90 days, we work until we do. We align on these metrics before you ever commit.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Executive Briefing (FAQ)</h2>
          </FadeIn>

          <div className="space-y-2 md:space-y-3">
            {([
              {
                q: "Is this just another lead generation or cold email service?",
                a: (
                  <div className="space-y-2">
                    <p className="font-medium text-gray-200">No.</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>We do not sell lists, and we do not run spray-and-pray cold outreach.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>We are a market access agency.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>The system we run produces a small number of extremely intentional conversations.</span></li>
                    </ul>
                    <p>If you are looking for pure volume, we are not a good fit.</p>
                  </div>
                )
              },
              {
                q: "How do you know when a company is actually ready to hire?",
                a: (
                  <div className="space-y-2">
                    <p>We rely on observable signals, not assumptions. We monitor:</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Funding events</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Job boards</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Internal efficiency initiatives tied to production scale</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Capacity expansion announcements</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Evidence of budget availability</span></li>
                    </ul>
                    <p>We only move when the timing is right.</p>
                  </div>
                )
              },
              {
                q: "Who exactly will I be speaking with?",
                a: (
                  <div className="space-y-2">
                    <p className="font-medium text-gray-200">Decision makers.</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>We strictly qualify for executive authority and a historical track record of paying agency placement fees.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>You will not be wasting time with mid-level managers who cannot authorize a contract.</span></li>
                    </ul>
                  </div>
                )
              },
              {
                q: "How does the 90-Day Proof Period work logistically?",
                a: (
                  <div className="space-y-2">
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>During our initial strategy audit, we define the exact pipeline targets and introduction parameters.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>If we fail to facilitate those specific, high-intent conversations within 90 days, our guarantee is triggered and we continue operating your ecosystem at no cost until the target is met.</span></li>
                    </ul>
                  </div>
                )
              },
              {
                q: "Do you work with multiple competing agencies in the exact same niche?",
                a: (
                  <div className="space-y-2">
                    <p className="font-medium text-gray-200">No.</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>We operate on a strict exclusivity model per specific vertical.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Our goal is to position you as the sole timely partner when a hiring committee is activated.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Saturating our own introductions with competing agencies would completely destroy the trust we build with these decision-makers.</span></li>
                    </ul>
                    <p>When you secure your territory, it is yours.</p>
                  </div>
                )
              },
              {
                q: "What if the target company already has an internal Talent Acquisition team or uses a VMS?",
                a: (
                  <div className="space-y-2">
                    <p>We specifically monitor for signals where internal capacity is maxed out or failing, such as:</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Sudden post-Series A expansion</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Massive backend build-outs</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Missed product deadlines</span></li>
                    </ul>
                    <p>We bypass rigid VMS portals by facilitating direct introductions to the executive sponsors (e.g., VP of Engineering) who are experiencing the immediate operational pain and have the authority to approve outside agency support.</p>
                  </div>
                )
              },
              {
                q: "How much of my team's time will this take to manage?",
                a: (
                  <div className="space-y-2">
                    <p className="font-medium text-gray-200">Very little.</p>
                    <p>You are partnering with us to buy back time and bypass access latency. Our backend engine handles:</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>The continuous signal monitoring</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>The strict qualification matrix</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>The initial controlled introductions</span></li>
                    </ul>
                    <p>Your team only steps in when a verified decision-maker has already agreed to a relevance check call regarding their active hiring pressure.</p>
                  </div>
                )
              },
              {
                q: "How is the pricing or commercial engagement structured?",
                a: (
                  <div className="space-y-2">
                    <p>Because we do not sell bulk lead lists, we do not charge like a traditional lead-gen vendor. During your strategy audit, we:</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Assess your average placement fee and close rate</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>Map out a precise ROI timeline</span></li>
                    </ul>
                    <p>If the economics make sense to deploy our infrastructure for your agency, we operate on a retained partnership model, which is entirely de-risked by our 90-Day Proof Period.</p>
                  </div>
                )
              },
              {
                q: "You use the term \"access.\" What does that actually mean in practice?",
                a: (
                  <div className="space-y-2">
                    <p className="font-medium text-gray-200">You are not buying outreach; you are buying presence.</p>
                    <p>"Access" means you are immediately plugged into a private buyer ecosystem where we already maintain active, continuous visibility.</p>
                    <ul className="space-y-1.5 pl-4">
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>We do not sell lists and we do not run spray-and-pray email campaigns.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>When highly relevant conversations and hiring signals surface, we route them directly to your firm.</span></li>
                      <li className="flex gap-2"><span className="text-cyan-500 shrink-0">&#8226;</span><span>You bypass the noise and enter the room at the exact moment a decision is being made.</span></li>
                    </ul>
                  </div>
                )
              },
              {
                q: "How is the Connector Model different from traditional brokers or advisory firms?",
                a: (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <p className="font-medium text-gray-200">Brokers</p>
                      <p className="pl-4">are inherently reactive. They wait for inbound requests and repeatedly mine the same exhausted networks.</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-gray-200">Advisors</p>
                      <p className="pl-4">simply tell you how to sell, leaving you to do the heavy lifting.</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-gray-200">We</p>
                      <p className="pl-4">are a proactive infrastructure partner. We operate continuously inside the market on your behalf by actively mapping scaling teams, strategically positioning your agency's authority, and routing high-intent conversations to you the moment they emerge.</p>
                    </div>
                    <p>We don't react to the market; we monitor its underlying signals.</p>
                  </div>
                )
              },
            ] as { q: string; a: React.ReactNode }[]).map((faq, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="border border-white/10 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full px-4 md:px-6 py-4 md:py-5 text-left flex justify-between items-center focus:outline-none group hover:bg-white/[0.02] transition-colors gap-2"
                  >
                    <span className="font-medium text-sm md:text-base pr-2 md:pr-4">{faq.q}</span>
                    <ChevronDown className={`w-4 md:w-5 h-4 md:h-5 text-gray-400 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-[500px]' : 'max-h-0'}`}>
                    <div className="px-4 md:px-6 pb-4 md:pb-5 text-xs md:text-sm text-gray-400 leading-relaxed">{faq.a}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[800px] h-[200px] md:h-[400px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[150px]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
              Stop guessing on attribution.<br />Start entering at decision time.
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-8 md:mb-10">
              Join the staffing agencies utilizing the Connector Model to bypass the client drought.
            </p>
            <AnimatedShinyButton url={ctaLink}>
              Request Access
            </AnimatedShinyButton>
            <p className="text-xs md:text-sm text-gray-500 mt-3 md:mt-4">
              Secure, zero-commitment relevance check.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER -- Fix 2: footer nav uses anchor tags */}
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
                <a href="#wall-of-success-detail" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">Wall of Success</a>
                <a href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">FAQs</a>
                <Link to="/about" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">About</Link>
                <Link to="/privacy-policy" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">Privacy Policy</Link>
                <Link to="/terms" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">Terms of Service</Link>
                <Link to="/case-study/elate-staffing" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">Elate Staffing Case Study</Link>
                <Link to="/case-study/crawford-thomas" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">Crawford Thomas Case Study</Link>
                <Link to="/case-study/connect-group" className="text-sm text-gray-400 hover:text-white transition-colors w-fit">Connect Group Case Study</Link>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold text-white uppercase tracking-widest">Contact</p>
              <a
                href="mailto:tushar@developandtransform.com"
                className="text-sm text-gray-400 hover:text-white transition-colors w-fit"
              >
                tushar@developandtransform.com
              </a>
              <a
                href="https://www.linkedin.com/company/develop-and-transform"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-white transition-colors w-fit"
              >
                LinkedIn
              </a>
              <p className="text-sm text-gray-500">Remote · Serving staffing firms globally</p>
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

export default Index;
