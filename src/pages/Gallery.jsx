import React, { useState, useEffect } from 'react';
import { Play, Camera, Quote, Star, Instagram, Facebook, Twitter, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';

const Gallery = () => {
  const [selected, setSelected] = useState(null);
  const [currentReview, setCurrentReview] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selected || showVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selected, showVideo]);

  const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=100", category: "Hair", title: "Signature Color", related: [ "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 2, src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=100", category: "Skin", title: "Glow Facial", related: [ "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 3, src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=100", category: "Bridal", title: "Royal Makeup", related: [ "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 4, src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=100", category: "Spa", title: "Aroma Therapy", related: [ "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 5, src: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=100", category: "Nails", title: "Luxe Nail Art", related: [ "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1595475241949-0f02409746c1?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 6, src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=100", category: "Bridal", title: "Bridal Glow", related: [ "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 7, src: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=1200&q=100", category: "Skin", title: "Dermal Care", related: [ "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 8, src: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=1200&q=100", category: "Hair", title: "Glam Waves", related: [ "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=100" ] },
    { id: 9, src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=100", category: "Bridal", title: "Royal Curation", related: [ "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=100", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=100" ] }
  ];

  const reviews = [
    { id: 1, name: "Priya Sharma", role: "Fashion Designer", text: "Urban Glow is the only place I trust. The professionalism and the luxury ambiance make every visit a highlight of my month.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=100" },
    { id: 2, name: "Neha Patel", role: "Corporate Leader", text: "The team here is truly master of their craft. My bridal makeup was exactly how I imagined it—elegant and radiant.", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=100" },
    { id: 3, name: "Aisha Khan", role: "Model", text: "Exceptional service and premium products. The facial ritual at Urban Glow is a spiritual experience for my skin.", rating: 5, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=100" },
    { id: 4, name: "Riya Desai", role: "Influencer", text: "I love the vibe here! The staff is so friendly and they really understand modern trends. Best hair highlights in the city.", rating: 5, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=100" },
    { id: 5, name: "Sanya Gupta", role: "Artist", text: "The attention to detail is remarkable. From the coffee to the treatments, everything is designed to make you feel like royalty.", rating: 5, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=100" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <div className="min-h-screen">
      <PageHeader title="Our Gallery" bgImage="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1920&q=100" />
      
      {/* 1. Redesigned Portfolio Section */}
      <section className="py-40 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Portfolio" title="A Visual Showcase of Elegance" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-20">
            {galleryImages.map(img => (
              <div key={img.id} className="relative group overflow-hidden rounded-[5rem] cursor-pointer shadow-2xl h-[500px]" onClick={() => setSelected(img)}>
                <img src={img.src} className="w-full h-full object-cover object-center transition-transform duration-[2s] group-hover:scale-110" alt={img.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-16 flex flex-col justify-end">
                  <div className="mb-6 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                    <p className="text-amber-400 text-[10px] font-black uppercase tracking-[0.5em] mb-4">{img.category}</p>
                    <h4 className="text-white text-4xl font-bold mb-6">{img.title}</h4>
                    <div className="flex items-center gap-4 text-white/60 text-xs font-bold uppercase tracking-widest border-t border-white/10 pt-6">
                      <Maximize2 className="w-4 h-4 text-amber-500" /> View Showcase
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Reel Section */}
      <section className="py-40 bg-stone-900 px-4 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32 relative z-10">
          <div className="lg:w-1/2 space-y-12">
            <div className="inline-flex items-center gap-4 px-6 py-2 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-500 text-[10px] font-black uppercase tracking-[0.4em]">Inside the Studio</div>
            <h2 className="text-6xl md:text-8xl font-light leading-none uppercase tracking-tighter">The Pulse of <br/> <span className="font-serif italic text-amber-600 underline decoration-amber-600/20 underline-offset-[20px]">Our Artistry</span></h2>
            <p className="text-white/40 text-xl leading-relaxed text-justify">Watch our senior artists in action as they blend precision with passion. This isn't just service; it's a performance of beauty and science combined.</p>
            <div className="flex items-center gap-10 group cursor-pointer" onClick={() => setShowVideo(true)}>
              <div className="w-24 h-24 rounded-[2.5rem] bg-amber-600 flex items-center justify-center shadow-[0_20px_50px_rgba(217,119,6,0.3)] group-hover:scale-110 transition-all group-hover:rotate-12">
                <Play className="fill-white w-8 h-8" />
              </div>
              <div>
                <span className="block text-2xl font-black uppercase tracking-tighter text-white">Play Studio Reel</span>
                <span className="text-amber-500 text-[10px] font-black uppercase tracking-widest opacity-60">Duration: 1:45 mins</span>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative w-full group" onClick={() => setShowVideo(true)}>
            <div className="absolute -inset-4 bg-amber-600 rounded-[6rem] opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
            <div className="w-full aspect-[4/3] bg-stone-800 rounded-[6rem] shadow-2xl overflow-hidden border border-white/10 flex items-center justify-center cursor-pointer relative">
               <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80" className="absolute inset-0 w-full h-full object-cover object-center opacity-60 group-hover:scale-110 transition-transform duration-[3s]" alt="Video Thumbnail" />
               <div className="absolute inset-0 bg-stone-900/40" />
               <div className="relative z-10 w-32 h-32 rounded-full border-2 border-white/20 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform duration-700">
                <Play className="w-12 h-12 text-white fill-white animate-pulse" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Redesigned Real Life Section */}
      <section className="py-40 bg-stone-50 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <SectionHeader subtitle="Real Life" title="Glow Diaries by Our Clients" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mt-20">
            {[
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=100",
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=100"
            ].map((src, i) => (
              <div key={i} className="aspect-[3/4] bg-white rounded-[3rem] p-3 shadow-xl border border-stone-100 hover:-translate-y-6 transition-all duration-700 group relative overflow-hidden">
                <img src={src} className="w-full h-full object-cover object-center rounded-[2rem] group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0" alt={`Client Glow ${i}`} />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-stone-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-[10px] font-black uppercase tracking-widest">Verified Guest #{i + 100}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-24 flex items-center justify-center gap-10">
            <p className="text-gray-400 font-black uppercase tracking-[0.4em] text-[10px] flex items-center gap-4">
              <Instagram className="text-amber-600 w-5 h-5" /> Join 15,000+ Glow Stories
            </p>
            <div className="h-px w-20 bg-stone-200" />
            <Link to="/contact" className="text-amber-600 font-black uppercase tracking-[0.4em] text-[10px] hover:text-stone-900 transition-colors border-b-2 border-amber-600/20 pb-1">Tag #UrbanGlow</Link>
          </div>
        </div>
      </section>

      {/* 4. Redesigned Review Carousel Section */}
      <section className="py-20 px-4 bg-white overflow-hidden min-h-[80vh] flex items-center">
        <div className="max-w-7xl mx-auto w-full">
           <SectionHeader subtitle="Testimonials" title="Voices of the Urban Elite" />
           
           <div className="relative mt-20">
             <div className="flex transition-transform duration-1000 ease-in-out" style={{ transform: `translateX(-${currentReview * 100}%)` }}>
               {reviews.map((rev) => (
                 <div key={rev.id} className="min-w-full flex flex-col items-center justify-center px-4">
                   <div className="bg-stone-50 p-12 md:p-20 rounded-[7rem] shadow-inner relative max-w-5xl w-full border border-stone-100 group">
                      <div className="absolute top-10 right-10 text-amber-600/5 group-hover:text-amber-600/10 transition-colors"><Quote className="w-48 h-48" /></div>
                      
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-xl mb-8 rotate-6 group-hover:rotate-0 transition-transform duration-700">
                          <img src={rev.image} className="w-full h-full object-cover object-center" alt={rev.name} />
                        </div>
                        
                        <div className="flex justify-center gap-2 mb-8 text-amber-500">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />)}
                        </div>
                        
                        <h3 className="text-2xl md:text-4xl font-light italic serif text-gray-800 leading-tight mb-10 max-w-4xl">"{rev.text}"</h3>
                        
                        <div className="space-y-2">
                          <p className="font-black text-gray-900 uppercase tracking-[0.4em] text-xs">{rev.name}</p>
                          <p className="text-amber-600 text-[10px] font-black uppercase tracking-[0.5em]">{rev.role}</p>
                        </div>
                      </div>
                   </div>
                 </div>
               ))}
             </div>

             <div className="flex justify-center gap-4 mt-16">
               {reviews.map((_, i) => (
                 <button 
                   key={i} 
                   onClick={() => setCurrentReview(i)} 
                   className={`h-1.5 rounded-full transition-all duration-700 ${currentReview === i ? 'w-20 bg-amber-600' : 'w-4 bg-stone-200'}`} 
                 />
               ))}
             </div>
           </div>
        </div>
      </section>

      {/* Image Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-[200] bg-stone-950/98 backdrop-blur-xl flex flex-col items-center p-10 overflow-y-auto">
           <div className="absolute top-10 right-10 flex gap-6 z-[210]">
             <button onClick={() => setSelected(null)} className="w-16 h-16 bg-amber-600 border border-amber-500 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-stone-950 transition-all shadow-2xl">
               <X className="w-8 h-8" />
             </button>
           </div>

           <div className="max-w-7xl w-full flex flex-col gap-20 py-20" onClick={e => e.stopPropagation()}>
              <div className="text-center space-y-6">
                <p className="text-amber-500 text-xs font-black uppercase tracking-[0.8em]">{selected.category} Showcase</p>
                <h2 className="text-6xl md:text-8xl text-white font-light uppercase tracking-tighter leading-none">{selected.title}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 row-span-2 h-[800px] rounded-[5rem] overflow-hidden shadow-2xl border border-white/10">
                   <img src={selected.src} className="w-full h-full object-cover object-center" alt="Main" />
                </div>
                {selected.related.map((img, i) => (
                  <div key={i} className="h-[380px] rounded-[4rem] overflow-hidden shadow-xl border border-white/10 group">
                    <img src={img} className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-[2s]" alt={`Related ${i}`} />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link to="/contact" className="inline-block px-16 py-6 bg-amber-600 text-white rounded-full font-black uppercase tracking-widest text-xs hover:bg-white hover:text-stone-900 transition-all shadow-2xl">Book This Look</Link>
              </div>
           </div>
        </div>
      )}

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

export default Gallery;

