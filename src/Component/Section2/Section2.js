import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { graniteCollection } from "../../data/catalogData";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./Section2.css";

export default function Section2() {
  return (
    <section id="granite" className="ps-section ps-section--dark">
      <Container>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <span className="ps-eyebrow">Strength &amp; Character</span>
            <h2 className="ps-section-title mb-2">Granite Collection</h2>
            <p className="ps-section-subtitle mb-0">
              High-durability granite slabs and architectural surfaces suited for
              kitchen countertops, staircases, lobbies, and commercial facades.
            </p>
          </div>
          <a
            href={getWhatsAppHref(
              "Hello M/S PARAS STONES, I would like to enquire about your Granite slabs."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-btn-gold"
          >
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
            Request Granite Details
          </a>
        </div>

        <Row className="g-4">
          {graniteCollection.map((item) => (
            <Col lg={6} key={item.id} data-aos="fade-up">
              <article className="ps-granite-card">
                <div className="ps-card-media ps-granite-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="ps-granite-tag">{item.categoryTag}</span>
                </div>
                <div className="ps-granite-body">
                  <h3 className="ps-granite-title">{item.name}</h3>
                  <p className="ps-granite-desc">{item.description}</p>
                  <p className="ps-granite-note mb-4">{item.availabilityNote}</p>
                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    <a
                      href={getTelHref(businessInfo.primaryPhone)}
                      className="ps-btn-gold"
                    >
                      <i className="fas fa-phone-alt" aria-hidden="true"></i>
                      {businessInfo.primaryPhone}
                    </a>
                    <a
                      href={getTelHref(businessInfo.alternatePhone)}
                      className="ps-btn-outline-light"
                    >
                      <i className="fas fa-phone-alt" aria-hidden="true"></i>
                      {businessInfo.alternatePhone}
                    </a>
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
