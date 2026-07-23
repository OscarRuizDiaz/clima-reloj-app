# 🌤️ ClimaTiempo - Dashboard de Reloj y Clima Dinámico en Tiempo Real

Una aplicación web moderna, fluida e interactiva desarrollada con **HTML5, Vanilla CSS3 y JavaScript ES6+**. Muestra la hora en tiempo real y el pronóstico meteorológico detallado de cualquier ciudad del mundo conectándose a la API pública de **Open-Meteo**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-00C6FF?style=for-the-badge)

---

## ✨ Características Principales

* ⏰ **Reloj Digital y Analógico en Vivo**: Muestra la hora con segundos, formato 12h/24h, fecha completa en español y saludo personalizado según la hora del día.
* 🌡️ **Información Meteorológica Completa**: Temperatura actual, sensación térmica, mínimas y máximas, humedad relativa, velocidad del viento, presión barométrica e índice UV.
* 📍 **Detección Automática de Ciudad**: Sistema híbrido mediante geolocalización GPS del navegador (`HTML5 Geolocation`) con respaldo por dirección IP (`ipapi`).
* 🔍 **Buscador Mundial de Ciudades**: Autocompletado instantáneo con geocodificación para buscar cualquier lugar del planeta.
* ⚡ **Barra de Ciudades Rápidas**: Acceso en 1 clic a metrópolis destacadas (*Buenos Aires, Madrid, Nueva York, Tokio, CDMX, Santiago, París*).
* 🌧️ **Efectos de Partículas en Canvas**: Renderizado animado en tiempo real a 60 FPS de lluvia, nieve o estrellas titilantes según el clima actual.
* 🎨 **Selector de Apariencia (Temas)**:
  * 🌙 **Negro**: Modo oscuro obsidiana de alto contraste.
  * ☀️ **Blanco**: Modo claro luminoso.
  * 🎨 **Dinámico**: Fondo adaptativo automático según el clima y momento del día.

---

## 📁 Estructura del Proyecto

```text
proyectos/clima-reloj/
├── index.html        # Estructura semántica principal y marcado de UI
├── style.css         # Estilos visuales Glassmorphism, temas y diseño responsivo
├── app.js            # Lógica en JS, integración de APIs, reloj y motor de Canvas
├── README.md         # Documentación del proyecto
└── .gitignore        # Archivos ignorados para el control de versiones
```

---

## 🛠️ Tecnologías Utilizadas

* **Frontend**: HTML5, Vanilla CSS3 (CSS Variables, Flexbox, Grid, Glassmorphic Design).
* **Lógica**: JavaScript (ES6 Modules, Fetch API, Canvas 2D Engine, LocalStorage).
* **APIs de Datos**:
  * [Open-Meteo Forecast API](https://open-meteo.com/) — Datos meteorológicos y pronósticos (Sin API Key).
  * [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com/) — Búsqueda mundial de ciudades.
  * [ipapi.co](https://ipapi.co/) — Geolocalización por IP de respaldo.
* **Iconografía y Fuentes**: [FontAwesome 6](https://fontawesome.com/) y [Google Fonts (Outfit)](https://fonts.google.com/specimen/Outfit).

---

## 🚀 Instalación y Uso Local

No requiere de compiladores ni Node.js. Al ser una aplicación nativa web, puedes ejecutarla inmediatamente:

### Opción 1: Abrir directamente en el navegador
Abre el archivo `index.html` en tu navegador preferido (*Chrome, Firefox, Edge, Safari*).

### Opción 2: Levantar un servidor local con Python
Si prefieres servirla vía HTTP:
```bash
python3 -m http.server 8081
```
Luego accede en tu navegador a:
```text
http://localhost:8081
```

---

## 📝 Licencia

Este proyecto es de código abierto bajo la licencia [MIT](LICENSE). ¡Siéntete libre de modificarlo y mejorar la aplicación!
