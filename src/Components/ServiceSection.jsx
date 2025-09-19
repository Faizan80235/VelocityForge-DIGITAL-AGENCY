import React from 'react';
import {
  Zap,
  Smartphone,
  Layers,
  Database,
  Cloud,
  ShoppingCart,
  Megaphone,
  PenTool,
  Image,
  Video,
  Search,
  Twitter,
  ClipboardCheck,
  Users,
  Globe,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

// Updated services array with diverse icons and freelancing services
const services = [
  {
    title: 'Web Development',
    subtitle: 'Modern & Responsive',
    description: 'Build fast, responsive websites tailored to your business needs.',
    features: [
      'Custom design & UI/UX',
      'SEO-friendly structure',
      'Cross-browser compatibility',
    ],
    icon: <Zap size={24} />,
    color: 'primary',
    delay: '0s',
  },
  {
    title: 'App Development',
    subtitle: 'iOS & Android',
    description: 'Create seamless mobile experiences with native and cross-platform apps.',
    features: [
      'Native iOS & Android apps',
      'Cross-platform frameworks',
      'App Store deployment',
    ],
    icon: <Smartphone size={24} />,
    color: 'secondary',
    delay: '0.1s',
  },
  {
    title: 'Full Stack Development',
    subtitle: 'Frontend & Backend',
    description: 'Complete web application development with scalable backend services.',
    features: [
      'React, Vue, Angular',
      'Node.js, Django, Flask',
      'API development & integration',
    ],
    icon: <Layers size={24} />,
    color: 'success',
    delay: '0.2s',
  },
  {
    title: 'Backend Development (Python)',
    subtitle: 'Robust & Scalable',
    description: 'Build secure and scalable backend systems using Python frameworks.',
    features: [
      'Django & Flask expertise',
      'Database design & management',
      'RESTful API development',
    ],
    icon: <Database size={24} />,
    color: 'info',
    delay: '0.3s',
  },
  {
    title: 'Cloud Solutions',
    subtitle: 'Scalable & Secure',
    description: 'Deploy scalable cloud infrastructure with enhanced security features.',
    features: [
      'Cloud migration',
      'Serverless architecture',
      '24/7 monitoring',
    ],
    icon: <Cloud size={24} />,
    color: 'warning',
    delay: '0.4s',
  },
  {
    title: 'E-Commerce Development',
    subtitle: 'Online Store Solutions',
    description: 'Build powerful e-commerce platforms to grow your online business.',
    features: [
      'Custom storefront design',
      'Payment gateway integration',
      'Inventory & order management',
    ],
    icon: <ShoppingCart size={24} />,
    color: 'danger',
    delay: '0.5s',
  },
  {
    title: 'Digital Marketing',
    subtitle: 'Targeted & Effective',
    description: 'Drive leads and conversions with data-driven digital marketing strategies.',
    features: [
      'SEO & SEM',
      'Content marketing',
      'Social media campaigns',
    ],
    icon: <Image size={24} />,
    color: 'info',
    delay: '0.8s',
  },

  // Freelancing Services
  {
    title: 'Freelance Writing',
    subtitle: 'Content & Copywriting',
    description: 'Engaging blog posts, articles, and marketing copy to grow your brand.',
    features: [
      'SEO-optimized content',
      'Creative storytelling',
      'Technical writing',
    ],
    icon: <PenTool size={24} />,
    color: 'dark',
    delay: '0.7s',
  },
  {
    title: 'Graphic Design',
    subtitle: 'Visual Branding',
    description: 'Eye-catching graphics and branding materials to elevate your identity.',
    features: [
      'Logo & brand design',
      'Social media graphics',
      'Print & digital assets',
    ],
    icon: <Image size={24} />,
    color: 'info',
    delay: '0.8s',
  },
  {
    title: 'Video Editing',
    subtitle: 'Creative & Professional',
    description: 'High-quality video editing to make your content stand out.',
    features: [
      'Social media videos',
      'Promotional clips',
      'Tutorials & webinars',
    ],
    icon: <Video size={24} />,
    color: 'warning',
    delay: '0.9s',
  },
  {
    title: 'SEO Services',
    subtitle: 'Boost Your Search Rankings',
    description: 'Improve your organic traffic with expert SEO analysis and tactics.',
    features: [
      'Keyword research',
      'On-page optimization',
      'Backlink building',
    ],
    icon: <Search size={24} />,
    color: 'success',
    delay: '1s',
  },
  {
    title: 'Social Media Management',
    subtitle: 'Grow & Engage',
    description: 'Manage your social presence to build loyal followers and drive sales.',
    features: [
      'Content scheduling',
      'Audience engagement',
      'Analytics & reporting',
    ],
    icon: <Twitter size={24} />,
    color: 'primary',
    delay: '1.1s',
  },
  {
    title: 'Consulting & Strategy',
    subtitle: 'Expert Guidance',
    description: 'Professional advice to help you grow and scale your business effectively.',
    features: [
      'Business strategy',
      'Tech consulting',
      'Marketing plans',
    ],
    icon: <ClipboardCheck size={24} />,
    color: 'secondary',
    delay: '1.2s',
  },
  {
    title: 'Virtual Assistance',
    subtitle: 'Remote Support',
    description: 'Reliable virtual assistants to help with admin, scheduling, and customer support.',
    features: [
      'Email management',
      'Calendar scheduling',
      'Customer service',
    ],
    icon: <Users size={24} />,
    color: 'danger',
    delay: '1.3s',
  },
  {
    title: 'Translation Services',
    subtitle: 'Multilingual Expertise',
    description: 'Accurate translations to reach a global audience with your content.',
    features: [
      'Document translation',
      'Website localization',
      'Multilingual support',
    ],
       icon: <Users size={24} />,
    color: 'danger',
    delay: '1.3s',
  },
];

// Scroll helper function
const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="py-5 position-relative"
      style={{
        paddingTop: '8rem',
        paddingBottom: '8rem',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background decorations */}
      <div
        className="position-absolute w-100 h-100"
        style={{ top: 0, left: 0, opacity: 0.05 }}
      >
        <div
          className="position-absolute bg-primary rounded-circle"
          style={{
            top: '80px',
            left: '40px',
            width: '384px',
            height: '384px',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="position-absolute bg-secondary rounded-circle"
          style={{
            bottom: '80px',
            right: '40px',
            width: '384px',
            height: '384px',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="container position-relative" style={{ zIndex: 10 }}>
<div className="text-center mb-5" style={{ marginTop: '3rem' }}>
  <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 rounded-pill px-4 py-2 mb-4">
    <Zap size={20} className="text-primary me-2" />
    <span className="text-primary fw-semibold">Our Services</span>
  </div>
  <h2 className="display-2 fw-bold text-dark mb-4 lh-1">
    Digital Solutions That
    <span className="d-block text-primary">Drive Results</span>
  </h2>
  <p
    className="fs-5 text-muted mx-auto lh-base"
    style={{ maxWidth: '768px' }}
  >
    From concept to launch, we provide comprehensive digital services
    designed to accelerate your business growth and create meaningful
    connections with your audience.
  </p>
</div>


        <div className="row g-4 mb-5">
          {services.map((service, index) => (
            <div
              key={index}
              className="col-lg-4 col-md-6"
              style={{ animationDelay: service.delay }}
            >
              <div
                className="card h-100 border-0 shadow-lg rounded-4 p-4 position-relative"
                style={{
                  transition: 'all 0.5s',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  const bg = e.currentTarget.querySelector('.hover-bg');
                  if (bg) bg.style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  const bg = e.currentTarget.querySelector('.hover-bg');
                  if (bg) bg.style.opacity = 0;
                }}
              >
                {/* Gradient background on hover */}
                <div
                  className={`hover-bg position-absolute w-100 h-100 rounded-4 opacity-0 bg-${service.color} bg-opacity-10`}
                  style={{
                    top: 0,
                    left: 0,
                    transition: 'opacity 0.5s',
                    zIndex: 0,
                  }}
                />

                <div className="position-relative" style={{ zIndex: 10 }}>
                  <div
                    className={`d-inline-flex p-3 rounded-3 text-white mb-4 bg-${service.color}`}
                    style={{
                      transition: 'transform 0.3s',
                    }}
                  >
                    {service.icon}
                  </div>

                  <h3 className="h4 fw-bold text-dark mb-2">{service.title}</h3>
                  <p className={`text-${service.color} fw-semibold mb-3`}>
                    {service.subtitle}
                  </p>
                  <p className="text-muted mb-4 lh-base">{service.description}</p>

                  <div className="mb-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="d-flex align-items-center mb-2">
                        <CheckCircle size={20} className="text-success me-3" />
                        <span className="text-dark">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    className={`btn btn-link p-0 text-${service.color} fw-semibold text-decoration-none d-flex align-items-center`}
                    style={{
                      transition: 'all 0.3s',
                    }}
                  >
                    Learn More
                    <ArrowRight size={16} className="ms-2" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <button
            onClick={() => scrollToSection('contact')}
            className="btn btn-primary btn-lg rounded-pill fw-bold px-5 py-3 shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #007bff, #6f42c1)',
              border: 'none',
              transition: 'all 0.3s',
              fontSize: '18px',
            }}
          >
            Get Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
