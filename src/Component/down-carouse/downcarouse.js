import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { images, showroomOwners } from "../../data/catalogData";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./downcarouse.css";

const quickHighlights = [
  {
    icon: "fas fa-gem",
    title: "Marble Collection",
    sub: "Italian & Indian Slabs",
    href: "#marble",
  },
  {
    icon: "fas fa-cubes",
    title: "Granite Collection",
    sub: "Counters & Heavy Flooring",
    href: "#granite",
  },
  {
    icon: "fas fa-th-large",
    title: "Tiles Collection",
    sub: "Floor, Wall, Bath & Kitchen",
    href: "#tiles",
  },
  {
    icon: "fas fa-door-open",
    title: "UPVC Doors & Windows",
    sub: "Modern Architectural Glazing",
    href: "#upvc",
  },
];

function Downcarouse() {
  return (
    <>
      <section className="ps-highlight-strip" aria-label="Product Verticals">
        <Container>
          <Row className="g-3">
            {quickHighlights.map((item) => (
              <Col lg={3} sm={6} key={item.title}>
                <a href={item.href} className="ps-highlight-card">
                  <div className="ps-highlight-icon">
                    <i className={item.icon} aria-hidden="true"></i>
                  </div>
                  <div>
                    <div className="ps-highlight-title">{item.title}</div>
                    <div className="ps-highlight-sub">{item.sub}</div>
                  </div>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section id="about" className="ps-section ps-section--white">
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg={6} data-aos="fade-right">
              <div className="ps-welcome-media">
                <img
                  src={images.storefrontImg}
                  alt="M/S PARAS STONES Showroom Exterior"
                  className="ps-welcome-img"
                  loading="lazy"
                />
                <div className="ps-welcome-badge">
                  <span>Showroom</span>
                  <strong>{businessInfo.name}</strong>
                </div>
              </div>
            </Col>

            <Col lg={6} data-aos="fade-up">
              <span className="ps-eyebrow">Welcome to {businessInfo.name}</span>
              <h2 className="ps-section-title">
                A Dedicated Destination for Stone, Tiles &amp; UPVC Finishes
              </h2>
              <p className="ps-welcome-lead">
                {businessInfo.name} brings together natural marble, premium
                granite, versatile wall and floor tiles, and modern UPVC doors
                and windows in one thoughtfully curated showroom experience.
              </p>
              <p className="ps-welcome-copy">
                Whether you are building a new residence, renovating a kitchen or
                bathroom, or sourcing durable architectural finishes for a
                commercial space, our team helps you inspect textures, vein
                patterns, and proportions in person before you decide.
              </p>

              <div className="ps-welcome-stats">
                <div className="ps-welcome-stat">
                  <strong>4 Core Verticals</strong>
                  <span>Marble, Granite, Tiles &amp; UPVC</span>
                </div>
                <div className="ps-welcome-stat">
                  <strong>Direct Consultation</strong>
                  <span>
                    <a href={getTelHref(businessInfo.primaryPhone)}>
                      {businessInfo.primaryPhone}
                    </a>{" "}
                    /{" "}
                    <a href={getTelHref(businessInfo.alternatePhone)}>
                      {businessInfo.alternatePhone}
                    </a>
                  </span>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <a href="#products" className="ps-btn-primary">
                  Explore Our Products
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn-outline"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  Speak With Showroom
                </a>
              </div>
            </Col>
          </Row>

          <div className="ps-owners-block mt-5 pt-5">
            <div className="mb-4" data-aos="fade-up">
              <span className="ps-eyebrow">Shop Owners</span>
              <h3 className="ps-owners-heading">Meet Our Shop Owners</h3>
              <p className="text-muted mb-0">
                Personal guidance at {businessInfo.name}—helping homeowners,
                builders, and architects choose lasting stones, tiles, and UPVC
                solutions.
              </p>
            </div>

            <Row className="g-4">
              {showroomOwners.map((owner) => (
                <Col md={6} key={owner.id} data-aos="fade-up">
                  <article className="ps-owner-card">
                    <div className="ps-owner-media">
                      <img
                        src={owner.image}
                        alt={`${owner.title} — ${businessInfo.name}`}
                        loading="lazy"
                      />
                    </div>
                    <div className="ps-owner-body">
                      <h4 className="ps-owner-name">{owner.title}</h4>
                      <p className="ps-owner-desc">{owner.description}</p>
                    </div>
                  </article>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Downcarouse;
