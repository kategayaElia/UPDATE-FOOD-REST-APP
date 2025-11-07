// src/components/DailyMenuBtn.jsx
import React from "react";
import "./DailyMenuBtn.css";

export default function DailyMenuBtn({ text, onClick }) {
  return (
    <button className="daily-menu-btn" onClick={onClick}>
      {text}
    </button>
  );
}