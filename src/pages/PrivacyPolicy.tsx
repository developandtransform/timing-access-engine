import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '@/assets/logo.png';

const ctaLink = 'https://cal.com/develop-and-transform/30min?overlayCalendar=true';

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | Develop and Transform';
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
          <h1 className="text-3xl md:text-5xl font-bold mb-8">Privacy Policy</h1>

          <div className="space-y-6 text-base md:text-lg text-gray-300 leading-relaxed">
            <p><strong className="text-white">Last updated:</strong> April 2026</p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">What data we collect</h2>
            <p>
              When you book a call or submit a contact form via our scheduling platform (Cal.com), we collect the information you provide, including your name, email address, company name, and any details you share about your staffing agency.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">How we use your data</h2>
            <p>
              We use the information you provide solely to conduct the strategy audit and relevance check you have requested, and to communicate with you about our services. We do not use your data for any purpose unrelated to the service you have engaged with.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Third-party sharing</h2>
            <p>
              We do not sell, rent, or share your personal data with third parties for marketing purposes. Your information is used exclusively by Develop and Transform to deliver the services described on this website.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Cookies and tracking</h2>
            <p>
              This website does not use tracking cookies or third-party analytics tools. We use only essential, functional technologies required to serve the website.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Your rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal data at any time. To make a data request, contact us at{' '}
              <a href="mailto:tushar@developandtransform.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                tushar@developandtransform.com
              </a>.
            </p>

            <h2 className="text-xl md:text-2xl font-bold text-white mt-8">Contact</h2>
            <p>
              For any privacy-related questions, please email{' '}
              <a href="mailto:tushar@developandtransform.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                tushar@developandtransform.com
              </a>.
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

export default PrivacyPolicy;
