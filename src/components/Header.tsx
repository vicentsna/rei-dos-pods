import React from 'react';
import { MessageSquare, UserCheck } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../config';

interface HeaderProps {
  onAdminClick: () => void;
  isAdmin: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onAdminClick, isAdmin }) => {
  const handleWhatsAppContact = () => {
    const message = encodeURIComponent("Olá! Estou visitando o catálogo do Rei dos Pods Gravatá e gostaria de tirar uma dúvida.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <header className="relative w-full py-10 md:py-14 flex flex-col items-center justify-center border-b border-white/5 bg-black/20">
      
      {/* Admin Button top right */}
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        <button
          onClick={onAdminClick}
          className="flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 hover:text-white hover:border-white/30 active:scale-95 transition-all cursor-pointer"
        >
          <UserCheck className="h-3.5 w-3.5" />
          {isAdmin ? 'Painel Admin' : 'Admin'}
        </button>
      </div>

      {/* Main Branding details */}
      <div className="flex flex-col items-center text-center px-4 max-w-2xl">
        {/* Official Brand Logo */}
        <div className="w-24 h-24 rounded-full bg-white p-1 mb-5 flex items-center justify-center shadow-lg border border-white/10">
          <img src="/logo.svg" alt="Rei dos Pods Logo" className="w-22 h-22 object-contain" />
        </div>


        <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight text-white uppercase mb-2">
          REI DOS PODS{' '}
          <span className="block mt-1 text-gray-400">
            GRAVATÁ
          </span>
        </h1>

        <p className="text-gray-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
          Catálogo atualizado semanalmente
        </p>

        {/* WhatsApp Action */}
        <button
          onClick={handleWhatsAppContact}
          className="mt-6 flex items-center gap-2 py-2.5 px-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 text-white font-semibold hover:bg-white/10 shadow-md transition-all active:scale-95 cursor-pointer text-xs uppercase tracking-wider"
        >
          <MessageSquare className="h-4 w-4 text-gray-400" />
          Fale no WhatsApp
        </button>
      </div>
    </header>
  );
};
