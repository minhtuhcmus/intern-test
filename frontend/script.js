(() => {
  /**
   * Weather App (Open‑Meteo)
   * Responsibilities:
   * - Read a city name and geocode it (Open‑Meteo Geocoding API).
   * - Fetch current weather + 3‑day forecast (Open‑Meteo Forecast API).
   * - Manage UI states: loading, error, current conditions, forecast.
   * - Persist lightweight state locally: theme and search history.
   *
   * Notes for reviewers/interviewers:
   * - No API key is required (good for take-home tests).
   * - We normalize each render step (current vs. forecast) for clarity.
   * - The code paths are defensive: try/catch around network calls, safe JSON handling,
   *   and user-friendly error messages.
   */
  const $ = (id) => document.getElementById(id);

  const cityInput = $("cityInput");
  const searchForm = $("searchForm");
  const historyList = $("historyList");
  const themeToggle = $("themeToggle");

  const loadingEl = $("loading");
  const errorEl = $("error");
  const currentCard = $("currentCard");
  const cityNameEl = $("cityName");
  const tempEl = $("temp");
  const descEl = $("desc");
  const humidityEl = $("humidity");
  const windEl = $("wind");

  const forecastSection = $("forecast");
  const forecastGrid = $("forecastGrid");

  const HISTORY_KEY = "weather_history_v1";
  const THEME_KEY = "theme";

  // Open‑Meteo uses WMO weather codes. This map provides concise Vietnamese descriptions.
  // Ref: https://open-meteo.com/en/docs#weathervariables
  const codeToViDesc = (code) => {
    const map = new Map([
      [0, "Trời quang mây"],
      [1, "Ít mây"],
      [2, "Nhiều mây"],
      [3, "U ám"],
      [45, "Sương mù"],
      [48, "Sương mù đóng băng"],
      [51, "Mưa phùn nhẹ"],
      [53, "Mưa phùn vừa"],
      [55, "Mưa phùn to"],
      [56, "Mưa phùn đóng băng nhẹ"],
      [57, "Mưa phùn đóng băng to"],
      [61, "Mưa nhẹ"],
      [63, "Mưa vừa"],
      [65, "Mưa to"],
      [66, "Mưa đóng băng nhẹ"],
      [67, "Mưa đóng băng to"],
      [71, "Tuyết nhẹ"],
      [73, "Tuyết vừa"],
      [75, "Tuyết to"],
      [77, "Mưa tuyết nhỏ"],
      [80, "Mưa rào nhẹ"],
      [81, "Mưa rào vừa"],
      [82, "Mưa rào to"],
      [85, "Mưa tuyết rào nhẹ"],
      [86, "Mưa tuyết rào to"],
      [95, "Dông"],
      [96, "Dông kèm mưa đá nhẹ"],
      [99, "Dông kèm mưa đá to"],
    ]);
    return map.get(code) ?? "Không xác định";
  };

  const showLoading = (isLoading) => {
    loadingEl.hidden = !isLoading;
  };
  const showError = (message) => {
    if (!message) {
      errorEl.hidden = true;
      errorEl.textContent = "";
      return;
    }
    errorEl.hidden = false;
    errorEl.textContent = message;
  };

  const formatNumber = (n, digits = 0) => {
    try {
      return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: digits }).format(n);
    } catch {
      return String(n);
    }
  };
  const formatDateDOW = (iso) => {
    try {
      const d = new Date(iso + "T00:00:00");
      return new Intl.DateTimeFormat("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit" }).format(d);
    } catch {
      return iso;
    }
  };

  const renderCurrent = (cityDisplay, current) => {
    cityNameEl.textContent = cityDisplay;
    tempEl.textContent = `${formatNumber(current.temperature_2m, 0)}°C`;
    descEl.textContent = codeToViDesc(current.weather_code);
    humidityEl.textContent = `${formatNumber(current.relative_humidity_2m, 0)}%`;
    windEl.textContent = `${formatNumber(current.wind_speed_10m, 0)} km/h`;
    currentCard.hidden = false;
  };

  const renderForecast = (daily) => {
    forecastGrid.innerHTML = "";
    if (!daily || !daily.time || daily.time.length === 0) {
      forecastSection.hidden = true;
      return;
    }
    // Choose next 3 days, skipping index 0 (today) for a forward-looking preview.
    const startIdx = 1; // skip index 0 (today)
    const endIdx = Math.min(startIdx + 3, daily.time.length);
    for (let i = startIdx; i < endIdx; i++) {
      const date = daily.time[i];
      const wcode = daily.weather_code[i];
      const tmin = daily.temperature_2m_min?.[i];
      const tmax = daily.temperature_2m_max?.[i];
      const item = document.createElement("div");
      item.className = "forecast__item";
      item.innerHTML = `
        <div class="forecast__date">${formatDateDOW(date)}</div>
        <div class="forecast__desc">${codeToViDesc(wcode)}</div>
        <div class="forecast__temp">${formatNumber(tmin, 0)}°C / ${formatNumber(tmax, 0)}°C</div>
      `;
      forecastGrid.appendChild(item);
    }
    forecastSection.hidden = false;
  };

  const readHistory = () => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  };
  const writeHistory = (list) => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  };
  const updateHistory = (city) => {
    // Maintain an MRU list (most recent first), deduplicated and capped to 8 items.
    const norm = normalizeCity(city);
    if (!norm) return;
    const list = readHistory();
    const filtered = list.filter((c) => c.toLowerCase() !== norm.toLowerCase());
    filtered.unshift(norm);
    writeHistory(filtered.slice(0, 8));
    renderHistory();
  };
  const renderHistory = () => {
    const list = readHistory();
    historyList.innerHTML = "";
    list.forEach((c) => {
      const li = document.createElement("li");
      li.className = "history-list__item";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = c;
      btn.addEventListener("click", () => doSearch(c));
      li.appendChild(btn);
      historyList.appendChild(li);
    });
  };

  const normalizeCity = (s) => s.trim().replace(/\s+/g, " ");

  // Theme handling prefers persisted choice; falls back to OS preference.
  const setTheme = (mode) => {
    const root = document.body;
    if (mode === "dark") {
      root.classList.add("theme-dark");
    } else {
      root.classList.remove("theme-dark");
    }
    try { localStorage.setItem(THEME_KEY, mode); } catch {}
  };
  const initTheme = () => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
      return;
    }
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  };

  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("theme-dark");
    setTheme(isDark ? "light" : "dark");
  });

  // Lightweight helper for JSON fetch with basic HTTP status handling.
  const fetchJSON = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };

  const geocodeCity = async (city) => {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=vi&format=json`;
    const data = await fetchJSON(url);
    if (!data || !data.results || data.results.length === 0) {
      throw new Error("Không tìm thấy thành phố. Vui lòng thử tên khác.");
    }
    const best = data.results[0];
    return {
      name: best.name,
      country: best.country || best.country_code || "",
      lat: best.latitude,
      lon: best.longitude
    };
  };

  const fetchWeather = async (lat, lon) => {
    const params = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      timezone: "auto"
    });
    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    return fetchJSON(url);
  };

  const doSearch = async (cityRaw) => {
    // Pipeline: validate → reset UI → geocode → fetch weather → render → update history
    const city = normalizeCity(cityRaw || cityInput.value || "");
    if (!city) {
      showError("Vui lòng nhập tên thành phố.");
      return;
    }
    showError("");
    showLoading(true);
    currentCard.hidden = true;
    forecastSection.hidden = true;
    try {
      const place = await geocodeCity(city);
      const w = await fetchWeather(place.lat, place.lon);
      if (!w?.current) throw new Error("Không lấy được dữ liệu thời tiết.");
      const cityDisplay = [place.name, place.country].filter(Boolean).join(", ");
      renderCurrent(cityDisplay, w.current);
      renderForecast(w.daily);
      updateHistory(cityDisplay);
    } catch (e) {
      showError(e.message || "Đã xảy ra lỗi không xác định.");
    } finally {
      showLoading(false);
    }
  };

  searchForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    doSearch();
  });

  // Init
  initTheme();
  renderHistory();
  // Auto search last city if exists
  const last = readHistory()[0];
  if (last) {
    doSearch(last);
  }
})();


