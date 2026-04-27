import React from 'react';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <PageHeader title="Privacy Policy" bgImage="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1920" />
      
      <section className="py-40 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-20">
          <SectionHeader subtitle="Legal" title="Your Privacy Matters to Us" />
          
          <div className="space-y-12 text-gray-600 leading-relaxed text-justify">
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">1. Introduction</h3>
              <p>At Urban Glow Luxury Salon & Spa, we are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at hello@urbanglow.in.</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">2. Information We Collect</h3>
              <p>We collect personal information that you voluntarily provide to us when you register on the Website, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Website or otherwise when you contact us.</p>
              <ul className="list-disc ml-8 space-y-4">
                <li>Personal Data: Name, mobile number, email address, and service preferences.</li>
                <li>Payment Data: All payment information is stored by our payment processor and you should review its privacy policies.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">3. How We Use Your Information</h3>
              <p>We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">4. Digital Privacy</h3>
              <p>Our website uses cookies and similar tracking technologies to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Notice.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
