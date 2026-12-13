import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import ShowroomGallery from "../ShowroomGallery/ShowroomGallery";
import ContactSection from "../ContactSection/ContactSection";
import { images } from "../../data/catalogData";

function Mediahome() {
  return (
    <div>
      <section
        className="ps-section ps-section--dark"
        style={{
          backgroundImage: `linear-gradient(rgba(20,18,16,0.78), rgba(20,18,16,0.85)), url(${images.commercialInteriorImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container>
          <span className="ps-eyebrow">M/S PARAS STONES</span>
          <h1 className="ps-section-title text-white">
            Showroom &amp; Interior Gallery
          </h1>
          <p className="ps-section-subtitle">
            Explore our showroom displays alongside residential and commercial
            stone, tile, and UPVC interior applications.
          </p>
          <Link to="/" className="ps-btn-gold mt-3">
            Back to Home
          </Link>
        </Container>
      </section>
      <ShowroomGallery />
      <ContactSection />
    </div>
  );
}

export default Mediahome;
