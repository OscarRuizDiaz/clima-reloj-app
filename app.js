// Application State
const state = {
    latitude: -34.6037, // Default: Buenos Aires
    longitude: -58.3816,
    cityName: 'Buenos Aires, Argentina',
    unit: 'C', // 'C' or 'F'
    weatherData: null,
    searchTimeout: null,
    clockMode: 'digital', // 'digital' or 'analog'
    themeMode: 'auto', // 'auto' (Dinámico), 'dark' (Negro), 'light' (Blanco)
    currentWeatherTheme: 'sunny',
    isDay: true
};

// Weather Code Interpretation (WMO Codes)
const WMO_CODES = {
    0: { desc: 'Cielo despejado', icon: 'fa-sun', nightIcon: 'fa-moon', theme: 'sunny' },
    1: { desc: 'Mayormente despejado', icon: 'fa-cloud-sun', nightIcon: 'fa-cloud-moon', theme: 'sunny' },
    2: { desc: 'Parcialmente nublado', icon: 'fa-cloud-sun', nightIcon: 'fa-cloud-moon', theme: 'sunny' },
    3: { desc: 'Nublado', icon: 'fa-cloud', nightIcon: 'fa-cloud', theme: 'cloudy' },
    45: { desc: 'Niebla', icon: 'fa-smog', nightIcon: 'fa-smog', theme: 'cloudy' },
    48: { desc: 'Niebla helada', icon: 'fa-smog', nightIcon: 'fa-smog', theme: 'cloudy' },
    51: { desc: 'Llovizna ligera', icon: 'fa-cloud-rain', nightIcon: 'fa-cloud-rain', theme: 'rain' },
    53: { desc: 'Llovizna moderada', icon: 'fa-cloud-rain', nightIcon: 'fa-cloud-rain', theme: 'rain' },
    55: { desc: 'Llovizna intensa', icon: 'fa-cloud-showers-heavy', nightIcon: 'fa-cloud-showers-heavy', theme: 'rain' },
    61: { desc: 'Lluvia ligera', icon: 'fa-cloud-rain', nightIcon: 'fa-cloud-rain', theme: 'rain' },
    63: { desc: 'Lluvia moderada', icon: 'fa-cloud-showers-heavy', nightIcon: 'fa-cloud-showers-heavy', theme: 'rain' },
    65: { desc: 'Lluvia fuerte', icon: 'fa-cloud-showers-heavy', nightIcon: 'fa-cloud-showers-heavy', theme: 'rain' },
    71: { desc: 'Nieve ligera', icon: 'fa-snowflake', nightIcon: 'fa-snowflake', theme: 'snow' },
    73: { desc: 'Nieve moderada', icon: 'fa-snowflake', nightIcon: 'fa-snowflake', theme: 'snow' },
    75: { desc: 'Nieve intensa', icon: 'fa-snowflake', nightIcon: 'fa-snowflake', theme: 'snow' },
    80: { desc: 'Chubascos ligeros', icon: 'fa-cloud-sun-rain', nightIcon: 'fa-cloud-moon-rain', theme: 'rain' },
    81: { desc: 'Chubascos moderados', icon: 'fa-cloud-showers-heavy', nightIcon: 'fa-cloud-showers-heavy', theme: 'rain' },
    82: { desc: 'Chubascos torrenciales', icon: 'fa-cloud-showers-water', nightIcon: 'fa-cloud-showers-water', theme: 'storm' },
    95: { desc: 'Tormenta eléctrica', icon: 'fa-bolt-lightning', nightIcon: 'fa-bolt-lightning', theme: 'storm' },
    96: { desc: 'Tormenta con granizo', icon: 'fa-cloud-bolt', nightIcon: 'fa-cloud-bolt', theme: 'storm' },
    99: { desc: 'Tormenta severa', icon: 'fa-cloud-bolt', nightIcon: 'fa-cloud-bolt', theme: 'storm' }
};

