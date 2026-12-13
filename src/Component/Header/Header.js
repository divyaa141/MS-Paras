import React, { useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import BrandLogo from "../BrandLogo/BrandLogo";
import businessInfo, { getTelHref, getWhatsAppHref } from "../../config/businessInfo";
import "./Header.css";

const navItems = [
  { label: "Home", path: "/", hash: "" },
  { label: "About Us", path: "/", hash: "#about" },
  { label: "Products", path: "/", hash: "#products" },
  { label: "Gallery", path: "/", hash: "#gallery" },
  { label: "Contact", path: "/", hash: "#contact" },
];

export default function Header() {
  const [expanded, setExpanded] = useState(false);
  const history = useHistory();
  const location = useLocation();

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setExpanded(false);

    if (!item.hash) {
      if (location.pathname !== "/") {
        history.push("/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (location.pathname !== "/") {
      history.push(`/${item.hash}`);
      return;
    }

    const target = document.querySelector(item.hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="ps-header-wrap sticky-top">
      <Navbar
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
        className="ps-navbar"
      >
        <Container>
          <Navbar.Brand
            as={Link}
            to="/"
            onClick={(e) => handleNavClick(e, { path: "/", hash: "" })}
            className="ps-brand"
          >
            <BrandLogo variant="dark" />
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="ps-main-navbar"
            className="ps-nav-toggle"
          />

          <Navbar.Collapse id="ps-main-navbar">
            <Nav className="ms-auto align-items-lg-center ps-nav-list">
              {navItems.map((item) => (
                <Nav.Link
                  key={item.label}
                  href={item.hash ? `/${item.hash}` : "/"}
                  onClick={(e) => handleNavClick(e, item)}
                  className="ps-nav-link"
                >
                  {item.label}
                </Nav.Link>
              ))}
            </Nav>

            <div className="ps-nav-actions">
              <a
                href={getTelHref(businessInfo.primaryPhone)}
                className="ps-nav-call-btn"
              >
                <i className="fas fa-phone-alt" aria-hidden="true"></i>
                Call Now
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="ps-nav-wa-btn"
              >
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
                Enquire
              </a>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}
