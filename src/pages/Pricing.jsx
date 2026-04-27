import React from 'react';
import { CreditCard, Percent, Clock, Check, Shield, Star, Sparkles, Gem, Hand, Scissors, Play, ChevronRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

const Pricing = () => {
  return (
    <div className="min-h-screen">
      <PageHeader title="Investment" bgImage="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920" />
      
      {/* 1. Redesigned Transparency Section */}
      <section className="py-40 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Transparency" title="Premium Services, Fair Investment" />
          <div className="grid md:grid-cols-3 gap-16 mt-20">
            {[
              { 
                c: "Hair Artistry", 
                i: [
                  { n: "Designer Haircut", p: "₹800+" }, 
                  { n: "Global Sunkissed Color", p: "₹3500+" }, 
                  { n: "Keratin Ritual", p: "₹4500+" }, 
                  { n: "Wash & Blowdry", p: "₹600+" }
                ],
                icon: Scissors
              },
              { 
                c: "Skin & Spa", 
                i: [
                  { n: "24K Gold Facial", p: "₹2500+" }, 
                  { n: "Detox Body Scrub", p: "₹1800+" }, 
                  { n: "Deep Tissue Massage", p: "₹2200+" }, 
                  { n: "Advanced Peels", p: "₹1500+" }
                ],
                icon: Sparkles
              },
              { 
                c: "Bridal & Event", 
                i: [
                  { n: "HD Bridal Ritual", p: "₹15000+" }, 
                  { n: "Airbrush Radiance", p: "₹22000+" }, 
                  { n: "Party Saree Draping", p: "₹800+" }, 
                  { n: "Engagement Prep", p: "₹8000+" }
                ],
                icon: Gem
              }
            ].map((cat, i) => (
              <div key={i} className="group p-16 rounded-[6rem] bg-stone-50 border-2 border-stone-100 hover:border-amber-500 hover:bg-white hover:shadow-2xl transition-all relative overflow-hidden">
                <div className="w-20 h-20 bg-amber-600/10 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-amber-600 transition-colors">
                  <cat.icon className="w-10 h-10 text-amber-600 group-hover:text-white" />
                </div>
                <h3 className="text-3xl font-black mb-10 text-gray-900 uppercase tracking-tighter">{cat.c}</h3>
                <div className="space-y-8">
                  {cat.i.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center group/item cursor-default border-b border-stone-200/50 pb-4">
                      <span className="text-gray-500 font-bold text-sm group-hover/item:text-gray-900 transition-colors">{item.n}</span>
                      <span className="text-amber-600 font-black text-sm">{item.p}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-16">
                  <Link to="/contact" className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-stone-900 group-hover:text-amber-600 transition-colors">
                    Reserve Now <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Membership Section */}
      <section className="py-40 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Exclusivity" title="The Urban Glow Circle Membership" />
          <div className="grid md:grid-cols-3 gap-12 mt-20">
            {[
              { t: "Silver Membership", p: "₹9,999/yr", d: "10% Off on all services + 2 complimentary Blowdry sessions.", c: "bg-white border-stone-200" },
              { t: "Gold Membership", p: "₹19,999/yr", d: "20% Off on all services + 4 complimentary Facials + Priority booking.", c: "bg-amber-600 text-white shadow-[0_30px_60px_rgba(217,119,6,0.3)] border-amber-500" },
              { t: "Platinum Elite", p: "₹34,999/yr", d: "30% Off on all services + Unlimited Treatments + Private Senior Stylist.", c: "bg-stone-900 text-white border-stone-800" }
            ].map((p, i) => (
              <div key={i} className={`p-16 rounded-[6rem] text-center border-4 flex flex-col justify-between hover:-translate-y-4 transition-all duration-700 ${p.c}`}>
                <div>
                  <h4 className="text-2xl font-black mb-8 uppercase tracking-tighter">{p.t}</h4>
                  <div className="text-6xl font-black mb-10 tracking-tight">{p.p}</div>
                  <p className="opacity-70 leading-relaxed mb-16 text-xs font-bold uppercase tracking-widest">{p.d}</p>
                </div>
                <Link to="/contact" className={`w-full py-6 rounded-[2.5rem] font-black uppercase tracking-widest text-[10px] shadow-xl hover:scale-105 transition-all ${p.c.includes('bg-white') ? 'bg-stone-900 text-white' : 'bg-white text-stone-900'}`}>Apply for Circle</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Happy Hours Section */}
      <section className="py-40 px-4 bg-white relative overflow-hidden">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 bg-stone-900 rounded-[6rem] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full blur-[100px]" />
            <div className="lg:w-1/2 p-20 lg:p-40 text-white relative z-10">
               <div className="inline-flex items-center gap-4 px-6 py-2 bg-amber-600 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-12 shadow-2xl animate-pulse"><Percent className="w-4 h-4" /> Happy Hours</div>
               <h2 className="text-6xl md:text-8xl font-light mb-12 leading-none uppercase tracking-tighter">Mon-Thu <br/> <span className="font-serif italic text-amber-500 underline decoration-white/10 underline-offset-[20px]">Radiance Blast</span></h2>
               <p className="text-white/30 text-xl mb-16 max-w-lg">Visit us between 10 AM and 3 PM on weekdays and enjoy a flat 15% discount on all standalone services. Happy skin, happy wallet.</p>
               <Link to="/contact" className="inline-block px-14 py-6 bg-white text-stone-950 rounded-full font-black shadow-2xl hover:bg-amber-600 hover:text-white transition-all uppercase tracking-widest text-xs">Book Weekday Slot</Link>
            </div>
            <div className="lg:w-1/2 h-[700px] w-full relative group">
              <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000" className="w-full h-full object-cover grayscale transition-all duration-[3s] group-hover:grayscale-0 group-hover:scale-110" alt="Special Offer" />
              <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-transparent transition-colors" />
            </div>
         </div>
      </section>

      {/* 4. Redesigned Protocols Section */}
      <section className="py-40 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32">
          <div className="lg:w-1/2 space-y-16">
            <SectionHeader subtitle="Protocols" title="Transparent Studio Policies" />
            <div className="space-y-12">
              {[
                { i: Clock, t: "Arrival Etiquette", d: "Please arrive 15 minutes before your scheduled slot to fully enjoy our consultation rituals and premium refreshments.", c: "1" },
                { i: Shield, t: "Health & Bio-Safety", d: "We maintain hospital-grade sterilization for all tools and stations. Your health is our primary commitment.", c: "2" },
                { i: CreditCard, t: "Cancellation Policy", d: "Kindly inform us 12 hours in advance for rescheduling. Late cancellations may incur a 15% service adjustment fee.", c: "3" }
              ].map((p, i) => (
                <div key={i} className="flex gap-10 group">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center font-black text-2xl text-amber-600 shadow-xl group-hover:bg-amber-600 group-hover:text-white transition-all border border-stone-100 flex-shrink-0">
                    <p.i className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-black text-xl text-gray-900 mb-3 uppercase tracking-widest">{p.t}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="absolute -inset-10 bg-amber-600/5 rounded-full blur-[100px]" />
             <div className="relative bg-white p-20 rounded-[6rem] shadow-2xl border border-stone-100 flex flex-col items-center text-center space-y-10 group cursor-pointer hover:border-amber-500 transition-colors">
                <div className="w-32 h-32 bg-stone-900 rounded-full flex items-center justify-center text-amber-500 group-hover:rotate-12 transition-transform">
                  <Play className="w-10 h-10 fill-current" />
                </div>
                <h5 className="text-4xl font-light italic serif text-gray-900 max-w-sm">Watch Our Full Quality & Bio-Safety Protocol Film</h5>
                <div className="h-px w-20 bg-stone-200" />
                <span className="text-amber-600 font-black text-[10px] uppercase tracking-[0.8em]">Click to Play</span>
             </div>
          </div>
        </div>
      </section>

      {/* 5. Redesigned Why Us Section - Premium Comparison */}
      <section className="py-40 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <SectionHeader subtitle="Why Us" title="The Urban Glow Advantage" />
          
          <div className="mt-24 grid md:grid-cols-2 gap-px bg-stone-200 rounded-[5rem] overflow-hidden shadow-2xl border-4 border-stone-900">
            <div className="bg-stone-50 p-20 text-center space-y-12">
               <h6 className="text-gray-400 font-black uppercase tracking-[0.4em] text-[10px] mb-10">Standard Salons</h6>
               {[ "1-3 Years Stylist Exp.", "Synthetic/Mixed Products", "Surface Level Cleaning", "Verbal Consultation Only" ].map((f, i) => (
                 <div key={i} className="flex flex-col items-center gap-4 text-gray-400">
                    <X className="w-6 h-6 text-red-400/30" />
                    <span className="font-bold text-sm">{f}</span>
                 </div>
               ))}
            </div>
            <div className="bg-stone-900 p-20 text-center space-y-12 relative">
               <div className="absolute top-0 right-0 p-8"><Star className="w-8 h-8 text-amber-500 fill-amber-500" /></div>
               <h6 className="text-amber-500 font-black uppercase tracking-[0.4em] text-[10px] mb-10">Urban Glow Premium</h6>
               {[ "8-15 Years Master Artists", "100% Organic Certified", "Medical Grade Sterilization", "Microscopic Digital Mapping" ].map((f, i) => (
                 <div key={i} className="flex flex-col items-center gap-4 text-white">
                    <Check className="w-6 h-6 text-amber-500" />
                    <span className="font-black text-sm uppercase tracking-widest">{f}</span>
                 </div>
               ))}
               <div className="pt-10">
                  <Link to="/contact" className="inline-block px-10 py-5 bg-amber-600 text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-all">Experience the Difference</Link>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;