// DOM Elements
const DOM = {
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
    ampm: document.getElementById('ampm'),
    fullDate: document.getElementById('fullDate'),
    fullDateAnalog: document.getElementById('fullDateAnalog'),
    greetingText: document.getElementById('greetingText'),
    
    hourHand: document.getElementById('hourHand'),
    minuteHand: document.getElementById('minuteHand'),
    secondHand: document.getElementById('secondHand'),
    
    digitalClockView: document.getElementById('digitalClockView'),
    analogClockView: document.getElementById('analogClockView'),
    clockModeDigital: document.getElementById('clockModeDigital'),
    clockModeAnalog: document.getElementById('clockModeAnalog'),
    
    sunriseTime: document.getElementById('sunriseTime'),
    sunsetTime: document.getElementById('sunsetTime'),
    
    cityName: document.getElementById('cityName'),
    locationCoords: document.getElementById('locationCoords'),
    weatherConditionTag: document.getElementById('weatherConditionTag'),
    weatherIconContainer: document.getElementById('weatherIconContainer'),
    currentTemp: document.getElementById('currentTemp'),
    tempMax: document.getElementById('tempMax'),
    tempMin: document.getElementById('tempMin'),
    feelsLike: document.getElementById('feelsLike'),
    
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('windSpeed'),
    pressure: document.getElementById('pressure'),
    uvIndex: document.getElementById('uvIndex'),
    
    hourlyContainer: document.getElementById('hourlyContainer'),
    dailyContainer: document.getElementById('dailyContainer'),
    
    cityInput: document.getElementById('cityInput'),
    searchBtn: document.getElementById('searchBtn'),
    searchResults: document.getElementById('searchResults'),
    autoDetectBtn: document.getElementById('autoDetectBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    themeLabel: document.getElementById('themeLabel'),
    unitToggle: document.getElementById('unitToggle'),
    weatherCanvas: document.getElementById('weatherCanvas')
};

// Canvas Weather Particle Animation Engine
const ParticleEngine = {
    canvas: null,
    ctx: null,
    particles: [],
    type: 'clear', // 'rain', 'snow', 'stars', 'clear'

    init() {
        this.canvas = DOM.weatherCanvas;
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.loop();
    },

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.createParticles();
    },

    setWeatherType(type) {
        if (this.type === type) return;
        this.type = type;
        this.createParticles();
    },

    createParticles() {
        this.particles = [];
        const count = this.type === 'rain' ? 120 : this.type === 'snow' ? 70 : this.type === 'stars' ? 80 : 0;
        
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                length: Math.random() * 15 + 10,
                speed: Math.random() * 10 + 12,
                radius: Math.random() * 3 + 1,
                opacity: Math.random() * 0.7 + 0.3,
                drift: Math.random() * 1 - 0.5
            });
        }
    },

    loop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.type === 'rain') {
            this.ctx.strokeStyle = 'rgba(186, 230, 253, 0.5)';
            this.ctx.lineWidth = 1.5;
            this.particles.forEach(p => {
                this.ctx.beginPath();
                this.ctx.moveTo(p.x, p.y);
                this.ctx.lineTo(p.x + p.drift, p.y + p.length);
                this.ctx.stroke();

                p.y += p.speed;
                p.x += p.drift;
                if (p.y > this.canvas.height) {
                    p.y = -20;
                    p.x = Math.random() * this.canvas.width;
                }
            });
        } else if (this.type === 'snow') {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            this.particles.forEach(p => {
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                this.ctx.fill();

                p.y += p.speed * 0.2;
                p.x += Math.sin(p.y * 0.02) * 0.8;
                if (p.y > this.canvas.height) {
                    p.y = -10;
                    p.x = Math.random() * this.canvas.width;
                }
            });
        } else if (this.type === 'stars') {
            this.particles.forEach(p => {
                this.ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.radius * 0.8, 0, Math.PI * 2);
                this.ctx.fill();

                p.opacity += (Math.random() - 0.5) * 0.02;
                if (p.opacity < 0.2) p.opacity = 0.2;
                if (p.opacity > 0.9) p.opacity = 0.9;
            });
        }

        requestAnimationFrame(() => this.loop());
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    ParticleEngine.init();
    initClock();
    setupEventListeners();
    
    // Load saved theme preference if available
    const savedTheme = localStorage.getItem('userTheme') || 'dark';
    setThemeMode(savedTheme);

    fetchWeather(state.latitude, state.longitude, state.cityName);
    autoDetectCity();
});

