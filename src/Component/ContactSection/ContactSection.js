import React, { useState } from "react";
import { Container, Row, Col, Form, Alert } from "react-bootstrap";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./ContactSection.css";

const initialForm = {
  name: "",
  phone: "",
  category: "Marble Collection",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please enter your name and contact number.");
      return;
    }

    setErrorMsg("");
    const composedMessage = `Hello ${businessInfo.name}, my name is ${formData.name.trim()} (${formData.phone.trim()}). I am enquiring about ${formData.category}.${
      formData.message.trim() ? ` Details: ${formData.message.trim()}` : ""
    }`;

    setSubmittedSummary({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      category: formData.category,
      whatsappUrl: getWhatsAppHref(composedMessage),
    });
    setFormData(initialForm);
  };

  return (
    <section id="contact" className="ps-section ps-section--stone">
      <Container>
        <div className="mb-5" data-aos="fade-up">
          <span className="ps-eyebrow">Visit &amp; Enquire</span>
          <h2 className="ps-section-title">Contact {businessInfo.name}</h2>
          <p className="ps-section-subtitle">
            Call our showroom directly, send a WhatsApp enquiry, or share your
            project requirement below.
          </p>
        </div>

        <Row className="g-4">
          <Col lg={5}>
            <div className="ps-contact-panel">
              <h3 className="ps-contact-heading">Showroom Contact Details</h3>

              <div className="ps-contact-item">
                <div className="ps-contact-icon">
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="ps-contact-label">Primary Contact</span>
                  <a
                    href={getTelHref(businessInfo.primaryPhone)}
                    className="ps-contact-phone"
                  >
                    {businessInfo.primaryPhone}
                  </a>
                </div>
              </div>

              <div className="ps-contact-item">
                <div className="ps-contact-icon">
                  <i className="fas fa-mobile-alt" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="ps-contact-label">Alternate Contact</span>
                  <a
                    href={getTelHref(businessInfo.alternatePhone)}
                    className="ps-contact-phone"
                  >
                    {businessInfo.alternatePhone}
                  </a>
                </div>
              </div>

              <div className="ps-contact-item">
                <div className="ps-contact-icon">
                  <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="ps-contact-label">
                    Showroom Address
                  </span>
                  <p className="mb-1 text-dark fw-semibold">
                    <a
                      href={businessInfo.googleMaps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark text-decoration-underline"
                    >
                      {businessInfo.address.line1}
                    </a>
                  </p>
                  <p className="mb-0 small text-muted">
                    <a
                      href={businessInfo.googleMaps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted text-decoration-underline"
                    >
                      {businessInfo.address.cityStatePin}
                    </a>
                  </p>
                </div>
              </div>

              <div className="ps-contact-item">
                <div className="ps-contact-icon">
                  <i className="fas fa-clock" aria-hidden="true"></i>
                </div>
                <div>
                  <span className="ps-contact-label">
                    Showroom Hours
                  </span>
                  <p className="mb-0 small text-muted">
                    {businessInfo.hours.displayText}
                  </p>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <a
                  href={getTelHref(businessInfo.primaryPhone)}
                  className="ps-btn-primary"
                >
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  Call Now
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn-whatsapp"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  WhatsApp Enquiry
                </a>
              </div>

              <p className="ps-placeholder-note mt-3 mb-0">
                WhatsApp target: {businessInfo.whatsapp.displayNumber} —{" "}
                {businessInfo.whatsapp.note}
              </p>
            </div>
          </Col>

          <Col lg={7}>
            <div className="ps-form-panel">
              <h3 className="ps-contact-heading">Send an Enquiry</h3>
              <p className="text-muted small mb-4">
                Share the materials you are looking for and continue directly on
                WhatsApp or expect a callback from our showroom team.
              </p>

              {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}

              {submittedSummary && (
                <Alert variant="success" className="ps-enquiry-alert">
                  <div className="fw-bold mb-1">
                    Enquiry prepared for {submittedSummary.name} (
                    {submittedSummary.category})
                  </div>
                  <p className="small mb-2">
                    Click below to send this enquiry directly via WhatsApp, or
                    call us on{" "}
                    <a
                      href={getTelHref(businessInfo.primaryPhone)}
                      className="fw-bold text-decoration-underline"
                    >
                      {businessInfo.primaryPhone}
                    </a>
                    .
                  </p>
                  <a
                    href={submittedSummary.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ps-btn-whatsapp btn-sm"
                  >
                    <i className="fab fa-whatsapp" aria-hidden="true"></i>
                    Open in WhatsApp
                  </a>
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group controlId="enquiryName">
                      <Form.Label className="ps-form-label">
                        Your Name *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="enquiryPhone">
                      <Form.Label className="ps-form-label">
                        Phone Number *
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter 10-digit mobile number"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="enquiryCategory">
                      <Form.Label className="ps-form-label">
                        Material Category
                      </Form.Label>
                      <Form.Control
                        as="select"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                      >
                        <option>Marble Collection</option>
                        <option>Granite Collection</option>
                        <option>Floor &amp; Wall Tiles</option>
                        <option>Bathroom &amp; Kitchen Tiles</option>
                        <option>Decorative Tiles</option>
                        <option>UPVC Doors &amp; Windows</option>
                        <option>Complete Home / Commercial Project</option>
                      </Form.Control>
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="enquiryMessage">
                      <Form.Label className="ps-form-label">
                        Requirement / Notes
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share preferred stone/tile type, approximate area, or showroom visit plan..."
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <button type="submit" className="ps-btn-primary">
                      Prepare Enquiry
                    </button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>

        <div className="ps-map-panel mt-4" data-aos="fade-up">
          {businessInfo.googleMaps.embedUrl ? (
            <iframe
              title={`${businessInfo.name} Location Map`}
              src={businessInfo.googleMaps.embedUrl}
              width="100%"
              height="340"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="ps-map-placeholder">
              <div className="ps-map-pin">
                <i className="fas fa-map-marked-alt" aria-hidden="true"></i>
              </div>
              <h3 className="ps-map-title">Showroom Location Map</h3>
              <p className="ps-map-desc">
                {businessInfo.googleMaps.placeholderLabel}
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <a
                  href={getTelHref(businessInfo.primaryPhone)}
                  className="ps-btn-primary"
                >
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  Call for Directions ({businessInfo.primaryPhone})
                </a>
                <a
                  href={getWhatsAppHref(
                    "Hello M/S PARAS STONES, please share your showroom Google Maps location."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ps-btn-whatsapp"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  Request Location on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
