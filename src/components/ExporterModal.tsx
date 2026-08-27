import React, { useState } from 'react';
import { Download, Copy, Check, Code, X, Sparkles, BookOpen, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PhotoMemory, PhraseItem } from '../types';
import { generateStandaloneHtml } from '../utils/generateStandaloneHtml';

interface ExporterModalProps {
  photos: PhotoMemory[];
  phrases: PhraseItem[];
  heroPhoto: string;
}

export const ExporterModal: React.FC<ExporterModalProps> = ({
  photos,
  phrases,
  heroPhoto
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const htmlContent = generateStandaloneHtml(photos, phrases, heroPhoto);

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aniversario_1_mes_sorpresa.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Botón flotante para descargar / ver código único HTML */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          id="btn-abrir-exportador"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 text-rose-700 border border-rose-200 shadow-xl hover:bg-rose-50 backdrop-blur-md transition-all duration-300 hover:scale-105 text-xs font-semibold"
          title="Descargar o copiar el archivo HTML único para tu novia"
        >
          <Code className="w-4 h-4 text-rose-500" />
          <span className="hidden sm:inline">Descargar Archivo HTML Único</span>
          <span className="sm:hidden">HTML Único</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        </button>
      </div>

      {/* Modal con instrucciones y código */}
      <AnimatePresence>
        {isOpen && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Encabezado del modal */}
              <div className="p-6 border-b border-rose-100 bg-gradient-to-r from-rose-50 via-pink-50 to-purple-50 flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                    Código Completo en 1 Solo Archivo
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-slate-800">
                    Tu Web de Aniversario Lista para Enviar
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-white text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Guía e Instrucciones en Español */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-600">
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 space-y-2">
                  <h4 className="font-semibold flex items-center gap-2 text-amber-800">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    ¿Cómo usar y personalizar el archivo HTML?
                  </h4>
                  <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-1">
                    <li>
                      <strong>Sin servidor ni instalaciones:</strong> El archivo descargado funciona inmediatamente al hacer doble clic en cualquier computadora o celular.
                    </li>
                    <li>
                      <strong>Colocar tus fotos:</strong> En el código busca las etiquetas <code className="bg-amber-100 px-1.5 py-0.5 rounded text-rose-700">&lt;img class="foto-principal" ...&gt;</code> y <code className="bg-amber-100 px-1.5 py-0.5 rounded text-rose-700">&lt;img class="foto-1" ...&gt;</code> hasta <code className="bg-amber-100 px-1.5 py-0.5 rounded text-rose-700">foto-7</code> y reemplaza el atributo <code className="bg-amber-100 px-1.5 py-0.5 rounded text-rose-700">src="..."</code> con los enlaces o nombres de tus fotos.
                    </li>
                    <li>
                      <strong>Personalizar mensajes:</strong> Puedes editar directamente los textos de las 9 frases en la sección <code className="bg-amber-100 px-1.5 py-0.5 rounded text-rose-700">#mensaje-especial</code>.
                    </li>
                  </ul>
                </div>

                {/* Previsualización del código */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-700 text-xs uppercase tracking-wider">
                      Vista previa del archivo HTML (HTML + CSS + JS Integrados)
                    </span>
                    <span className="text-xs text-rose-500 font-medium">
                      {(htmlContent.length / 1024).toFixed(1)} KB
                    </span>
                  </div>
                  <pre className="p-4 bg-slate-900 text-rose-100 rounded-2xl text-xs font-mono overflow-x-auto max-h-56 leading-relaxed">
                    {htmlContent.slice(0, 1500)}
                    {"\n\n/* ... [Continúa con todo el código de galería, contador y animación de 9 frases] ... */"}
                  </pre>
                </div>
              </div>

              {/* Botones de acción inferiores */}
              <div className="p-6 border-t border-rose-100 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-rose-400" />
                  Listo para compartir por WhatsApp, correo o alojar en web
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-rose-50 text-slate-700 border border-slate-200 text-xs font-semibold shadow-xs transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span className="text-emerald-700">¡Copiado al Portapapeles!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-500" />
                        <span>Copiar Código</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-bold shadow-md shadow-rose-300/40 hover:scale-105 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar .html</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
