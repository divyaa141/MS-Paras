import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import ContactSection from "../ContactSection/ContactSection";
import { images } from "../../data/catalogData";

function Wtbhome() {
  return (
    <div>
      <section
        className="ps-section ps-section--dark"
        style={{
          backgroundImage: `linear-gradient(rgba(20,18,16,0.82), rgba(20,18,16,0.88)), url(${images.storefrontImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container>
          <span className="ps-eyebrow">Visit M/S PARAS STONES</span>
          <h1 className="ps-section-title text-white">
            Showroom Contact &amp; Location
          </h1>
          <p className="ps-section-subtitle">
            Reach our showroom directly by phone or WhatsApp, or send your
            enquiry below.
          </p>
          <Link to="/" className="ps-btn-gold mt-3">
            Back to Home
          </Link>
        </Container>
      </section>
      <ContactSection />
    </div>
  );
}

export default Wtbhome;
