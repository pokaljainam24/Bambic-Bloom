import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  /* 🔹 Header background on scroll */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* 🔥 MAIN FIX: route change → always go to top */
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // smooth bhi kar sakte ho
    });
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const handleNav = (path) => {
    navigate(path);
    setOpen(false);
  };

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
            <span
              className={`bb-nav-link ${isActive("/") ? "active" : ""}`}
              onClick={() => handleNav("/")}
            >
              Home
            </span>

            <span
              className={`bb-nav-link ${isActive("/about") ? "active" : ""}`}
              onClick={() => handleNav("/about")}
            >
              About Us
            </span>

            <span
              className={`bb-nav-link ${isActive("/product") ? "active" : ""}`}
              onClick={() => handleNav("/product")}
            >
              Product
            </span>

            <span
              className={`bb-nav-link ${isActive("/contact") ? "active" : ""}`}
              onClick={() => handleNav("/contact")}
            >
              Contact Us
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
