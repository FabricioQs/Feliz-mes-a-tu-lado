import { PhotoMemory, PhraseItem } from '../types';

export function generateStandaloneHtml(
  photos: PhotoMemory[],
  phrases: PhraseItem[],
  heroPhotoUrl: string
): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Feliz 1 Mes, Mi Amor ❤️ | Nuestra Historia</title>

  <!-- FUENTES DE GOOGLE FONTS -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">

  <style>
    /* =========================================================
       1. VARIABLES DE ESTILO Y COLORES ROMÁNTICOS
       ========================================================= */
    :root {
      --rosa-pastel: #ffe4e6;
      --rosa-principal: #f43f5e;
      --rosa-oscuro: #9f1239;
      --dorado: #fbbf24;
      --dorado-suave: #fef3c7;
      --lavanda: #f3e8ff;
      --blanco: #ffffff;
      --texto-oscuro: #334155;
      --sombra-suave: 0 10px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
      font-family: 'Poppins', sans-serif;
      color: var(--texto-oscuro);
      background: radial-gradient(circle at 15% 15%, #ffe4e6 0%, #fdf2f8 35%, #f3e8ff 70%, #fef9c3 100%);
      min-height: 100vh;
    }

    body {
      overflow-x: hidden;
      position: relative;
    }

    /* Tipografías personalizadas */
    .font-dancing { font-family: 'Dancing Script', cursive; }
    .font-playfair { font-family: 'Playfair Display', serif; }
    .font-poppins { font-family: 'Poppins', sans-serif; }

    /* Canvas de partículas flotantes fijas */
    #particle-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }

    .container {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 20px;
      position: relative;
      z-index: 2;
    }

    /* =========================================================
       2. REPRODUCTOR DE MÚSICA FLOTANTE
       ========================================================= */
    .music-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 100;
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid var(--rosa-pastel);
      padding: 10px 18px;
      border-radius: 50px;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      color: var(--rosa-principal);
      font-weight: 500;
      font-size: 13px;
      box-shadow: 0 4px 15px rgba(244, 63, 94, 0.2);
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
    }
    .music-btn:hover {
      transform: scale(1.05);
      background: var(--rosa-principal);
      color: white;
    }

    /* =========================================================
       3. HERO SECTION / PORTADA
       ========================================================= */
    .hero-section {
      min-height: 90vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 80px 20px 40px;
    }

    .badge-pill {
      background: rgba(255, 255, 255, 0.85);
      border: 1px solid #fecdd3;
      padding: 6px 18px;
      border-radius: 50px;
      font-size: 13px;
      color: var(--rosa-principal);
      margin-bottom: 20px;
      box-shadow: 0 2px 8px rgba(244, 63, 94, 0.1);
      display: inline-block;
    }

    .hero-title {
      font-size: clamp(2.4rem, 6vw, 4.5rem);
      color: var(--rosa-oscuro);
      line-height: 1.2;
      margin-bottom: 15px;
      text-shadow: 0 2px 10px rgba(244, 63, 94, 0.1);
    }

    .hero-subtitle {
      font-size: clamp(1.1rem, 2.5vw, 1.5rem);
      color: #64748b;
      font-style: italic;
      max-width: 600px;
      margin-bottom: 35px;
    }

    .hero-frame {
      position: relative;
      background: white;
      padding: 14px;
      border-radius: 28px;
      box-shadow: 0 20px 40px rgba(244, 63, 94, 0.25);
      max-width: 480px;
      width: 100%;
      margin-bottom: 35px;
      transition: transform 0.5s ease;
      border: 1px solid rgba(255, 255, 255, 0.8);
    }
    .hero-frame:hover {
      transform: scale(1.02);
    }

    .foto-principal {
      width: 100%;
      height: 320px;
      object-fit: cover;
      border-radius: 20px;
      display: block;
    }

    .hero-frame-caption {
      margin-top: 12px;
      font-size: 1.4rem;
      color: var(--rosa-principal);
      font-weight: 600;
    }

    .scroll-down-btn {
      background: white;
      border: 1px solid var(--rosa-pastel);
      padding: 10px 24px;
      border-radius: 50px;
      color: var(--rosa-principal);
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      box-shadow: 0 4px 15px rgba(244, 63, 94, 0.15);
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-10px); }
      60% { transform: translateY(-5px); }
    }

    /* =========================================================
       4. GALERÍA DE 7 FOTOS (GRID INTERACTIVO)
       ========================================================= */
    .section-title {
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      color: var(--rosa-oscuro);
      text-align: center;
      margin-bottom: 10px;
    }

    .section-desc {
      text-align: center;
      font-style: italic;
      color: #64748b;
      margin-bottom: 40px;
      font-size: 1.1rem;
    }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 25px;
      margin-bottom: 80px;
    }

    .gallery-card {
      background: white;
      padding: 14px 14px 18px;
      border-radius: 20px;
      box-shadow: var(--sombra-suave);
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
      position: relative;
      border: 1px solid #ffe4e6;
    }
    .gallery-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 20px 30px rgba(244, 63, 94, 0.2);
    }

    .gallery-card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 14px;
      transition: transform 0.5s ease;
    }

    .card-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: #1e293b;
      margin-top: 10px;
    }

    .card-quote {
      font-size: 1.1rem;
      color: var(--rosa-principal);
      margin-top: 4px;
    }

    /* =========================================================
       5. CONTADOR FLIP CLOCK
       ========================================================= */
    .countdown-section {
      text-align: center;
      padding: 60px 0;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 30px;
      margin: 40px 0 80px;
      border: 1px solid rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
      box-shadow: var(--sombra-suave);
    }

    .clock-grid {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
      margin-top: 30px;
    }

    .clock-card {
      background: white;
      border: 1px solid #fecdd3;
      border-radius: 20px;
      width: 100px;
      height: 110px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(244, 63, 94, 0.15);
      position: relative;
    }

    .clock-num {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--rosa-oscuro);
      font-family: 'Playfair Display', serif;
    }

    .clock-label {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--rosa-principal);
    }

    /* =========================================================
       6. SECCIÓN ESPECIAL: 9 FRASES REVELADAS
       ========================================================= */
    .special-section {
      padding: 40px 0 80px;
      display: none; /* Se activa con JS cuando el contador llega a cero o botón secreto */
    }

    .phrase-card {
      background: white;
      padding: 24px 30px;
      border-radius: 24px;
      margin-bottom: 20px;
      box-shadow: var(--sombra-suave);
      border-left: 6px solid var(--rosa-principal);
      display: flex;
      align-items: center;
      gap: 20px;
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.7s ease;
    }
    .phrase-card.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .phrase-icon {
      font-size: 2rem;
      background: #fff1f2;
      width: 55px;
      height: 55px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      flex-shrink: 0;
    }

    .phrase-text {
      font-size: 1.6rem;
      color: var(--rosa-oscuro);
      font-weight: 600;
      line-height: 1.3;
    }

    /* Botón flotante secreto */
    .secret-heart-btn {
      position: fixed;
      bottom: 25px;
      right: 25px;
      z-index: 99;
      background: linear-gradient(135deg, #f43f5e, #ec4899);
      color: white;
      border: none;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      font-size: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 10px 25px rgba(244, 63, 94, 0.4);
      animation: heartbeat 1.5s infinite;
      transition: transform 0.3s;
    }
    .secret-heart-btn:hover {
      transform: scale(1.15);
    }

    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      14% { transform: scale(1.15); }
      28% { transform: scale(1); }
      42% { transform: scale(1.2); }
      70% { transform: scale(1); }
    }

    /* =========================================================
       7. MODAL DE FOTO
       ========================================================= */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(30, 10, 20, 0.75);
      backdrop-filter: blur(8px);
      z-index: 200;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-content {
      background: white;
      border-radius: 28px;
      max-width: 600px;
      width: 100%;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
      position: relative;
      animation: modalIn 0.3s ease-out;
    }

    @keyframes modalIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }

    .modal-img {
      width: 100%;
      height: 320px;
      object-fit: cover;
    }

    .modal-body {
      padding: 25px;
      text-align: center;
    }

    .modal-close {
      position: absolute;
      top: 15px;
      right: 15px;
      background: rgba(255,255,255,0.9);
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      font-size: 18px;
      cursor: pointer;
      font-weight: bold;
    }

    footer {
      text-align: center;
      padding: 40px 20px;
      font-size: 14px;
      color: #94a3b8;
    }
  </style>
