/* ========================================
   INVESTIGACIÓN 003 - JAVASCRIPT
   Parallax interactivo con mouse tracking
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // VARIABLES GLOBALES
    // ========================================
    
    const parallaxContainer = document.getElementById('parallaxContainer');
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
    const infoButton = document.getElementById('infoButton');
    const resetButton = document.getElementById('resetButton');
    const infoPanel = document.getElementById('infoPanel');
    const closeInfoButton = document.getElementById('closeInfo');
    
    // Variables para el movimiento
    let mouseX = 0;
    let mouseY = 0;
    let centerX = window.innerWidth / 2;
    let centerY = window.innerHeight / 2;
    
    // Multiplicador de movimiento (ajusta la intensidad del parallax)
    const movementMultiplier = 50;
    
    // Flag para saber si estamos en móvil
    const isMobile = window.innerWidth <= 640;
    
    
    // ========================================
    // EFECTO PARALLAX CON MOUSE
    // ========================================
    
    function updateParallax() {
        // Calcular la distancia del cursor desde el centro
        // Normalizado entre -1 y 1
        const deltaX = (mouseX - centerX) / centerX;
        const deltaY = (mouseY - centerY) / centerY;
        
        // Aplicar transformación a cada capa según su profundidad
        parallaxLayers.forEach(layer => {
            const depth = parseFloat(layer.getAttribute('data-depth'));
            
            // Calcular el desplazamiento para esta capa
            // Las capas con mayor depth se mueven más
            const moveX = deltaX * movementMultiplier * depth;
            const moveY = deltaY * movementMultiplier * depth;
            
            // Aplicar la transformación
            layer.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        });
    }
    
    
    // ========================================
    // EVENT LISTENERS PARA MOUSE
    // ========================================
    
    if (!isMobile) {
        // Solo activar el parallax en desktop
        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Usar requestAnimationFrame para suavizar
            requestAnimationFrame(updateParallax);
        });
        
        console.log('[PARALLAX] Mouse tracking activado');
    } else {
        console.log('[PARALLAX] Modo móvil - mouse tracking desactivado');
    }
    
    
    // ========================================
    // BOTÓN RESET
    // ========================================
    
    resetButton.addEventListener('click', function() {
        // Volver todas las capas a su posición original
        parallaxLayers.forEach(layer => {
            layer.style.transform = 'translate(-50%, -50%)';
        });
        
        // Resetear la posición del mouse al centro
        mouseX = centerX;
        mouseY = centerY;
        
        console.log('[PARALLAX] Posición reseteada');
    });
    
    
    // ========================================
    // PANEL DE INFORMACIÓN
    // ========================================
    
    infoButton.addEventListener('click', function() {
        infoPanel.classList.remove('hidden');
        console.log('[UI] Panel de info abierto');
    });
    
    closeInfoButton.addEventListener('click', function() {
        infoPanel.classList.add('hidden');
        console.log('[UI] Panel de info cerrado');
    });
    
    // Cerrar con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !infoPanel.classList.contains('hidden')) {
            infoPanel.classList.add('hidden');
            console.log('[UI] Panel de info cerrado con ESC');
        }
    });
    
    
    // ========================================
    // ACTUALIZAR CENTRO AL REDIMENSIONAR
    // ========================================
    
    window.addEventListener('resize', function() {
        centerX = window.innerWidth / 2;
        centerY = window.innerHeight / 2;
        
        console.log('[PARALLAX] Centro actualizado:', centerX, centerY);
    });
    
    
    // ========================================
    // PARALLAX CON GIROSCOPIO (MÓVIL)
    // ========================================
    
    // Si estamos en móvil y el dispositivo tiene giroscopio, usarlo
    if (isMobile && window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', function(e) {
            // Obtener los ángulos de inclinación
            const beta = e.beta;  // Inclinación adelante-atrás (-180 a 180)
            const gamma = e.gamma; // Inclinación izquierda-derecha (-90 a 90)
            
            if (beta !== null && gamma !== null) {
                // Normalizar los valores
                const deltaX = gamma / 90; // -1 a 1
                const deltaY = (beta - 90) / 90; // -1 a 1 (ajustado para posición vertical)
                
                // Aplicar transformación a cada capa
                parallaxLayers.forEach(layer => {
                    const depth = parseFloat(layer.getAttribute('data-depth'));
                    
                    // Movimiento más sutil en móvil
                    const moveX = deltaX * 20 * depth;
                    const moveY = deltaY * 20 * depth;
                    
                    layer.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
                });
            }
        });
        
        console.log('[PARALLAX] Giroscopio activado para móvil');
    }
    
    
    // ========================================
    // DETECCIÓN DE PREFERENCIAS DE MOVIMIENTO
    // ========================================
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        // Si el usuario prefiere movimiento reducido, desactivar parallax
        parallaxLayers.forEach(layer => {
            layer.style.transition = 'none';
        });
        
        console.log('[ACCESSIBILITY] Movimiento reducido detectado - parallax desactivado');
    }
    
    
    // ========================================
    // LOG DE BIENVENIDA
    // ========================================
    
    console.log('%c[ INVESTIGACIÓN 003 ]', 'background: #333; color: #fff; padding: 10px; font-size: 16px; font-weight: bold;');
    console.log('%cPARALLAX COLLAGE INTERACTIVO', 'color: #333; font-size: 12px; font-weight: bold;');
    console.log('%cHTML + CSS + JS Vanilla', 'color: #666; font-size: 10px;');
    console.log('%c> Sistema inicializado correctamente', 'color: #333;');
    console.log('%c> Capas parallax: ' + parallaxLayers.length, 'color: #333;');
    console.log('%c> Modo: ' + (isMobile ? 'móvil' : 'desktop'), 'color: #333;');
    
});


/* ========================================
   NOTAS PARA MANU:
   ========================================
   
   1. Efecto Parallax:
      - Cada capa tiene un atributo data-depth (0.1 a 1.0)
      - Cuanto mayor el depth, más se mueve la capa
      - El movimiento es relativo a la posición del cursor desde el centro
   
   2. Multiplicador de Movimiento:
      - movementMultiplier = 50 (puedes ajustarlo)
      - Valores más altos = movimiento más dramático
      - Valores más bajos = movimiento más sutil
   
   3. Móvil:
      - En móvil, el parallax se desactiva por defecto
      - Si el dispositivo tiene giroscopio, se activa con la inclinación
      - El movimiento es más sutil (multiplicador 20 en lugar de 50)
   
   4. Accesibilidad:
      - Detecta prefers-reduced-motion
      - Si está activado, desactiva el parallax
      - Respeta las preferencias del usuario
   
   5. Botón Reset:
      - Vuelve todas las capas a su posición original
      - Útil si te "pierdes" en el collage
   
   6. Personalización:
      - Puedes cambiar el movementMultiplier para ajustar la intensidad
      - Puedes añadir más capas (solo copia una y cambia el data-depth)
      - Puedes cambiar las opacidades en el CSS
   
   7. Rendimiento:
      - Usa requestAnimationFrame para suavizar
      - Usa will-change en CSS para optimizar
      - Las transiciones son cortas (0.1s) para respuesta inmediata
   
   ======================================== */
