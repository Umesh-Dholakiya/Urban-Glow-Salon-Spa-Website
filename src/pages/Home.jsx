import React, { useState, useEffect } from 'react';
import { 
  Calendar, ArrowRight, Users, Sparkles, Award, ThumbsUp, 
  Check, Instagram, Facebook, Twitter, Phone, 
  Quote, Star, ChevronLeft, ChevronRight, Scissors, Gem, Flower2, Heart, Hand,
  Clock, Shield, Zap, Sparkle, Play, X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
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

  const testimonials = [
    { id: 1, name: "Priya Sharma", role: "Fashion Designer", text: "Urban Glow is the only place I trust. The professionalism and the luxury ambiance make every visit a highlight of my month.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Neha Patel", role: "Corporate Leader", text: "The team here is truly master of their craft. My bridal makeup was exactly how I imagined it—elegant and radiant.", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Aisha Khan", role: "Model", text: "Exceptional service and premium products. The facial ritual at Urban Glow is a spiritual experience for my skin.", rating: 5, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Riya Desai", role: "Influencer", text: "I love the vibe here! The staff is so friendly and they really understand modern trends. Best hair highlights in the city.", rating: 5, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" },
    { id: 5, name: "Sanya Gupta", role: "Artist", text: "The attention to detail is remarkable. From the coffee to the treatments, everything is designed to make you feel like royalty.", rating: 5, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" }
  ];

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] scale-110 hover:scale-100" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=90)' }} />
        <div className="relative z-20 max-w-5xl px-4">
          <p className="text-amber-400 uppercase tracking-[0.8em] mb-8 text-sm font-black animate-fade-in">Est. 2012 • Luxury Defined</p>
          <h1 className="text-7xl md:text-[10rem] font-light text-white mb-12 leading-none tracking-tighter uppercase">Artistry <br/> <span className="font-serif italic text-amber-500">In Every</span> Glow</h1>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <Link to="/contact" className="px-14 py-6 bg-amber-600 text-white rounded-full font-bold shadow-[0_20px_50px_rgba(217,119,6,0.5)] hover:bg-amber-700 transition-all flex items-center justify-center gap-3 text-lg"><Calendar className="w-6 h-6" /> Book Appointment</Link>
            <button onClick={() => setShowVideo(true)} className="px-14 py-6 bg-white/10 backdrop-blur-xl text-white border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all uppercase tracking-widest text-sm flex items-center gap-4 group">
              <Play className="w-5 h-5 fill-current group-hover:scale-125 transition-transform" /> Watch Film
            </button>
          </div>
        </div>
      </section>

      {/* 2. Redesigned Stats Bar - Floating Glassmorphism */}
      <section className="relative -mt-20 z-40 px-4">
        <div className="max-w-7xl mx-auto bg-black/20 backdrop-blur-3xl border border-white/20 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.3)] overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-black/10">
            {[
              { n: "15k+", l: "Loyal Clients", i: Users },
              { n: "180+", l: "Pro Treatments", i: Sparkles },
              { n: "30+", l: "Master Artists", i: Award },
              { n: "12+", l: "Years of Trust", i: Gem }
            ].map((s, i) => (
              <div key={i} className="p-10 flex flex-col items-center justify-center group hover:bg-white/5 transition-all">
                <div className="w-16 h-16 rounded-full bg-amber-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-all"><s.i className="w-7 h-7 text-amber-400" /></div>
                <h4 className="text-4xl font-black text-white mb-2 tracking-tighter">{s.n}</h4>
                <p className="text-amber-500 text-[10px] uppercase tracking-[0.4em] font-black group-hover:text-white transition-colors">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Welcome Story */}
      <section className="py-40 bg-white px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-center">
          <div className="relative">
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-amber-600/5 rounded-full -z-10 blur-3xl" />
            <div className="relative rounded-[6rem] overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-700">
              <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=90" className="w-full aspect-[4/5] object-cover object-center" alt="Salon" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
              <div className="absolute bottom-16 left-16 text-white">
                <p className="text-5xl font-black mb-2">4.9/5</p>
                <p className="text-xs uppercase tracking-[0.4em] font-bold opacity-80">Certified Excellence</p>
              </div>
            </div>
          </div>
          <div className="space-y-12">
            <div className="inline-flex items-center gap-4 px-6 py-2 bg-stone-100 rounded-full text-amber-600 text-[10px] font-black uppercase tracking-[0.4em]">Our Philosophy</div>
            <h2 className="text-7xl md:text-8xl font-light text-gray-900 leading-none">Where Luxury <br/> <span className="font-serif italic text-amber-600">Meets</span> Science</h2>
            <p className="text-gray-500 text-xl leading-relaxed text-justify">Since 2012, Urban Glow has been Surat's premier sanctuary for the discerning. We don't just provide services; we curate experiences that blend the latest dermatological science with the timeless art of hospitality. Every visit is a step toward your most radiant self.</p>
            <div className="grid grid-cols-2 gap-12 border-t border-stone-100 pt-12">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-white"><Shield className="w-6 h-6" /></div>
                <h5 className="font-black text-sm uppercase tracking-widest">Safe & Sterile</h5>
                <p className="text-xs text-gray-400">Hospital-grade hygiene protocols in every booth.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-white"><Zap className="w-6 h-6" /></div>
                <h5 className="font-black text-sm uppercase tracking-widest">Elite Tech</h5>
                <p className="text-xs text-gray-400">Advanced diagnostic tools for skin & hair analysis.</p>
              </div>
            </div>
            <Link to="/about" className="inline-flex items-center gap-4 px-12 py-5 bg-stone-900 text-white rounded-full font-bold hover:bg-amber-600 transition-all shadow-xl group">Learn Our Story <ArrowRight className="group-hover:translate-x-2 transition-transform" /></Link>
          </div>
        </div>
      </section>

      {/* 4. Featured Services */}
      <section className="py-40 bg-stone-50 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="The Menu" title="Our Signature Masterpieces" />
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { id: 1, icon: Scissors, title: "Hair Artistry", description: "Precision sculpting and global color techniques by master stylists." },
              { id: 2, icon: Sparkles, title: "Skin Radiance", description: "Clinical-grade facials using organic botanicals and modern tech." },
              { id: 3, icon: Gem, title: "Bridal Luxury", description: "Full HD and airbrush makeup rituals for the modern bride." }
            ].map(s => (
              <div key={s.id} className="bg-white p-16 rounded-[5rem] shadow-sm hover:shadow-2xl transition-all group border border-stone-100 flex flex-col items-start text-left">
                <div className="w-20 h-20 bg-stone-900 rounded-[2.5rem] flex items-center justify-center mb-10 group-hover:bg-amber-600 transition-colors"><s.icon className="w-10 h-10 text-white" /></div>
                <h3 className="text-3xl font-bold mb-6 text-gray-900">{s.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed mb-12">{s.description}</p>
                <Link to="/services" className="flex items-center gap-4 font-black text-amber-600 uppercase tracking-widest text-xs border-b-2 border-amber-600/20 pb-2 hover:border-amber-600 transition-all">View Full Menu</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Parallax Visual */}
      <section className="h-[700px] relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-stone-950/70 z-10" />
        <div className="absolute inset-0 bg-cover bg-center bg-fixed scale-110" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1920&q=90)' }} />
        <div className="relative z-20 text-center max-w-5xl px-4">
          <Quote className="w-20 h-20 text-amber-500 mx-auto mb-12 opacity-30" />
          <h2 className="text-5xl md:text-8xl text-white font-light italic serif mb-12 leading-tight">"Beauty is not in the face; beauty is a light in the heart, illuminated by perfect artistry."</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto" />
        </div>
      </section>

      {/* 6. Master Team */}
      <section className="py-40 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="The Artists" title="Guided by Creative Visionaries" />
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { id: 1, name: "Elena Rodriguez", role: "Artistic Director", image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=600&q=90" },
              { id: 2, name: "Sarah Chen", role: "Skin Aesthetician", image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=600&q=90" },
              { id: 3, name: "Anita Desai", role: "Master Makeup Artist", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=90" },
              { id: 4, name: "David Wilson", role: "Lead Spa Therapist", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=90" }
            ].map(m => (
              <div key={m.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-[5rem] mb-10 shadow-2xl aspect-[4/5]">
                  <img src={m.image} className="w-full h-full object-cover object-center grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" alt={m.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity p-12 flex flex-col justify-end">
                    <div className="flex gap-6 text-white mb-4"><Instagram className="hover:text-amber-400" /> <Facebook className="hover:text-amber-400" /></div>
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-3xl font-bold text-gray-900 mb-2">{m.name}</h4>
                  <p className="text-amber-600 text-[10px] uppercase tracking-[0.4em] font-black">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Redesigned Special Offer - Premium Side-by-Side */}
      <section className="py-40 bg-stone-950 px-4 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32">
          <div className="lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-amber-600 rounded-[6rem] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
            <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=90" className="relative rounded-[6rem] shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-1000 object-center" alt="Offer" />
            <div className="absolute -bottom-10 -right-10 z-20 bg-amber-600 p-12 rounded-[4rem] shadow-2xl border-[10px] border-stone-950 flex flex-col items-center justify-center transform group-hover:scale-110 transition-transform">
              <span className="text-6xl font-black text-white">30%</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-stone-950 font-black mt-1 text-center">Exclusive <br/> Offer</span>
            </div>
          </div>
          <div className="lg:w-1/2 text-white text-center lg:text-left space-y-12">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full text-amber-400 text-[10px] font-black uppercase tracking-[0.4em]">Limited Opportunity</div>
            <h2 className="text-6xl md:text-8xl font-light leading-none">The Royal <br/> <span className="font-serif italic text-amber-600 underline decoration-amber-600/20 underline-offset-[20px]">Transformation</span></h2>
            <p className="text-white/50 text-xl leading-relaxed text-justify lg:text-left">Elevate your ritual with our exclusive Summer Glow package. Book a Global Hair Color and a Signature Skincare Ritual today, and receive a complimentary 24K Gold Spa Pedicure. Experience the pinnacle of urban wellness.</p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start pt-8 border-t border-white/10">
               <Link to="/contact" className="px-14 py-6 bg-amber-600 text-white rounded-full font-black text-sm uppercase tracking-widest shadow-2xl hover:bg-white hover:text-stone-950 transition-all transform hover:-translate-y-2">Reserve Now</Link>
               <div className="flex items-center gap-4 text-white/40"><Clock className="w-6 h-6 text-amber-500" /> <span className="font-bold text-xs uppercase tracking-widest">Only 4 slots available</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Redesigned Social Proof Carousel */}
      <section className="py-40 bg-white px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative">
          <SectionHeader subtitle="Social Proof" title="Verified Glow Experiences" />
          
          <div className="relative mt-24">
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-20 z-30">
              <button onClick={prevTestimonial} className="w-20 h-20 bg-stone-900 rounded-full flex items-center justify-center shadow-2xl hover:bg-amber-600 transition-all text-white transform hover:-scale-x-110"><ChevronLeft className="w-10 h-10" /></button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-20 z-30">
              <button onClick={nextTestimonial} className="w-20 h-20 bg-stone-900 rounded-full flex items-center justify-center shadow-2xl hover:bg-amber-600 transition-all text-white transform hover:scale-110"><ChevronRight className="w-10 h-10" /></button>
            </div>

            <div className="relative p-16 md:p-32 bg-stone-50 rounded-[7rem] shadow-inner border border-stone-100 flex flex-col items-center justify-center min-h-[600px] group">
              <Quote className="w-32 h-32 text-amber-600/5 absolute top-12 left-12" />
              <div className="mb-12 relative">
                <div className="w-32 h-32 rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl rotate-6 group-hover:rotate-0 transition-transform duration-700 mx-auto">
                  <img src={testimonials[currentTestimonial].image} className="w-full h-full object-cover object-center" alt={testimonials[currentTestimonial].name} />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-amber-600 text-white p-3 rounded-2xl shadow-xl"><Sparkles className="w-6 h-6" /></div>
              </div>
              <div className="flex justify-center gap-2 mb-12">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-3xl md:text-5xl text-gray-800 font-light italic serif mb-16 leading-tight max-w-4xl transition-all duration-700 scale-95 opacity-50 animate-fade-in-slow">"{testimonials[currentTestimonial].text}"</p>
              <div className="text-center">
                <h5 className="text-2xl font-black text-gray-900 uppercase tracking-widest mb-2">{testimonials[currentTestimonial].name}</h5>
                <p className="text-amber-600 text-xs font-black uppercase tracking-[0.4em]">{testimonials[currentTestimonial].role}</p>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-16">
              {testimonials.map((_, i) => (
                <button 
                   key={i} 
                   onClick={() => setCurrentTestimonial(i)} 
                   className={`h-1.5 rounded-full transition-all duration-700 ${currentTestimonial === i ? 'w-20 bg-amber-600' : 'w-4 bg-stone-200'}`} 
                 />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Redesigned Final CTA - Immersive Dark Glow */}
      <section className="py-60 bg-stone-950 relative overflow-hidden px-4">
        <div className="absolute inset-0 bg-[url(https://www.transparenttextures.com/patterns/cubes.png)] opacity-10" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-amber-600/5 to-transparent" />
        <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-amber-600/10 rounded-full blur-[200px] animate-pulse-slow" />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-20">
          <div className="flex flex-col items-center">
            <span className="text-amber-500 font-black uppercase tracking-[0.8em] text-xs mb-12">Invitation to Elegance</span>
            <h2 className="text-7xl md:text-[12rem] text-white font-light mb-20 leading-none tracking-tighter uppercase select-none">Begin Your <br/> <span className="font-serif italic text-amber-500 drop-shadow-[0_0_50px_rgba(217,119,6,0.3)]">New Story</span></h2>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-16">
            <Link to="/contact" className="group relative px-20 py-8 bg-amber-600 text-white rounded-[3rem] font-black text-xl overflow-hidden shadow-[0_30px_100px_rgba(217,119,6,0.4)] transition-all transform hover:-translate-y-4">
              <span className="relative z-10">Reserve Your Slot</span>
              <div className="absolute inset-0 bg-stone-900 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
            </Link>
            
            <div className="flex items-center gap-10 group cursor-pointer bg-white/5 border border-white/10 p-6 rounded-[3rem] pr-16 hover:bg-white/10 transition-all border-dashed">
              <div className="w-20 h-20 rounded-[2rem] bg-amber-600 flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-all"><Phone className="w-8 h-8 text-white" /></div>
              <div className="text-left">
                <p className="text-[10px] opacity-40 uppercase font-black tracking-[0.4em] mb-2 text-white">Direct Line</p>
                <p className="text-3xl font-bold text-white tracking-tight">+91 98765 43210</p>
              </div>
            </div>
          </div>

          <div className="pt-32 grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5 max-w-4xl mx-auto opacity-30">
            {['Master Artists', 'luxury Ambience', 'Sterile Studio', 'Premium Products'].map(t => (
              <div key={t} className="flex items-center justify-center gap-3 text-xs font-bold text-white uppercase tracking-widest"><Sparkles className="w-4 h-4 text-amber-500" /> {t}</div>
            ))}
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

export default Home;
