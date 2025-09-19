import React from 'react';
import { DollarSign, CheckCircle } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Basic',
    price: 499,
    description: 'Essential features to get started',
    features: [
      '5 projects included',
      'Basic support',
      'Access to all templates',
    ],
    color: 'border-primary',
    popular: false,
  },
  {
    name: 'Pro',
    price: 999,
    description: 'Advanced features for growing teams',
    features: [
      '15 projects included',
      'Priority support',
      'Custom integrations',
    ],
    color: 'border-primary',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored solutions for large organizations',
    features: [
      'Unlimited projects',
      'Dedicated account manager',
      '24/7 premium support',
    ],
    color: 'border-primary',
    popular: false,
  },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const PricingSection = () => {
  return (
    <section
      id="pricing"
      className="py-5 position-relative"
      style={{
        paddingTop: '8rem',
        paddingBottom: '8rem',
        background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
        color: '#343a40',
      }}
    >
      <div className="container">
<div className="text-center mb-5" style={{ marginTop: '3rem' }}>
          <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 rounded-pill px-4 py-2 mb-4">
            <DollarSign size={20} className="text-primary me-2" />
            <span className="text-primary fw-semibold">Pricing</span>
          </div>
          <h2 className="display-2 fw-bold text-dark mb-4 lh-1">
            Transparent
            <span className="d-block text-primary">Pricing Plans</span>
          </h2>
          <p
            className="fs-5 text-muted mx-auto lh-base"
            style={{ maxWidth: '768px' }}
          >
            Choose the perfect plan for your business needs. All plans include
            our signature quality and support.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {pricingPlans.map((plan, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div
                className={`card border-3 ${plan.color} shadow-sm rounded-4 p-4 h-100 position-relative ${
                  plan.popular ? 'border-primary' : ''
                }`}
                style={{
                  transition: 'all 0.4s ease',
                  transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: plan.popular
                    ? '0 10px 20px rgba(0, 123, 255, 0.25)'
                    : '0 4px 8px rgba(0, 0, 0, 0.05)',
                }}
              >
                {plan.popular && (
                  <div
                    className="position-absolute bg-primary text-white px-4 py-2 rounded-pill fw-bold"
                    style={{
                      top: '-16px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: '14px',
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-4">
                  <h3 className="h4 fw-bold text-dark mb-3">{plan.name}</h3>
                  <div className="mb-3">
                    <span className="display-5 fw-bold text-primary">
                      {plan.price === 'Custom' ? plan.price : `$${plan.price}`}
                    </span>
                    {plan.price !== 'Custom' && (
                      <span className="text-muted fs-6">/project</span>
                    )}
                  </div>
                  <p className="text-muted mb-4">{plan.description}</p>
                </div>

                <div className="mb-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="d-flex align-items-center mb-3">
                      <CheckCircle size={20} className="text-success me-3" />
                      <span className="text-dark">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => scrollToSection('contact')}
                  className={`btn w-100 rounded-pill fw-bold py-3 ${
                    plan.popular ? 'btn-primary text-white' : 'btn-outline-primary'
                  }`}
                  style={{
                    transition: 'all 0.3s',
                    marginTop: 'auto',
                    fontSize: '1rem',
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 text-muted">
          <p className="mb-4">
            All plans include free consultation and 30-day revision period
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            <div className="d-flex align-items-center">
              <CheckCircle size={20} className="text-success me-2" />
              <span>No hidden fees</span>
            </div>
            <div className="d-flex align-items-center">
              <CheckCircle size={20} className="text-success me-2" />
              <span>Money-back guarantee</span>
            </div>
            <div className="d-flex align-items-center">
              <CheckCircle size={20} className="text-success me-2" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
