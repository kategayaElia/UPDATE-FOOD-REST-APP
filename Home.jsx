import React from "react";
import "./Home.css";
import ImageGallery from "../components/ImageGallery";
import MenuBtn from "../components/MenuBtn";
import Reviews from "../components/Reviews";

 function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h2>Welcome to Timothy's restaurant </h2>
        <p>Serving happiness and fresh meals 7 days of the week</p>
      </section>

      <section className="gallery-section">
        <ImageGallery />
        <MenuBtn />
      </section>

      <section className="reviews-section">
        <Reviews />
      </section>
    </div>
  );
}

export default Home;