// Clock Logic
function initClock() {
    updateClock();
    setInterval(updateClock, 1000);
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const isPm = hours >= 12;

    const displayHours = hours % 12 || 12;
    DOM.hours.textContent = String(displayHours).padStart(2, '0');
    DOM.minutes.textContent = String(minutes).padStart(2, '0');
    DOM.seconds.textContent = String(seconds).padStart(2, '0');
    DOM.ampm.textContent = isPm ? 'PM' : 'AM';

    const secondDeg = (seconds / 60) * 360;
    const minuteDeg = ((minutes + seconds / 60) / 60) * 360;
    const hourDeg = (((hours % 12) + minutes / 60) / 12) * 360;

    if (DOM.secondHand) DOM.secondHand.style.transform = `rotate(${secondDeg}deg)`;
    if (DOM.minuteHand) DOM.minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
    if (DOM.hourHand) DOM.hourHand.style.transform = `rotate(${hourDeg}deg)`;

    let greeting = '';
    let iconClass = '';
    
    if (hours >= 6 && hours < 12) {
        greeting = '¡Buenos días!';
        iconClass = 'fa-regular fa-sun';
    } else if (hours >= 12 && hours < 19) {
        greeting = '¡Buenas tardes!';
        iconClass = 'fa-solid fa-sun';
    } else {
        greeting = '¡Buenas noches!';
        iconClass = 'fa-solid fa-moon';
    }

    DOM.greetingText.innerHTML = `<i class="${iconClass}"></i> ${greeting}`;

    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const dateStr = capitalize(now.toLocaleDateString('es-ES', options));
    DOM.fullDate.textContent = dateStr;
    if (DOM.fullDateAnalog) DOM.fullDateAnalog.textContent = dateStr;
}

// Weather Fetching Engine
async function fetchWeather(lat, lon, locationLabel) {
    try {
        state.latitude = lat;
        state.longitude = lon;
        if (locationLabel) state.cityName = locationLabel;

        DOM.cityName.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${state.cityName}`;
        DOM.locationCoords.textContent = `Lat: ${lat.toFixed(2)}° | Lon: ${lon.toFixed(2)}°`;

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Error al conectar con el servicio de clima');
        
        const data = await response.json();
        state.weatherData = data;

        renderWeather();
    } catch (err) {
        console.error(err);
        DOM.cityName.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Error al actualizar clima`;
    }
}

// Render Weather Data & Theme Dispatcher
function renderWeather() {
    if (!state.weatherData) return;
    const { current, daily, hourly } = state.weatherData;

    state.isDay = current.is_day === 1;
    const weatherInfo = WMO_CODES[current.weather_code] || { desc: 'Desconocido', icon: 'fa-cloud', nightIcon: 'fa-cloud', theme: 'sunny' };
    const iconClass = state.isDay ? weatherInfo.icon : weatherInfo.nightIcon;

    state.currentWeatherTheme = weatherInfo.theme;
    DOM.weatherConditionTag.textContent = weatherInfo.desc;
    DOM.weatherIconContainer.innerHTML = `<i class="fa-solid ${iconClass}"></i>`;

    // Apply active theme mode
    applyActiveTheme();

    const currentT = convertTemp(current.temperature_2m);
    const maxT = convertTemp(daily.temperature_2m_max[0]);
    const minT = convertTemp(daily.temperature_2m_min[0]);
    const feelsLikeT = convertTemp(current.apparent_temperature);
    const unitSymbol = `°${state.unit}`;

    DOM.currentTemp.textContent = currentT;
    document.querySelectorAll('.temp-unit').forEach(el => el.textContent = unitSymbol);
    DOM.tempMax.textContent = `${maxT}${unitSymbol}`;
    DOM.tempMin.textContent = `${minT}${unitSymbol}`;
    DOM.feelsLike.textContent = `${feelsLikeT}${unitSymbol}`;

    DOM.humidity.textContent = `${current.relative_humidity_2m}%`;
    DOM.windSpeed.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    DOM.pressure.textContent = `${Math.round(current.surface_pressure)} hPa`;
    DOM.uvIndex.textContent = daily.uv_index_max ? daily.uv_index_max[0].toFixed(1) : '--';

    if (daily.sunrise && daily.sunset) {
        const srTime = new Date(daily.sunrise[0]).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        const ssTime = new Date(daily.sunset[0]).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        DOM.sunriseTime.textContent = srTime;
        DOM.sunsetTime.textContent = ssTime;
    }

    renderHourly(hourly);
    renderDaily(daily);
}

// Theme Switcher Logic (Negro / Blanco / Dinámico)
function setThemeMode(mode) {
    state.themeMode = mode;
    localStorage.setItem('userTheme', mode);

    if (mode === 'dark') {
        DOM.themeIcon.className = 'fa-solid fa-moon';
        DOM.themeLabel.textContent = 'Negro';
    } else if (mode === 'light') {
        DOM.themeIcon.className = 'fa-solid fa-sun';
        DOM.themeLabel.textContent = 'Blanco';
    } else {
        DOM.themeIcon.className = 'fa-solid fa-wand-magic-sparkles';
        DOM.themeLabel.textContent = 'Dinámico';
    }

    applyActiveTheme();
}

