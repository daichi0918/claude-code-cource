const TOKYO_LATITUDE = 35.6762;
const TOKYO_LONGITUDE = 139.6503;
const WEATHER_API_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${TOKYO_LATITUDE}&longitude=${TOKYO_LONGITUDE}` +
  `&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FTokyo`;

const WEATHER_CODE_MAP = {
  0: { label: "快晴", icon: "☀️" },
  1: { label: "晴れ", icon: "🌤️" },
  2: { label: "薄曇り", icon: "⛅" },
  3: { label: "曇り", icon: "☁️" },
  45: { label: "霧", icon: "🌫️" },
  48: { label: "霧氷", icon: "🌫️" },
  51: { label: "小雨(霧雨)", icon: "🌦️" },
  53: { label: "霧雨", icon: "🌦️" },
  55: { label: "強い霧雨", icon: "🌦️" },
  61: { label: "小雨", icon: "🌧️" },
  63: { label: "雨", icon: "🌧️" },
  65: { label: "強い雨", icon: "🌧️" },
  71: { label: "小雪", icon: "🌨️" },
  73: { label: "雪", icon: "🌨️" },
  75: { label: "強い雪", icon: "🌨️" },
  80: { label: "にわか雨", icon: "🌦️" },
  81: { label: "にわか雨", icon: "🌦️" },
  82: { label: "激しいにわか雨", icon: "⛈️" },
  95: { label: "雷雨", icon: "⛈️" },
  96: { label: "雷雨(ひょう)", icon: "⛈️" },
  99: { label: "激しい雷雨(ひょう)", icon: "⛈️" },
};

const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const errorTextEl = document.getElementById("error-text");
const retryBtn = document.getElementById("retry-btn");
const weatherCardEl = document.getElementById("weather-card");
const todayDateEl = document.getElementById("today-date");
const weatherIconEl = document.getElementById("weather-icon");
const weatherDescEl = document.getElementById("weather-desc");
const temperatureEl = document.getElementById("temperature");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");

function renderTodayDate() {
  const today = new Date();
  todayDateEl.textContent = today.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });
}

function showState(state) {
  loadingEl.classList.toggle("hidden", state !== "loading");
  errorEl.classList.toggle("hidden", state !== "error");
  weatherCardEl.classList.toggle("hidden", state !== "success");
}

function renderWeather(current) {
  const weatherInfo = WEATHER_CODE_MAP[current.weather_code] ?? {
    label: "不明",
    icon: "❓",
  };

  weatherIconEl.textContent = weatherInfo.icon;
  weatherDescEl.textContent = weatherInfo.label;
  temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
  humidityEl.textContent = `${current.relative_humidity_2m}%`;
  windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;
}

async function fetchWeather() {
  showState("loading");
  try {
    const response = await fetch(WEATHER_API_URL);
    if (!response.ok) {
      throw new Error(`HTTPエラー: ${response.status}`);
    }
    const data = await response.json();
    renderWeather(data.current);
    showState("success");
  } catch (err) {
    errorTextEl.textContent = `天気情報の取得に失敗しました。(${err.message})`;
    showState("error");
  }
}

retryBtn.addEventListener("click", fetchWeather);

renderTodayDate();
fetchWeather();
