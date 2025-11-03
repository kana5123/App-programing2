// src/pages/Weather.jsx
import React, { useState, useRef, useEffect } from "react";
import { getByCity, getByCoords } from "../services/weather";
import WeatherCard from "../components/WeatherCard";

export default function Weather() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const inputRef = useRef();
  const lastRef = useRef();

  const fetchWeather = async (type, value) => {
    setLoading(true);
    setErr(null);
    try {
      const res = type === "city"
        ? await getByCity(value)
        : await getByCoords(value.lat, value.lon);
      setData(res);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const city = inputRef.current.value.trim();
    if (city) {
      lastRef.current = { type: "city", value: city };
      fetchWeather("city", city);
    }
  };

  const handleGPS = () => {
    if (!navigator.geolocation) return alert("위치 정보 사용 불가");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        lastRef.current = { type: "coords", value: coords };
        fetchWeather("coords", coords);
      },
      () => alert("위치 정보를 가져올 수 없습니다."),
      { enableHighAccuracy: true, timeout: 5000 }
    );
  };

  return (
    <div className="weather-page">
      <h1>OpenWeather 날씨 앱</h1>
      <div className="search-box">
        <input ref={inputRef} placeholder="도시명을 입력하세요 (예: Seoul,KR)" />
        <button onClick={handleSearch}>검색</button>
        <button onClick={handleGPS}>내 위치</button>
      </div>

      {loading && <p aria-busy="true">불러오는 중...</p>}
      {err && <p role="alert" style={{ color: "#d33" }}>{err}</p>}
      {!loading && !err && !data && (
        <p>도시를 검색하거나 내 위치를 눌러보세요.</p>
      )}

      {data && <WeatherCard data={data} />}
    </div>
  );
}
