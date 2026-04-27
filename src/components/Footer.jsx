import React from 'react';
import { Sparkles, Instagram, Facebook, Twitter, Linkedin, Youtube, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-white pt-32 pb-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-40 opacity-[0.02] -z-0"><Sparkles className="w-[600px] h-[600px]" /></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="space-y-10">
            <Link to="/" className="flex items-center gap-3 cursor-pointer group">
               <div className="w-14 h-14 bg-amber-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-all"><Sparkles className="w-7 h-7 text-white" /></div>
               <span className="text-3xl font-black tracking-tighter">Urban Glow</span>
            </Link>
            <p className="text-white/20 text-sm leading-relaxed italic serif">Surat's premier sanctuary of luxury beauty and scientific wellness. Where every service is an art form.</p>
            <div className="flex gap-5">
               {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                 <button key={i} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all border border-white/5 group">
                   <Icon className="w-5 h-5 text-white/50 group-hover:text-white" />
                 </button>
               ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-amber-600 mb-10">Deep Dive</h4>
            <ul className="space-y-5 text-sm font-bold text-white/30 uppercase tracking-[0.1em]">
              {['Home', 'About', 'Services', 'Gallery', 'Pricing', 'Contact'].map(l => (
                <li key={l}><Link to={l === 'Home' ? '/' : `/${l.toLowerCase()}`} className="hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-amber-600 mb-10">Our Studio</h4>
            <ul className="space-y-5 text-sm font-bold text-white/30">
              {['Haircut & Styling', 'Facial & Skincare', 'Bridal Makeup', 'Spa & Massage', 'Nail Artistry', 'Body Wellness'].map(s => (
                <li key={s} className="cursor-default hover:text-white transition-colors">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-amber-600 mb-10">Studio Line</h4>
            <div className="space-y-8">
               <div className="flex gap-5 items-start text-white/30"><MapPin className="text-amber-600 w-6 h-6 shrink-0" /> <span className="text-xs font-bold leading-relaxed">Shop 12, VIP Plaza, Vesu Main Road, Surat, Gujarat</span></div>
               <div className="flex gap-5 items-center text-white/30"><Phone className="text-amber-600 w-5 h-5 shrink-0" /> <span className="text-xs font-bold">+91 98765 43210</span></div>
               <div className="flex gap-5 items-center text-white/30"><Clock className="text-amber-600 w-5 h-5 shrink-0" /> <span className="text-xs font-bold">10 AM - 9 PM (Daily)</span></div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.4em] text-white/10 text-center md:text-left">
           <p>© 2026 Urban Glow Luxury Salon & Spa. Artistry in Every Glow.</p>
           <div className="flex gap-10">
              <Link to="/privacy" className="hover:text-white cursor-pointer transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-white cursor-pointer transition-colors">Terms</Link>
              <span className="hover:text-white cursor-default transition-colors">Cookies Policy</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
