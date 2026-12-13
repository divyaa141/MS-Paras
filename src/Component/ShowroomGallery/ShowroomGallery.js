import React, { useState } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { galleryItems } from "../../data/catalogData";
import "./ShowroomGallery.css";

const galleryCategories = [
  "All",
  "Showroom",
  "Residential Interiors",
  "Commercial Interiors",
  "UPVC & Glazing",
];

export default function ShowroomGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [previewItem, setPreviewItem] = useState(null);

  const visibleGallery =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="ps-section ps-section--white">
      <Container>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <span className="ps-eyebrow">Showroom &amp; Spaces</span>
            <h2 className="ps-section-title mb-2">Our Showroom &amp; Gallery</h2>
            <p className="ps-section-subtitle mb-0">
              View our showroom exterior, stone slab displays, and modern
              residential &amp; commercial interior applications.
            </p>
          </div>
          <Link to="/mediahome" className="ps-btn-outline">
            Full Showroom Gallery
          </Link>
        </div>

        <div
          className="ps-filter-bar mb-4"
          role="tablist"
          aria-label="Filter gallery items"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`ps-filter-btn ${selectedCategory === cat ? "is-active" : ""
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <Row className="g-4">
          {visibleGallery.map((item) => (
            <Col lg={4} md={6} key={item.id}>
              <button
                type="button"
                className="ps-gallery-card"
                onClick={() => setPreviewItem(item)}
                aria-label={`Preview ${item.title}`}
              >
                <div className="ps-gallery-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="ps-gallery-overlay">
                    <span className="ps-gallery-cat">{item.category}</span>
                    <h3 className="ps-gallery-title">{item.title}</h3>
                    <p className="ps-gallery-caption">{item.caption}</p>
                  </div>
                </div>
              </button>
            </Col>
          ))}
        </Row>

        <Modal
          show={Boolean(previewItem)}
          onHide={() => setPreviewItem(null)}
          centered
          size="lg"
        >
          {previewItem && (
            <>
              <Modal.Header closeButton>
                <Modal.Title className="ps-display">
                  {previewItem.title}
                </Modal.Title>
              </Modal.Header>
              <Modal.Body className="p-0 bg-dark">
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="w-100"
                  style={{ maxHeight: "75vh", objectFit: "contain" }}
                />
                <div className="p-3 bg-light">
                  <span className="badge bg-dark me-2">
                    {previewItem.category}
                  </span>
                  <span className="text-muted">{previewItem.caption}</span>
                </div>
              </Modal.Body>
            </>
          )}
        </Modal>
      </Container>
    </section>
  );
}