function applyActiveTheme() {
    document.body.classList.remove('theme-forced-dark', 'theme-forced-light', 'theme-night', 'weather-rain', 'weather-storm', 'weather-snow', 'weather-sunny');

    if (state.themeMode === 'dark') {
        document.body.classList.add('theme-forced-dark');
        ParticleEngine.setWeatherType('clear');
    } else if (state.themeMode === 'light') {
        document.body.classList.add('theme-forced-light');
        ParticleEngine.setWeatherType('clear');
    } else { // 'auto' Dinámico
        if (!state.isDay) {
            document.body.classList.add('theme-night');
            ParticleEngine.setWeatherType('stars');
        } else if (state.currentWeatherTheme === 'rain') {
            document.body.classList.add('weather-rain');
            ParticleEngine.setWeatherType('rain');
        } else if (state.currentWeatherTheme === 'storm') {
            document.body.classList.add('weather-storm');
            ParticleEngine.setWeatherType('rain');
        } else if (state.currentWeatherTheme === 'snow') {
            document.body.classList.add('weather-snow');
            ParticleEngine.setWeatherType('snow');
        } else {
            document.body.classList.add('weather-sunny');
            ParticleEngine.setWeatherType('clear');
        }
    }
}

// Render Hourly Forecast
function renderHourly(hourly) {
    const currentHour = new Date().getHours();
    let html = '';
    const startIndex = hourly.time.findIndex(t => new Date(t).getHours() >= currentHour) || 0;
    const next24 = hourly.time.slice(startIndex, startIndex + 24);

    next24.forEach((timeStr, index) => {
        const idx = startIndex + index;
        const timeObj = new Date(timeStr);
        const hourLabel = timeObj.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        const temp = convertTemp(hourly.temperature_2m[idx]);
        const code = hourly.weather_code[idx];
        const hHour = timeObj.getHours();
        const isHDay = hHour >= 6 && hHour < 20;
        const info = WMO_CODES[code] || { icon: 'fa-cloud', nightIcon: 'fa-cloud' };
        const icon = isHDay ? info.icon : info.nightIcon;

        html += `
            <div class="hourly-item">
                <span class="h-time">${hourLabel}</span>
                <i class="fa-solid ${icon} h-icon"></i>
                <span class="h-temp">${temp}°</span>
            </div>
        `;
    });

    DOM.hourlyContainer.innerHTML = html;
}

// Render Daily Forecast
function renderDaily(daily) {
    let html = '';
    for (let i = 0; i < Math.min(5, daily.time.length); i++) {
        const dateStr = daily.time[i];
        const dateObj = new Date(dateStr + 'T00:00:00');
        const dayName = i === 0 ? 'Hoy' : dateObj.toLocaleDateString('es-ES', { weekday: 'long' });
        const max = convertTemp(daily.temperature_2m_max[i]);
        const min = convertTemp(daily.temperature_2m_min[i]);
        const code = daily.weather_code[i];
        const info = WMO_CODES[code] || { desc: 'Desconocido', icon: 'fa-cloud' };

        html += `
            <div class="daily-row">
                <span class="day-name">${capitalize(dayName)}</span>
                <i class="fa-solid ${info.icon} day-icon"></i>
                <span class="day-desc">${info.desc}</span>
                <div class="day-temp-range">
                    <span class="max-t">${max}°</span>
                    <span class="min-t">${min}°</span>
                </div>
            </div>
        `;
    }

    DOM.dailyContainer.innerHTML = html;
}

// Auto Detect City
async function autoDetectCity() {
    DOM.autoDetectBtn.classList.add('loading');
    
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            async position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                fetchWeather(lat, lon, 'Mi Ubicación Detectada');
                DOM.autoDetectBtn.classList.remove('loading');
            },
            async () => {
                await detectByIP();
                DOM.autoDetectBtn.classList.remove('loading');
            },
            { timeout: 4000 }
        );
    } else {
        await detectByIP();
        DOM.autoDetectBtn.classList.remove('loading');
    }
}

