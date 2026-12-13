import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { upvcCollection } from "../../data/catalogData";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./Section4.css";

function Section4() {
  return (
    <section id="upvc" className="ps-section ps-section--white">
      <Container>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <span className="ps-eyebrow">Architectural Openings</span>
            <h2 className="ps-section-title mb-2">
              UPVC Doors &amp; Windows Solution
            </h2>
            <p className="ps-section-subtitle mb-0">
              Precision UPVC sliding doors and casement windows engineered for
              clean sightlines, weather resilience, and modern residential and
              commercial buildings.
            </p>
          </div>
          <Link to="/bathwarehome" className="ps-btn-outline">
            Explore UPVC Solutions
          </Link>
        </div>

        <Row className="g-4">
          {upvcCollection.map((item) => (
            <Col lg={6} key={item.id} data-aos="fade-up">
              <article className="ps-card">
                <div className="ps-card-media ps-upvc-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="ps-upvc-tag">{item.tag}</span>
                </div>
                <div className="ps-upvc-body">
                  <h3 className="ps-upvc-title">{item.name}</h3>
                  <p className="ps-upvc-desc">{item.description}</p>
                  <p className="ps-placeholder-note mb-3">{item.note}</p>
                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    <a
                      href={getTelHref(businessInfo.primaryPhone)}
                      className="ps-btn-primary"
                    >
                      <i className="fas fa-phone-alt" aria-hidden="true"></i>
                      Call for Measurements
                    </a>
                    <a
                      href={getWhatsAppHref(
                        `Hello M/S PARAS STONES, I would like to enquire about ${item.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ps-btn-whatsapp"
                    >
                      <i className="fab fa-whatsapp" aria-hidden="true"></i>
                      WhatsApp Enquiry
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

export default Section4;
