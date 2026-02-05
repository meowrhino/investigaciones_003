# investigación 003 - parallax collage interactivo

prueba de concepto que replica el efecto parallax multicapa de [indirect.flights](https://indirect.flights/) de joe hamilton usando únicamente **html, css y javascript vanilla**.

## 🎯 objetivo

demostrar que los efectos parallax complejos y los collages interactivos 3d **no requieren librerías pesadas como three.js**. todo se puede lograr con javascript básico, css transforms y un poco de matemática.

## ✨ efectos implementados

### 1. parallax multicapa con mouse tracking

el efecto principal es un **parallax interactivo** que responde al movimiento del cursor. cada capa se mueve a una velocidad diferente según su "profundidad", creando una ilusión de espacio tridimensional.

**cómo funciona:**
- javascript detecta la posición del cursor en tiempo real
- calcula la distancia desde el centro de la pantalla
- aplica `transform: translate()` a cada capa con diferente intensidad
- las capas con mayor `data-depth` se mueven más rápido

```javascript
const deltaX = (mouseX - centerX) / centerX; // normalizado -1 a 1
const moveX = deltaX * movementMultiplier * depth;
layer.style.transform = `translate(calc(-50% + ${moveX}px), ...)`;
```

### 2. sistema de capas con profundidad

el collage está compuesto por **10 capas** superpuestas, cada una con un valor de profundidad (`data-depth`) que va de 0.1 (más lejana) a 1.0 (más cercana).

**estructura:**
```html
<div class="parallax-layer" data-depth="0.5">
    <img src="..." alt="capa 5">
</div>
```

cada capa tiene:
- **opacidad variable:** las capas lejanas son más transparentes
- **blend mode:** `multiply` para mezclar las imágenes
- **posicionamiento absoluto:** todas centradas por defecto

### 3. collage artístico

inspirado en el trabajo de joe hamilton, el collage mezcla diferentes tipos de imágenes:
- texturas arquitectónicas
- vistas aéreas/satelitales
- fragmentos industriales
- formas abstractas
- elementos orgánicos

la paleta de colores es **neutra** (grises, blancos, azules apagados) para crear una estética cohesiva.

### 4. botón reset

un botón que vuelve todas las capas a su posición original. útil cuando el usuario "se pierde" explorando el collage.

```javascript
resetButton.addEventListener('click', function() {
    parallaxLayers.forEach(layer => {
        layer.style.transform = 'translate(-50%, -50%)';
    });
});
```

### 5. panel de información

un overlay con información sobre el proyecto que se puede abrir/cerrar. incluye:
- descripción del concepto
- instrucciones de uso
- créditos

se puede cerrar con el botón o con la tecla `ESC`.

### 6. soporte para móvil con giroscopio

en dispositivos móviles, el parallax se activa con el **giroscopio** en lugar del cursor:

```javascript
window.addEventListener('deviceorientation', function(e) {
    const beta = e.beta;  // inclinación adelante-atrás
    const gamma = e.gamma; // inclinación izquierda-derecha
    // aplicar transformación basada en la inclinación
});
```

el movimiento es más sutil en móvil para evitar mareos.

### 7. accesibilidad

el código respeta las preferencias de accesibilidad del usuario:

```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
    // desactivar parallax
}
```

si el usuario tiene activada la opción "reducir movimiento" en su sistema operativo, el parallax se desactiva automáticamente.

## 📁 estructura del proyecto

```
investigaciones_003/
├── index.html      # estructura html con 10 capas
├── styles.css      # estilos y posicionamiento
├── script.js       # lógica del parallax
└── README.md       # este archivo
```

## 🚀 cómo usar

1. clona el repositorio:
   ```bash
   git clone https://github.com/meowrhino/investigaciones_003.git
   ```

2. abre `index.html` en tu navegador. no necesitas servidor local ni build process.

3. **mueve el cursor** por la pantalla para explorar el collage.

4. usa el botón **[ reset ]** para volver a la posición inicial.

5. usa el botón **[ info ]** para ver más información sobre el proyecto.

## 🎨 personalización

### cambiar las imágenes

las imágenes actuales son placeholders. para cambiarlas, modifica los atributos `src` en el html:

```html
<div class="parallax-layer" data-depth="0.5">
    <img src="tu-imagen.jpg" alt="descripción">
</div>
```

**recomendaciones:**
- usa imágenes grandes (mínimo 1200x1200px)
- prefiere imágenes con texturas y detalles
- mezcla fotografías con elementos abstractos
- mantén una paleta de colores cohesiva

### ajustar la intensidad del parallax

en `script.js`, cambia el valor de `movementMultiplier`:

```javascript
const movementMultiplier = 50; // valor por defecto

// valores más altos = movimiento más dramático
const movementMultiplier = 100;

// valores más bajos = movimiento más sutil
const movementMultiplier = 25;
```

### añadir más capas

para añadir una capa nueva:

1. copia un bloque de capa en el html:
   ```html
   <div class="parallax-layer" data-depth="0.55">
       <img src="nueva-imagen.jpg" alt="nueva capa">
   </div>
   ```

2. ajusta el `data-depth` (entre 0.1 y 1.0)

3. opcionalmente, añade estilos específicos en el css:
   ```css
   .parallax-layer[data-depth="0.55"] img {
       opacity: 0.8;
   }
   ```

### cambiar las opacidades

en `styles.css`, ajusta las opacidades de cada capa:

```css
.parallax-layer[data-depth="0.5"] img {
    opacity: 0.9; /* cambia este valor */
}
```

### cambiar el blend mode

por defecto, las capas usan `mix-blend-mode: multiply`. puedes cambiarlo a:

```css
.parallax-layer img {
    mix-blend-mode: screen;    /* más luminoso */
    mix-blend-mode: overlay;   /* contraste */
    mix-blend-mode: normal;    /* sin mezcla */
}
```

## 🌐 compatibilidad

- **css transforms:** compatible con todos los navegadores modernos
- **requestAnimationFrame:** compatible con todos los navegadores modernos
- **deviceorientation:** compatible con dispositivos móviles modernos
- **prefers-reduced-motion:** compatible con navegadores modernos

## 🎮 controles

- **ratón:** mueve el cursor para explorar el collage
- **botón reset:** vuelve a la posición inicial
- **botón info:** abre/cierra el panel de información
- **tecla esc:** cierra el panel de información
- **móvil:** inclina el dispositivo para mover las capas

## 📊 rendimiento

el proyecto está optimizado para rendimiento:

- **requestAnimationFrame:** suaviza las animaciones y optimiza el uso de cpu
- **will-change:** indica al navegador qué propiedades van a cambiar
- **transform en lugar de position:** usa aceleración por gpu
- **transiciones cortas:** 0.1s para respuesta inmediata

**peso del proyecto:**
- html: ~3kb
- css: ~6kb
- js: ~5kb
- **total: ~14kb** (sin contar imágenes)

## 💡 inspiración

este proyecto está inspirado en:
- [indirect flights](https://indirect.flights/) de joe hamilton - obra original
- arte digital y collage contemporáneo
- google maps y su interfaz de navegación
- la estética de las imágenes satelitales

## 🎓 conceptos técnicos

### parallax

el parallax es un efecto visual donde objetos a diferentes distancias se mueven a diferentes velocidades. es el mismo efecto que ves cuando viajas en coche: los árboles cercanos pasan rápido, las montañas lejanas se mueven lento.

### mouse tracking

el código detecta la posición del cursor y la normaliza entre -1 y 1:

```javascript
const deltaX = (mouseX - centerX) / centerX;
// si el cursor está en el centro: deltaX = 0
// si está a la derecha: deltaX = 1
// si está a la izquierda: deltaX = -1
```

### depth multiplier

cada capa tiene un multiplicador de profundidad que determina cuánto se mueve:

```javascript
const moveX = deltaX * movementMultiplier * depth;
// capa con depth=0.1 se mueve poco
// capa con depth=1.0 se mueve mucho
```

## 📝 licencia

este proyecto es de código abierto y está disponible para que lo uses, modifiques y aprendas de él.

---

**hecho con ❤️ usando html, css y javascript vanilla**  
**[ no frameworks ] [ no dependencies ] [ pure code ]**  
**by meowrhino.studio**
