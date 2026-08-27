import { useState } from 'react';
import { ParticleCanvas } from './components/ParticleCanvas';
import { MusicPlayer } from './components/MusicPlayer';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import { CountdownSection } from './components/CountdownSection';
import { SpecialMessageSection } from './components/SpecialMessageSection';
import { Footer } from './components/Footer';
import { DEFAULT_PHOTOS, MAIN_HERO_PHOTO, SPECIAL_PHRASES } from './data';
import { PhotoMemory } from './types';

export default function App() {
  const [photos] = useState<PhotoMemory[]>(DEFAULT_PHOTOS);
  const [heroPhoto, setHeroPhoto] = useState<string>(MAIN_HERO_PHOTO.url);
  const [isSpecialUnlocked, setIsSpecialUnlocked] = useState<boolean>(false);

  const handleScrollToGallery = () => {
    const galleryElement = document.getElementById('galeria-recuerdos');
    if (galleryElement) {
      galleryElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUnlockMessages = () => {
    setIsSpecialUnlocked(true);
  };

  return (
    <div className="relative min-h-screen bg-romantic-gradient text-slate-800 selection:bg-rose-200 selection:text-rose-900 font-poppins overflow-x-hidden">
      {/* 1. Canvas interactivo de partículas flotantes (corazones, pétalos de rosa y estrellas) */}
      <ParticleCanvas />

      {/* 2. Reproductor de música romántica: Christian Basso & Haien Qiu - Flowers */}
      <MusicPlayer />

      {/* Contenedor principal de la aplicación */}
      <main className="relative z-20">
        {/* SECCIÓN A: Hero / Portada */}
        <HeroSection
          heroPhoto={heroPhoto}
          onHeroPhotoChange={(newUrl) => setHeroPhoto(newUrl)}
          onScrollToGallery={handleScrollToGallery}
        />

        {/* SECCIÓN B: Galería de Fotos */}
        <GallerySection photos={photos} />

        {/* SECCIÓN C: Contador de Cuenta Regresiva (10 de Septiembre) */}
        <CountdownSection
          onCountdownComplete={handleUnlockMessages}
          isUnlockedManually={isSpecialUnlocked}
          onManualUnlock={handleUnlockMessages}
        />

        {/* SECCIÓN D: Revelación de las 9 Frases Especiales */}
        <SpecialMessageSection
          isUnlocked={isSpecialUnlocked}
          phrases={SPECIAL_PHRASES}
          onUnlock={handleUnlockMessages}
        />
      </main>

      {/* SECCIÓN E: Footer */}
      <Footer />
    </div>
  );
}
