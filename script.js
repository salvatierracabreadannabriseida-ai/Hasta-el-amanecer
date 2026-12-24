        // Referencias a elementos del DOM
        const audio = document.getElementById('bg-music');
        const musicIcon = document.getElementById('music-icon');
        const musicStatus = document.getElementById('music-status');
        const equalizer = document.getElementById('equalizer');
        const letterMusicIcon = document.getElementById('letter-music-icon');
        const letterMusicText = document.getElementById('letter-music-text');

        const envelope = document.getElementById('envelope');
        const envelopeStage = document.getElementById('envelope-stage');
        const letterStage = document.getElementById('letter-stage');

        let isPlaying = false;

        // Datos de las 3 fotografías para el visor ampliado
        const photosData = [
            {
                src: "https://res.cloudinary.com/aqrnxaow/image/upload/v1797563743/WhatsApp_Image_20-12-15_at_4.02.05_PM.jpg",
                num: "/01 ",
                title: "Mi mas Gran Amor",
                desc: "El instante exacto en que todo mi mundo cambia una sonrisa suya."
            },
            {
                src: " https://res.cloudinary.com/aqrnxaow/image/upload/v1797562228/WhatsApp_Image_202-12-15_at_4.02.05_PM.jpg",
                num: "/02 — OTOÑO",
                title: "Tardes Juntos",
                desc: "Conversaciones infinitas donde el tiempo parecía detenerse por completo."
            },
            {
                src: "https://res.cloudinary.com/aqrnxaow/image/upload/v1797563048/WhatsApp_Image_202-12-15_at_3.59.05_PM.jpg",
                num: "/03 — ETERNIDAD",
                title: "Promesas por Cumplir",
                desc: "Todos los capítulos hermosos que aún nos quedan por escribir juntos babyyyy."
            }
        ];

        // Configurar volumen inicial suave
        audio.volume = 0.65;

        // Función para reproducir/pausar música
        function toggleMusic() {
            if (isPlaying) {
                audio.pause();
                updateMusicUI(false);
            } else {
                audio.play().then(() => {
                    updateMusicUI(true);
                }).catch(err => {
                    console.warn("El navegador bloqueó la reproducción automática hasta que haya interacción:", err);
                });
            }
        }

        // Actualizar interfaz del reproductor
        function updateMusicUI(playing) {
            isPlaying = playing;
            if (playing) {
                musicIcon.classList.remove('fa-play', 'ml-0.5');
                musicIcon.classList.add('fa-pause');
                musicStatus.textContent = "Sonando";
                equalizer.classList.add('playing');
                
                if (letterMusicIcon && letterMusicText) {
                    letterMusicIcon.className = "fas fa-pause";
                    letterMusicText.textContent = "Pausar Música";
                }
            } else {
                musicIcon.classList.remove('fa-pause');
                musicIcon.classList.add('fa-play', 'ml-0.5');
                musicStatus.textContent = "Pausado";
                equalizer.classList.remove('playing');

                if (letterMusicIcon && letterMusicText) {
                    letterMusicIcon.className = "fas fa-play";
                    letterMusicText.textContent = "Reproducir Música";
                }
            }
        }

        // Abrir el sobre y mostrar la carta
        function openEnvelope() {
            // 1. Iniciar la música automáticamente al interactuar con el sobre
            if (!isPlaying) {
                audio.play().then(() => {
                    updateMusicUI(true);
                }).catch(() => {});
            }

            // 2. Animar apertura de solapa del sobre
            envelope.classList.add('envelope-open');

            // 3. Transición suave hacia la carta abierta
            setTimeout(() => {
                envelopeStage.classList.add('opacity-0', 'scale-95');
                
                setTimeout(() => {
                    envelopeStage.classList.add('hidden');
                    letterStage.classList.remove('hidden');
                    
                    // Forzar reflow para activar animación de entrada
                    void letterStage.offsetWidth;
                    letterStage.classList.remove('opacity-0', 'translate-y-8');
                }, 400);
            }, 650);
        }

        // Cerrar la carta y volver al sobre
        function closeEnvelope() {
            letterStage.classList.add('opacity-0', 'translate-y-8');
            
            setTimeout(() => {
                letterStage.classList.add('hidden');
                envelope.classList.remove('envelope-open');
                envelopeStage.classList.remove('hidden');
                
                void envelopeStage.offsetWidth;
                envelopeStage.classList.remove('opacity-0', 'scale-95');
            }, 450);
        }

        // Funciones para abrir/cerrar foto en detalle
        function openPhotoModal(index) {
            const modal = document.getElementById('photo-modal');
            const data = photosData[index];
            
            document.getElementById('modal-img').src = data.src;
            document.getElementById('modal-num').textContent = data.num;
            document.getElementById('modal-title').textContent = data.title;
            document.getElementById('modal-desc').textContent = data.desc;
            
            modal.classList.remove('hidden');
        }

        function closePhotoModal() {
            document.getElementById('photo-modal').classList.add('hidden');
        }

        // Asegurar reproducción del video de fondo
        window.addEventListener('load', () => {
            const video = document.getElementById('bg-video');
            if (video) {
                video.play().catch(() => {
                    // Respaldo silencioso si el ahorro de energía pausa el video
                });
            }
        });