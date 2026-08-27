import React, { useEffect } from 'react';
import { Heart, Sparkles, Send, Star, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { triggerAnniversaryCelebration } from '../utils/confetti';
import { PhraseItem } from '../types';

interface SpecialMessageSectionProps {
  isUnlocked: boolean;
  phrases: PhraseItem[];
  onUnlock: () => void;
}

export const SpecialMessageSection: React.FC<SpecialMessageSectionProps> = ({
  isUnlocked,
  phrases,
  onUnlock
}) => {
  useEffect(() => {
    if (isUnlocked) {
      triggerAnniversaryCelebration();
    }
  }, [isUnlocked]);

  return (
    <section id="mensaje-especial" className="py-20 px-4 max-w-4xl mx-auto relative">
      {/* Botón flotante secreto para desbloquear en cualquier momento */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="btn-secreto-corazon"
          onClick={() => {
            onUnlock();
            const target = document.getElementById('mensaje-especial');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group relative flex items-center gap-2 p-3.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full shadow-2xl hover:shadow-rose-400/50 transition-all duration-300 transform hover:scale-110 animate-heartbeat"
          title="Botón secreto: Revelar mensajes sorpresa"
        >
          <Heart className="w-6 h-6 fill-white" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 text-xs font-semibold pr-2">
            Revelar Sorpresa ❤️
          </span>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          /* Estado Bloqueado: Vista previa con invitación a desbloquear */
          <motion.div
            key="locked-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 sm:p-12 text-center rounded-3xl bg-white/80 backdrop-blur-md border border-rose-200 shadow-xl max-w-xl mx-auto"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 animate-pulse">
              <Lock className="w-8 h-8" />
            </div>

            <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-rose-700 mb-2">
              Un Mensaje Guardado con Amor
            </h3>

            <p className="font-poppins text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
              Las 9 frases secretas de nuestro primer mes se revelarán cuando el contador llegue a cero, o puedes descubrirlas ahora mismo con la llave del amor.
            </p>

            <button
              id="btn-desbloquear-frases"
              onClick={onUnlock}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium text-sm shadow-lg hover:shadow-rose-300 hover:scale-105 transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Abrir Carta de 1 Mes Ahora</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          </motion.div>
        ) : (
          /* Estado Desbloqueado: Frases reveladas una por una con animación y tipografía cursiva elegante */
          <motion.div
            key="unlocked-messages"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Encabezado especial */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500 text-white text-xs font-semibold uppercase tracking-wider mb-4 shadow-md shadow-rose-300/40">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Nuestra Historia • 1 Mes</span>
                <Heart className="w-4 h-4 fill-white" />
              </div>

              <h2 className="font-dancing text-4xl sm:text-6xl md:text-7xl font-bold text-rose-700 mb-3 drop-shadow-xs">
                Palabras Desde el Corazón
              </h2>

              <p className="font-playfair italic text-slate-600 text-lg sm:text-xl max-w-lg mx-auto">
                "9 razones y sentimientos que hacen de este primer mes el más hermoso de mi vida."
              </p>
            </motion.div>

            {/* Lista de 9 Frases con animación escalonada (Fade in + Slide up) */}
            <div className="w-full space-y-6 sm:space-y-8">
              {phrases.map((phrase, index) => (
                <motion.div
                  key={phrase.id}
                  id={`frase-amor-${phrase.id}`}
                  initial={{ opacity: 0, y: 35, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 * index,
                    ease: [0.215, 0.61, 0.355, 1]
                  }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className="relative group p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-white/90 via-rose-50/70 to-white/90 backdrop-blur-md border border-rose-200/90 shadow-md hover:shadow-xl hover:border-rose-300 transition-all duration-300"
                >
                  {/* Resplandor decorativo */}
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-12 bg-rose-400 rounded-r-full opacity-60 group-hover:opacity-100 group-hover:h-16 transition-all duration-300" />

                  <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                    {/* Número y Emoticono */}
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-rose-100/90 border border-rose-200 text-rose-600 flex items-center justify-center text-xl sm:text-2xl shadow-inner group-hover:scale-110 transition-transform">
                      {phrase.icon || '❤️'}
                    </div>

                    {/* Texto de la frase en tipografía cursiva elegante "Dancing Script" */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-rose-400 font-poppins">
                          Pensamiento #{phrase.id}
                        </span>
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      </div>
                      <p className="font-dancing text-2xl sm:text-3xl md:text-4xl text-rose-800 font-semibold leading-snug">
                        "{phrase.text}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Carta final de cierre con firma */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 * phrases.length + 0.3 }}
              className="mt-14 w-full p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-rose-100/90 via-pink-50/80 to-purple-100/80 border border-rose-300/80 shadow-2xl text-center relative overflow-hidden"
            >
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-rose-300/30 rounded-full blur-xl pointer-events-none" />
              
              <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-3 animate-heartbeat" />
              
              <h3 className="font-dancing text-3xl sm:text-5xl font-bold text-rose-800 mb-3">
                Gracias por existir en mi vida
              </h3>
              
              <p className="font-playfair text-slate-700 text-base sm:text-lg max-w-xl mx-auto italic mb-6">
                Este primer mes es solo el principio de una infinidad de aventuras, risas y momentos que aún nos quedan por compartir.
              </p>

              <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 border border-rose-200 shadow-sm text-rose-700 font-dancing text-xl sm:text-2xl font-bold">
                <Send className="w-4 h-4 text-rose-500" />
                <span>Te amo infinitamente ❤️</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
