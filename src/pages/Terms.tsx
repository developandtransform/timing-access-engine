import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '@/assets/logo.png';

const ctaLink = 'https://cal.com/develop-and-transform/30min?overlayCalendar=true';

const Terms = () => {
  useEffect(() => {
    document.title = 'Terms of Service | Develop and Transform';
    return () => { document.title = 'Market Access for Staffing Firms | Develop and Transform'; };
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
          <h1 className="text-3xl md:text-5xl font-bold mb-8">Terms of Service</h1>

          <div className="space-y-6 text-base md:text-lg text-gray-300 leading-relaxed">
            <p><strong className="text-white">Last updated:</strong> April 2026</p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Service Description</h2>
            <p>
              Develop and Transform provides market access services for staffing firms, including signal monitoring, decision-maker qualification, and controlled introductions to companies under active hiring pressure.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">No Guarantee of Specific Outcomes</h2>
            <p>
              While we commit to delivering verified, high-intent introductions as described during your strategy audit, we do not guarantee specific business outcomes such as revenue figures, number of placements, or contract closures. Results depend on factors including your agency's capacity, service quality, and market conditions.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">90-Day Proof Period</h2>
            <p>
              All engagements include a 90-Day Proof Period. The specific metrics and targets for this period are defined collaboratively during the initial strategy audit. If the agreed-upon introduction targets are not met within 90 days, we continue operating your ecosystem at no additional cost until those targets are achieved.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Confidentiality</h2>
            <p>
              Both parties agree to keep confidential any proprietary information shared during the engagement, including but not limited to business strategies, client lists, and internal processes.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of England and Wales. Any disputes arising from or related to these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Dispute Resolution</h2>
            <p>
              In the event of a dispute, both parties agree to attempt resolution through good-faith negotiation before pursuing formal legal action. For disputes or questions about these terms, contact us at{' '}
              <a href="mailto:tushar@developandtransform.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                tushar@developandtransform.com
              </a>.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Modifications</h2>
            <p>
              We reserve the right to update these terms at any time. Changes will be posted on this page with an updated revision date.
            </p>
          </div>

          <div className="mt-10">
            <Link to="/" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
              ← Back to homepage
            </Link>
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

export default Terms;