</head>
<body>

  <!-- CANVAS DE PARTÍCULAS FLOTANTES (CORAZONES, PÉTALOS, ESTRELLAS) -->
  <canvas id="particle-canvas"></canvas>

  <!-- BOTÓN DE MÚSICA ROMÁNTICA -->
  <button id="btn-musica" class="music-btn" onclick="toggleMusica()">
    <span id="music-icon">🎵</span>
    <span id="music-text">Música Romántica</span>
  </button>

  <!-- BOTÓN SECRETO FLOTANTE PARA REVELAR MENSAJES EN CUALQUIER MOMENTO -->
  <button class="secret-heart-btn" onclick="revelarMensajes(true)" title="💖 Revelar mensajes sorpresa">
    ❤️
  </button>

  <!-- CONTENEDOR PRINCIPAL -->
  <div class="container">

    <!-- =========================================================
         SECCIÓN A: HERO / PORTADA
         ========================================================= -->
    <section class="hero-section">
      <div class="badge-pill">✨ Nuestro Primer Mes Juntos ❤️</div>
      
      <h1 class="hero-title font-dancing">Para la persona que ilumina mis días...</h1>
      
      <p class="hero-subtitle font-playfair">
        "30 días de sonrisas, momentos mágicos y un amor que apenas comienza a florecer."
      </p>

      <!-- FOTO PRINCIPAL (Placeholder personalizable con clase 'foto-principal') -->
      <div class="hero-frame">
        <!-- Reemplaza la URL de abajo con la foto tuya y de tu novia -->
        <img class="foto-principal" src="${heroPhotoUrl}" alt="Nuestra Foto de 1 Mes">
        <div class="hero-frame-caption font-dancing">Nuestro Amor en Cada Mirada ❤️</div>
      </div>

      <a href="#galeria-recuerdos" class="scroll-down-btn">
        <span>Descubre Nuestros Recuerdos</span>
        <span>↓</span>
      </a>
    </section>

    <!-- =========================================================
         SECCIÓN B: GALERÍA DE FOTOS (FOTOS INTERACTIVAS)
         ========================================================= -->
    <section id="galeria-recuerdos">
      <h2 class="section-title font-dancing">Nuestros Recuerdos Inolvidables</h2>
      <p class="section-desc font-playfair">"Cada foto guarda un segundo donde fuimos infinitos."</p>

      <div class="gallery-grid">
