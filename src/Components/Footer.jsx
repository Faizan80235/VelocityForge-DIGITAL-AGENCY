import { Zap, Twitter, Linkedin, Instagram, Github } from 'lucide-react';

export default function FooterLight() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="py-5 bg-light text-dark"
      style={{ maxWidth: '100%', overflowX: 'hidden' }}
    >
      <div className="container">
        <div className="row g-5" style={{ maxWidth: '100%', overflowX: 'hidden' }}>
          <div className="col-lg-4">
            <div className="d-flex align-items-center mb-4">
              <div
                className="d-flex align-items-center me-3 p-3 rounded-4"
                style={{ background: 'linear-gradient(135deg, #007bff, #6f42c1)' }}
              >
                <Zap size={24} className="text-white" />
              </div>
              <div>
                <div className="fw-bold fs-4 text-primary">VelocityForge</div>
                <div className="small text-muted">DIGITAL AGENCY</div>
              </div>
            </div>
            <p className="text-muted mb-4 lh-base">
              Forging digital velocity for businesses worldwide. We create extraordinary digital experiences that drive real results.
            </p>
            <div className="d-flex gap-3">
              <button className="btn btn-outline-primary btn-sm rounded-circle p-2">
                <Twitter size={16} />
              </button>
              <button className="btn btn-outline-primary btn-sm rounded-circle p-2">
                <Linkedin size={16} />
              </button>
              <button className="btn btn-outline-primary btn-sm rounded-circle p-2">
                <Instagram size={16} />
              </button>
              <button className="btn btn-outline-primary btn-sm rounded-circle p-2">
                <Github size={16} />
              </button>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Services</h5>
            <div className="d-flex flex-column gap-2">
              <button className="btn btn-link text-muted text-start p-0 text-decoration-none">Web Development</button>
              <button className="btn btn-link text-muted text-start p-0 text-decoration-none">UI/UX Design</button>
              <button className="btn btn-link text-muted text-start p-0 text-decoration-none">Branding</button>
              <button className="btn btn-link text-muted text-start p-0 text-decoration-none">Digital Marketing</button>
              <button className="btn btn-link text-muted text-start p-0 text-decoration-none">E-Commerce</button>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Company</h5>
            <div className="d-flex flex-column gap-2">
              <button onClick={() => scrollToSection('about')} className="btn btn-link text-muted text-start p-0 text-decoration-none">About</button>
              <button onClick={() => scrollToSection('team')} className="btn btn-link text-muted text-start p-0 text-decoration-none">Team</button>
              <button onClick={() => scrollToSection('portfolio')} className="btn btn-link text-muted text-start p-0 text-decoration-none">Portfolio</button>
              <button onClick={() => scrollToSection('contact')} className="btn btn-link text-muted text-start p-0 text-decoration-none">Contact</button>
              <button className="btn btn-link text-muted text-start p-0 text-decoration-none">Careers</button>
            </div>
          </div>

          <div className="col-lg-4">
            <h5 className="fw-bold mb-4">Newsletter</h5>
            <p className="text-muted mb-4">
              Subscribe to our newsletter for the latest updates and insights.
            </p>
            <div className="d-flex gap-2">
              <input
                type="email"
                className="form-control bg-white border border-secondary text-dark rounded-3"
                placeholder="Enter your email"
                style={{ backdropFilter: 'blur(5px)' }}
              />
              <button className="btn btn-primary rounded-3 px-4">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-5" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0">
              © 2024 VelocityForge Digital. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="d-flex flex-wrap gap-4 justify-content-md-end">
              <button className="btn btn-link text-muted p-0 text-decoration-none">Privacy Policy</button>
              <button className="btn btn-link text-muted p-0 text-decoration-none">Terms of Service</button>
              <button className="btn btn-link text-muted p-0 text-decoration-none">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
