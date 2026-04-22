import React, { useEffect, useState } from "react";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const [showBtn, setShowBtn] = useState(false);

  // Show button on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="contact-section" id="footer">
        {/* Wave BG */}
        <img src="/Footer.png" alt="wave background" className="contact-wave" />

        <div className="contact-container">
          {/* Left */}
          <div className="contact-left">
            <h3>Contact Us</h3>
          </div>

          {/* Right */}
          <div className="contact-right">
            <h4>Get in Touch:</h4>
            <p className="p">We would love to hear from you.</p>

            <div className="contact-info">
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <span>+91 63592 58842</span>
              </div>

              <div className="contact-item">
                <FiMail className="contact-icon" />
                <span>bambicbloom@gmail.com</span>
              </div>
            </div>

            <p className="contact-note">
              Partnerships and bulk orders welcome.
            </p>
          </div>
        </div>
      </section>

      {/* Back to Top Button */}
      {showBtn && (
        <button id="backToTop" aria-label="Back to top" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
    </>
  );
};

export default Footer;
