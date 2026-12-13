import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { productPillars } from "../../data/catalogData";
import "./section.css";

export default function Section() {
  return (
    <section id="products" className="ps-section ps-section--stone">
      <Container>
        <div className="ps-section-header mb-5" data-aos="fade-up">
          <span className="ps-eyebrow">Our Products</span>
          <h2 className="ps-section-title">
            Architectural Surfaces &amp; Glazing Under One Roof
          </h2>
          <p className="ps-section-subtitle">
            Explore our four core showroom divisions—curated to bring cohesion
            across floors, walls, countertops, bathrooms, kitchens, and window
            openings.
          </p>
        </div>

        <Row className="g-4">
          {productPillars.map((pillar) => (
            <Col lg={3} md={6} key={pillar.id} data-aos="fade-up">
              <article className="ps-card">
                <div className="ps-card-media">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                  />
                  <span className="ps-pillar-tag">{pillar.tag}</span>
                </div>
                <div className="ps-pillar-body">
                  <h3 className="ps-pillar-title">{pillar.title}</h3>
                  <p className="ps-pillar-desc">{pillar.description}</p>
                  <div className="ps-pillar-actions">
                    <a href={pillar.href} className="ps-pillar-link">
                      View Collection <i className="fas fa-arrow-right" aria-hidden="true"></i>
                    </a>
                    <Link to={pillar.route} className="ps-pillar-sublink">
                      Dedicated Page
                    </Link>
                  </div>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
