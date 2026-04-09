import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '@/assets/logo.png';

const ctaLink = 'https://cal.com/develop-and-transform/30min?overlayCalendar=true';

const About = () => {
  useEffect(() => {
    document.title = 'About | Develop and Transform';
    return () => { document.title = 'Market Access for Staffing Firms | Develop and Transform'; };
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-about-schema', 'person');
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Tushar Srivastava",
      "jobTitle": "Founder",
      "worksFor": {
        "@type": "Organization",
        "name": "Develop and Transform",
        "url": "https://www.developandtransform.com"
      },
      "url": "https://www.developandtransform.com/about",
      "sameAs": [
        "https://www.linkedin.com/in/b2bTushar",
        "https://twitter.com/b2bTushar",
        "https://www.youtube.com/@b2bTushar"
      ],
      "knowsAbout": [
        "B2B Market Access",
        "Staffing Industry",
        "Signal Intelligence",
        "Hiring Decision-Maker Access",
        "EdTech Recruitment",
        "Healthcare AI Staffing",
        "Manufacturing Recruitment"
      ]
    });
    document.head.appendChild(script);
    return () => { document.querySelectorAll('[data-about-schema]').forEach(el => el.remove()); };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to main content
      </a>

      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-base md:text-lg shrink-0">
            <img src={logoImg} alt="Develop and Transform" className="w-8 h-8" width="32" height="32" loading="eager" />
            <span className="hidden sm:inline">Develop and Transform</span>
          </Link>
          <div className="flex-1" />
          <a href={ctaLink} target="_blank" rel="noopener noreferrer" className="text-xs md:text-sm bg-white text-black px-3 md:px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors shrink-0">
            Request Access
          </a>
        </div>
      </header>

      <section id="main-content" className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-8">About Develop and Transform</h1>

          <div className="space-y-6 text-base md:text-lg text-gray-300 leading-relaxed">
            <p>
              Develop and Transform was founded by Tushar with one clear observation: staffing agencies are drowning in outreach noise while the companies that actually need them remain invisible until it is too late.
            </p>
            <p>
              We are a market access agency. We do not sell leads, run cold email campaigns, or generate volume for the sake of activity. Instead, we operate a signal-monitoring and introduction infrastructure that connects staffing firms directly with verified decision-makers at companies under real, active hiring pressure.
            </p>
            <p>
              Our methodology - the Connector Model - is built on three pillars:
            </p>
            <ul className="space-y-3 pl-4">
              <li className="flex gap-2"><span className="text-cyan-500 shrink-0">1.</span><span><strong className="text-white">Continuous Signal Monitoring</strong> - We track funding rounds, capacity expansions, team scaling announcements, and operational pressure indicators to identify companies before they begin actively searching for staffing partners.</span></li>
              <li className="flex gap-2"><span className="text-cyan-500 shrink-0">2.</span><span><strong className="text-white">Strict Decision-Maker Qualification</strong> - Every contact is verified for executive authority, budget availability, and a historical track record of engaging external agencies.</span></li>
              <li className="flex gap-2"><span className="text-cyan-500 shrink-0">3.</span><span><strong className="text-white">Timed Introductions</strong> - We facilitate introductions at the exact moment when urgency and authority align inside a target organisation, positioning your agency as the timely partner rather than another cold recruiter.</span></li>
            </ul>
            <p>
              We operate on a strict exclusivity model: one agency per vertical. When you secure your territory, it is yours.
            </p>
            <p>
              Every engagement is backed by our 90-Day Proof Period. If we do not deliver verified, high-intent introductions within 90 days, we continue working at no additional cost until we do.
            </p>
            <p>
              Based in the UK and serving staffing firms globally, Develop and Transform exists to solve the structural client acquisition problem that no amount of cold outreach can fix.
            </p>
          </div>

          <div className="mt-10">
            <Link to="/" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
              ← Back to homepage
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT THE AUTHOR */}
      <section className="py-16 md:py-24 px-4 md:px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">About the Author</h2>
          <div className="flex items-start gap-4 md:gap-6">
            <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-lg font-bold shrink-0">
              TS
            </div>
            <div>
              <p className="text-lg font-semibold text-white">Tushar Srivastava</p>
              <p className="text-sm text-gray-400">Founder - Develop and Transform</p>
              <div className="flex gap-4 mt-2">
                <a href="https://www.linkedin.com/in/b2bTushar" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">LinkedIn</a>
                <a href="https://twitter.com/b2bTushar" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-cyan-400 transition-colors">@b2bTushar</a>
                <a href="https://www.youtube.com/@b2bTushar" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-red-400 transition-colors">YouTube</a>
              </div>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                Tushar Srivastava is the founder of Develop and Transform, a market access agency for staffing firms.
                He built the signal-monitoring and introduction system that powers the agency's exclusive-per-vertical
                model, helping staffing agencies access verified decision-makers at the exact moment of hiring pressure activation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-4 md:px-6 pt-12 pb-6 border-t border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <img src={logoImg} alt="Develop and Transform" className="w-8 h-8" width="32" height="32" loading="lazy" />
            <span className="font-bold text-white text-base">Develop and Transform</span>
          </div>
          <p className="text-xs text-gray-600">© 2026 Develop and Transform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
