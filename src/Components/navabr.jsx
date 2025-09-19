import { useState } from 'react';
import { Zap, Menu, X } from 'react-feather';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Process', path: '/process' },
    { name: 'Team', path: '/team' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  // Close mobile menu when navigating
  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-light fixed-top shadow"
      style={{
        backdropFilter: 'blur(16px)',
        backgroundColor: 'rgba(255,255,255,0.95)',
        transition: 'all 0.3s ease',
        height: '80px',
        zIndex: 1100,
      }}
    >
      <div className="container d-flex align-items-center justify-content-between">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center justify-content-center rounded-4"
            style={{
              background: 'linear-gradient(135deg, #007bff, #6f42c1)',
              width: 48,
              height: 48,
              boxShadow: '0 4px 8px rgba(111, 66, 193, 0.3)',
            }}
          >
            <Zap size={26} className="text-white" />
          </div>
          <div>
            <div
              className="fw-bold fs-4 text-primary lh-1"
              style={{ userSelect: 'none' }}
            >
              VelocityForge
            </div>
            <div className="small text-muted" style={{ letterSpacing: '1px' }}>
              DIGITAL AGENCY
            </div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="collapse navbar-collapse d-none d-lg-flex justify-content-end align-items-center">
          <div className="navbar-nav me-4">
            {navItems.map(({ name, path }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={name}
                  to={path}
                  className={`nav-link btn btn-link position-relative text-decoration-none border-0 mx-2 px-2 ${
                    isActive ? 'text-primary fw-semibold' : 'text-dark'
                  }`}
                  style={{
                    fontSize: '15px',
                    fontWeight: isActive ? '600' : '500',
                    transition: 'color 0.3s',
                  }}
                >
                  {name}
                  {isActive && (
                    <span
                      style={{
                        display: 'block',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#007bff',
                        position: 'absolute',
                        bottom: '4px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
          <Link
            to="/contact"
            className="btn btn-primary rounded-pill fw-semibold px-4 py-2 shadow"
            style={{
              background: 'linear-gradient(135deg, #007bff, #6f42c1)',
              border: 'none',
              transition: 'background 0.3s',
              fontSize: '15px',
            }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler border-0 d-lg-none"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className="position-absolute top-100 start-0 w-100 bg-white border-top shadow-lg d-lg-none"
            style={{ zIndex: 1050 }}
          >
            <div className="py-3">
              {navItems.map(({ name, path }) => (
                <Link
                  key={name}
                  to={path}
                  onClick={handleLinkClick}
                  className="btn btn-link w-100 text-start px-4 py-3 text-dark text-decoration-none border-0"
                  style={{ fontSize: '16px' }}
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
