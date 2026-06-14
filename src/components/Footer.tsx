import React from 'react';
import { ShieldCheck, HelpCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black/60 border-t border-white/5 py-12 px-6 mt-16 text-center text-gray-400">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Instagram Link */}
        <a
          href="https://instagram.com/reidospodsgravata"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/5 hover:bg-neon-pink/10 border border-white/10 hover:border-neon-pink/30 text-sm font-semibold text-gray-200 hover:text-neon-pink transition-all duration-300 mb-8 cursor-pointer"
        >
          <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          @reidospodsgravata
        </a>

        {/* Warning Policy / Notice */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-2xl text-xs md:text-sm leading-relaxed border-t border-white/5 pt-8">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <h5 className="font-display font-bold text-gray-300 mb-2 uppercase tracking-wider flex items-center gap-1.5 text-xs text-neon-blue">
              <ShieldCheck className="h-4 w-4" />
              Garantia de Fábrica
            </h5>
            <p className="text-gray-400">
              Garantia contra defeitos de fábrica válida por 24h após a entrega dos pods e mediante devolução do defeituoso.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <h5 className="font-display font-bold text-gray-300 mb-2 uppercase tracking-wider flex items-center gap-1.5 text-xs text-neon-purple">
              <HelpCircle className="h-4 w-4" />
              Responsabilidade
            </h5>
            <p className="text-gray-400">
              Não nos responsabilizamos por mau uso, quedas, carregamento incorreto ou danos causados após a entrega.
            </p>
          </div>
        </div>

        {/* Bottom copyright-like mark */}
        <div className="mt-12 text-[10px] uppercase tracking-widest text-gray-600 font-bold">
          © {new Date().getFullYear()} REI DOS PODS GRAVATÁ • TODOS OS DIREITOS RESERVADOS
        </div>
      </div>
    </footer>
  );
};
