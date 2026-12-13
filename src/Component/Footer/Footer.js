import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import BrandLogo from "../BrandLogo/BrandLogo";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ps-footer">
      <Container>
        <Row className="gy-4 pb-5 ps-footer-top">
          <Col lg={4} md={6}>
            <div className="mb-3">
              <BrandLogo variant="light" />
            </div>
            <p className="ps-footer-desc">
              {businessInfo.name} is a modern building-materials showroom offering
              Italian &amp; Indian Marble, Premium Granite, Floor, Wall, Bathroom,
              Kitchen &amp; Decorative Tiles, and UPVC Doors &amp; Windows for
              residential and commercial spaces.
            </p>
            {businessInfo.gstin && (
              <p className="ps-footer-gst">GSTIN: {businessInfo.gstin}</p>
            )}
          </Col>

          <Col lg={2} md={6} sm={6}>
            <h4 className="ps-footer-heading">Navigation</h4>
            <ul className="ps-footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/#about">About Us</Link>
              </li>
              <li>
                <Link to="/#products">Our Products</Link>
              </li>
              <li>
                <Link to="/#gallery">Showroom Gallery</Link>
              </li>
              <li>
                <Link to="/#contact">Contact Us</Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6} sm={6}>
            <h4 className="ps-footer-heading">Collections</h4>
            <ul className="ps-footer-links">
              <li>
                <Link to="/#marble">Italian &amp; Indian Marble</Link>
              </li>
              <li>
                <Link to="/#granite">Premium Granite Slabs</Link>
              </li>
              <li>
                <Link to="/tilehome">Tiles Collection</Link>
              </li>
              <li>
                <Link to="/bathwarehome">UPVC Doors &amp; Windows</Link>
              </li>
              <li>
                <Link to="/catalogueshome">Product Categories</Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h4 className="ps-footer-heading">Contact Showroom</h4>
            <ul className="ps-footer-contact">
              <li>
                <i className="fas fa-phone-alt" aria-hidden="true"></i>
                <div>
                  <span className="ps-footer-label">Primary Phone</span>
                  <a href={getTelHref(businessInfo.primaryPhone)}>
                    {businessInfo.primaryPhone}
                  </a>
                </div>
              </li>
              <li>
                <i className="fas fa-mobile-alt" aria-hidden="true"></i>
                <div>
                  <span className="ps-footer-label">Alternate Phone</span>
                  <a href={getTelHref(businessInfo.alternatePhone)}>
                    {businessInfo.alternatePhone}
                  </a>
                </div>
              </li>
              <li>
                <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                <div>
                  <span className="ps-footer-label">Showroom Address</span>
                  <a
                    href={businessInfo.googleMaps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ps-footer-muted"
                  >
                    {businessInfo.address.line1}
                  </a>
                </div>
              </li>
            </ul>

            <div className="ps-footer-actions">
              <a
                href={getTelHref(businessInfo.primaryPhone)}
                className="ps-footer-action-call"
              >
                <i className="fas fa-phone-alt" aria-hidden="true"></i> Call Now
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="ps-footer-action-wa"
              >
                <i className="fab fa-whatsapp" aria-hidden="true"></i> WhatsApp
              </a>
            </div>
          </Col>
        </Row>

        <div className="ps-footer-bottom">
          <p className="mb-0">
            &copy; {currentYear} {businessInfo.name}. All Rights Reserved.
          </p>
          <p className="mb-0 ps-footer-cat">{businessInfo.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
