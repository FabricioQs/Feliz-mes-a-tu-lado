import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 text-center relative z-20 border-t border-rose-200/50 bg-white/40 backdrop-blur-xs">
      <div className="max-w-xl mx-auto flex flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-2 text-rose-600 font-dancing text-2xl sm:text-3xl font-bold">
          <span>Hecho con</span>
          <Heart className="w-6 h-6 fill-rose-500 text-rose-500 animate-heartbeat" />
          <span>para ti</span>
        </div>

        <p className="font-playfair text-xs sm:text-sm text-slate-500 italic">
          "El amor no se cuenta en días, sino en la intensidad de cada latido compartido."
        </p>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-[11px] text-rose-400 font-poppins mt-2">
          <Sparkles className="w-3 h-3 text-amber-400" />
          Feliz 1er Mes de Aniversario • Nuestra Historia de Amor
        </div>
      </div>
    </footer>
  );
};
