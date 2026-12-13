import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { marbleCollection } from "../../data/catalogData";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./Section1.css";

export default function Section1() {
  return (
    <section id="marble" className="ps-section ps-section--white">
      <Container>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <span className="ps-eyebrow">Natural Stone Division</span>
            <h2 className="ps-section-title mb-2">Marble Collection</h2>
            <p className="ps-section-subtitle mb-0">
              Luminous Italian marble and classic Indian marble selections curated
              for residential flooring, staircases, pooja spaces, and statement
              walls.
            </p>
          </div>
          <a
            href={getWhatsAppHref(
              "Hello M/S PARAS STONES, I would like to enquire about your Italian and Indian Marble collection."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-btn-outline"
          >
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
            Enquire About Marble
          </a>
        </div>

        <Row className="g-4">
          {marbleCollection.map((item) => (
            <Col lg={6} key={item.id} data-aos="fade-up">
              <article className="ps-card">
                <div className="ps-card-media ps-marble-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="ps-stone-origin">{item.originTag}</span>
                </div>
                <div className="ps-stone-body">
                  <h3 className="ps-stone-title">{item.name}</h3>
                  <p className="ps-stone-desc">{item.description}</p>
                  <p className="ps-placeholder-note mb-3">
                    {item.availabilityNote}
                  </p>
                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    <a
                      href={getTelHref(businessInfo.primaryPhone)}
                      className="ps-btn-primary"
                    >
                      <i className="fas fa-phone-alt" aria-hidden="true"></i>
                      Call Showroom
                    </a>
                    <a
                      href={getWhatsAppHref(
                        `Hello M/S PARAS STONES, please share available slabs and details for ${item.name}.`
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
