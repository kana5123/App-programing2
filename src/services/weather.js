// src/services/weather.js
const BASE = process.env.REACT_APP_OW_BASE;
const KEY = process.env.REACT_APP_OW_KEY;

async function fetchJson(url, signal) {
  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), 5000);

  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    throw err.name === 'AbortError' ? new Error('요청이 시간 초과되었습니다.') : err;
  } finally {
    clearTimeout(timeout);
  }
}

export const getByCity = async (city, units = "metric", lang = "kr") =>
  fetchJson(`${BASE}/data/2.5/weather?q=${city}&appid=${KEY}&units=${units}&lang=${lang}`);

export const getByCoords = async (lat, lon, units = "metric", lang = "kr") =>
  fetchJson(`${BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${KEY}&units=${units}&lang=${lang}`);

export const iconUrl = (icon) => `https://openweathermap.org/img/w/${icon}.png`;
