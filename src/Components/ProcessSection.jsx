import React from "react";
import { Search, Target, PenTool, Code, Rocket, Shield } from "lucide-react";

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We dive deep into understanding your business, goals, and target audience to create a strategic foundation.",
    icon: <Search size={48} />,
    color: "text-primary",
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "Based on our research, we develop a comprehensive strategy that aligns with your business objectives.",
    icon: <Target size={48} />,
    color: "text-secondary",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Our creative team brings your vision to life with stunning designs that engage and convert users.",
    icon: <PenTool size={48} />,
    color: "text-success",
  },
  {
    step: "04",
    title: "Development",
    description:
      "We build your project using the latest technologies, ensuring performance, security, and scalability.",
    icon: <Code size={48} />,
    color: "text-warning",
  },
  {
    step: "05",
    title: "Launch",
    description:
      "After thorough testing and quality assurance, we launch your project and monitor its performance.",
    icon: <Rocket size={48} />,
    color: "text-danger",
  },
  {
    step: "06",
    title: "Support",
    description:
      "We provide ongoing support, maintenance, and optimization to ensure continued success.",
    icon: <Shield size={48} />,
    color: "text-info",
  },
];

const ProcessSection = () => {
  return (
    <section
      id="process"
      className="py-5 bg-light position-relative"
      style={{ paddingTop: "8rem", paddingBottom: "8rem" }}
    >
      <div className="container">
<div className="text-center mb-5" style={{ marginTop: '3rem' }}>
          <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 rounded-pill px-4 py-2 mb-4">
            <Search size={20} className="text-primary me-2" />
            <span className="text-primary fw-semibold">Our Process</span>
          </div>
          <h2 className="display-2 fw-bold text-dark mb-4 lh-1">
            How We
            <span className="d-block text-primary">Make Magic</span>
          </h2>
          <p
            className="fs-5 text-muted mx-auto lh-base"
            style={{ maxWidth: "768px" }}
          >
            Our proven 6-step process ensures every project is delivered on time,
            on budget, and exceeds expectations.
          </p>
        </div>

        <div className="row g-4">
          {process.map(({ step, title, description, icon, color }) => (
            <div key={step} className="col-lg-4 col-md-6">
              <div
                className="card border-0 shadow-lg rounded-4 p-4 h-100 position-relative"
                style={{ transition: "all 0.5s" }}
              >
                {/* Step number */}
                <div
                  className="position-absolute bg-primary text-white d-flex align-items-center justify-content-center fw-bold rounded-circle"
                  style={{
                    width: "48px",
                    height: "48px",
                    top: "-20px",
                    left: "32px",
                    fontSize: "20px",
                  }}
                >
                  {step}
                </div>

                {/* Icon */}
                <div className={`${color} mb-4 mt-3`} style={{ transition: "transform 0.3s" }}>
                  {icon}
                </div>

                <h3 className="h4 fw-bold text-dark mb-3">{title}</h3>
                <p className="text-muted lh-base">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
