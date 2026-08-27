import React from 'react';
import { X, Heart, ChevronLeft, ChevronRight, Sparkles, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PhotoMemory } from '../types';

interface PhotoModalProps {
  photo: PhotoMemory | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const PhotoModal: React.FC<PhotoModalProps> = ({
  photo,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext
}) => {
  if (!photo) return null;

  return (
    <AnimatePresence>
      <div 
        id="modal-foto-ampliada"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-rose-950/70 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative max-w-2xl w-full bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-rose-200/90"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Botón cerrar */}
          <button
            id="btn-cerrar-modal"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-slate-600 hover:text-rose-600 shadow-md transition-colors"
            title="Cerrar vista"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Imagen ampliada */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-rose-50 overflow-hidden group">
            <img
              src={photo.url}
              alt={photo.title}
              className={`w-full h-full object-cover ${photo.className}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />

            {/* Insignia de fecha sobre la imagen */}
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-medium text-rose-700 shadow-md">
              <Calendar className="w-3.5 h-3.5 text-rose-500" />
              <span>{photo.date}</span>
            </div>

            {/* Controles anterior / siguiente */}
            {hasPrev && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-rose-600 shadow-lg transition-transform hover:scale-110"
                title="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {hasNext && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-rose-600 shadow-lg transition-transform hover:scale-110"
                title="Foto siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Contenido y mensaje romántico debajo de la foto */}
          <div className="p-6 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-rose-100/70 text-rose-600 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-amber-500" />
              Recuerdo #{photo.id}
            </div>

            <h3 className="font-playfair text-2xl font-bold text-slate-800 mb-2">
              {photo.title}
            </h3>

            {/* Mensaje romántico personalizable */}
            <p className="font-poppins text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-4">
              {photo.caption}
            </p>

            {/* Cita en letra cursiva elegante */}
            <div className="py-2.5 px-4 bg-rose-50/70 rounded-2xl border border-rose-100 max-w-md mx-auto flex items-center justify-center gap-2">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
              <p className="font-dancing text-lg sm:text-xl text-rose-700 font-semibold italic">
                "{photo.quote}"
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
