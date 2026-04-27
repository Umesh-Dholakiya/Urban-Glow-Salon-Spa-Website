import React, { useState, useEffect } from 'react';
import { Scissors, Sparkles, Gem, Flower2, Hand, Heart, Check, Search, Zap, Smile, ChevronLeft, ChevronRight, Clock, Star, Shield, Play } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

const Services = () => {
  const [currentResult, setCurrentResult] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (showVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showVideo]);

  const services = [
    { id: 1, icon: Scissors, title: "Haircut & Styling", description: "Precision cuts and creative styling.", price: "₹300 - ₹1,500", features: ["Cutting", "Coloring", "Styling"] },
    { id: 2, icon: Sparkles, title: "Facial & Skincare", description: "Rejuvenating advanced skincare.", price: "₹800 - ₹3,500", features: ["Cleansing", "Anti-Aging", "Hydration"] },
    { id: 3, icon: Gem, title: "Bridal Makeup", description: "Exquisite bridal HD packages.", price: "₹5,000 - ₹25,000", features: ["HD Makeup", "Airbrush", "Draping"] },
    { id: 4, icon: Flower2, title: "Spa & Massage", description: "Relaxing body and soul therapies.", price: "₹1,000 - ₹5,000", features: ["Swedish", "Deep Tissue", "Aroma"] },
    { id: 5, icon: Hand, title: "Manicure & Pedicure", description: "Luxurious nail and foot care.", price: "₹500 - ₹2,000", features: ["Classic", "Gel Nails", "Spa"] },
    { id: 6, icon: Heart, title: "Body Wellness", description: "Holistic detoxification treatments.", price: "₹1,200 - ₹4,000", features: ["Scrub", "Wrap", "Steam"] }
  ];

  const results = [
    { id: 1, before: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=100", after: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=100", title: "Global Hair Color Ritual" },
    { id: 2, before: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=100", after: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=100", title: "Advanced Hydra-Facial" },
    { id: 3, before: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=100", after: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=100", title: "HD Bridal Transformation" },
    { id: 4, before: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=100", after: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=100", title: "Detox Body Polish" },
    { id: 5, before: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=100", after: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=100", title: "Luxury Nail Artistry" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentResult((prev) => (prev + 1) % (results.length - 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [results.length]);

  return (
    <div className="min-h-screen">
      <PageHeader title="Our Services" bgImage="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=100" />

      {/* 1. Main Services Selection */}
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="The Selection" title="Luxury Treatments from Head to Toe" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map(s => (
              <div key={s.id} className="p-12 rounded-[5rem] bg-stone-50 border border-transparent hover:border-amber-200 hover:bg-white hover:shadow-2xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/5 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform" />
                <div className="w-20 h-20 bg-amber-100 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-amber-600 transition-all"><s.icon className="w-10 h-10 text-amber-600 group-hover:text-white" /></div>
                <h3 className="text-3xl font-bold mb-6 text-gray-900">{s.title}</h3>
                <p className="text-gray-500 mb-10 leading-relaxed">{s.description}</p>
                <ul className="space-y-4 mb-10">
                  {s.features.map((f, i) => <li key={i} className="flex items-center gap-4 text-sm font-bold text-gray-700"><Check className="w-4 h-4 text-amber-600" /> {f}</li>)}
                </ul>
                <div className="flex justify-between items-center pt-8 border-t border-stone-200">
                  <span className="text-amber-600 font-black text-xl">{s.price}</span>
                  <Link to="/contact" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-900 border-b-2 border-amber-600 pb-1 hover:text-amber-600 transition-colors">Reserve</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Workflow Section */}
      <section className="py-32 bg-stone-900 text-white px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Quality Control" title="Our Precise Treatment Workflow" light={true} />
          <div className="grid md:grid-cols-4 gap-12 text-center relative">
            {[
              { i: Search, t: "Analysis", d: "Microscopic scalp and skin study." },
              { i: Zap, t: "Curation", d: "Product matching for your DNA." },
              { i: Scissors, t: "Precision", d: "Execution by senior specialists." },
              { i: Smile, t: "Refresh", d: "Final touches and care tips." }
            ].map((p, i) => (
              <div key={i} className="space-y-6 group">
                <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto group-hover:bg-amber-600 group-hover:scale-110 transition-all shadow-xl relative">
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-xs font-black">{i + 1}</span>
                  <p.i className="w-10 h-10 text-amber-400 group-hover:text-white" />
                </div>
                <h4 className="text-xl font-bold">{p.t}</h4>
                <p className="text-white/30 text-sm leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Redesigned Results Section - Auto Rotating Carousel */}
      <section className="py-40 bg-stone-50 px-4 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Results" title="Visual Proof of Our Expertise" />

          <div className="relative mt-20">
            <div className="flex transition-transform duration-1000 ease-in-out gap-10" style={{ transform: `translateX(-${currentResult * 50}%)` }}>
              {results.map((r) => (
                <div key={r.id} className="min-w-[calc(50%-20px)] bg-white rounded-[5rem] p-10 shadow-2xl border border-stone-100 flex flex-col gap-10 group hover:-translate-y-4 transition-transform duration-500">
                  <div className="grid grid-cols-2 gap-6 h-[400px]">
                    <div className="relative rounded-[3rem] overflow-hidden group bg-stone-200">
                      <img src={r.before} className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110" alt="" />
                      <div className="absolute inset-0 bg-black/10" />
                      <div className="absolute top-6 left-6 z-20 bg-stone-900/95 backdrop-blur-xl px-6 py-2 rounded-full text-[10px] text-white font-black uppercase tracking-[0.2em] border border-white/10 shadow-2xl">Before</div>
                    </div>
                    <div className="relative rounded-[3rem] overflow-hidden group bg-stone-200">
                      <img src={r.after} className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110" alt="" />
                      <div className="absolute top-6 left-6 z-20 bg-amber-600 px-6 py-2 rounded-full text-[10px] text-white font-black uppercase tracking-[0.2em] shadow-2xl border border-amber-500">After</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-6">
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">{r.title}</h4>
                      <p className="text-amber-600 text-[10px] uppercase tracking-[0.4em] font-black">Transform Case #{r.id}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4 mt-20">
              {[...Array(results.length - 1)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentResult(i)}
                  className={`h-1.5 rounded-full transition-all duration-700 ${currentResult === i ? 'w-24 bg-amber-600' : 'w-6 bg-stone-200'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Redesigned Value Section - Premium Pricing Cards */}
      <section className="py-40 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Value" title="Signature Curation Bundles" />
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { t: "Pre-Bridal Ritual", p: "₹18,000", d: "5 Days of intensive holistic therapy.", f: ["Full Body Silk Polish", "Advanced Bridal Glow Facial", "Keratin Hair Hydration Ritual", "Signature Aroma Massage", "Luxury Nail Artistry"] },
              { t: "Party Ready", p: "₹5,500", d: "Quick 2-hour high-impact transformation.", f: ["Red Carpet Blowdry Styling", "HD Celebrity Party Makeup", "Gel Nail Extension Overlay", "Quick Facial Refresh", "Complimentary Refreshment"] },
              { t: "The Gentleman", p: "₹3,200", d: "Grooming for the modern discerning man.", f: ["Advanced Precision Haircut", "Designer Beard Sculpting", "Deep Pore Detox Cleanup", "Stress-Relief Head Massage", "Premium Hair Styling"] }
            ].map((p, i) => (
              <div key={i} className="group p-16 rounded-[6rem] border-2 border-stone-50 text-center flex flex-col items-center hover:border-amber-500 transition-all shadow-xl bg-stone-50 hover:bg-white relative overflow-hidden">
                {i === 1 && <div className="absolute top-10 right-10 bg-amber-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">Best Seller</div>}
                <div className="w-24 h-24 bg-amber-600/10 rounded-[2.5rem] flex items-center justify-center mb-10 group-hover:bg-amber-600 transition-colors">
                  <Gem className="w-10 h-10 text-amber-600 group-hover:text-white" />
                </div>
                <h4 className="text-3xl font-black mb-4 uppercase tracking-tighter text-gray-900">{p.t}</h4>
                <p className="text-gray-400 text-sm mb-10 italic">{p.d}</p>
                <div className="text-6xl font-black text-amber-600 mb-12 tracking-tight">{p.p}</div>
                <ul className="space-y-6 mb-16 text-left w-full border-t border-stone-200 pt-10">
                  {p.f.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-xs font-bold text-gray-600">
                      <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0"><Check className="w-3 h-3 text-amber-600" /></div>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="w-full py-6 bg-stone-900 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-xs hover:bg-amber-600 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.2)] transform hover:-translate-y-2">Book Bundle Now</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Redesigned Expert Consultation Section (Formerly Diagnosis) */}
      <section className="py-40 px-4 bg-stone-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-amber-600/5 to-transparent" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32 relative z-10">
          <div className="lg:w-1/2 space-y-12">
            <div className="inline-flex items-center gap-4 px-6 py-2 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-500 text-[10px] font-black uppercase tracking-[0.4em]">Personalized Artistry</div>
            <h2 className="text-6xl md:text-[10rem] text-white font-light leading-none tracking-tighter uppercase">The <br /> <span className="font-serif italic text-amber-600 drop-shadow-[0_0_30px_rgba(217,119,6,0.2)]">Consultation</span></h2>
            <p className="text-white/40 text-xl leading-relaxed text-justify">Before the first cut or the first touch, we listen. Every journey at Urban Glow begins with a deep clinical analysis of your unique skin and hair DNA. Using advanced diagnostic tools, our senior artists curate a treatment path designed exclusively for you.</p>

            <div className="flex flex-col sm:flex-row gap-10">
               <div className="flex items-center gap-6 group cursor-pointer" onClick={() => setShowVideo(true)}>
                  <div className="w-20 h-20 bg-amber-600 rounded-[2rem] flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-all">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                  <div>
                    <span className="block text-white font-black uppercase tracking-widest text-sm">Watch Process</span>
                    <span className="text-amber-500 text-[10px] font-black uppercase tracking-widest opacity-60">1:30 mins Reel</span>
                  </div>
               </div>
               <div className="h-px sm:h-20 w-full sm:w-px bg-white/10" />
               <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center text-amber-500">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="block text-white font-black uppercase tracking-widest text-sm">Free Analysis</span>
                    <span className="text-white/30 text-[10px] font-black uppercase tracking-widest">No hidden costs</span>
                  </div>
               </div>
            </div>

            <div className="pt-12 border-t border-white/10">
              <Link to="/contact" className="inline-block px-14 py-6 bg-white text-stone-950 rounded-full font-black uppercase tracking-widest text-xs hover:bg-amber-600 hover:text-white transition-all shadow-2xl">Start Your Diagnosis</Link>
            </div>
          </div>

          <div className="lg:w-1/2 relative group">
            <div className="absolute -inset-10 bg-amber-600 rounded-full opacity-10 blur-[120px] animate-pulse-slow" />
            <div className="relative aspect-square bg-white/5 backdrop-blur-3xl rounded-[8rem] border border-white/10 p-16 flex flex-col justify-center overflow-hidden">
               <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-600/20 rounded-full blur-[80px]" />
               <SectionHeader subtitle="F.A.Q" title="Expert Insights" light={true} />
               <div className="space-y-12 mt-10">
                  {[
                    { q: "How do you match color to my skin?", a: "We use spectral analysis to match undertones perfectly." },
                    { q: "Can I book a session for today?", a: "We recommend booking 24h ahead for senior artists." },
                    { q: "Do you use organic products?", a: "Exclusively certified premium organic brands." }
                  ].map((f, i) => (
                    <div key={i} className="group/item cursor-pointer">
                      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-6">
                        <p className="text-white text-sm font-bold tracking-wide group-hover/item:text-amber-500 transition-colors">{f.q}</p>
                        <ChevronRight className="w-5 h-5 text-amber-600 group-hover/item:translate-x-2 transition-transform" />
                      </div>
                      <p className="text-white/30 text-xs italic opacity-0 group-hover/item:opacity-100 transition-opacity duration-700">{f.a}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-[200] bg-stone-950/98 backdrop-blur-xl flex items-center justify-center p-10">
          <div className="absolute top-10 right-10 z-[210]">
            <button onClick={() => setShowVideo(false)} className="w-16 h-16 bg-amber-600 border border-amber-500 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-stone-950 transition-all shadow-2xl">
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="w-full max-w-6xl aspect-video rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              title="Studio Reel"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;