async function detectByIP() {
    try {
        const res = await fetch('https://ipapi.co/json/');
        if (!res.ok) throw new Error('Falló IP');
        const data = await res.json();
        if (data.latitude && data.longitude) {
            const cityName = `${data.city || data.region}, ${data.country_name || ''}`;
            fetchWeather(data.latitude, data.longitude, cityName);
        }
    } catch (e) {
        console.log('No se pudo determinar por IP:', e);
    }
}

function convertTemp(celsius) {
    return state.unit === 'F' ? Math.round((celsius * 9/5) + 32) : Math.round(celsius);
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function setupEventListeners() {
    // Theme Switcher Button (Cycles: Negro -> Blanco -> Dinámico -> Negro)
    DOM.themeToggleBtn.addEventListener('click', () => {
        if (state.themeMode === 'dark') {
            setThemeMode('light');
        } else if (state.themeMode === 'light') {
            setThemeMode('auto');
        } else {
            setThemeMode('dark');
        }
    });

    // Clock Mode Toggle
    DOM.clockModeDigital.addEventListener('click', () => {
        DOM.digitalClockView.classList.remove('hidden');
        DOM.analogClockView.classList.add('hidden');
        DOM.clockModeDigital.classList.add('active');
        DOM.clockModeAnalog.classList.remove('active');
    });

    DOM.clockModeAnalog.addEventListener('click', () => {
        DOM.digitalClockView.classList.add('hidden');
        DOM.analogClockView.classList.remove('hidden');
        DOM.clockModeAnalog.classList.add('active');
        DOM.clockModeDigital.classList.remove('active');
    });

    // Auto Detect Button
    DOM.autoDetectBtn.addEventListener('click', () => {
        autoDetectCity();
    });

    // Quick City Chips
    document.querySelectorAll('.city-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.city-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const lat = parseFloat(chip.dataset.lat);
            const lon = parseFloat(chip.dataset.lon);
            const name = chip.dataset.name;
            fetchWeather(lat, lon, name);
        });
    });

    // Unit Toggle
    DOM.unitToggle.addEventListener('click', () => {
        state.unit = state.unit === 'C' ? 'F' : 'C';
        DOM.unitToggle.textContent = `°${state.unit}`;
        renderWeather();
    });

    // City Search Input
    DOM.cityInput.addEventListener('input', (e) => {
        clearTimeout(state.searchTimeout);
        const query = e.target.value.trim();
        if (query.length < 2) {
            DOM.searchResults.classList.remove('active');
            return;
        }

        state.searchTimeout = setTimeout(() => searchCities(query), 300);
    });

    DOM.searchBtn.addEventListener('click', () => {
        const query = DOM.cityInput.value.trim();
        if (query) searchCities(query, true);
    });

    DOM.cityInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = DOM.cityInput.value.trim();
            if (query) searchCities(query, true);
        }
    });

    document.addEventListener('click', (e) => {
        if (!DOM.cityInput.contains(e.target) && !DOM.searchResults.contains(e.target)) {
            DOM.searchResults.classList.remove('active');
        }
    });
}

// Search Cities with Geocoding API
async function searchCities(query, selectFirst = false) {
    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=es&format=json`;
        const res = await fetch(url);
        const data = await res.json();

        if (!data.results || data.results.length === 0) {
            DOM.searchResults.innerHTML = `<div class="search-result-item"><span>No se encontraron resultados</span></div>`;
            DOM.searchResults.classList.add('active');
            return;
        }

        if (selectFirst) {
            const first = data.results[0];
            const name = `${first.name}, ${first.country || ''}`;
            DOM.cityInput.value = '';
            DOM.searchResults.classList.remove('active');
            fetchWeather(first.latitude, first.longitude, name);
            return;
        }

        let html = '';
        data.results.forEach(city => {
            const name = `${city.name}${city.admin1 ? ', ' + city.admin1 : ''}, ${city.country || ''}`;
            html += `
                <div class="search-result-item" data-lat="${city.latitude}" data-lon="${city.longitude}" data-name="${name}">
                    <span>${name}</span>
                    <span class="country-flag">${city.country_code ? city.country_code.toUpperCase() : ''}</span>
                </div>
            `;
        });

        DOM.searchResults.innerHTML = html;
        DOM.searchResults.classList.add('active');

        DOM.searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const lat = parseFloat(item.dataset.lat);
                const lon = parseFloat(item.dataset.lon);
                const name = item.dataset.name;
                DOM.cityInput.value = '';
                DOM.searchResults.classList.remove('active');
                fetchWeather(lat, lon, name);
            });
        });

    } catch (err) {
        console.error('Error al buscar ciudades:', err);
    }
}
