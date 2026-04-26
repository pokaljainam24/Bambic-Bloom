import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const location = useLocation();

  /* Header background on scroll */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Route change → always go to top */
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`bb-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container py-3">
        <div className="d-flex align-items-center">
          {/* Logo */}
          <Link to="/" className="bb-logo me-4" onClick={() => setOpen(false)}>
            <img src={logo} alt="BambiBloom" />
          </Link>

          {/* Mobile Menu Button */}
          <div className="bb-menu-btn" onClick={() => setOpen(!open)}>
            ☰
          </div>

          {/* Navigation */}
          <nav className={`bb-nav ${open ? "open" : ""}`}>
            <Link
              to="/"
              className={`bb-nav-link ${isActive("/") ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`bb-nav-link ${isActive("/about") ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              About Us
            </Link>

            <Link
              to="/product"
              className={`bb-nav-link ${isActive("/product") ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              Product
            </Link>

            <Link
              to="/contact"
              className={`bb-nav-link ${isActive("/contact") ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();

                const footer = document.getElementById("footer");

                if (footer) {
                  footer.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }

                setOpen(false);
              }}
            >
              Contact Us
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
