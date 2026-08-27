import React, { useState } from 'react';
import { Sparkles, Heart, Eye, ZoomIn } from 'lucide-react';
import { motion } from 'motion/react';
import { PhotoMemory } from '../types';
import { PhotoModal } from './PhotoModal';

interface GallerySectionProps {
  photos: PhotoMemory[];
  onUpdatePhoto?: (index: number, updated: Partial<PhotoMemory>) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ photos }) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const selectedPhoto = selectedPhotoIndex !== null ? photos[selectedPhotoIndex] : null;

  const handleOpenPhoto = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const handleCloseModal = () => {
    setSelectedPhotoIndex(null);
  };

  const handlePrev = () => {
    if (selectedPhotoIndex !== null && selectedPhotoIndex > 0) {
      setSelectedPhotoIndex(selectedPhotoIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedPhotoIndex !== null && selectedPhotoIndex < photos.length - 1) {
      setSelectedPhotoIndex(selectedPhotoIndex + 1);
    }
  };

  return (
    <section id="galeria-recuerdos" className="py-20 px-4 max-w-6xl mx-auto relative">
      {/* Encabezado de la galería */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 text-rose-600 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Galería de Nuestro Primer Mes
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        </div>

        <h2 className="font-dancing text-4xl sm:text-5xl md:text-6xl font-bold text-rose-700 mb-3">
          Nuestros Recuerdos Inolvidables
        </h2>

        <p className="font-playfair italic text-slate-600 text-base sm:text-lg max-w-xl mx-auto">
          "Cada fotografía guarda un instante donde el tiempo se detuvo para nosotros."
        </p>
      </div>

      {/* Grid de Fotos Interactivas con estilo Polaroid / Marco Romántico */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 items-start justify-center">
        {photos.map((photo, index) => {
          // Rotaciones sutiles aleatorias para sensación orgánica de collage
          const rotations = ['-rotate-1', 'rotate-1', '-rotate-2', 'rotate-1'];
          const currentRotation = rotations[index % rotations.length];

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className={`${currentRotation} transition-all duration-300`}
            >
              <div
                id={`card-${photo.className}`}
                onClick={() => handleOpenPhoto(index)}
                className="group relative cursor-pointer bg-white p-3 sm:p-4 rounded-2xl shadow-md hover:shadow-2xl border border-rose-100 hover:border-rose-300 transition-all duration-300 overflow-hidden"
              >
                {/* Brillo reflectante hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/0 via-white/40 to-amber-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />

                {/* Cinta adhesiva decorativa tipo washi tape */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-rose-200/60 backdrop-blur-xs rotate-1 rounded-sm shadow-xs border border-rose-300/30 z-10" />

                {/* Contenedor de la foto con clase requerida (foto-1, foto-2, etc.) */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-rose-50 mb-3">
                  <img
                    id={`img-${photo.className}`}
                    src={photo.url}
                    alt={photo.title}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${photo.className}`}
                    loading="lazy"
                  />

                  {/* Overlay interactivo con lupa y corazón */}
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-950/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <span className="p-2.5 rounded-full bg-white/90 text-rose-600 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Etiqueta de clase y número de foto */}
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-rose-600 shadow-sm flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                    <span>Foto {photo.id}</span>
                  </div>
                </div>

                {/* Texto y descripción debajo de la foto */}
                <div className="text-center pt-1 px-1">
                  <h3 className="font-playfair font-bold text-slate-800 text-base sm:text-lg group-hover:text-rose-600 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="font-dancing text-rose-500 text-base sm:text-lg mt-0.5 line-clamp-1">
                    "{photo.quote}"
                  </p>
                  
                  <div className="mt-2.5 pt-2 border-t border-rose-100/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-medium text-rose-400">{photo.date}</span>
                    <span className="flex items-center gap-1 text-rose-500 group-hover:underline">
                      <Eye className="w-3.5 h-3.5" /> Ver recuerdo
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal interactivo para foto ampliada */}
      <PhotoModal
        photo={selectedPhoto}
        onClose={handleCloseModal}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={selectedPhotoIndex !== null && selectedPhotoIndex > 0}
        hasNext={selectedPhotoIndex !== null && selectedPhotoIndex < photos.length - 1}
      />
    </section>
  );
};
