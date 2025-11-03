// src/components/WeatherCard.jsx
import React from "react";
import { iconUrl } from "../services/weather";

export default function WeatherCard({ data }) {
  if (!data) return null;

  const { name, main, weather, wind } = data;

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <p>{weather[0].description}</p>
      <img src={iconUrl(weather[0].icon)} alt={weather[0].main} />
      <p>기온: {main.temp}°C (최고 {main.temp_max}° / 최저 {main.temp_min}°)</p>
      <p>습도: {main.humidity}% · 풍속: {wind.speed} m/s</p>
    </div>
  );
}
