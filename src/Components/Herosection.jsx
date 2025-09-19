import React from 'react';
import image from "../Images/avatar.jpg"
const HeroSection = () => {
  return (
    <section
      className="bg-light d-flex align-items-center"
      style={{ minHeight: '100vh', padding: '80px 0' }}
    >
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-lg-row">
          
          {/* Left: Text Content */}
          <div className="col-lg-6 text-center text-lg-start">
            <div className="mb-3 d-inline-flex align-items-center bg-white border rounded-pill px-4 py-2 shadow-sm">
              <span role="img" aria-label="spark" className="me-2">🚀</span>
              <span className="text-primary fw-semibold">
                Trusted Freelance Digital Partner
              </span>
            </div>

            <h1 className="display-4 fw-bold text-dark mb-4">
              Building Digital Experiences<br />
              That Drive Results
            </h1>

            <p className="lead text-muted mb-4">
              We’re a remote freelance agency helping startups, brands, and businesses
              scale faster through custom websites, branding, and creative strategy.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <a href="#contact" className="btn btn-primary btn-lg rounded-pill px-5 py-3 shadow">
                Let's Talk
              </a>
              <a href="#services" className="btn btn-outline-secondary btn-lg rounded-pill px-5 py-3">
                View Services
              </a>
            </div>
          </div>

          {/* Right: Avatar Image */}
         <img
  src={image}
  alt="Freelancer at Work"
  className="img-fluid"
  style={{
    width: '50%',        // ✅ Increase this to 90%, 100%, or even fixed pixels like '500px' if needed
    height: 'auto',
    borderRadius: '12px'
  }}
/>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
