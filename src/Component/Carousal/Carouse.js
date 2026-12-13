import React from "react";
import { Carousel, Container } from "react-bootstrap";
import { heroSlides } from "../../data/catalogData";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./Carouse.css";

export default function Carouse() {
  return (
    <section className="ps-hero" aria-label="M/S PARAS STONES Hero Showcase">
      <Carousel fade controls indicators interval={5500} pause="hover">
        {heroSlides.map((slide) => (
          <Carousel.Item key={slide.id} className="ps-hero-slide">
            <img
              className="ps-hero-img"
              src={slide.image}
              alt={slide.title}
            />
            <div className="ps-hero-overlay" />
            <div className="ps-hero-content">
              <Container>
                <div className="ps-hero-box">
                  <span className="ps-hero-eyebrow">{slide.eyebrow}</span>
                  <h1 className="ps-hero-title">{slide.title}</h1>
                  <p className="ps-hero-subtitle">{slide.subtitle}</p>
                  <div className="ps-hero-actions">
                    <a href={slide.primaryCta.href} className="ps-btn-gold">
                      {slide.primaryCta.label}
                    </a>
                    {slide.secondaryCta.isWhatsApp ? (
                      <a
                        href={getWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ps-btn-whatsapp"
                      >
                        <i className="fab fa-whatsapp" aria-hidden="true"></i>
                        {slide.secondaryCta.label}
                      </a>
                    ) : slide.secondaryCta.isCall ? (
                      <a
                        href={getTelHref(businessInfo.primaryPhone)}
                        className="ps-btn-outline-light"
                      >
                        <i className="fas fa-phone-alt" aria-hidden="true"></i>
                        {slide.secondaryCta.label}
                      </a>
                    ) : (
                      <a
                        href={slide.secondaryCta.href}
                        className="ps-btn-outline-light"
                      >
                        {slide.secondaryCta.label}
                      </a>
                    )}
                  </div>
                </div>
              </Container>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}
