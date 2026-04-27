import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, Coffee, Zap, Globe, Heart, Users, Music, Map, Check, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';

const About = () => {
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

  const teamMembers = [
    { id: 1, name: "Elena Rodriguez", role: "Artistic Director", image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=600&q=90" },
    { id: 2, name: "Sarah Chen", role: "Skin Aesthetician", image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=600&q=90" },
    { id: 3, name: "Anita Desai", role: "Master Makeup Artist", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=90" },
    { id: 4, name: "David Wilson", role: "Lead Spa Therapist", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=90" }
  ];

  return (
    <div className="min-h-screen">
      <PageHeader title="Our Legacy" bgImage="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=100" />
      
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative group cursor-pointer" onClick={() => setShowVideo(true)}>
             <div className="absolute -inset-4 bg-amber-600 rounded-[6rem] opacity-0 group-hover:opacity-20 blur-2xl transition-opacity" />
             <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=100" className="rounded-[5rem] shadow-2xl relative z-10 border-[15px] border-white object-cover object-center" alt="About" />
             <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl"><Play className="w-8 h-8 text-amber-600 fill-amber-600" /></div>
             </div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-600 rounded-full flex items-center justify-center border-[10px] border-white shadow-2xl z-20"><Award className="w-12 h-12 text-white" /></div>
          </div>
          <div>
            <SectionHeader subtitle="Since 2012" title="Crafting Excellence for Over a Decade" />
            <p className="text-gray-600 text-lg leading-relaxed mb-10 text-justify">Founded in the heart of Surat, Urban Glow began with a simple vision: to redefine the luxury salon experience. Our founder, Anita Desai, believed that beauty services should be more than just a routine—they should be a ritual of self-love. Today, we stand as the city's most awarded destination for bridal artistry and skin wellness.</p>
            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-stone-100">
              <div><h4 className="text-4xl font-bold text-amber-600">12k+</h4><p className="text-gray-400 text-[10px] uppercase font-black mt-2 tracking-widest">Transformations</p></div>
              <div><h4 className="text-4xl font-bold text-amber-600">100%</h4><p className="text-gray-400 text-[10px] uppercase font-black mt-2 tracking-widest">Organic Choice</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Our DNA" title="Values That Guide Us Every Day" />
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { t: "Integrity", d: "We are honest about what works for you, using only what your skin needs.", i: ShieldCheck },
              { t: "Creativity", d: "Constant innovation in techniques to match global fashion standards.", i: Zap },
              { t: "Sanity", d: "A hygienic environment designed to calm your mind and soul.", i: Coffee }
            ].map((v, i) => (
              <div key={i} className="p-12 bg-white rounded-[4rem] text-center border border-stone-100 hover:shadow-2xl transition-all">
                <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-8"><v.i className="w-8 h-8 text-amber-600" /></div>
                <h4 className="text-2xl font-bold mb-4">{v.t}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-4 bg-stone-900">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Expertise" title="The Creative Minds Behind the Glow" light={true} />
          <div className="grid md:grid-cols-4 gap-10">
            {teamMembers.map(m => (
              <div key={m.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-[3rem] mb-6 aspect-[4/5] shadow-2xl">
                  <img src={m.image} className="w-full h-full object-cover object-center grayscale transition-all duration-700 group-hover:grayscale-0" alt={m.name} />
                  <div className="absolute inset-0 bg-amber-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-white font-bold text-xl mb-1">{m.name}</h4>
                <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Redesigned Accolades Section */}
      <section className="py-40 px-4 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32">
          <div className="lg:w-1/2 space-y-16">
            <div>
              <SectionHeader subtitle="Accolades" title="Recognized for World-Class Service" />
              <p className="text-gray-500 text-lg leading-relaxed mt-8">Our commitment to excellence has been recognized by industry leaders across the nation. We take pride in setting the gold standard for luxury wellness.</p>
            </div>
            <div className="space-y-8">
              {[
                { y: "2024", t: "No. 1 Luxury Salon in Surat", d: "Lifestyle Magazine Excellence Awards", i: Award },
                { y: "2022", t: "Excellence in Bridal Artistry", d: "National Beauty & Wellness Forum", i: Heart },
                { y: "2019", t: "Best Spa Ambiance Design", d: "Gujarat Architecture & Decor Hub", i: Zap }
              ].map((a, i) => (
                <div key={i} className="flex gap-10 items-start p-10 bg-stone-50 rounded-[4rem] border border-stone-100 hover:border-amber-500 hover:bg-white hover:shadow-2xl transition-all group">
                  <div className="w-20 h-20 bg-amber-600/10 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-600 transition-colors">
                    <a.i className="w-8 h-8 text-amber-600 group-hover:text-white" />
                  </div>
                  <div>
                    <span className="text-4xl font-black text-amber-600/20 block mb-2">{a.y}</span>
                    <h5 className="font-black text-xl text-gray-900 mb-2">{a.t}</h5>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{a.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-10 bg-amber-600/5 rounded-full blur-[100px]" />
            <div className="relative rounded-[6rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)] transform rotate-3 hover:rotate-0 transition-transform duration-1000">
              <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=100" className="w-full aspect-[4/5] object-cover object-center" alt="Awards" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
              <div className="absolute bottom-16 left-16 text-white">
                <p className="text-6xl font-black mb-4">12+</p>
                <p className="text-xs font-black uppercase tracking-[0.5em] opacity-60">National Honors Received</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Redesigned The Sanctuary Section - Staggered Grid */}
      <section className="py-40 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="The Sanctuary" title="A Space Designed for Serenity" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Column 1: Small Top, Big Bottom */}
            <div className="space-y-8">
              <div className="h-[300px] rounded-[3rem] overflow-hidden shadow-xl group">
                <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 1" />
              </div>
              <div className="h-[450px] rounded-[3rem] overflow-hidden shadow-2xl group">
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 5" />
              </div>
            </div>

            {/* Column 2: Big Top, Small Bottom */}
            <div className="space-y-8 transform -translate-y-12">
              <div className="h-[450px] rounded-[3rem] overflow-hidden shadow-2xl group">
                <img src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 2" />
              </div>
              <div className="h-[300px] rounded-[3rem] overflow-hidden shadow-xl group">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 6" />
              </div>
            </div>

            {/* Column 3: Small Top, Big Bottom */}
            <div className="space-y-8">
              <div className="h-[300px] rounded-[3rem] overflow-hidden shadow-xl group">
                <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 3" />
              </div>
              <div className="h-[450px] rounded-[3rem] overflow-hidden shadow-2xl group">
                <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 7" />
              </div>
            </div>

            {/* Column 4: Big Top, Small Bottom */}
            <div className="space-y-8 transform -translate-y-12">
              <div className="h-[450px] rounded-[3rem] overflow-hidden shadow-2xl group">
                <img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 4" />
              </div>
              <div className="h-[300px] rounded-[3rem] overflow-hidden shadow-xl group">
                <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=100" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" alt="Sanctuary 8" />
              </div>
            </div>
          </div>

          <div className="mt-40 grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[ { i: Music, t: "Immersive Audio", d: "High-fidelity spatial sound." }, { i: Coffee, t: "Artisan Bar", d: "Freshly brewed luxury blends." }, { i: Map, t: "Private Valet", d: "Secure and seamless parking." }, { i: ShieldCheck, t: "Bio-Secure", d: "Hospital-grade air filtration." } ].map((f, i) => (
              <div key={i} className="group p-10 bg-white rounded-[3rem] shadow-sm hover:shadow-2xl transition-all border border-stone-100 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-stone-50 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <f.i className="w-8 h-8 text-amber-600 group-hover:text-white" />
                </div>
                <h6 className="font-black text-xs uppercase tracking-widest mb-3">{f.t}</h6>
                <p className="text-gray-400 text-[10px] leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Redesigned Commitment Section */}
      <section className="py-40 px-4 bg-stone-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="w-24 h-24 bg-white/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-16 border border-white/10 group hover:bg-amber-600 transition-all cursor-pointer">
            <Globe className="w-10 h-10 text-amber-500 group-hover:text-white" />
          </div>
          <h2 className="text-6xl md:text-8xl text-white font-light mb-12 leading-none uppercase tracking-tighter">Conscious <br/> <span className="font-serif italic text-amber-600">Luxury</span></h2>
          <p className="text-white/40 text-xl leading-relaxed mb-16 max-w-3xl mx-auto italic">"We believe true beauty is an act of kindness. That's why 1% of our revenue goes directly to child education programs in rural Surat."</p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <div className="flex items-center gap-4 px-10 py-6 bg-white/5 border border-white/10 rounded-full">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center shadow-2xl"><Check className="w-5 h-5 text-white" /></div>
              <span className="text-white font-black text-[10px] uppercase tracking-widest">Verified NGO Partner</span>
            </div>
            <div className="flex items-center gap-4 px-10 py-6 bg-white/5 border border-white/10 rounded-full">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center shadow-2xl"><Users className="w-5 h-5 text-white" /></div>
              <span className="text-white font-black text-[10px] uppercase tracking-widest">15,000+ Kids Impacted</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-40 px-4 text-center bg-white">
        <SectionHeader subtitle="Connect" title="Be Part of Our Journey" />
        <Link to="/contact" className="inline-block px-20 py-8 bg-stone-900 text-white rounded-full font-black shadow-[0_30px_60px_rgba(0,0,0,0.2)] hover:bg-amber-600 transition-all uppercase tracking-widest text-sm transform hover:-translate-y-4">Join the Elite Circle</Link>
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

export default About;

