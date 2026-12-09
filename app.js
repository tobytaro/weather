const DEFAULT_LOCATION = {
  name: "香港",
  lat: 22.3193,
  lon: 114.1694,
};

let currentLocation = { ...DEFAULT_LOCATION };

const WMO_CODES = {
  0: { text: "晴朗", dayKind: "sun", nightKind: "moon", theme: "clear" },
  1: { text: "大部晴朗", dayKind: "sun-cloud", nightKind: "moon", theme: "clear" },
  2: { text: "局部多云", dayKind: "sun-cloud", nightKind: "cloud", theme: "cloudy" },
  3: { text: "阴天", dayKind: "cloud", nightKind: "cloud", theme: "cloudy" },
  45: { text: "有雾", dayKind: "fog", nightKind: "fog", theme: "cloudy" },
  48: { text: "冻雾", dayKind: "fog", nightKind: "fog", theme: "cloudy" },
  51: { text: "小毛毛雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  53: { text: "毛毛雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  55: { text: "大毛毛雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  61: { text: "小雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  63: { text: "中雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  65: { text: "大雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  66: { text: "冻雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  67: { text: "强冻雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  71: { text: "小雪", dayKind: "snow", nightKind: "snow", theme: "snow" },
  73: { text: "中雪", dayKind: "snow", nightKind: "snow", theme: "snow" },
  75: { text: "大雪", dayKind: "snow", nightKind: "snow", theme: "snow" },
  77: { text: "雪粒", dayKind: "snow", nightKind: "snow", theme: "snow" },
  80: { text: "阵雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  81: { text: "中阵雨", dayKind: "rain", nightKind: "rain", theme: "rain" },
  82: { text: "强阵雨", dayKind: "storm", nightKind: "storm", theme: "storm" },
  85: { text: "阵雪", dayKind: "snow", nightKind: "snow", theme: "snow" },
  86: { text: "强阵雪", dayKind: "snow", nightKind: "snow", theme: "snow" },
  95: { text: "雷暴", dayKind: "storm", nightKind: "storm", theme: "storm" },
  96: { text: "雷暴伴小冰雹", dayKind: "storm", nightKind: "storm", theme: "storm" },
  99: { text: "雷暴伴大冰雹", dayKind: "storm", nightKind: "storm", theme: "storm" },
};

const SFX_BY_THEME = {
  "clear-day": "ピカッ!",
  "clear-night": "キラキラ",
  cloudy: "ふわふわ",
  rain: "ザーザー",
  snow: "しんしん",
  storm: "ゴロゴロ!",
};

/* 日漫赛璐璐风格 SVG 天气吉祥物与小图标 */
function getAnimeIconSVG(kind) {
  switch (kind) {
    case "sun":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#1e1b2e" stroke-width="4.5" stroke-linecap="round">
            <line x1="60" y1="8" x2="60" y2="20"/>
            <line x1="60" y1="100" x2="60" y2="112"/>
            <line x1="8" y1="60" x2="20" y2="60"/>
            <line x1="100" y1="60" x2="112" y2="60"/>
            <line x1="23" y1="23" x2="31" y2="31"/>
            <line x1="89" y1="89" x2="97" y2="97"/>
            <line x1="97" y1="23" x2="89" y2="31"/>
            <line x1="31" y1="89" x2="23" y2="97"/>
          </g>
          <circle cx="60" cy="60" r="31" fill="#FFD93D" stroke="#1e1b2e" stroke-width="4.5"/>
          <path d="M40 45 C46 37, 56 35, 65 37" stroke="#FFF6BF" stroke-width="5" stroke-linecap="round"/>
          <circle cx="49" cy="58" r="3.6" fill="#1e1b2e"/>
          <circle cx="71" cy="58" r="3.6" fill="#1e1b2e"/>
          <circle cx="48" cy="56.5" r="1.2" fill="#ffffff"/>
          <circle cx="70" cy="56.5" r="1.2" fill="#ffffff"/>
          <ellipse cx="42" cy="65" rx="4.8" ry="2.8" fill="#FF8FAB"/>
          <ellipse cx="78" cy="65" rx="4.8" ry="2.8" fill="#FF8FAB"/>
          <path d="M53 66 Q60 73 67 66" stroke="#1e1b2e" stroke-width="3.6" stroke-linecap="round" fill="none"/>
        </svg>`;
    case "moon":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M76 22 C54 20, 34 37, 34 61 C34 85, 53 102, 76 98 C62 92, 55 78, 56 61 C57 44, 65 30, 76 22 Z"
                fill="#FDE047" stroke="#1e1b2e" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="49" cy="59" r="3.2" fill="#1e1b2e"/>
          <ellipse cx="45" cy="66" rx="4" ry="2.4" fill="#FDA4AF"/>
          <path d="M48 68 Q53 72 57 68" stroke="#1e1b2e" stroke-width="3" stroke-linecap="round" fill="none"/>
          <path d="M88 30 L91 37 L98 40 L91 43 L88 50 L85 43 L78 40 L85 37 Z" fill="#FFFDF5" stroke="#1e1b2e" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="94" cy="66" r="4" fill="#C4B5FD" stroke="#1e1b2e" stroke-width="2.8"/>
        </svg>`;
    case "sun-cloud":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="76" cy="44" r="22" fill="#FFD93D" stroke="#1e1b2e" stroke-width="4.5"/>
          <g stroke="#1e1b2e" stroke-width="4" stroke-linecap="round">
            <line x1="76" y1="12" x2="76" y2="17"/>
            <line x1="103" y1="44" x2="109" y2="44"/>
            <line x1="97" y1="23" x2="101" y2="19"/>
          </g>
          <path d="M32 90 H84 C95 90 102 82 102 72 C102 63 95 56 86 55 C83 43 72 36 60 36 C47 36 37 45 35 57 C25 58 18 66 18 75 C18 84 24 90 32 90 Z"
                fill="#FFFFFF" stroke="#1e1b2e" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="49" cy="68" r="3.4" fill="#1e1b2e"/>
          <circle cx="71" cy="68" r="3.4" fill="#1e1b2e"/>
          <ellipse cx="42" cy="74" rx="4.5" ry="2.5" fill="#FF9EBB"/>
          <ellipse cx="78" cy="74" rx="4.5" ry="2.5" fill="#FF9EBB"/>
          <path d="M55 74 Q60 79 65 74" stroke="#1e1b2e" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        </svg>`;
    case "cloud":
    case "fog":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 86 H88 C99 86 106 78 106 68 C106 58 98 51 89 50 C86 36 74 28 60 28 C46 28 35 38 33 51 C22 52 14 60 14 70 C14 79 21 86 30 86 Z"
                fill="#F1F5F9" stroke="#1e1b2e" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M36 48 C41 40 50 35 60 35" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
          <circle cx="48" cy="64" r="3.5" fill="#1e1b2e"/>
          <circle cx="72" cy="64" r="3.5" fill="#1e1b2e"/>
          <ellipse cx="41" cy="70" rx="4.5" ry="2.5" fill="#FDA4AF"/>
          <ellipse cx="79" cy="70" rx="4.5" ry="2.5" fill="#FDA4AF"/>
          <path d="M55 71 Q60 75 65 71" stroke="#1e1b2e" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          ${
            kind === "fog"
              ? `<g stroke="#1e1b2e" stroke-width="4" stroke-linecap="round">
                   <line x1="28" y1="98" x2="72" y2="98"/>
                   <line x1="48" y1="108" x2="92" y2="108"/>
                 </g>`
              : ""
          }
        </svg>`;
    case "rain":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 76 H88 C99 76 106 68 106 58 C106 49 98 42 89 41 C86 28 74 20 60 20 C46 20 35 29 33 42 C22 43 14 51 14 61 C14 70 21 76 30 76 Z"
                fill="#BFDBFE" stroke="#1e1b2e" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="49" cy="54" r="3.4" fill="#1e1b2e"/>
          <circle cx="71" cy="54" r="3.4" fill="#1e1b2e"/>
          <path d="M55 62 Q60 58 65 62" stroke="#1e1b2e" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M38 86 C38 86 31 96 31 101 C31 105 34 108 38 108 C42 108 45 105 45 101 C45 96 38 86 38 86 Z" fill="#38BDF8" stroke="#1e1b2e" stroke-width="3.5"/>
          <path d="M61 88 C61 88 54 98 54 103 C54 107 57 110 61 110 C65 110 68 107 68 103 C68 98 61 88 61 88 Z" fill="#60A5FA" stroke="#1e1b2e" stroke-width="3.5"/>
          <path d="M84 84 C84 84 77 94 77 99 C77 103 80 106 84 106 C88 106 91 103 91 99 C91 94 84 84 84 84 Z" fill="#38BDF8" stroke="#1e1b2e" stroke-width="3.5"/>
        </svg>`;
    case "snow":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 76 H88 C99 76 106 68 106 58 C106 49 98 42 89 41 C86 28 74 20 60 20 C46 20 35 29 33 42 C22 43 14 51 14 61 C14 70 21 76 30 76 Z"
                fill="#FFFFFF" stroke="#1e1b2e" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="49" cy="54" r="3.4" fill="#1e1b2e"/>
          <circle cx="71" cy="54" r="3.4" fill="#1e1b2e"/>
          <ellipse cx="42" cy="60" rx="4.5" ry="2.5" fill="#F9A8D4"/>
          <ellipse cx="78" cy="60" rx="4.5" ry="2.5" fill="#F9A8D4"/>
          <path d="M55 61 Q60 66 65 61" stroke="#1e1b2e" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <circle cx="38" cy="96" r="6" fill="#E0F2FE" stroke="#1e1b2e" stroke-width="3.2"/>
          <circle cx="60" cy="102" r="7" fill="#FFFFFF" stroke="#1e1b2e" stroke-width="3.2"/>
          <circle cx="84" cy="94" r="6" fill="#E0F2FE" stroke="#1e1b2e" stroke-width="3.2"/>
        </svg>`;
    case "storm":
      return `
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M28 74 H88 C99 74 106 66 106 56 C106 47 98 40 89 39 C86 26 74 18 60 18 C46 18 35 27 33 40 C22 41 14 49 14 59 C14 68 20 74 28 74 Z"
                fill="#A5B4FC" stroke="#1e1b2e" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M44 48 L53 52" stroke="#1e1b2e" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M76 48 L67 52" stroke="#1e1b2e" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="49" cy="56" r="3.2" fill="#1e1b2e"/>
          <circle cx="71" cy="56" r="3.2" fill="#1e1b2e"/>
          <polygon points="62,64 46,92 59,92 52,114 78,84 64,84 72,64"
                   fill="#FACC15" stroke="#1e1b2e" stroke-width="4" stroke-linejoin="round"/>
        </svg>`;
    default:
      return getAnimeIconSVG("cloud");
  }
}

function getAnimeWeatherTip(theme, temp, rainProb, uv) {
  if (theme === "storm") {
    return "雷雨来袭！尽量待在室内躲避，出门一定要远离大树并带好雨具哦！";
  }
  if (theme === "rain" || rainProb >= 60) {
    return `今天有 ${rainProb}% 的降水概率，包包里记得塞一把折叠伞，小心别淋湿啦～`;
  }
  if (theme === "snow") {
    return "下雪啦！路面可能会有点滑，戴好围巾手套，出门慢慢走哦♪";
  }
  if (temp >= 30) {
    return "热浪预警！多喝冰水补充电解质，防晒霜和遮阳伞统统装备起来！";
  }
  if (temp <= 10) {
    return "空气冷飕飕的！厚外套和热饮是今日标配，注意保暖不要着凉呀～";
  }
  if (theme === "clear-day" && uv >= 6) {
    return "晴空万里超适合出门散步！不过紫外线偏强，记得做好防晒哦✨";
  }
  if (theme === "clear-night") {
    return "夜空清澈透亮，吹吹晚风很舒服呢～早晚温差大，记得披件薄外套♪";
  }
  return "天气状态很不错，适合开启元气满满的一天！祝你今天也有好心情～";
}

const els = {
  searchForm: document.getElementById("search-form"),
  cityInput: document.getElementById("city-input"),
  locateBtn: document.getElementById("locate-btn"),
  refreshBtn: document.getElementById("refresh-btn"),
  statusBanner: document.getElementById("status-banner"),
  locationName: document.getElementById("location-name"),
  currentDate: document.getElementById("current-date"),
  weatherIcon: document.getElementById("weather-icon"),
  sfxBadge: document.getElementById("sfx-badge"),
  weatherTip: document.getElementById("weather-tip"),
  currentTemp: document.getElementById("current-temp"),
  weatherDesc: document.getElementById("weather-desc"),
  tempRange: document.getElementById("temp-range"),
  feelsLike: document.getElementById("feels-like"),
  humidity: document.getElementById("humidity"),
  windSpeed: document.getElementById("wind-speed"),
  precipProb: document.getElementById("precip-prob"),
  uvIndex: document.getElementById("uv-index"),
  sunTimes: document.getElementById("sun-times"),
  updatedAt: document.getElementById("updated-at"),
  hourlyList: document.getElementById("hourly-list"),
};

function getWeatherMeta(code, isDay = 1) {
  const meta = WMO_CODES[code] || {
    text: "未知天气",
    dayKind: "cloud",
    nightKind: "cloud",
    theme: "cloudy",
  };
  const resolvedTheme =
    meta.theme === "clear" ? (isDay ? "clear-day" : "clear-night") : meta.theme;
  return {
    text: meta.text,
    kind: isDay ? meta.dayKind : meta.nightKind,
    theme: resolvedTheme,
    sfx: SFX_BY_THEME[resolvedTheme] || "ふわふわ",
  };
}

function showStatus(message) {
  if (!message) {
    els.statusBanner.classList.add("hidden");
    els.statusBanner.textContent = "";
    return;
  }
  els.statusBanner.textContent = message;
  els.statusBanner.classList.remove("hidden");
}

function formatDateHeading(date = new Date()) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(date);
}

function formatClock(isoString) {
  if (!isoString) return "--:--";
  const parts = isoString.split("T");
  return parts[1] ? parts[1].slice(0, 5) : "--:--";
}

async function reverseGeocode(lat, lon) {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=zh`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("reverse geocode failed");
    const data = await res.json();
    return data.city || data.locality || data.principalSubdivision || "当前位置";
  } catch {
    return "当前位置";
  }
}

async function searchCity(query) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query
  )}&count=1&language=zh&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("城市搜索服务暂时不可用");
  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`未找到城市「${query}」，请尝试更常见的名称`);
  }
  const hit = data.results[0];
  const label = [hit.name, hit.admin1].filter(Boolean).join(" · ");
  return {
    name: label || hit.name,
    lat: hit.latitude,
    lon: hit.longitude,
  };
}

async function loadWeather(loc) {
  currentLocation = loc;
  showStatus("⚡ 正在同步最新天空情报...");

  const params = new URLSearchParams({
    latitude: loc.lat,
    longitude: loc.lon,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m",
    hourly: "temperature_2m,precipitation_probability,weather_code,is_day",
    daily:
      "temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "1",
  });

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!res.ok) throw new Error("天气接口请求失败");
    const data = await res.json();
    renderWeather(loc.name, data);
    showStatus("");
  } catch (err) {
    showStatus(`获取天气失败：${err.message}`);
  }
}

function renderWeather(name, data) {
  const cur = data.current;
  const daily = data.daily;
  const hourly = data.hourly;
  const meta = getWeatherMeta(cur.weather_code, cur.is_day);
  const roundedTemp = Math.round(cur.temperature_2m);
  const maxRain = daily.precipitation_probability_max[0] ?? 0;
  const uvMax = daily.uv_index_max[0] ?? 0;

  document.body.className = `theme-${meta.theme}`;

  els.locationName.textContent = name;
  els.currentDate.textContent = formatDateHeading();
  els.weatherIcon.innerHTML = getAnimeIconSVG(meta.kind);
  els.sfxBadge.textContent = meta.sfx;
  els.weatherTip.textContent = getAnimeWeatherTip(meta.theme, roundedTemp, maxRain, uvMax);

  els.currentTemp.textContent = roundedTemp;
  els.weatherDesc.textContent = meta.text;
  els.tempRange.textContent = `MAX ${Math.round(
    daily.temperature_2m_max[0]
  )}° / MIN ${Math.round(daily.temperature_2m_min[0])}°`;

  els.feelsLike.textContent = `${Math.round(cur.apparent_temperature)}°C`;
  els.humidity.textContent = `${cur.relative_humidity_2m}%`;
  els.windSpeed.textContent = `${Math.round(cur.wind_speed_10m)} km/h`;
  els.precipProb.textContent = `${maxRain}%`;
  els.uvIndex.textContent =
    daily.uv_index_max[0] !== undefined ? daily.uv_index_max[0].toFixed(1) : "--";
  els.sunTimes.textContent = `${formatClock(daily.sunrise[0])} / ${formatClock(
    daily.sunset[0]
  )}`;

  const now = new Date();
  els.updatedAt.textContent = `更新于 ${now.toTimeString().slice(0, 5)}`;

  const currentHourPrefix = cur.time.slice(0, 13);
  els.hourlyList.innerHTML = "";

  hourly.time.forEach((timeStr, idx) => {
    const isNow = timeStr.slice(0, 13) === currentHourPrefix;
    const hMeta = getWeatherMeta(hourly.weather_code[idx], hourly.is_day[idx]);
    const rain = hourly.precipitation_probability[idx] ?? 0;

    const item = document.createElement("div");
    item.className = `hour-item${isNow ? " is-now" : ""}`;
    item.innerHTML = `
      <span class="hour-time">${isNow ? "现在" : timeStr.slice(11, 16)}</span>
      <span class="hour-icon" aria-hidden="true">${getAnimeIconSVG(hMeta.kind)}</span>
      <span class="hour-temp">${Math.round(hourly.temperature_2m[idx])}°</span>
      <span class="hour-rain">${rain > 0 ? `💧${rain}%` : "&nbsp;"}</span>
    `;
    els.hourlyList.appendChild(item);

    if (isNow) {
      requestAnimationFrame(() => {
        item.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
    }
  });
}

function autoLocateAndLoad() {
  if (!("geolocation" in navigator)) {
    showStatus("浏览器不支持定位，已切换至默认城市（香港）。");
    loadWeather(DEFAULT_LOCATION);
    return;
  }

  showStatus("📍 正在定位你的所在城市...");
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const name = await reverseGeocode(lat, lon);
      loadWeather({ name, lat, lon });
    },
    () => {
      showStatus("未获得定位权限，已自动显示默认城市（香港）。");
      loadWeather(DEFAULT_LOCATION);
    },
    { timeout: 8000, maximumAge: 300000 }
  );
}

els.searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = els.cityInput.value.trim();
  if (!q) return;
  showStatus(`🔍 正在搜索「${q}」...`);
  try {
    const loc = await searchCity(q);
    els.cityInput.value = "";
    loadWeather(loc);
  } catch (err) {
    showStatus(err.message);
  }
});

els.locateBtn.addEventListener("click", autoLocateAndLoad);
els.refreshBtn.addEventListener("click", () => loadWeather(currentLocation));

// 页面加载自动获取当日天气
els.weatherIcon.innerHTML = getAnimeIconSVG("sun");
autoLocateAndLoad();
