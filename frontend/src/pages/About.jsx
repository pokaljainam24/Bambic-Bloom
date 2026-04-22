import React, { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { FaPlay, FaTimes } from "react-icons/fa";

const About = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % teamData.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const skills = [
    { label: "Office plants", value: 80 },
    { label: "Field manager", value: 70 },
    { label: "Landscape design", value: 85 },
    { label: "Garden Care", value: 65 },
  ];

  const benefits = [
    {
      title: "Quality Products",
      icon: "/b1.png",
      text: "Intiam eu sagittis est, at commodo lacini libero. Praesent dignissim sed odio vel aliquam manta lagorn.",
    },
    {
      title: "Perfect Service",
      icon: "/b2.png",
      text: "Intiam eu sagittis est, at commodo lacini libero. Praesent dignissim sed odio vel aliquam manta lagorn.",
    },
    {
      title: "100% Natural",
      icon: "/b3.png",
      text: "Intiam eu sagittis est, at commodo lacini libero. Praesent dignissim sed odio vel aliquam manta lagorn.",
    },
    {
      title: "Environmentally Friendly",
      icon: "/b4.png",
      text: "Intiam eu sagittis est, at commodo lacini libero. Praesent dignissim sed odio vel aliquam manta lagorn.",
    },
  ]; 

  const services = [
    {
      title: "Plants Care",
      text: "In Aenean purus, pretium sito amet sapien denim moste consectet sedoni urna placerat sodales.service its.",
      icon: "/s1.png",
    },
    {
      title: "Pressure Washing",
      text: "In Aenean purus, pretium sito amet sapien denim moste consectet sedoni urna placerat sodales.service its.",
      icon: "/s2.png",
    },
    {
      title: "Tree Service & Trimming",
      text: "In Aenean purus, pretium sito amet sapien denim moste consectet sedoni urna placerat sodales.service its.",
      icon: "/s3.png",
    },
  ];

  const teamData = [
    {
      name: "Aadit Soni",
      role: "Design & Marketing",
      img: "/Aadit-Soni.png",
    },
    {
      name: "Hemali Chavda",
      role: "Branding & Communication",
      img: "/Hemali-Chavda.png",
    },
    {
      name: "Krutagna Tandel",
      role: "Operations & Strategy, Finance",
      img: "/Krutagna-Tandel.png",
    },
    {
      name: "Vidhi Bhanushali",
      role: "Sales & Supply Chain",
      img: "/Vidhi-Bhanushali.png",
    },
    {
      name: "Jainam Pokal",
      role: "Website Developer",
      img: "/Jainam-Pokal.jpg",
    },
  ];

  return (
    <>
      <Header />

      {/* Hero / Breadcrumb */}
      <section
        className="about-hero"
        style={{ backgroundImage: "url('/about.png')" }}
      >
        <div className="about-hero-overlay">
          <h1>ABOUT US</h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="container mt-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/">
                <i className="fa fa-home"></i> Home
              </a>
            </li>
            <a
              href="/about"
              className="breadcrumb-item active"
              aria-current="page"
            >
              About
            </a>
          </ol>
        </nav>
      </div>

      <section className="about-us-area">
        <div className="container">
          <div className="row justify-content-around align-items-center">
            {/* LEFT */}
            <div className="col-12 col-lg-5">
              <div className="section-heading">
                <h2>ABOUT US</h2>
                <p>We are leading in the plants service fields.</p>
              </div>

              <p className="about-text">
                Quisque orci quam, vulputate non commodo finibus, molestie ac
                ante. Duis in sceleri quesem. Nulla sit amet varius nunc.
                Maecenas dui, tempeu ullam corper in.
              </p>

              {/* Progress */}
              <div className="progress-wrapper">
                {skills.map((item, index) => (
                  <div className="progress-item" key={index}>
                    <div className="progress-label">
                      <span>{item.label}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="progress-bar">
                      <span
                        className="progress-fill"
                        style={{ width: `${item.value}%` }}
                      ></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-12 col-lg-6 mt-5 mt-lg-5">
              <div className="row">
                {benefits.map((item, index) => (
                  <div className="col-12 col-sm-6" key={index}>
                    <div className="benefit-card">
                      <img src={item.icon} alt={item.title} />
                      <h5>{item.title}</h5>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission-area">
        <div className="container">
          <div className="row align-items-center g-4 gap-lg-5">
            <About></About>
          </div>
        </div>
      </section>

      {/* praposedsolution section */}
      <div className="text-white py-4 py-md-5">
        <div className="container">
          <div className="row align-items-center g-4 gap-lg-5">
            {/* LEFT IMAGES */}
            <div className="col-12 col-md-5 mx-4">
              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <img
                    src="/aboutimg1.png"
                    alt="Bottle 1"
                    className="img-fluid about1-img rounded"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <img
                    src="/aboutimg2.png"
                    alt="Bottle 2"
                    className="img-fluid about2-img rounded"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="col-12 col-md-6">
              <h2
                className="fw-bold mb-3"
                style={{ color: "var(--bb-dark-olive)" }}
              >
                Proposed Solution
              </h2>

              <h5
                className="fw-semibold"
                style={{ color: "var(--bb-dark-olive)" }}
              >
                BambicBloom Bottle:
              </h5>

              <ul className="mt-3 details-list">
                <li>100% bamboo, biodegradable, durable, reusable</li>
                <li>Zero-plastic, non-toxic and safe for daily use</li>
                <li>Lightweight, biodegradable, leak-proof</li>
                <li>Customizable for personal & corporate branding</li>
                <li>Crafted by local farmers, paintings by rural artisans</li>
              </ul>

              <h5
                className="fw-semibold mt-4"
                style={{ color: "var(--bb-dark-olive)" }}
              >
                Impact:
              </h5>
              <p style={{ color: "var(--bb-dark-olive)", fontSize: "18px" }}>
                Supports rural artisans and promotes the circular economy.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <section className="services-area">
        <div className="container">
          {/* Heading */}
          <div className="services-heading">
            <h2>OUR Bottals</h2>
            <p>We provide the perfect service for you.</p>
          </div>

          <div className="services-content">
            {/* LEFT */}
            <div className="services-left">
              {services.map((item, index) => (
                <div className="service-item" key={index}>
                  <div className="service-icon">
                    <img src={item.icon} alt={item.title} />
                  </div>
                  <div className="service-text">
                    <h5>{item.title}</h5>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT */}
            <div className="services-right">
              <div className="video-box">
                <img src="/about.png" alt="Service Video" />

                <button className="play-btn" onClick={() => setShowVideo(true)}>
                  <FaPlay />
                </button>
              </div>
            </div>

            {/* VIDEO MODAL */}
            {showVideo && (
              <div
                className="video-overlay"
                onClick={() => setShowVideo(false)}
              >
                <div
                  className="video-modal"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    className="close-btn"
                    onClick={() => setShowVideo(false)}
                  >
                    <FaTimes />
                  </button>

                  <video controls autoPlay>
                    <source src="/bbVideo.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Team Members carousel */}
      <div className="py-5" style={{ background: "#f5f5f5" }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-3" style={{ color: "var(--bb-dark-olive)" }}>
            Meet Our Team
          </h2>

          <p className="mb-5 px-md-5 fs-5" style={{ color: "var(--bb-dark-olive)" }}>
            "Our team of four brings a collaborative approach to drive
            BambicBloom vision forward. Each member contributes to essential
            aspects of the startup, ensuring seamless execution and innovation."
          </p>

          {/* SLIDER */}
          <div className="overflow-hidden">
            <div
              className="d-flex transition"
              style={{
                transform: `translateX(-${index * 25}%)`,
                transition: "0.5s ease",
              }}
            >
              {[...teamData, ...teamData].map((member, i) => (
                <div className="col-6 col-md-3 px-2" key={i}>
                  <div className="card border-0 shadow-sm">
                    {/* IMAGE */}
                    <img
                      src={member.img}
                      alt={member.name}
                      className="img-fluid"
                      style={{
                        height: "300px",
                        objectFit: "fill",
                      }}
                    />

                    {/* CONTENT */}
                    <div
                      className="text-white text-center p-3 mt-1"
                      style={{ background: "#5b7553" }}
                    >
                      <h6 className="mb-1">{member.name}</h6>
                      <small>{member.role}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DOTS */}
          <div className="mt-4 d-flex justify-content-center gap-2">
            {teamData.map((_, i) => (
              <span
                key={i}
                onClick={() => setIndex(i)}
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: index === i ? "#14532d" : "#ccc",
                  cursor: "pointer",
                }}
              ></span>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;
