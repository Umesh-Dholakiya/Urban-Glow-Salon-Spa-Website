import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, bgImage }) => (
  <section className="relative h-[450px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-black/60 z-10" />
    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110" style={{ backgroundImage: `url(${bgImage})` }} />
    <div className="relative z-20 text-center px-4">
      <h1 className="text-5xl md:text-7xl font-light text-white mb-6 uppercase tracking-widest">{title}</h1>
      <div className="flex items-center justify-center gap-3 text-amber-400 text-sm font-bold uppercase tracking-[0.2em]">
        <Link to="/" className="cursor-pointer hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-white/80">{title}</span>
      </div>
    </div>
  </section>
);

export default PageHeader;
