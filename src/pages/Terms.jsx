import React from 'react';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';

const Terms = () => {
  return (
    <div className="min-h-screen">
      <PageHeader title="Terms of Service" bgImage="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1920" />
      
      <section className="py-40 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-20">
          <SectionHeader subtitle="Legal" title="Guidelines for Our Sanctuary" />
          
          <div className="space-y-12 text-gray-600 leading-relaxed text-justify">
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">1. Agreement to Terms</h3>
              <p>These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Urban Glow Luxury Salon & Spa ("we," "us" or "our"), concerning your access to and use of our services.</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">2. Appointment Policies</h3>
              <p>By booking an appointment with us, you agree to our studio protocols, including our arrival etiquette and cancellation policies. We reserve the right to refuse service to anyone who violates our sanctuary's peace and hygiene standards.</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">3. Intellectual Property Rights</h3>
              <p>Unless otherwise indicated, the Website is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Website are owned or controlled by us.</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">4. Governing Law</h3>
              <p>These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Surat, Gujarat.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
