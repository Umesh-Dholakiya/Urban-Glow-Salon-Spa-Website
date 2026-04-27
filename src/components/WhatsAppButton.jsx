import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';

const WhatsAppButton = () => (
  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="fixed bottom-10 right-10 z-[100] w-18 h-18 bg-green-500 rounded-full flex items-center justify-center shadow-[0_15px_40px_rgba(34,197,94,0.6)] hover:scale-110 transition-all group overflow-hidden">
     <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
     <WhatsAppIcon className="w-10 h-10 text-white relative z-10" />
  </a>
);

export default WhatsAppButton;
