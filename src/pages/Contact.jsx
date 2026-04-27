import React from 'react';
import { MapPin, Phone, Mail, ChevronDown, Instagram, Facebook, Youtube, Twitter, Map, Briefcase } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeader from '../components/SectionHeader';

const Contact = () => {
  return (
    <div className="min-h-screen">
      <PageHeader title="Get in Touch" bgImage="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920" />
      
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <SectionHeader subtitle="Contact" title="Let's Plan Your Glow" />
            <div className="space-y-8">
              <div className="flex gap-8 group"><div className="w-16 h-16 bg-stone-50 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-all"><MapPin /></div><div><h4 className="text-xl font-bold mb-1">Our Flagship</h4><p className="text-gray-500">Shop No. 12, VIP Plaza, Vesu Main Road, Surat</p></div></div>
              <div className="flex gap-8 group"><div className="w-16 h-16 bg-stone-50 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-all"><Phone /></div><div><h4 className="text-xl font-bold mb-1">Main Studio</h4><p className="text-gray-500">+91 98765 43210 (Direct)</p></div></div>
              <div className="flex gap-8 group"><div className="w-16 h-16 bg-stone-50 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-all"><Mail /></div><div><h4 className="text-xl font-bold mb-1">Support</h4><p className="text-gray-500">hello@urbanglow.in</p></div></div>
            </div>
          </div>
          <div className="p-16 bg-stone-50 rounded-[5rem] shadow-xl border border-stone-100">
             <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div><label className="block text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Name</label><input type="text" className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-amber-200 outline-none" placeholder="Your name" /></div>
                  <div><label className="block text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Mobile</label><input type="tel" className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-amber-200 outline-none" placeholder="+91" /></div>
                </div>
                <div><label className="block text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Select Service</label><select className="w-full bg-white border-none rounded-2xl px-6 py-4 appearance-none outline-none cursor-pointer"><option>Hair Artistry</option><option>Skin Radiance</option><option>Bridal Makeup</option><option>Spa Rituals</option></select></div>
                <div><label className="block text-[10px] font-black uppercase text-gray-400 mb-4 tracking-widest">Message</label><textarea rows={4} className="w-full bg-white border-none rounded-2xl px-6 py-4 resize-none outline-none" placeholder="Special requirements?" /></div>
                <button className="w-full py-6 bg-stone-900 text-white rounded-3xl font-bold uppercase tracking-[0.2em] shadow-2xl hover:bg-amber-600 transition-all transform hover:scale-[1.02] text-xs">Reserve Appointment</button>
             </form>
          </div>
        </div>
      </section>

      <section className="h-[550px] w-full bg-stone-200 relative">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.0!2d72.78!3d21.14!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04d1d0b1e9f4d%3A0x1234567890abcdef!2sVesu%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890" width="100%" height="100%" style={{ border:0 }} allowFullScreen="" loading="lazy" />
        <div className="absolute top-10 left-10 p-10 bg-white/90 backdrop-blur-xl rounded-[3rem] shadow-2xl hidden lg:block max-w-xs border border-white/50">
           <div className="flex items-center gap-4 text-amber-600 font-bold mb-6 italic serif text-2xl"><MapPin /> Flagship Studio</div>
           <p className="text-gray-500 text-sm leading-relaxed mb-8 font-medium">Located in the heart of Vesu's luxury district, our flagship studio offers the ultimate private escape for beauty enthusiasts.</p>
           <button className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px]">Open Directions</button>
        </div>
      </section>

      <section className="py-32 px-4 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader subtitle="Support" title="Common Questions From Our Community" />
          <div className="space-y-4 text-left">
            {[
              { q: "Do you have separate sections for men and women?", a: "Yes, we have dedicated, private, and fully sanitized zones for both men and women to ensure maximum comfort and privacy." },
              { q: "Is home service available for bridal makeup?", a: "We exclusively provide bridal services at our luxury studio to maintain professional lighting, sterile environment, and access to all high-end equipment." },
              { q: "What brands of products do you use?", a: "We use L'Oréal Professional, Dermalogica, Olaplex, and MAC exclusively. All products are authentic and dermatologically tested for your safety." }
            ].map((f, i) => (
              <details key={i} className="group bg-white rounded-[3rem] p-10 cursor-pointer shadow-sm border border-stone-100">
                 <summary className="list-none flex justify-between items-center font-bold text-gray-800 text-lg"><span>{f.q}</span><ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180 text-amber-600" /></summary>
                 <p className="mt-8 text-gray-500 leading-relaxed font-medium text-justify">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
           {[
             { i: Instagram, t: "IG Universe", l: "@UrbanGlowSurat", c: "bg-pink-50" },
             { i: Facebook, t: "Official FB", l: "/UrbanGlowOfficial", c: "bg-blue-50" },
             { i: Youtube, t: "Beauty TV", l: "/UrbanGlowBeauty", c: "bg-red-50" },
             { i: Twitter, t: "Studio Tweet", l: "@UrbanGlow_In", c: "bg-stone-50" }
           ].map((s, i) => (
             <div key={i} className={`p-16 rounded-[4rem] text-center hover:shadow-2xl transition-all cursor-pointer group ${s.c}`}>
               <s.i className="w-12 h-12 mx-auto mb-6 text-gray-900 group-hover:scale-125 transition-transform" />
               <h4 className="font-black text-[10px] uppercase tracking-widest mb-2">{s.t}</h4>
               <p className="text-gray-400 text-[10px] font-bold">{s.l}</p>
             </div>
           ))}
        </div>
      </section>
      {/* 5. Redesigned Presence Section */}
      <section className="py-40 px-4 bg-stone-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-full bg-amber-600/5 -skew-x-12 transform translate-x-32" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32 relative z-10">
          <div className="lg:w-1/2 space-y-12">
             <div className="inline-flex items-center gap-4 px-6 py-2 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-500 text-[10px] font-black uppercase tracking-[0.4em]">Our Network</div>
             <h2 className="text-6xl md:text-[10rem] font-light leading-none uppercase tracking-tighter">Urban <br/> <span className="font-serif italic text-amber-600">Growth</span></h2>
             <p className="text-white/40 text-xl leading-relaxed text-justify max-w-lg">While Vesu is our flagship, our vision for luxury is expanding. We are carefully selecting new locations across Gujarat to bring the Urban Glow experience closer to you with consistent quality standards.</p>
             
             <div className="space-y-10 pt-10">
                <div className="group cursor-pointer">
                  <div className="flex gap-8 items-center mb-4">
                    <div className="w-4 h-4 bg-green-500 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)]" />
                    <h4 className="font-black text-xl uppercase tracking-widest text-white">Vesu Flagship Studio</h4>
                  </div>
                  <p className="text-white/30 text-xs ml-12 uppercase tracking-widest">Shop No. 12, VIP Plaza, Surat • Operating</p>
                </div>

                <div className="group cursor-pointer opacity-40 hover:opacity-100 transition-opacity">
                  <div className="flex gap-8 items-center mb-4">
                    <div className="w-4 h-4 bg-amber-600 rounded-full" />
                    <h4 className="font-black text-xl uppercase tracking-widest text-white">Adajan Heights</h4>
                  </div>
                  <p className="text-white/30 text-xs ml-12 uppercase tracking-widest">Coming Q4 2026 • Construction Phase</p>
                </div>

                <div className="group cursor-pointer opacity-20 hover:opacity-100 transition-opacity">
                  <div className="flex gap-8 items-center mb-4">
                    <div className="w-4 h-4 bg-stone-700 rounded-full" />
                    <h4 className="font-black text-xl uppercase tracking-widest text-white">Vadodara Center</h4>
                  </div>
                  <p className="text-white/30 text-xs ml-12 uppercase tracking-widest">Planning Phase • Scheduled 2027</p>
                </div>
             </div>
          </div>
          
          <div className="lg:w-1/2 w-full relative">
            <div className="absolute -inset-20 bg-amber-600/5 rounded-full blur-[150px]" />
            <div className="relative aspect-square bg-white/5 backdrop-blur-3xl rounded-[6rem] border border-white/10 flex items-center justify-center p-20 group">
               <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-transparent" />
               <Map className="w-full h-full text-white/5 group-hover:text-amber-600/10 transition-colors duration-[2s] group-hover:scale-110 transition-transform" />
               <div className="absolute top-1/4 right-1/3 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(217,119,6,0.5)] animate-bounce border-4 border-stone-950">
                <div className="w-2 h-2 bg-white rounded-full" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
;
