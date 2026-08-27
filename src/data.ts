import { PhotoMemory, PhraseItem } from './types';

// Frases exactas solicitadas por el usuario
export const SPECIAL_PHRASES: PhraseItem[] = [
  {
    id: 1,
    text: "Un mes a tu lado y ya tengo tantos recuerdos contigo.",
    icon: "✨"
  },
  {
    id: 2,
    text: "Gracias por hacer tan bonito este primer mes.",
    icon: "🌸"
  },
  {
    id: 3,
    text: "Contigo, hasta los momentos más simples se sienten especiales.",
    icon: "💫"
  },
  {
    id: 4,
    text: "Y pensar que esto apenas comienza... ❤️",
    icon: "💖"
  },
  {
    id: 5,
    text: "Feliz primer mes, mi amor. Te quiero muchísimo.",
    icon: "🌹"
  },
  {
    id: 6,
    text: "No sé cuánto durará nuestra historia, pero sí sé que quiero seguir escribiéndola contigo.",
    icon: "💌"
  },
  {
    id: 7,
    text: "En tan solo un mes te has convertido en alguien demasiado especial para mí.",
    icon: "🕊️"
  },
  {
    id: 8,
    text: "Gracias por cada sonrisa, cada momento y cada recuerdo.",
    icon: "🥰"
  },
  {
    id: 9,
    text: "Ojalá este sea solo el primero de muchos meses juntos.",
    icon: "🥂"
  }
];

// 4 Fotos de galería reales proporcionadas por el usuario con descripciones románticas
export const DEFAULT_PHOTOS: PhotoMemory[] = [
  {
    id: 1,
    className: "foto-1",
    url: "https://eyzcuxspypnnwzzatnzs.supabase.co/storage/v1/object/sign/Fotos%20Matep/1.jpeg?token=eyJraWQiOiI2NDE3ZGIxYi1lNzdlLTRiYmQtYWE2MC02MzM5ZTZjOTRmZjYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJGb3RvcyBNYXRlcC8xLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzg3ODY0OTE1LCJleHAiOjMzNjQ2NjQ5MTV9.s8zf5hV0nqau4adV6Fq0ZwZFuols2QMACp4eDBwcB6Y",
    title: "Nuestro Comienzo",
    date: "Primeros días",
    caption: "El día en que todo comenzó y mi vida se llenó de luz, paz y sonrisas.",
    quote: "Desde ese instante supe que serías alguien muy especial."
  },
  {
    id: 2,
    className: "foto-2",
    url: "https://eyzcuxspypnnwzzatnzs.supabase.co/storage/v1/object/sign/Fotos%20Matep/2.jpeg?token=eyJraWQiOiI2NDE3ZGIxYi1lNzdlLTRiYmQtYWE2MC02MzM5ZTZjOTRmZjYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJGb3RvcyBNYXRlcC8yLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzg3ODY0OTI4LCJleHAiOjMzNjQ2NjQ5Mjh9.dq20xGSWKdPvm0Z9iF5oU2vsilpWO5VLFgfikN6hau0",
    title: "Momentos Únicos",
    date: "Nuestra historia",
    caption: "Risas, miradas tiernas y una conexión que no se puede explicar con simples palabras.",
    quote: "Cada minuto a tu lado se convierte en un tesoro."
  },
  {
    id: 3,
    className: "foto-3",
    url: "https://eyzcuxspypnnwzzatnzs.supabase.co/storage/v1/object/sign/Fotos%20Matep/4.jpeg?token=eyJraWQiOiI2NDE3ZGIxYi1lNzdlLTRiYmQtYWE2MC02MzM5ZTZjOTRmZjYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJGb3RvcyBNYXRlcC80LmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzg3ODY0OTQxLCJleHAiOjMzNjQ2NjQ5NDF9.EVxDA-ZS0CHeenEHeHix52FAKpfNFkd9UQ82Xorello",
    title: "Complicidad y Cariño",
    date: "Instantes mágicos",
    caption: "Tus abrazos son mi refugio favorito y tu sonrisa la mayor alegría de mis días.",
    quote: "Haces que todo en mi mundo sea más bonito y cálido."
  },
  {
    id: 4,
    className: "foto-4",
    url: "https://eyzcuxspypnnwzzatnzs.supabase.co/storage/v1/object/sign/Fotos%20Matep/5.jpeg?token=eyJraWQiOiI2NDE3ZGIxYi1lNzdlLTRiYmQtYWE2MC02MzM5ZTZjOTRmZjYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJGb3RvcyBNYXRlcC81LmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzg3ODY0OTU0LCJleHAiOjMzNjQ2NjQ5NTR9.xC1HvKBTklAvyB12LS52DGfTllN8y1J7XCMp8nbyuy4",
    title: "Feliz 1er Mes, Mi Amor",
    date: "1 Mes Juntos",
    caption: "Celebrando nuestro primer mes de amor sincero, felicidad compartida y complicidad absoluta.",
    quote: "El primer capítulo de una historia que apenas comienza a escribirse ❤️"
  }
];

export const MAIN_HERO_PHOTO = {
  className: "foto-principal",
  url: "https://eyzcuxspypnnwzzatnzs.supabase.co/storage/v1/object/sign/Fotos%20Matep/Fotoprincipal.jpeg?token=eyJraWQiOiI2NDE3ZGIxYi1lNzdlLTRiYmQtYWE2MC02MzM5ZTZjOTRmZjYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJGb3RvcyBNYXRlcC9Gb3RvcHJpbmNpcGFsLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzg3ODY0OTAwLCJleHAiOjMzNjQ2NjQ5MDB9.wAhgH3yVQTxztpdpkrlI88pHDRjSRaJnV6Z7zERbFhE",
  caption: "Juntos escribiendo los mejores momentos ❤️"
};
