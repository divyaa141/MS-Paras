import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import Section3 from "../Section3/Section3";
import ContactSection from "../ContactSection/ContactSection";
import { images } from "../../data/catalogData";

function TileHome() {
  return (
    <div>
      <section
        className="ps-section ps-section--dark"
        style={{
          backgroundImage: `linear-gradient(rgba(20,18,16,0.78), rgba(20,18,16,0.84)), url(${images.floorTilesMarbleImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container>
          <span className="ps-eyebrow">M/S PARAS STONES</span>
          <h1 className="ps-section-title text-white">Tiles Collection</h1>
          <p className="ps-section-subtitle">
            Explore Floor Tiles, Wall Tiles, Bathroom Tiles, Kitchen Tiles, and
            Decorative Tiles for residential and commercial spaces.
          </p>
          <Link to="/" className="ps-btn-gold mt-3">
            Back to Home
          </Link>
        </Container>
      </section>
      <Section3 />
      <ContactSection />
    </div>
  );
}

export default TileHome;
