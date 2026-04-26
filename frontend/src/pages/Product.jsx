import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const Product = () => {
  const sliderData = [
    {
      id: 1,
      title: "Sustainable Bamboo Bottles for Modern Living",
      image:
        "https://kraftnixindia.in/wp-content/uploads/2023/08/wooden-bottle-2-scaled.jpg",
      text: "Discover how bamboo bottles are changing the future of eco-friendly hydration. Designed for durability, style, and sustainability, these bottles are the perfect alternative to plastic containers.",
    },
    {
      id: 2,
      title: "Crafted by Nature, Designed for You",
      image:
        "https://img.freepik.com/premium-photo/ecofriendly-bamboo-juice-bottle_1020697-497507.jpg",
      text: "Every bamboo bottle reflects the beauty of natural materials and handcrafted excellence. With elegant finishes and reusable design, they fit perfectly into a conscious lifestyle.",
    },
    {
      id: 3,
      title: "Eco-Friendly Products with Real Impact",
      image:
        "https://img.freepik.com/free-photo/rustic-jar-blends-ancient-beauty-nature-design-generated-by-ai_188544-26224.jpg?semt=ais_hybrid&w=740&q=80",
      text: "Choosing bamboo means supporting renewable resources, reducing plastic waste, and empowering local artisans. Small choices create meaningful environmental change.",
    },
  ];

  const blogCards = [
    {
      title: "Why Bamboo is Better Than Plastic",
      image: "/product1.jpg",
      desc: "Bamboo is biodegradable, renewable, and naturally strong. Unlike plastic, it does not harm the environment and helps reduce pollution across the planet.",
    },
    {
      title: "Elegant Design for Everyday Use",
      image: "/product2.jpg",
      desc: "Our bamboo bottles are designed with aesthetics and usability in mind. Lightweight, leak-proof, and stylish for office, gym, and travel.",
    },
    {
      title: "Supporting Rural Artisans",
      image: "/product3.jpg",
      desc: "Every purchase supports skilled artisans who preserve traditional craftsmanship while creating premium sustainable products for global users.",
    },
    {
      title: "Corporate Gifting with Purpose",
      image:
        "https://images.meesho.com/images/products/570914376/ywmln_512.webp?width=512",
      desc: "Customized bamboo bottles create meaningful corporate gifts that reflect sustainability, responsibility, and premium branding value.",
    },
    {
      title: "Green Living Starts Here",
      image:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80",
      desc: "Replacing single-use plastic bottles with bamboo alternatives helps create a cleaner planet and a more sustainable lifestyle.",
    },
    {
      title: "Healthy Daily Hydration",
      image: "/product2.jpg",
      desc: "Non-toxic, reusable, and naturally safe, bamboo bottles provide a healthier and cleaner solution for everyday hydration needs.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % sliderData.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Header />

      <div className="bg-white" style={{ marginTop: "50px" }}>
        {/* Hero Slider */}
        <section className="py-5">
          <div className="container">
            <div className="position-relative rounded overflow-hidden shadow">
              <img
                src={sliderData[current].image}
                alt={sliderData[current].title}
                className="w-100"
                style={{
                  height: "600px",
                  objectFit: "cover",
                }}
              />

              {/* Overlay */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
                style={{
                  background: "rgba(0,0,0,0.45)",
                }}
              >
                <div className="text-white px-4 px-md-5 col-lg-6">
                  <p className="mb-2 fs-5">Bamboo Blog</p>

                  <h1 className="fw-bold mb-4 display-5">
                    {sliderData[current].title}
                  </h1>

                  <p className="fs-5">{sliderData[current].text}</p>
                </div>
              </div>

              {/* Left Arrow */}
              <button
                onClick={prevSlide}
                className="btn position-absolute top-50 start-0 translate-middle-y ms-3 rounded-circle shadow"
              ></button>

              {/* Right Arrow */}
              <button
                onClick={nextSlide}
                className="btn position-absolute top-50 end-0 translate-middle-y me-3 rounded-circle shadow"
              ></button>
            </div>
          </div>
        </section>

        {/* Blog Cards */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold heading">Latest Bamboo Stories</h2>
              <p className="text-muted fs-5 sub-heading">
                Explore eco-friendly bamboo bottle insights with beautiful
                design
              </p>
            </div>

            <div className="row g-4">
              {blogCards.map((item, index) => (
                <div className="col-12 col-md-6 col-lg-4" key={index}>
                  <div className="card border-0 shadow h-100 rounded-4 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="card-img-top"
                      style={{
                        height: "300px",
                        objectFit: "fill",
                      }}
                    />

                    <div className="card-body p-4">
                      <h4 className="card-title fw-bold mb-3">{item.title}</h4>

                      <p className="card-text text-muted">{item.desc}</p>

                      <button className="btn btn-outline-dark mt-2">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Product;
