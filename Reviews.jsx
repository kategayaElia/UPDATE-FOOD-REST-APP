import React from "react";
import "./Reviews.css";

const reviews = [
  { name: "Ethan Godly", comment: "Amazing food and service!" },
  { name: "Kategaya John", comment: "Best restaurant in town." },
  { name: "Maria Hakim", comment: "Loved the weekly menu!" },
];

export default function Reviews() {
  return (
    <div className="reviews">
      <h2>Customer Reviews</h2>
      {reviews.map((rev, idx) => (
        <div className="review-card" key={idx}>
          <p>"{rev.comment}"</p>
          <p>- {rev.name}</p>
        </div>
      ))}
    </div>
  );
}