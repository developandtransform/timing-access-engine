import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronLeft, ChevronRight, Lock, Search, Filter, ArrowRightLeft } from 'lucide-react';
import { getCaseStudy } from '../data/caseStudies';
import logoImg from '@/assets/logo.png';

// Scroll Reveal
function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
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
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Shiny CTA Button - styles now in index.css
function AnimatedShinyButton({
  children,
  className = '',
  url,
}: {
  children: ReactNode;
  className?: string;
  url?: string;
}) {
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`shiny-cta-link ${className}`}
    >
      <span>{children}</span>
    </a>
  ) : (
    <button className={`shiny-cta ${className}`}>
      <span>{children}</span>
    </button>
  );
}

const stepIcons = [
  <Search className="w-5 h-5" />,
  <Filter className="w-5 h-5" />,
  <ArrowRightLeft className="w-5 h-5" />,
];

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  const data = getCaseStudy(slug || '');
  const ctaLink = 'https://cal.com/develop-and-transform/30min?overlayCalendar=true';

  useEffect(() => {
    if (!data) navigate('/');
  }, [data, navigate]);

  useEffect(() => {
    if (data) {
      document.title = `${data.company} Case Study | Develop and Transform`;
    }
    return () => {
      document.title = 'Market Access Agency for Staffing Firms | Develop and Transform';
    };
  }, [data]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic JSON-LD schemas
  useEffect(() => {
    if (!data) return;
    document.querySelectorAll('[data-cs-schema]').forEach(el => el.remove());

    const articleScript = document.createElement('script');
    articleScript.type = 'application/ld+json';
    articleScript.setAttribute('data-cs-schema', 'article');
    articleScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": `${data.company} Case Study - ${data.market}`,
      "description": data.tagline,
      "datePublished": data.publishedDate,
      "dateModified": data.publishedDate,
      "author": {
        "@type": "Person",
        "name": "Tushar Srivastava",
        "jobTitle": "Founder, Develop and Transform",
        "url": "https://www.developandtransform.com/about",
        "sameAs": [
          "https://www.linkedin.com/in/b2bTushar",
          "https://twitter.com/b2bTushar"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "Develop and Transform",
        "url": "https://www.developandtransform.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.developandtransform.com/favicon.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.developandtransform.com/case-study/${data.slug}/`
      }
    });
    document.head.appendChild(articleScript);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.setAttribute('data-cs-schema', 'breadcrumb');
    breadcrumbScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.developandtransform.com/" },
        { "@type": "ListItem", "position": 2, "name": "Case Studies", "item": "https://www.developandtransform.com/case-studies" },
        { "@type": "ListItem", "position": 3, "name": `${data.company} Case Study`, "item": `https://www.developandtransform.com/case-study/${data.slug}/` }
      ]
    });
    document.head.appendChild(breadcrumbScript);

    return () => {
      document.querySelectorAll('[data-cs-schema]').forEach(el => el.remove());
    };
  }, [data]);

  if (!data) return null;

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to main content
      </a>

      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/80 backdrop-blur-lg border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-white font-bold text-base md:text-lg shrink-0"
          >
            <img src={logoImg} alt="Develop and Transform logo" className="w-8 h-8" width="32" height="32" loading="eager" />
            <span className="hidden sm:inline">Develop and Transform</span>
          </Link>
          <div className="flex-1" />
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/case-studies" className="text-gray-300 hover:text-white transition-colors">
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
      <section id="main-content" className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-black to-black" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <FadeIn>
            <Link
              to="/#wall-of-success-detail"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm mb-8 group"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              All Case Studies
            </Link>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs mb-6">
              <Lock className="w-3 h-3 shrink-0" />
              <span>{data.market}</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
              {data.company}
              <span className="block text-2xl md:text-3xl lg:text-4xl text-gray-400 font-normal mt-3">
                {data.market} Case Study
              </span>
            </h1>
            {data.publishedDate && (
              <time dateTime={data.publishedDate} className="text-xs text-gray-500 mt-2 block">
                Published {new Date(data.publishedDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
            )}
            {data.author && (
              <div className="flex items-start gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm font-bold shrink-0">
                  TS
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{data.author.name}</p>
                  <p className="text-xs text-gray-500">{data.author.title}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{data.author.credentials}</p>
                </div>
              </div>
            )}
          </FadeIn>

          <FadeIn delay={300}>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 mt-6">
              {data.tagline}
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex flex-wrap gap-6">
              {data.heroStats.map((stat, i) => (
                <div
                  key={i}
                  className="px-6 py-4 rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-12 md:py-16 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed">
              {data.overview}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-300 text-xs mb-4">
              The Problem
            </div>
            <h2 className="text-2xl md:text-4xl font-bold mb-4">{data.challenge.headline}</h2>
            <p className="text-base md:text-lg text-gray-400 leading-relaxed">
              {data.challenge.body}
            </p>
          </FadeIn>

          <div className="grid gap-4">
            {data.challenge.points.map((point, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="flex items-start gap-4 p-5 md:p-6 rounded-xl border border-red-500/10 bg-red-500/[0.03]">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                    <span className="text-sm font-bold">{i + 1}</span>
                  </div>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed">{point}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-black via-cyan-950/5 to-black">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs mb-4">
              The Connector Model
            </div>
            <h2 className="text-2xl md:text-4xl font-bold mb-4">How We Approached It</h2>
            <p className="text-base md:text-lg text-gray-400 leading-relaxed">
              Signal monitoring, strict qualification, and timed introductions. The same infrastructure applied to a new market context.
            </p>
          </FadeIn>

          <div className="space-y-4">
            {data.approach.map((step, i) => (
              <FadeIn key={i} delay={i * 120}>
                <div className="p-5 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                      {stepIcons[i] || <ArrowRightLeft className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs text-gray-600 font-mono">0{i + 1}</span>
                        <h3 className="text-base md:text-lg font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOME */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-green-500/30 bg-green-500/10 text-green-300 text-xs mb-4">
              The Outcome
            </div>
            <h2 className="text-2xl md:text-4xl font-bold mb-4">{data.outcome.headline}</h2>
          </FadeIn>

          <div className="flex flex-wrap gap-4 mb-10">
            {data.heroStats.map((stat, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="px-6 py-5 rounded-2xl border border-green-500/20 bg-green-500/[0.04]">
                  <p className="text-2xl md:text-3xl font-bold text-green-400">{stat.value}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={200}>
            <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                {data.outcome.body}
              </p>
            </div>
          </FadeIn>

          {/* KEY METRICS TABLE */}
          {data.keyMetrics && data.keyMetrics.length > 0 && (
            <FadeIn delay={300}>
              <div className="mt-10">
                <h3 className="text-lg font-semibold mb-4">Key Results</h3>
                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03]">
                        <th className="text-left px-4 py-3 text-gray-400 font-medium">Metric</th>
                        <th className="text-left px-4 py-3 text-gray-400 font-medium">Result</th>
                        <th className="text-left px-4 py-3 text-gray-400 font-medium">Context</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.keyMetrics.map((m, i) => (
                        <tr key={i} className="border-b border-white/5 last:border-0">
                          <td className="px-4 py-3 text-gray-300">{m.metric}</td>
                          <td className="px-4 py-3 text-green-400 font-semibold">{m.value}</td>
                          <td className="px-4 py-3 text-gray-500">{m.context}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* MORE CASE STUDIES LINK */}
      <section className="py-12 md:py-16 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <FadeIn>
            <p className="text-sm text-gray-500">More case studies</p>
          </FadeIn>
          <FadeIn delay={100}>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors group"
            >
              View all case studies
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[800px] h-[200px] md:h-[400px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[150px]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <ShieldCheck className="w-10 h-10 text-cyan-400 mx-auto mb-5" />
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
              Stop guessing on attribution.
              <br />
              Start entering at decision time.
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-8 md:mb-10">
              Join the staffing agencies utilizing the Connector Model to bypass the client drought.
            </p>
            <AnimatedShinyButton url={ctaLink}>Request Access</AnimatedShinyButton>
            <p className="text-xs md:text-sm text-gray-500 mt-3 md:mt-4">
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
                <img src={logoImg} alt="Develop and Transform logo" className="w-8 h-8" width="32" height="32" loading="lazy" />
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
              <a
                href="mailto:tushar@developandtransform.com"
                className="text-sm text-gray-400 hover:text-white transition-colors w-fit"
              >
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
            <p className="text-xs text-gray-600">
              © 2026 Develop and Transform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CaseStudy;
