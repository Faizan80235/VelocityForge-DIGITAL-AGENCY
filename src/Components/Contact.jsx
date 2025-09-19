import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Github, Clock, User } from 'lucide-react';

const ContactSectionLight = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your submit logic here
    alert('Message sent!');
  };

  return (
    <section
      id="contact"
      className="py-5 position-relative"
      style={{
        paddingTop: '8rem',
        paddingBottom: '8rem',
        background: 'linear-gradient(135deg, #f9fafb 0%, #ffffff 100%)',
        color: '#212529',
        overflow: 'hidden',
      }}
    >
      {/* Background effects */}
      <div className="position-absolute w-100 h-100" style={{ top: 0, left: 0, opacity: 0.1 }}>
        <div
          className="position-absolute bg-primary rounded-circle"
          style={{
            top: '10%',
            left: '10%',
            width: '200px',
            height: '200px',
            filter: 'blur(60px)',
            animation: 'pulse 3s infinite',
          }}
        />
        <div
          className="position-absolute bg-primary rounded-circle"
          style={{
            bottom: '20%',
            right: '15%',
            width: '150px',
            height: '150px',
            filter: 'blur(60px)',
            animation: 'pulse 3s infinite',
            animationDelay: '1s',
          }}
        />
      </div>

      <div className="container position-relative" style={{ zIndex: 10 }}>
        <div className="text-center mb-5">
        <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 rounded-pill px-4 py-2 mb-4 mt-5">
  <User size={20} className="text-primary me-2" />
  <span className="text-primary fw-semibold">Contact Us</span>
</div>

          <h2 className="display-2 fw-bold mb-4 lh-1">
            Ready to Start
            <span className="d-block text-primary">Your Project?</span>
          </h2>
          <p className="fs-5 text-secondary mx-auto lh-base" style={{ maxWidth: '768px' }}>
            Let's discuss your vision and create something extraordinary together. We're here to help bring your ideas to life.
          </p>
        </div>

        <div className="row g-5 align-items-start">
          {/* Contact Form */}
          <div className="col-lg-8">
            <form
              className="bg-white p-5 rounded-4 border border-gray-200"
              onSubmit={handleSubmit}
            >
              <h3 className="h4 fw-bold mb-4 text-dark">Send us a message</h3>

              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label text-secondary">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="form-control bg-light border border-secondary text-dark rounded-3 py-3"
                    placeholder="John"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-secondary">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="form-control bg-light border border-secondary text-dark rounded-3 py-3"
                    placeholder="Doe"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label text-secondary">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control bg-light border border-secondary text-dark rounded-3 py-3"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label text-secondary">Service Interested In</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="form-select bg-light border border-secondary text-dark rounded-3 py-3"
                  >
                    <option value="">Select a service</option>
                    <option value="web-development">Web Development</option>
                    <option value="branding">Branding</option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="e-commerce">E-Commerce</option>
                    <option value="consultation">Consultation</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label text-secondary">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-control bg-light border border-secondary text-dark rounded-3 py-3"
                    rows="5"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill fw-bold px-5 py-3 d-flex align-items-center shadow-sm"
                    style={{
                      transition: 'all 0.3s',
                    }}
                  >
                    Send Message
                    <Send size={20} className="ms-2" />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="mb-5">
              <h3 className="h4 fw-bold mb-4 text-dark">Get in touch</h3>
              <p className="text-secondary mb-4 lh-base">
                Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>

              <div className="mb-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary p-3 rounded-3 me-4">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="fw-semibold text-dark">Email</div>
                    <div className="text-secondary">hello@velocityforge.com</div>
                  </div>
                </div>

                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary p-3 rounded-3 me-4">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="fw-semibold text-dark">Phone</div>
                    <div className="text-secondary">+1 (555) 123-4567</div>
                  </div>
                </div>

                <div className="d-flex align-items-center mb-4">
                  <div className="bg-primary p-3 rounded-3 me-4">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="fw-semibold text-dark">Location</div>
                    <div className="text-secondary">New York, NY</div>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="mb-5">
                <h4 className="h6 fw-bold mb-3 text-dark">Follow us</h4>
                <div className="d-flex gap-3">
                  <button className="btn btn-outline-primary btn-sm rounded-circle p-3">
                    <Twitter size={20} />
                  </button>
                  <button className="btn btn-outline-primary btn-sm rounded-circle p-3">
                    <Linkedin size={20} />
                  </button>
                  <button className="btn btn-outline-primary btn-sm rounded-circle p-3">
                    <Instagram size={20} />
                  </button>
                  <button className="btn btn-outline-primary btn-sm rounded-circle p-3">
                    <Github size={20} />
                  </button>
                </div>
              </div>

              {/* Response time */}
              <div className="bg-primary bg-opacity-10 p-4 rounded-3 border border-primary border-opacity-30">
                <div className="d-flex align-items-center mb-2">
                  <Clock size={20} className="text-primary me-2" />
                  <span className="fw-semibold text-primary">Quick Response</span>
                </div>
                <p className="text-secondary mb-0 small">
                  We typically respond within 24 hours on business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSectionLight;
