import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <div className="bb-page">
      <Header />

      <section className="bb-hero">
        <div className="container bb-hero-wrap">
          <div className="col-lg-12">
            <div className="bb-hero-content mt-5">
              <h1>
                Sustainable <span>Bamboo Bottles</span>
                <br />
                for a <strong>Plastic-Free Future</strong>
              </h1>

              <p>
                Designed for conscious living. Crafted by rural artisans in
                India.
              </p>

              <div className="d-flex gap-3 mt-4">
                <button className="bb-btn">Explore Our Bottles</button>
                <button className="bb-btn">
                  Join the Sustainable Movement
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bb-about">
        <div className="container text-center">
          <span className="bb-about-pill">ABOUT US</span>

          <p className="bb-about-text">
            BambicBloom creates eco-friendly bamboo water bottles that replace
            single-use plastic while supporting sustainable livelihoods for
            rural artisans.
          </p>

          <p className="bb-about-text">
            Our products combine nature, craftsmanship, and modern design to
            promote responsible consumption.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="story-section">
        <div className="story-bg" />

        <div className="story-container">
          <div className="story-images">
            <img
              src="/btlgrp.png"
              alt="Bottle Group"
              className="story-imggrp"
            />
            <img src="/btl.png" alt="Bottle" className="story-img" />
          </div>

          <img src="/Our Story.png" alt="Our Story" className="title-img" />

          <p className="story-content">
            BambicBloom was born from a desire to address two critical
            challenges: the environmental damage caused by plastic bottles and
            the socioeconomic vulnerability of rural artisans. By harnessing
            fast-growing Indian bamboo, we created a simple yet scalable
            solution that benefits both people and the planet.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="value-story">
        <div className="container img text-center">
          <img
            src="/value.png"
            alt="Values"
            className="img-fluid mx-auto d-block"
          />
        </div>
      </section>

      {/* Bootals section */}
      <section className="bb-bottle-section">
        <div className="bb-bottle-overlay">
          <h2>Bamboo Water Bottles</h2>

          <span className="bb-divider"></span>

          <p>
            Our bamboo bottles are biodegradable, reusable, and aesthetically
            designed for everyday use.
          </p>
        </div>
      </section>

      {/* Feature Section */}
      <section className="bb-features">
        <div className="heading">
          <img src="/Features.png" alt="" />
        </div>
        <div className="container bb-feature-only">
          <img src="/feature.png" alt="Bamboo bottle cut" />
        </div>
      </section>

      {/* Use Case */}
      <section className="bb-usecases">
        <div className="bb-usecases-heading">
          <span>Use Cases:</span>
        </div>

        <div className="bb-usecases-wrap">
          <div className="bb-usecase-card">
            <img src="/Frame 19.png" alt="Daily hydration" />
          </div>

          <div className="bb-usecase-card">
            <img src="/Frame 20.png" alt="Travelling" />
          </div>

          <div className="bb-usecase-card">
            <img src="/Frame 21.png" alt="Corporate Sustainability" />
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bb-impact">
        <div className="container">
          <div className="bb-impact-card bd-1 right">
            <img src="/Frame1.png" alt="Environmental Commitment" />
            <div className="text">
              <h4>Environmental Commitment:</h4>
              <p>
                BambiBloom is committed to reducing plastic waste and promoting
                renewable materials.
              </p>
            </div>
          </div>

          <div className="bb-impact-card bd-2 left">
            <img src="/Frame2.png" alt="Circular Approach" />
            <div className="text">
              <h4>Circular Approach:</h4>
              <p>
                Designed for long-term use with minimal environmental impact.
              </p>
            </div>
          </div>

          <div className="bb-impact-card bd-3 right">
            <img src="/Frame3.png" alt="Social Impact" />
            <div className="text">
              <h4>Social Impact:</h4>
              <p>
                Our model strengthens local economies while promoting ethical
                manufacturing practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Section */}
      <div className="artisan-wrap">
        <img src="/artisan.png" alt="Artisan" className="artisan-img" />

        <div className="artisan-content">
          <span className="artisan-badge">Artisan Empowerment</span>
          <h3>Supporting Rural Artisans:</h3>
          <p>
            We collaborate with skilled rural artisans, providing fair wages,
            stable employment, and opportunities to preserve traditional
            craftsmanship.
          </p>
        </div>
      </div>

      {/* Mission & Vission */}
      <section className="bb-mission-vision">
        <div className="container">
          {/* Mission */}
          <div className="mv-block mission">
            <div className="mv-title mission"></div>
            <p className="text-start">
              To combat plastic pollution by offering sustainable bamboo
              alternatives <br /> while empowering rural artisans with dignified
              livelihood opportunities.
            </p>
          </div>

          {/* Arrow image */}
          <div className="mv-arrow container">
            <img src="/arrow.png" alt="Mission to Vision Arrow" />
          </div>

          {/* Vision */}
          <div className="mv-block vision">
            <div className="mv-title vision"></div>
            <p className="text-end">
              A future where sustainable products are the norm and artisan{" "}
              <br />
              communities thrive through ethical production.
            </p>
          </div>
        </div>
      </section>

      {/* Why Bamboo */}
      <section className="bb-why-bamboo mx-auto">
        <div className="container bb-why-wrap">
          {/* LEFT CONTENT */}
          <div className="bb-why-content">
            <img
              src="/whybamboo.png"
              alt="Why Bamboo"
              className="bb-why-heading"
            />

            <ul className="bb-why-list">
              <li>Rapidly renewable resource</li>
              <li>Low water requirement</li>
              <li>Naturally biodegradable</li>
              <li>Helps reduce carbon footprint</li>
            </ul>
          </div>

          {/* RIGHT IMAGE */}
          <div className="bb-why-image">
            <img src="/Mask.png" alt="Bamboo Product" />
          </div>
        </div>
      </section>

      {/* Sdg Section */}
      <section className="sdg-section">
        <div className="sdg-card">
          <div className="sdg-content">
            <img
              src="/makeinInd.png"
              alt="Make in India & SDGs"
              className="sdg-badge-img"
            />

            <h4>Make in India:</h4>
            <p>
              All BambicBloom products are proudly made in India using locally
              sourced bamboo.
            </p>

            <h4>UN Sustainable Development Goals:</h4>
            <ul>
              <li>SDG 12 – Responsible Consumption and Production</li>
              <li>SDG 13 – Climate Action</li>
              <li>SDG 8 – Decent Work and Economic Growth</li>
            </ul>
          </div>

          {/* <!-- RIGHT BG IMAGE BLOCK --> */}
          <div className="sdg-bg"></div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
