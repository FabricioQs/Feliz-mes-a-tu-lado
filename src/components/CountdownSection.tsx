import React, { useState, useEffect, useCallback } from 'react';
import { Clock, Sparkles, Heart, BellRing, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { triggerAnniversaryCelebration } from '../utils/confetti';
import { CountdownTime } from '../types';

interface CountdownSectionProps {
  targetDateStr?: string;
  onCountdownComplete: () => void;
  isUnlockedManually: boolean;
  onManualUnlock: () => void;
}

// Función auxiliar para obtener el próximo 10 de Septiembre a las 00:00:00
export const getTargetSeptember10 = (specifiedStr?: string): Date => {
  if (specifiedStr) {
    const parsed = new Date(specifiedStr);
    if (!isNaN(parsed.getTime()) && parsed.getTime() > Date.now()) {
      return parsed;
    }
  }
  const now = new Date();
  const currentYear = now.getFullYear();
  let target = new Date(currentYear, 8, 10, 0, 0, 0); // Mes 8 = Septiembre (índice 0)
  if (now.getTime() >= target.getTime()) {
    target = new Date(currentYear + 1, 8, 10, 0, 0, 0);
  }
  return target;
};

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  targetDateStr,
  onCountdownComplete,
  isUnlockedManually,
  onManualUnlock
}) => {
  // Fecha objetivo: 10 de Septiembre a las 00:00:00
  const [targetDate] = useState<Date>(() => getTargetSeptember10(targetDateStr));
  const [timeRemaining, setTimeRemaining] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isComplete: false,
    totalMillisecondsLeft: 0
  });
  const [hasCelebrated, setHasCelebrated] = useState<boolean>(false);

  const calculateTime = useCallback((): CountdownTime => {
    const now = new Date().getTime();
    const difference = targetDate.getTime() - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isComplete: true,
        totalMillisecondsLeft: 0
      };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return {
      days,
      hours,
      minutes,
      seconds,
      isComplete: false,
      totalMillisecondsLeft: difference
    };
  }, [targetDate]);

  useEffect(() => {
    const update = () => {
      const remaining = calculateTime();
      setTimeRemaining(remaining);

      if (remaining.isComplete && !hasCelebrated) {
        setHasCelebrated(true);
        onCountdownComplete();
        // Disparar confeti y corazones
        triggerAnniversaryCelebration();
      }
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [calculateTime, hasCelebrated, onCountdownComplete]);

  // Flip card sub-component
  const FlipCard: React.FC<{ label: string; value: number; unitId: string }> = ({ label, value, unitId }) => {
    const formatted = String(value).padStart(2, '0');

    return (
      <div className="flex flex-col items-center">
        {/* Contenedor tipo Flip Clock */}
        <div 
          id={`clock-card-${unitId}`}
          className="relative w-20 sm:w-28 md:w-32 h-24 sm:h-32 md:h-36 bg-gradient-to-b from-white via-white to-rose-50/90 rounded-2xl shadow-xl border border-rose-200/90 flex flex-col items-center justify-center overflow-hidden group"
        >
          {/* Línea divisoria central estilo Flip Clock clásico */}
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-rose-200/80 z-10 shadow-xs" />
          
          {/* Brillo superior */}
          <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/80 to-transparent pointer-events-none" />

          {/* Número animado */}
          <AnimatePresence mode="popLayout">
            <motion.span
              key={formatted}
              initial={{ y: -15, opacity: 0, rotateX: 45 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              exit={{ y: 15, opacity: 0, rotateX: -45 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold text-rose-800 tracking-tight"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>

          {/* Decoración lateral metálica */}
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-3 bg-rose-300 rounded-r-md" />
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-3 bg-rose-300 rounded-l-md" />
        </div>

        {/* Etiqueta elegante */}
        <span className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-rose-700 font-poppins">
          {label}
        </span>
      </div>
    );
  };

  return (
    <section id="cuenta-regresiva" className="py-16 px-4 max-w-5xl mx-auto text-center relative">
      {/* Halo de luz decorativo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-gradient-to-r from-rose-200/30 via-pink-200/40 to-amber-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Título de la cuenta regresiva */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-rose-200 shadow-xs text-rose-600 text-xs font-semibold uppercase tracking-wider mb-4">
          <Clock className="w-4 h-4 text-rose-500 animate-spin [animation-duration:12s]" />
          <span>Cuenta Regresiva de Amor</span>
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
        </div>

        <h2 className="font-dancing text-4xl sm:text-5xl md:text-6xl font-bold text-rose-700 mb-3">
          Cada Segundo a tu Lado Cuenta
        </h2>

        <p className="font-playfair italic text-slate-600 text-base sm:text-lg max-w-lg mx-auto mb-10">
          Contando los instantes hacia el <strong className="text-rose-700 font-semibold">10 de Septiembre</strong> para celebrar un nuevo momento especial de nuestra historia.
        </p>
      </motion.div>

      {/* Tarjetas de Flip Clock */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 flex-wrap"
      >
        <FlipCard label="Días" value={timeRemaining.days} unitId="dias" />
        <span className="font-playfair text-2xl sm:text-4xl text-rose-400 font-bold -mt-6 sm:-mt-8">:</span>
        <FlipCard label="Horas" value={timeRemaining.hours} unitId="horas" />
        <span className="font-playfair text-2xl sm:text-4xl text-rose-400 font-bold -mt-6 sm:-mt-8">:</span>
        <FlipCard label="Minutos" value={timeRemaining.minutes} unitId="minutos" />
        <span className="font-playfair text-2xl sm:text-4xl text-rose-400 font-bold -mt-6 sm:-mt-8">:</span>
        <FlipCard label="Segundos" value={timeRemaining.seconds} unitId="segundos" />
      </motion.div>

      {/* Estado del contador y botón para revelación anticipada */}
      <div className="mt-10 flex flex-col items-center justify-center gap-3">
        {timeRemaining.isComplete || isUnlockedManually ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-medium shadow-sm"
          >
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>¡Momento especial desbloqueado! Mira los mensajes abajo 👇</span>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs text-rose-500 font-poppins flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Los mensajes sorpresa se revelarán automáticamente al llegar a cero
            </span>

            {/* Botón para revelar manualmente si el usuario lo desea ver ahora */}
            <button
              id="btn-revelar-mensajes-manual"
              onClick={onManualUnlock}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/90 hover:bg-rose-50 text-rose-600 border border-rose-200 shadow-sm text-xs font-medium transition-all hover:scale-105"
            >
              <BellRing className="w-3.5 h-3.5 text-rose-500" />
              <span>¿Quieres ver los mensajes sorpresa ahora? Haz clic aquí</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
