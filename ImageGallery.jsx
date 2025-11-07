import React from "react";
import "./ImageGallery.css";
import meal1 from "../assets/images/meal1.jpg";
import meal2 from "../assets/images/meal2.jpg";
import meal3 from "../assets/images/meal3.jpg";


export default function ImageGallery() {
  const images = [
    meal1,meal2,meal3,
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80"
   ];

  return (
    <div className="image-gallery">
      {images.map((img, i) => (
        <div className="image-card" key={i}>
          <img src={img} alt={`meal-${i}`} />
        </div>
      ))}
    </div>
  );
}