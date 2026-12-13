import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import Section from "../section/section";
import Section1 from "../Section1/Section1";
import Section2 from "../Section2/Section2";
import Section3 from "../Section3/Section3";
import Section4 from "../Section4/Section4";
import { images } from "../../data/catalogData";

function CataloguesHome() {
  return (
    <div>
      <section
        className="ps-section ps-section--dark"
        style={{
          backgroundImage: `linear-gradient(rgba(20,18,16,0.8), rgba(20,18,16,0.86)), url(${images.heroShowroomImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container>
          <span className="ps-eyebrow">M/S PARAS STONES</span>
          <h1 className="ps-section-title text-white">
            Complete Material Collections
          </h1>
          <p className="ps-section-subtitle">
            Browse all Marble, Granite, Tiles, and UPVC Doors &amp; Windows
            categories available at our showroom.
          </p>
          <Link to="/" className="ps-btn-gold mt-3">
            Back to Home
          </Link>
        </Container>
      </section>
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </div>
  );
}

export default CataloguesHome;
