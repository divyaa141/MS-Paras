import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { tileCategories } from "../../data/catalogData";
import { getWhatsAppHref } from "../../config/businessInfo";
import "./Section3.css";

const tileFilters = ["All", "Floor", "Wall", "Bathroom", "Kitchen", "Decorative"];

export default function Section3() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleTiles =
    activeFilter === "All"
      ? tileCategories
      : tileCategories.filter((tile) => tile.filterKey === activeFilter);

  return (
    <section id="tiles" className="ps-section ps-section--stone">
      <Container>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <span className="ps-eyebrow">Surfaces for Every Room</span>
            <h2 className="ps-section-title mb-2">Tiles Collection</h2>
            <p className="ps-section-subtitle mb-0">
              Browse floor tiles, wall tiles, bathroom tiles, kitchen tiles, and
              decorative accent surfaces designed for lasting performance.
            </p>
          </div>
          <Link to="/tilehome" className="ps-btn-primary">
            Full Tiles Catalogue
          </Link>
        </div>

        <div
          className="ps-filter-bar mb-4"
          role="tablist"
          aria-label="Filter tile categories"
        >
          {tileFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`ps-filter-btn ${
                activeFilter === filter ? "is-active" : ""
              }`}
            >
              {filter === "All" ? "All Tiles" : `${filter} Tiles`}
            </button>
          ))}
        </div>

        <Row className="g-4">
          {visibleTiles.map((tile) => (
            <Col lg={4} md={6} key={tile.id}>
              <article className="ps-card">
                <div className="ps-card-media">
                  <img src={tile.image} alt={tile.name} loading="lazy" />
                  <span className="ps-tile-badge">{tile.filterKey}</span>
                </div>
                <div className="ps-tile-body">
                  <h3 className="ps-tile-title">{tile.name}</h3>
                  <p className="ps-tile-desc">{tile.description}</p>
                  <p className="ps-placeholder-note mb-3">{tile.note}</p>
                  <div className="mt-auto pt-2">
                    <a
                      href={getWhatsAppHref(
                        `Hello M/S PARAS STONES, please share available designs and sizes for ${tile.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ps-tile-enquire"
                    >
                      <i className="fab fa-whatsapp" aria-hidden="true"></i>
                      Enquire About {tile.name}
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
