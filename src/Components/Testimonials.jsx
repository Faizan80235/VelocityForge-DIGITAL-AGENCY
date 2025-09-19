import React, { useState } from 'react';
import {
  MessageSquare,
  Star,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const TestimonialsSection = () => {
  // Testimonials data inside the component file
  const testimonials = [
    {
      name: 'John Doe',
      position: 'Marketing Director',
      company: 'TechStart',
      rating: 5,
      text: 'Working with this team transformed our business!',
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      result: '150% ROI',
      project: 'E-commerce Overhaul',
    },
    {
      name: 'Jane Smith',
      position: 'Product Manager',
      company: 'GreenSolutions',
      rating: 4,
      text: 'Their expertise in cloud solutions really helped us scale.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      result: '200% Growth',
      project: 'Cloud Migration',
    },
    {
      name: 'Mike Johnson',
      position: 'CEO',
      company: 'DataFlow',
      rating: 5,
      text: 'A highly skilled team that delivered above expectations.',
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
      result: '300% Efficiency',
      project: 'Data Pipeline Automation',
    },
    // Add more testimonials here if needed
  ];

  const clientLogos = [
    'TechStart',
    'GreenSolutions',
    'DataFlow',
    'Artisan',
    'MedTech',
    'FinanceFlow',
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () =>
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);

  const prevTestimonial = () =>
    setCurrentTestimonial((prev) =>
      (prev - 1 + testimonials.length) % testimonials.length
    );

  const testimonial = testimonials[currentTestimonial];

  return (
    <section
      id="testimonials"
      className="py-5 bg-white position-relative"
      style={{
        paddingTop: '8rem',
        paddingBottom: '8rem',
        overflow: 'hidden',
      }}
    >
      <div className="container">
<div className="text-center mb-5" style={{ marginTop: '3rem' }}>
          <div className="d-inline-flex align-items-center bg-info bg-opacity-10 rounded-pill px-4 py-2 mb-4">
            <MessageSquare size={20} className="text-info me-2" />
            <span className="text-info fw-semibold">Testimonials</span>
          </div>
          <h2 className="display-2 fw-bold text-dark mb-4 lh-1">
            What Our <span className="d-block text-info">Clients Say</span>
          </h2>
          <p
            className="fs-5 text-muted mx-auto lh-base"
            style={{ maxWidth: '768px' }}
          >
            Don't just take our word for it. Here's what our clients have to say
            about their experience working with us.
          </p>
        </div>

        <div className="bg-light bg-opacity-50 p-5 rounded-4 shadow-lg mb-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-8">
              <div className="d-flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={24} className="text-warning" fill="currentColor" />
                ))}
              </div>

              <blockquote className="fs-4 text-dark mb-4 lh-base fst-italic">
                "{testimonial.text}"
              </blockquote>

              <div className="d-flex align-items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="rounded-circle me-4"
                  style={{ width: '64px', height: '64px', objectFit: 'cover' }}
                />
                <div>
                  <div className="fw-bold fs-5 text-dark">{testimonial.name}</div>
                  <div className="text-muted">
                    {testimonial.position}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 text-center">
              <div className="bg-white p-4 rounded-3 shadow">
                <div className="display-6 fw-bold text-info mb-2">
                  {testimonial.result}
                </div>
                <div className="text-muted mb-3">Results Achieved</div>
                <div className="fs-6 text-dark fw-semibold">{testimonial.project}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-center align-items-center gap-4">
          <button
            onClick={prevTestimonial}
            className="btn btn-light rounded-circle p-3 shadow-lg"
            style={{ transition: 'all 0.3s' }}
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="d-flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`btn rounded-pill ${
                  currentTestimonial === index ? 'btn-info' : 'btn-outline-secondary'
                }`}
                style={{
                  width: currentTestimonial === index ? '32px' : '12px',
                  height: '12px',
                  minWidth: 'unset',
                  transition: 'all 0.3s',
                }}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="btn btn-light rounded-circle p-3 shadow-lg"
            style={{ transition: 'all 0.3s' }}
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-center text-muted mb-5 fs-6">
            Trusted by leading brands worldwide
          </p>
          <div className="row g-4 align-items-center opacity-50">
            {clientLogos.map((company, index) => (
              <div
                key={index}
                className="col-lg-2 col-md-4 col-6 text-center"
              >
                <div
                  className="bg-light rounded-3 p-4 d-flex align-items-center justify-content-center"
                  style={{ height: '64px' }}
                >
                  <span className="fw-bold text-muted">{company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
