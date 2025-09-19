import React, { useState, useEffect } from 'react';
import { Heart, Award, Coffee, ArrowRight } from 'react-feather';

const AboutSection = () => {
  // Define stats data and counters inside the component
  const stats = [
    { icon: <Award size={24} />, label: 'Projects Completed', suffix: '+' },
    { icon: <Heart size={24} />, label: 'Happy Clients', suffix: '+' },
    { icon: <Coffee size={24} />, label: 'Satisfaction Rate', suffix: '%' },
    { icon: <Coffee size={24} />, label: 'Years of Experience', suffix: '+' },
  ];

  // Counters — you can also add a simple counter animation if you want
  const counters = {
    projects: 250,
    clients: 180,
    satisfaction: 99,
    years: 5,
  };

  // Scroll function
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="py-5 position-relative"
      style={{
        paddingTop: '8rem',
        paddingBottom: '8rem',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        className="position-absolute w-100 h-100"
        style={{ top: 0, left: 0, opacity: 0.1 }}
      >
        <div
          className="position-absolute bg-primary rounded-circle"
          style={{
            top: '80px',
            left: '80px',
            width: '288px',
            height: '288px',
            filter: 'blur(80px)',
            animation: 'pulse 4s infinite',
          }}
        />
        <div
          className="position-absolute bg-secondary rounded-circle"
          style={{
            bottom: '80px',
            right: '80px',
            width: '288px',
            height: '288px',
            filter: 'blur(80px)',
            animation: 'pulse 4s infinite',
            animationDelay: '1s',
          }}
        />
      </div>

      <div className="container position-relative" style={{ zIndex: 10 }}>
        <div className="row g-5 align-items-center">
          {/* Left content */}
          <div className="col-lg-6">
           <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 rounded-pill px-4 py-2 mb-4 mt-5">
  <Heart size={20} className="text-primary me-2" />
  <span className="text-primary fw-semibold">About Us</span>
</div>


            <h2 className="display-3 fw-bold text-dark mb-4 lh-1">
              Crafting Digital
              <span className="d-block text-primary">Excellence</span>
            </h2>

            <p className="fs-5 text-muted mb-4 lh-base">
              We believe in forging digital velocity for businesses of all sizes.
              Our passionate team of designers, developers, and strategists work
              collaboratively to create digital solutions that don't just look
              amazing—they drive real, measurable results.
            </p>

            <p className="text-muted mb-5 lh-base">
              From innovative startups to established enterprises, we've helped
              hundreds of clients transform their digital presence and achieve
              their most ambitious business goals. Our approach combines
              cutting-edge technology with creative excellence to deliver
              experiences that captivate and convert.
            </p>

            {/* Enhanced stats */}
            <div className="row g-4 mb-5">
              {stats.map((stat, index) => (
                <div key={index} className="col-6">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-primary p-3 rounded-3 text-white me-4">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="display-6 fw-bold text-dark mb-2">
                    {index === 0
                      ? counters.projects
                      : index === 1
                      ? counters.clients
                      : index === 2
                      ? counters.satisfaction
                      : counters.years}
                    {stat.suffix}
                  </div>
                  <div className="text-muted fw-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollToSection('team')}
              className="btn btn-primary btn-lg rounded-pill fw-bold px-5 py-3 shadow-lg d-flex align-items-center"
              style={{
                transition: 'all 0.3s',
                fontSize: '18px',
              }}
            >
              Meet Our Team
              <ArrowRight size={20} className="ms-2" />
            </button>
          </div>

          {/* Right content - Enhanced visual */}
          <div className="col-lg-6">
            <div className="position-relative">
              <div className="position-relative" style={{ zIndex: 10 }}>
                {/* Main image */}
                <div
                  className="bg-white p-4 rounded-4 shadow-lg"
                  style={{
                    transform: 'rotate(3deg)',
                    transition: 'transform 0.5s',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                    alt="Our Team"
                    className="w-100 rounded-3"
                    style={{ height: '320px', objectFit: 'cover' }}
                  />
                </div>

                {/* Floating cards */}
                <div
                  className="position-absolute bg-white p-4 rounded-3 shadow-xl"
                  style={{
                    top: '-24px',
                    right: '-24px',
                    transition: 'transform 0.3s',
                  }}
                >
                  <div className="d-flex align-items-center">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
                      <Award size={32} className="text-primary" />
                    </div>
                    <div>
                      <div className="h4 fw-bold text-dark mb-0">98%</div>
                      <div className="small text-muted">Success Rate</div>
                    </div>
                  </div>
                </div>

                <div
                  className="position-absolute bg-white p-4 rounded-3 shadow-xl"
                  style={{
                    bottom: '-24px',
                    left: '-24px',
                    transition: 'transform 0.3s',
                  }}
                >
                  <div className="d-flex align-items-center">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">
                      <Coffee size={32} className="text-primary" />
                    </div>
                    <div>
                      <div className="h4 fw-bold text-dark mb-0">24/7</div>
                      <div className="small text-muted">Support</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Background decoration */}
              <div
                className="position-absolute w-100 h-100 bg-primary bg-opacity-10 rounded-4"
                style={{
                  transform: 'rotate(-6deg) scale(1.05)',
                  top: 0,
                  left: 0,
                  zIndex: -1,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