${photos
  .map(
    (photo) => `        <!-- Foto ${photo.id}: Clase ${photo.className} -->
        <div class="gallery-card" onclick="abrirModal('${photo.title}', '${photo.url}', '${photo.caption}', '${photo.quote}')">
          <img class="${photo.className}" src="${photo.url}" alt="${photo.title}">
          <div class="card-title font-playfair">${photo.title}</div>
          <div class="card-quote font-dancing">"${photo.quote}"</div>
        </div>`
  )
  .join('\n')}
      </div>
    </section>

    <!-- =========================================================
         SECCIÓN C: CONTADOR DE CUENTA REGRESIVA
         ========================================================= -->
    <section class="countdown-section">
      <h2 class="section-title font-dancing">Cada Segundo Cuenta</h2>
      <p class="section-desc font-playfair">Tiempo restante para nuestro día especial (10 de Septiembre):</p>

      <div class="clock-grid">
        <div class="clock-card">
          <div id="dias" class="clock-num">00</div>
          <div class="clock-label">Días</div>
        </div>
        <div class="clock-card">
          <div id="horas" class="clock-num">00</div>
          <div class="clock-label">Horas</div>
        </div>
        <div class="clock-card">
          <div id="minutos" class="clock-num">00</div>
          <div class="clock-label">Minutos</div>
        </div>
        <div class="clock-card">
          <div id="segundos" class="clock-num">00</div>
          <div class="clock-label">Segundos</div>
        </div>
      </div>

      <p style="margin-top: 25px; font-size: 13px; color: #f43f5e;">
        ✨ Los mensajes especiales se revelarán al llegar a cero (o haz clic en el corazón flotante ❤️)
      </p>
    </section>

    <!-- =========================================================
         SECCIÓN D: 9 FRASES SECRETAS REVELADAS
         ========================================================= -->
    <section id="mensaje-especial" class="special-section">
      <h2 class="section-title font-dancing">Palabras Desde el Corazón</h2>
      <p class="section-desc font-playfair">9 frases para recordarte lo mucho que significas para mí:</p>

      <div id="lista-frases">
