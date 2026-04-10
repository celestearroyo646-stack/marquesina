// ========== JAVASCRIPT ==========

(function() {
    // 1) Mostrar fecha actual en el encabezado
    const fechaElemento = document.getElementById('fechaActual');
    if (fechaElemento) {
        const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
        const hoy = new Date();
        const fechaFormateada = hoy.toLocaleDateString('es-ES', opciones);
        fechaElemento.textContent = `📅 ${fechaFormateada}`;
    }

    // 2) MARQUESINA INFINITA con separación HTML/CSS/JS
    const contenedorMarquee = document.getElementById('marqueeDinamico');
    if (contenedorMarquee) {
        const items = [
            { icon: "📄", texto: "HTML · Estructura semántica" },
            { icon: "🎨", texto: "CSS · Diseño con fondo #F4C3C6" },
            { icon: "⚙️", texto: "JavaScript · Interactividad y marquesina" },
            { icon: "🧩", texto: "Separación de responsabilidades" },
            { icon: "📁", texto: "Archivos: .html / .css / .js (modular)" },
            { icon: "🖌️", texto: "Estilos encapsulados en styles.css" },
            { icon: "✨", texto: "JS puro para eventos y fecha" },
            { icon: "🏫", texto: "Campus Texcoco · TI" }
        ];
        
        let contenidoHTML = '';
        const itemsDuplicados = [...items, ...items];
        itemsDuplicados.forEach(item => {
            contenidoHTML += `<span><i>${item.icon}</i> ${item.texto}</span>`;
        });
        contenedorMarquee.innerHTML = contenidoHTML + contenidoHTML;
        
        const adjustSpeed = () => {
            const anchoTotal = contenedorMarquee.scrollWidth;
            const anchoVentana = window.innerWidth;
            if (anchoTotal > anchoVentana * 1.5) {
                const duracion = Math.max(12, Math.min(28, anchoTotal / 55));
                contenedorMarquee.style.animationDuration = `${duracion}s`;
            } else {
                contenedorMarquee.style.animationDuration = '18s';
            }
        };
        
        setTimeout(adjustSpeed, 20);
        window.addEventListener('resize', () => {
            setTimeout(adjustSpeed, 80);
        });
        
        const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionMedia.matches) {
            contenedorMarquee.style.animation = 'none';
            contenedorMarquee.style.transform = 'translateX(0)';
        }
    }

    // 3) Mensaje en consola
    console.log("%c✨ Portada Campus Texcoco | Tecnología de la Información ✨", "color: #a13e43; font-size: 14px; font-weight: bold;");
    console.log("👩‍🎓 Estudiante: Celeste Arroyo Mendoza | 👨‍🏫 Maestro: Felix Gaspariano Reyes");

    // 4) Fallback de imagen
    const imagenCentral = document.querySelector('.img-wrapper img');
    if (imagenCentral) {
        imagenCentral.addEventListener('error', function() {
            if (!this.dataset.fallbackApplied) {
                this.dataset.fallbackApplied = 'true';
                this.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjYTMzZTQzIj48cGF0aCBkPSJNMjAgNkg0VjRoMTZ2MnptLTIgMTB2LTZoNHY2aC00ek0yIDR2MTZoMjBWNkgyem0xNiA0djZoLTZWOGg2ek00IDh2MTBoMTZ2LTZoLTZ2LTZoLTZ6Ii8+PC9zdmc+';
                this.alt = 'Icono de tecnología y educación';
            }
        });
    }

    // 5) Interacción con tarjetas
    const cards = document.querySelectorAll('.card-dato');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            const valorElem = card.querySelector('.valor');
            if (valorElem && valorElem.innerText.includes('Celeste')) {
                console.log("🌟 Estudiante: Celeste Arroyo Mendoza - ¡Excelente dedicación!");
            } else if (valorElem && valorElem.innerText.includes('Felix')) {
                console.log("👨‍🏫 Profesor Felix Gaspariano Reyes - Referente en Tecnología de la Información");
            } else if (valorElem && valorElem.innerText.includes('Tecnología')) {
                console.log("💻 Materia: Tecnología de la Información - Innovación y desarrollo digital");
            }
        });
    });

    // 6) Pausar marquesina al hacer hover
    const marqueeWrapper = document.querySelector('.marquesina-wrapper');
    if (marqueeWrapper) {
        marqueeWrapper.addEventListener('mouseenter', () => {
            const marquee = document.querySelector('.marquee-contenido');
            if (marquee && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                marquee.style.animationPlayState = 'paused';
            }
        });
        marqueeWrapper.addEventListener('mouseleave', () => {
            const marquee = document.querySelector('.marquee-contenido');
            if (marquee && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                marquee.style.animationPlayState = 'running';
            }
        });
    }
})();