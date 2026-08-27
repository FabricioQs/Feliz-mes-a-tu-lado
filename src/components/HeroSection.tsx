import React, { useRef } from 'react';
import { Heart, ChevronDown, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  heroPhoto: string;
  onHeroPhotoChange?: (newUrl: string) => void;
  onScrollToGallery: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroPhoto,
  onHeroPhotoChange,
  onScrollToGallery,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onHeroPhotoChange) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          onHeroPhotoChange(uploadEvent.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section 
      id="hero-portada" 
      className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 pt-16 pb-12 overflow-hidden"
    >
      {/* Elementos decorativos de fondo con suaves halos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Insignia romántica superior */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-rose-200/80 shadow-sm text-rose-600 text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm"
      >
        <Sparkles className="w-4 h-4 text-amber-500 animate-spin [animation-duration:8s]" />
        <span>Nuestro Primer Mes Juntos</span>
        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-heartbeat" />
      </motion.div>

      {/* Título y Mensaje de Bienvenida */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="font-dancing text-4xl sm:text-6xl md:text-7xl font-bold text-rose-700 tracking-wide drop-shadow-sm max-w-3xl leading-tight"
      >
        Para la persona que ilumina mis días...
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="font-playfair italic text-slate-600 text-lg sm:text-2xl mt-4 max-w-xl font-light"
      >
        "30 días de sonrisas, complicidad y un amor que florece a cada segundo."
      </motion.p>

      {/* FOTO PRINCIPAL ENMARCADA (Hero Image con resplandor y placeholder foto-principal) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.5, type: "spring", stiffness: 80 }}
        className="relative mt-8 mb-8 group"
      >
        {/* Halo resplandeciente exterior */}
        <div className="absolute -inset-2 bg-gradient-to-r from-rose-400 via-amber-300 to-pink-400 rounded-3xl blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-700 animate-pulse [animation-duration:3s]"></div>
        
        <div className="relative p-2.5 sm:p-3 bg-white/95 rounded-3xl shadow-2xl border border-rose-100/90 max-w-xs sm:max-w-md md:max-w-lg mx-auto">
          <div className="overflow-hidden rounded-2xl relative aspect-[4/3] bg-rose-50 flex items-center justify-center">
            {/* Foto principal requerida por el usuario con clase 'foto-principal' */}
            <img
              id="img-hero-principal"
              src={heroPhoto}
              alt="Nuestra foto principal de aniversario"
              className="foto-principal w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />

            {/* Overlay sutil al hacer hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
              <span className="text-white text-xs font-poppins px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm flex items-center gap-1.5">
                <Heart className="w-3 h-3 fill-rose-400 text-rose-400" /> Tú y Yo • Feliz 1er Mes
              </span>
            </div>

            {/* Botón interactivo para cambiar foto en vivo si el usuario lo desea */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-rose-600 rounded-full shadow-md backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
              title="Haz clic para subir tu propia foto principal"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Pie decorativo estilo marco polaroid */}
          <div className="pt-3 pb-1 px-2 text-center">
            <p className="font-dancing text-xl sm:text-2xl text-rose-600 font-semibold">
              Nuestro Amor en Cada Mirada ❤️
            </p>
          </div>
        </div>

        {/* Pequeños corazones decorativos flotantes */}
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg animate-bounce [animation-duration:2.5s]">
          <Heart className="w-4 h-4 fill-current" />
        </div>
        <div className="absolute -bottom-2 -left-2 w-7 h-7 bg-amber-400 text-white rounded-full flex items-center justify-center shadow-md animate-pulse">
          <Sparkles className="w-3.5 h-3.5 fill-current" />
        </div>
      </motion.div>

      {/* Botón de Scroll hacia abajo con animación fluida */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-2"
      >
        <button
          id="btn-scroll-galeria"
          onClick={onScrollToGallery}
          className="group flex flex-col items-center gap-2 text-rose-600 hover:text-rose-700 transition-all cursor-pointer"
        >
          <span className="text-xs sm:text-sm font-medium tracking-wider uppercase bg-white/80 px-4 py-1.5 rounded-full border border-rose-200 shadow-sm backdrop-blur-sm group-hover:bg-rose-50 transition-colors">
            Descubre Nuestros Recuerdos
          </span>
          <div className="w-9 h-9 rounded-full bg-white/90 border border-rose-200 shadow-md flex items-center justify-center group-hover:scale-110 group-hover:shadow-rose-200 transition-all duration-300 animate-bounce">
            <ChevronDown className="w-5 h-5 text-rose-500" />
          </div>
        </button>
      </motion.div>
    </section>
  );
};