${phrases
  .map(
    (p) => `        <div class="phrase-card">
          <div class="phrase-icon">${p.icon || '❤️'}</div>
          <div class="phrase-text font-dancing">"${p.text}"</div>
        </div>`
  )
  .join('\n')}
      </div>

      <div style="text-align: center; margin-top: 40px; padding: 30px; background: white; border-radius: 25px; box-shadow: var(--sombra-suave);">
        <h3 class="font-dancing" style="font-size: 2.2rem; color: var(--rosa-principal);">¡Feliz Primer Mes, Mi Amor!</h3>
        <p class="font-playfair" style="margin-top: 8px; color: #64748b; font-style: italic;">
          Gracias por hacer de este mes el más hermoso de todos. Te amo infinitamente. ❤️
        </p>
      </div>
    </section>

    <!-- PIE DE PÁGINA -->
    <footer>
      Hecho con ❤️ para ti • Feliz 1er Mes Aniversario
    </footer>

  </div>

  <!-- MODAL DE FOTO AMPLIADA -->
  <div id="modal-foto" class="modal-overlay" onclick="cerrarModal()">
    <div class="modal-content" onclick="event.stopPropagation()">
      <button class="modal-close" onclick="cerrarModal()">✕</button>
      <img id="modal-img" class="modal-img" src="" alt="Foto Ampliada">
      <div class="modal-body">
        <h3 id="modal-titulo" class="font-playfair" style="font-size: 1.5rem; margin-bottom: 8px; color: #1e293b;"></h3>
        <p id="modal-desc" style="color: #64748b; font-size: 0.95rem; margin-bottom: 12px;"></p>
        <p id="modal-frase" class="font-dancing" style="font-size: 1.4rem; color: var(--rosa-principal); font-weight: 600;"></p>
      </div>
    </div>
  </div>

  <!-- =========================================================
       SCRIPTS JAVASCRIPT
       ========================================================= -->
  <script>
    /* 1. CONFIGURACIÓN DE LA FECHA OBJETIVO (10 de Septiembre a las 00:00:00) */
    function obtenerFechaObjetivo() {
      const ahora = new Date();
      const añoActual = ahora.getFullYear();
      let meta = new Date(añoActual, 8, 10, 0, 0, 0); // Mes 8 = Septiembre
      if (ahora.getTime() >= meta.getTime()) {
        meta = new Date(añoActual + 1, 8, 10, 0, 0, 0);
      }
      return meta.getTime();
    }
    const fechaObjetivo = obtenerFechaObjetivo();

    function actualizarContador() {
      const ahora = new Date().getTime();
      const distancia = fechaObjetivo - ahora;

      if (distancia <= 0) {
        document.getElementById("dias").innerText = "00";
        document.getElementById("horas").innerText = "00";
        document.getElementById("minutos").innerText = "00";
        document.getElementById("segundos").innerText = "00";
        revelarMensajes();
        return;
      }

      const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
      const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

      document.getElementById("dias").innerText = String(dias).padStart(2, '0');
      document.getElementById("horas").innerText = String(horas).padStart(2, '0');
      document.getElementById("minutos").innerText = String(minutos).padStart(2, '0');
      document.getElementById("segundos").innerText = String(segundos).padStart(2, '0');
    }

    setInterval(actualizarContador, 1000);
    actualizarContador();

    /* 2. REVELAR LAS 9 FRASES CON ANIMACIÓN ESCALONADA */
    let revelado = false;
    function revelarMensajes(scroll = false) {
      if (revelado && scroll) {
        document.getElementById("mensaje-especial").scrollIntoView({ behavior: 'smooth' });
        return;
      }
      revelado = true;
      const seccion = document.getElementById("mensaje-especial");
      seccion.style.display = "block";

      if (scroll) {
        seccion.scrollIntoView({ behavior: 'smooth' });
      }

      const cards = document.querySelectorAll(".phrase-card");
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add("visible");
        }, index * 250);
      });
    }

    /* 3. MODAL DE FOTOGRAFÍAS */
    function abrirModal(titulo, imgUrl, desc, frase) {
      document.getElementById("modal-titulo").innerText = titulo;
      document.getElementById("modal-img").src = imgUrl;
      document.getElementById("modal-desc").innerText = desc;
      document.getElementById("modal-frase").innerText = '"' + frase + '"';
      document.getElementById("modal-foto").style.display = "flex";
    }

    function cerrarModal() {
      document.getElementById("modal-foto").style.display = "none";
    }

    /* 4. MÚSICA ROMÁNTICA CON SÍNTESIS DE AUDIO WEB */
    let audioCtx = null;
    let playing = false;
    let timerMusica = null;

    function toggleMusica() {
      if (playing) {
        clearInterval(timerMusica);
        playing = false;
        document.getElementById("music-icon").innerText = "🔇";
        document.getElementById("music-text").innerText = "Pausada";
      } else {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const notas = [261.63, 329.63, 392.00, 523.25, 440.00, 349.23, 392.00, 523.25];
        let idx = 0;
        
        function tocarNota(freq) {
          if (!audioCtx) return;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
          
          gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
          gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 1.2);
        }

        tocarNota(notas[0]);
        timerMusica = setInterval(() => {
          idx = (idx + 1) % notas.length;
          tocarNota(notas[idx]);
        }, 500);

        playing = true;
        document.getElementById("music-icon").innerText = "🎵";
        document.getElementById("music-text").innerText = "Música On";
      }
    }

    /* 5. CANVAS DE PARTÍCULAS FLOTANTES (CORAZONES Y ESTRELLAS) */
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const colors = ['rgba(244,114,182,0.7)', 'rgba(251,191,36,0.6)', 'rgba(236,72,153,0.7)', 'rgba(192,132,252,0.6)'];

    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 10 + 6,
        speedY: -(Math.random() * 0.8 + 0.3),
        speedX: (Math.random() - 0.5) * 0.6,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y < -20) { p.y = height + 20; p.x = Math.random() * width; }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        // Dibujar corazón
        const s = p.size;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s/2, -s * 0.3, -s, s/3, 0, s);
        ctx.bezierCurveTo(s, s/3, s/2, -s * 0.3, 0, s * 0.3);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    draw();
  </script>
</body>
</html>`;
}
