import React from 'react';
import { Users, Share2 } from 'lucide-react';
import image from "../Images/faizan.jpg";
import image1 from "../Images/image.png";
import image2 from "../Images/asad2-removebg-preview (1).png";

// Team Data
const team = [
  {
    name: 'Faizan Ali',
    position: 'Founder & CEO',
    bio: 'Expert in building AI web apps and MERN projects.',
    image: image,
  },
  {
    name: 'Abdullah Rizwan',
    position: 'Co-Founder & CTO',
    bio: 'Passionate graphic designer crafting clean and modern visuals.',
    image: image1,
  },
  {
    name: 'Asad Ullah',
    position: 'Co-Founder',
    bio: 'MERN expert | Digital store scaling & conversion optimization',
    image: image2,
  },
];

const TeamSection = () => {
  return (
    <section 
      className="py-5 position-relative" 
      style={{ paddingTop: '6rem', paddingBottom: '6rem', backgroundColor: '#f8f9fa' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-5">
      <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 rounded-pill px-4 py-2 mb-4 mt-5">
  <Users size={20} className="text-primary me-2" />
  <span className="text-primary fw-semibold">Our Team</span>
</div>

          <h2 className="display-5 fw-bold text-dark mb-4">
            Meet the <span className="text-primary">Professionals</span>
          </h2>
          <p className="fs-5 text-muted mx-auto" style={{ maxWidth: '720px' }}>
            We are a team of builders, creators, and innovators — driven to bring ideas to life with modern tech.
          </p>
        </div>

        {/* Team Grid */}
        <div className="row justify-content-center g-4">
          {team.map((member, index) => (
            <div key={index} className="col-xl-3 col-lg-4 col-md-6 d-flex">
              <div 
                className="card border-0 shadow-lg w-100 overflow-hidden rounded-4 h-100"
                style={{ 
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                }}
              >
                {/* Image */}
                <div className="position-relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-100"
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  {/* Share Button */}
                  <div className="position-absolute top-0 end-0 m-3">
                    <button 
                      className="btn rounded-circle shadow-sm border-0"
                      style={{
                        backgroundColor: '#17a2b8',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Share2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="text-white px-4 py-4" style={{ backgroundColor: '#1e293b' }}>
                  <h5 className="fw-bold mb-1">{member.name}</h5>
                  <p className="mb-2 opacity-75" style={{ fontSize: '0.9rem' }}>{member.position}</p>
                  <p className="small opacity-75 mb-3 lh-base">{member.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
