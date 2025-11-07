// src/pages/DailyMenu.jsx
import React, { useState, useEffect } from "react";
import "./DailyMenu.css";
import DailyMenuBtn from "../components/DailyMenuBtn";

const weeklyMenu = {
  Monday: ["Grilled Chicken with Rice", "Fresh Fruit Juice"],
  Tuesday: ["Beef Stew with Matooke", "Passion Fruit Juice"],
  Wednesday: ["Fried Fish with Chips", "Pineapple Smoothie"],
  Thursday: ["Vegetable Pasta", "Lemonade"],
  Friday: ["Goat Curry with Chapati", "Mango Juice"],
  Saturday: ["Pizza & Soda Combo", "Chocolate Cake"],
  Sunday: ["BBQ Ribs & Fries", "Orange Juice"],
};

export default function DailyMenu() {
  const [selectedDay, setSelectedDay] = useState("");
  const [meals, setMeals] = useState([]);

  // Set default to today
  useEffect(() => {
    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    setSelectedDay(today);
    setMeals(weeklyMenu[today]);
  }, []);

  const handleSearch = () => {
    const inputDay = prompt("Enter a day (e.g., Monday, Friday):");
    const formattedDay =
      inputDay.charAt(0).toUpperCase() + inputDay.slice(1).toLowerCase();
    if (weeklyMenu[formattedDay]) {
      setSelectedDay(formattedDay);
      setMeals(weeklyMenu[formattedDay]);
    } else {
      alert("Invalid day. Please enter a valid day of the week.");
    }
  };

  return (
    <div className="daily-menu">
      <h2>{selectedDay}'s Menu</h2>

      {meals && meals.length > 0 ? (
        <ul>
          {meals.map((meal, i) => (
            <li key={i}>{meal}</li>
          ))}
        </ul>
      ) : (
        <p>No menu available for {selectedDay}.</p>
      )}

      <div className="btn-container">
        <DailyMenuBtn text="Search Another Day" onClick={handleSearch} />
      </div>
    </div>
  );
}