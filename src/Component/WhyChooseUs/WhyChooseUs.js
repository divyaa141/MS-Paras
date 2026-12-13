import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { whyChooseUsItems } from "../../data/catalogData";
import "./WhyChooseUs.css";

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="ps-section ps-section--stone">
      <Container>
        <div className="mb-5" data-aos="fade-up">
          <span className="ps-eyebrow">The Showroom Advantage</span>
          <h2 className="ps-section-title">Why Choose M/S PARAS STONES</h2>
          <p className="ps-section-subtitle">
            Selecting marble, granite, tiles, and UPVC framing shapes how a space
            feels for decades. Our showroom makes comparing finishes clear and
            dependable.
          </p>
        </div>

        <Row className="g-4">
          {whyChooseUsItems.map((item) => (
            <Col lg={3} md={6} key={item.title} data-aos="fade-up">
              <div className="ps-why-card">
                <div className="ps-why-icon">
                  <i className={item.iconClass} aria-hidden="true"></i>
                </div>
                <h3 className="ps-why-title">{item.title}</h3>
                <p className="ps-why-desc">{item.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
