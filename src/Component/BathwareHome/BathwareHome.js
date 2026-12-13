import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import Section4 from "../Section4/Section4";
import ContactSection from "../ContactSection/ContactSection";
import { images } from "../../data/catalogData";

function BathwareHome() {
  return (
    <div>
      <section
        className="ps-section ps-section--dark"
        style={{
          backgroundImage: `linear-gradient(rgba(20,18,16,0.78), rgba(20,18,16,0.85)), url(${images.upvcDoorsImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container>
          <span className="ps-eyebrow">M/S PARAS STONES</span>
          <h1 className="ps-section-title text-white">
            UPVC Doors &amp; Windows Solution
          </h1>
          <p className="ps-section-subtitle">
            Architectural UPVC sliding doors and modern casement windows tailored
            to your home or commercial project openings.
          </p>
          <Link to="/" className="ps-btn-gold mt-3">
            Back to Home
          </Link>
        </Container>
      </section>
      <Section4 />
      <ContactSection />
    </div>
  );
}

export default BathwareHome;
