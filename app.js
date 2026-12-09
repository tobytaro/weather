const DEFAULT_LOCATION = {
  name: "香港",
  lat: 22.3193,
  lon: 114.1694,
};

let currentLocation = { ...DEFAULT_LOCATION };

const WMO_CODES = {
  0: { text: "晴朗", dayIcon: "☀️", nightIcon: "🌙", theme: "clear" },
  1: { text: "大部晴朗", dayIcon: "🌤️", nightIcon: "🌙", theme: "clear" },
  2: { text: "局部多云", dayIcon: "⛅", nightIcon: "☁️", theme: "cloudy" },
  3: { text: "阴天", dayIcon: "☁️", nightIcon: "☁️", theme: "cloudy" },
  45: { text: "有雾", dayIcon: "🌫️", nightIcon: "🌫️", theme: "cloudy" },
  48: { text: "冻雾", dayIcon: "🌫️", nightIcon: "🌫️", theme: "cloudy" },
  51: { text: "小毛毛雨", dayIcon: "🌦️", nightIcon: "🌧️", theme: "rain" },
  53: { text: "毛毛雨", dayIcon: "🌦️", nightIcon: "🌧️", theme: "rain" },
  55: { text: "大毛毛雨", dayIcon: "🌧️", nightIcon: "🌧️", theme: "rain" },
  61: { text: "小雨", dayIcon: "🌦️", nightIcon: "🌧️", theme: "rain" },
  63: { text: "中雨", dayIcon: "🌧️", nightIcon: "🌧️", theme: "rain" },
  65: { text: "大雨", dayIcon: "🌧️", nightIcon: "🌧️", theme: "rain" },
  66: { text: "冻雨", dayIcon: "🌨️", nightIcon: "🌨️", theme: "rain" },
  67: { text: "强冻雨", dayIcon: "🌨️", nightIcon: "🌨️", theme: "rain" },
  71: { text: "小雪", dayIcon: "🌨️", nightIcon: "🌨️", theme: "snow" },
  73: { text: "中雪", dayIcon: "❄️", nightIcon: "❄️", theme: "snow" },
  75: { text: "大雪", dayIcon: "❄️", nightIcon: "❄️", theme: "snow" },
  77: { text: "雪粒", dayIcon: "❄️", nightIcon: "❄️", theme: "snow" },
  80: { text: "阵雨", dayIcon: "🌦️", nightIcon: "🌧️", theme: "rain" },
  81: { text: "中阵雨", dayIcon: "🌧️", nightIcon: "🌧️", theme: "rain" },
  82: { text: "强阵雨", dayIcon: "⛈️", nightIcon: "⛈️", theme: "storm" },
  85: { text: "阵雪", dayIcon: "🌨️", nightIcon: "🌨️", theme: "snow" },
  86: { text: "强阵雪", dayIcon: "❄️", nightIcon: "❄️", theme: "snow" },
  95: { text: "雷暴", dayIcon: "⛈️", nightIcon: "⛈️", theme: "storm" },
  96: { text: "雷暴伴小冰雹", dayIcon: "⛈️", nightIcon: "⛈️", theme: "storm" },
  99: { text: "雷暴伴大冰雹", dayIcon: "⛈️", nightIcon: "⛈️", theme: "storm" },
};

const els = {
  searchForm: document.getElementById("search-form"),
  cityInput: document.getElementById("city-input"),
  locateBtn: document.getElementById("locate-btn"),
  refreshBtn: document.getElementById("refresh-btn"),
  statusBanner: document.getElementById("status-banner"),
  locationName: document.getElementById("location-name"),
  currentDate: document.getElementById("current-date"),
  weatherIcon: document.getElementById("weather-icon"),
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
    dayIcon: "🌡️",
    nightIcon: "🌡️",
    theme: "cloudy",
  };
  return {
    text: meta.text,
    icon: isDay ? meta.dayIcon : meta.nightIcon,
    theme: meta.theme === "clear" ? (isDay ? "clear-day" : "clear-night") : meta.theme,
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
  showStatus("正在获取最新天气...");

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

  document.body.className = `theme-${meta.theme}`;

  els.locationName.textContent = name;
  els.currentDate.textContent = formatDateHeading();
  els.weatherIcon.textContent = meta.icon;
  els.currentTemp.textContent = Math.round(cur.temperature_2m);
  els.weatherDesc.textContent = meta.text;
  els.tempRange.textContent = `最高 ${Math.round(
    daily.temperature_2m_max[0]
  )}° / 最低 ${Math.round(daily.temperature_2m_min[0])}°`;

  els.feelsLike.textContent = `${Math.round(cur.apparent_temperature)}°C`;
  els.humidity.textContent = `${cur.relative_humidity_2m}%`;
  els.windSpeed.textContent = `${Math.round(cur.wind_speed_10m)} km/h`;
  els.precipProb.textContent = `${daily.precipitation_probability_max[0] ?? 0}%`;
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
      <span class="hour-icon">${hMeta.icon}</span>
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
    showStatus("浏览器不支持定位，已显示默认城市（香港）。");
    loadWeather(DEFAULT_LOCATION);
    return;
  }

  showStatus("正在获取你的当前位置...");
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
  showStatus(`正在搜索「${q}」...`);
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
autoLocateAndLoad();
