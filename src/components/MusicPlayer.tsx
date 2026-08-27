import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Disc3 } from 'lucide-react';

const AUDIO_SRC = "https://www.dropbox.com/scl/fi/sv7otxvxol02i08zrxn72/sound_ChristianBasso-HaienQiu-Flowers.mp3?rlkey=4wwo91lvx331smgr91r5fa6ld&st=abpwgs17&dl=1";

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.7);
  const [showControls, setShowControls] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.error('Error al reproducir audio:', err);
      }
    }
  };

  // Intentar iniciar audio suavemente con la primera interacción del usuario en la pantalla si aún no está reproduciendo
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Requiere interacción directa con el botón si el navegador bloquea autoplay
          });
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
      {/* Elemento de Audio solicitado */}
      <audio
        id="bg-music"
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Botón flotante de control de música */}
      <div 
        className="relative group"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <button
          id="btn-musica-romantica"
          onClick={toggleMusic}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full shadow-lg transition-all duration-300 backdrop-blur-md border ${
            isPlaying
              ? 'bg-rose-500/95 text-white border-rose-300 shadow-rose-300/50 scale-105'
              : 'bg-white/90 text-rose-600 border-rose-200 hover:bg-rose-50'
          }`}
          title={isPlaying ? 'Pausar Flowers - Christian Basso & Haien Qiu' : 'Reproducir Flowers - Christian Basso & Haien Qiu'}
        >
          {isPlaying ? (
            <>
              <Disc3 className="w-5 h-5 animate-spin text-white" />
              <span className="text-xs font-medium tracking-wide pr-1 hidden sm:inline">Flowers</span>
              <span className="flex gap-0.5 items-end h-3.5">
                <span className="w-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s] h-3"></span>
                <span className="w-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s] h-4"></span>
                <span className="w-1 bg-white rounded-full animate-bounce h-2"></span>
              </span>
            </>
          ) : (
            <>
              <VolumeX className="w-5 h-5 text-rose-500" />
              <span className="text-xs font-medium tracking-wide pr-1 hidden sm:inline">Música</span>
              <Music className="w-3.5 h-3.5 text-rose-400" />
            </>
          )}
        </button>

        {/* Panel de volumen y detalles al posar el cursor */}
        {showControls && (
          <div className="absolute right-0 top-full mt-2 p-3.5 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-rose-100 w-56 text-xs text-rose-950 flex flex-col gap-2.5 z-50">
            <div className="flex items-center justify-between text-rose-600 font-medium">
              <span className="flex items-center gap-1.5 font-semibold text-rose-700 truncate">
                <Volume2 className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                Christian Basso - Flowers
              </span>
              <span className="text-[11px] text-slate-500">{Math.round(volume * 100)}%</span>
            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer h-1.5 bg-rose-100 rounded-lg"
            />

            <div className="flex justify-between items-center text-[10px] text-slate-400">
              <span>{isPlaying ? '▶ Reproduciendo' : '⏸ Pausada'}</span>
              <span className="italic">Nuestra Canción</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
