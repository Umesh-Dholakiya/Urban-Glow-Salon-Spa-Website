import React from 'react';

const SectionHeader = ({ subtitle, title, light = false }) => (
  <div className="text-center mb-16 px-4">
    <p className={`font-semibold tracking-[0.4em] uppercase text-xs mb-3 ${light ? 'text-amber-400' : 'text-amber-600'}`}>{subtitle}</p>
    <h2 className={`text-4xl md:text-5xl lg:text-6xl font-light mb-4 leading-tight ${light ? 'text-white' : 'text-gray-900'}`}>
      {title.split(' ').map((word, i) => (
        <span key={i} className={i % 2 === 1 ? 'font-serif italic text-amber-500' : ''}>{word} </span>
      ))}
    </h2>
    <div className={`w-20 h-1 mx-auto rounded-full ${light ? 'bg-amber-400/30' : 'bg-amber-600/20'}`} />
  </div>
);

export default SectionHeader;
