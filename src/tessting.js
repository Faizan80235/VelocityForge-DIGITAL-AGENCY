import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Code,
  Palette,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Mail,
  Phone,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  Award,
  Zap,
  Globe,
  Briefcase,
  Eye,
  Heart,
  Coffee,
  Rocket,
  Shield,
  CheckCircle,
  ExternalLink,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  MousePointer,
  Monitor,
  Layers,
  PenTool,
  BarChart3,
  Search,
  Calendar,
  Clock,
  DollarSign,
  ThumbsUp,
  MessageSquare,
  Send,
  Download,
  Filter,
} from "lucide-react";


const VelocityForgeWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentProject, setCurrentProject] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    service: "",
  });
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    satisfaction: 0,
    years: 0,
  });
  const [isCounterVisible, setIsCounterVisible] = useState(false);

  const heroRef = useRef(null);
  const particlesRef = useRef([]);

  // Enhanced services with more details and categories
  const services = [
    {
      icon: <Code size={40} />,
      title: "Web Design & Development",
      subtitle: "Full-Stack Solutions",
      description:
        "Custom websites and web applications built with cutting-edge technologies for optimal performance and exceptional user experience.",
      features: [
        "React/Next.js",
        "Node.js",
        "Database Integration",
        "API Development",
      ],
      color: "primary",
      delay: "0ms",
    },
    {
      icon: <Palette size={40} />,
      title: "Graphic Design",
      subtitle: "Visual Storytelling",
      description:
        "Compelling graphics and visual identities that capture your brand's essence and communicate your message effectively.",
      features: [
        "Logo Design",
        "Print Materials",
        "Digital Assets",
        "Brand Guidelines",
      ],
      color: "secondary",
      delay: "100ms",
    },
    {
      icon: <Smartphone size={40} />,
      title: "UI/UX Design",
      subtitle: "User-Centered Design",
      description:
        "Intuitive and engaging digital experiences designed with your users at the center of every decision.",
      features: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Usability Testing",
      ],
      color: "success",
      delay: "200ms",
    },
    {
      icon: <Target size={40} />,
      title: "Branding",
      subtitle: "Brand Identity",
      description:
        "Complete brand identity development from strategy and positioning to visual assets and brand guidelines.",
      features: [
        "Brand Strategy",
        "Identity Design",
        "Brand Guidelines",
        "Brand Positioning",
      ],
      color: "warning",
      delay: "300ms",
    },
    {
      icon: <TrendingUp size={40} />,
      title: "Digital Marketing",
      subtitle: "Growth Strategy",
      description:
        "Data-driven marketing strategies designed to amplify your online presence and drive measurable results.",
      features: ["SEO/SEM", "Social Media", "Content Marketing", "Analytics"],
      color: "info",
      delay: "400ms",
    },
    {
      icon: <Globe size={40} />,
      title: "E-Commerce Solutions",
      subtitle: "Online Retail",
      description:
        "Complete e-commerce platforms with payment integration, inventory management, and conversion optimization.",
      features: [
        "Shopify/WooCommerce",
        "Payment Gateway",
        "Inventory System",
        "Analytics",
      ],
      color: "dark",
      delay: "500ms",
    },
  ];

  // Enhanced portfolio with categories
  const portfolioCategories = [
    "All",
    "Web Development",
    "Branding",
    "UI/UX",
    "E-Commerce",
    "Mobile App",
  ];

  const portfolio = [
    {
      id: 1,
      title: "TechFlow E-Commerce Platform",
      category: "E-Commerce",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      description:
        "Complete e-commerce solution with advanced filtering, payment integration, and real-time inventory management.",
      technologies: ["React", "Node.js", "Stripe", "MongoDB"],
      client: "TechFlow Inc.",
      year: "2024",
      metrics: { conversion: "+45%", sales: "+120%", traffic: "+80%" },
    },
    {
      id: 2,
      title: "GreenSpace Brand Identity",
      category: "Branding",
      image:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
      description:
        "Comprehensive brand overhaul including logo design, brand guidelines, and marketing materials for eco-friendly startup.",
      technologies: ["Adobe CC", "Figma", "Brand Strategy"],
      client: "GreenSpace",
      year: "2024",
      metrics: { recognition: "+200%", engagement: "+150%", leads: "+90%" },
    },
    {
      id: 3,
      title: "FinanceTracker Mobile App",
      category: "Mobile App",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      description:
        "Intuitive mobile application for personal finance tracking with AI-powered insights and budget recommendations.",
      technologies: ["React Native", "AI/ML", "Cloud Storage"],
      client: "FinTech Solutions",
      year: "2024",
      metrics: { users: "50K+", rating: "4.8/5", retention: "85%" },
    },
    {
      id: 4,
      title: "DataViz Analytics Dashboard",
      category: "Web Development",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description:
        "Real-time analytics dashboard with interactive visualizations and automated reporting for enterprise clients.",
      technologies: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      client: "DataCorp",
      year: "2024",
      metrics: { efficiency: "+65%", decisions: "+40%", time: "-50%" },
    },
    {
      id: 5,
      title: "Artisan Crafts Marketplace",
      category: "UI/UX",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      description:
        "Beautiful marketplace connecting artisans with customers, featuring advanced search and personalized recommendations.",
      technologies: ["Figma", "User Research", "Prototyping"],
      client: "Artisan Network",
      year: "2023",
      metrics: { sales: "+180%", satisfaction: "96%", time: "-30%" },
    },
    {
      id: 6,
      title: "HealthTech Web Platform",
      category: "Web Development",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      description:
        "HIPAA-compliant healthcare platform for patient management and telemedicine consultations.",
      technologies: ["Next.js", "Security", "WebRTC", "Cloud"],
      client: "MedTech Solutions",
      year: "2023",
      metrics: { patients: "10K+", uptime: "99.9%", satisfaction: "94%" },
    },
  ];

  // Enhanced testimonials with more data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO",
      company: "TechStart Inc.",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b2e36999?w=150&h=150&fit=crop&crop=face",
      text: "VelocityForge Digital completely transformed our digital presence. Their attention to detail, creative solutions, and technical expertise exceeded all our expectations. The results speak for themselves - we've seen a 300% increase in online engagement.",
      rating: 5,
      project: "Complete Digital Transformation",
      result: "+300% engagement",
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Founder",
      company: "Green Solutions",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      text: "Working with VelocityForge was an absolute pleasure. They understood our vision immediately and delivered beyond what we thought was possible. Their expertise in both design and development made our project seamless from start to finish.",
      rating: 5,
      project: "E-commerce Platform",
      result: "+250% sales",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Marketing Director",
      company: "Artisan Crafts",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      text: "Professional, reliable, and incredibly talented. The team at VelocityForge brought our vision to life better than we ever imagined. The new brand identity they created has helped us stand out in a crowded market.",
      rating: 5,
      project: "Brand Identity & Website",
      result: "+180% brand recognition",
    },
    {
      id: 4,
      name: "David Park",
      position: "CTO",
      company: "DataFlow Systems",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      text: "The technical expertise and innovative solutions provided by VelocityForge helped us launch our product ahead of schedule. Their development team is top-notch and their project management is exceptional.",
      rating: 5,
      project: "Web Application Development",
      result: "+400% user adoption",
    },
  ];

  // Team members
  const team = [
    {
      name: "Alex Rivera",
      position: "Creative Director",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      bio: "15+ years in digital design and creative strategy",
      skills: ["Creative Strategy", "Brand Design", "Team Leadership"],
    },
    {
      name: "Maya Patel",
      position: "Lead Developer",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b2e36999?w=300&h=300&fit=crop&crop=face",
      bio: "Full-stack developer specializing in modern web technologies",
      skills: ["React", "Node.js", "Cloud Architecture"],
    },
    {
      name: "Jordan Kim",
      position: "UX Research Lead",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "User experience expert with psychology background",
      skills: ["User Research", "Prototyping", "Data Analysis"],
    },
    {
      name: "Sam Torres",
      position: "Digital Marketing Strategist",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Growth hacker with proven track record in digital marketing",
      skills: ["SEO/SEM", "Analytics", "Growth Strategy"],
    },
  ];

  // Stats data
  const stats = [
    {
      number: 250,
      label: "Projects Completed",
      suffix: "+",
      icon: <Briefcase size={32} />,
    },
    {
      number: 150,
      label: "Happy Clients",
      suffix: "+",
      icon: <Users size={32} />,
    },
    {
      number: 99,
      label: "Client Satisfaction",
      suffix: "%",
      icon: <ThumbsUp size={32} />,
    },
    {
      number: 5,
      label: "Years Experience",
      suffix: "+",
      icon: <Award size={32} />,
    },
  ];

  // Process steps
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

  // Pricing plans
  const pricingPlans = [
    {
      name: "Starter",
      price: "2,999",
      description: "Perfect for small businesses and startups",
      features: [
        "5-page responsive website",
        "Basic SEO optimization",
        "Contact form integration",
        "Social media integration",
        "3 months support",
      ],
      popular: false,
      color: "border-secondary",
    },
    {
      name: "Professional",
      price: "5,999",
      description: "Ideal for growing businesses",
      features: [
        "10-page responsive website",
        "Advanced SEO optimization",
        "E-commerce integration",
        "Analytics setup",
        "6 months support",
        "Brand identity package",
      ],
      popular: true,
      color: "border-primary",
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for large organizations",
      features: [
        "Unlimited pages",
        "Custom functionality",
        "API integrations",
        "Advanced analytics",
        "12 months support",
        "Dedicated project manager",
      ],
      popular: false,
      color: "border-secondary",
    },
  ];

  // Initialize particles
  useEffect(() => {
    const createParticles = () => {
      return Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      }));
    };

    particlesRef.current = createParticles();
    setIsLoaded(true);
  }, []);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      const sections = [
        "hero",
        "services",
        "portfolio",
        "about",
        "process",
        "team",
        "testimonials",
        "pricing",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + height
          ) {
            setActiveSection(section);
          }
        }
      });

      // Counter animation trigger
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect();
        if (
          rect.top < window.innerHeight &&
          rect.bottom > 0 &&
          !isCounterVisible
        ) {
          setIsCounterVisible(true);
          animateCounters();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isCounterVisible]);

  // Mouse tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Animate counters
  const animateCounters = () => {
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounters({
        projects: Math.floor(stats[0].number * progress),
        clients: Math.floor(stats[1].number * progress),
        satisfaction: Math.floor(stats[2].number * progress),
        years: Math.floor(stats[3].number * progress),
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  // Form handlers
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    alert("Thank you for your message! We'll get back to you within 24 hours.");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      message: "",
      service: "",
    });
  };

  // Navigation
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  // Filter portfolio
  const filteredPortfolio =
    activeFilter === "All"
      ? portfolio
      : portfolio.filter((item) => item.category === activeFilter);

  // Testimonial navigation
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="min-vh-100" style={{ overflowX: "hidden" }}>
      {/* Custom cursor effect */}
      <div
        className="position-fixed rounded-circle"
        style={{
          width: "24px",
          height: "24px",
          backgroundColor: "#007bff",
          opacity: 0.2,
          pointerEvents: "none",
          zIndex: 50,
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: "translate(-50%, -50%)",
          transition: "all 0.1s ease-out",
        }}
      />

      {/* Animated background particles */}
      <div
        className="position-fixed w-100 h-100"
        style={{ pointerEvents: "none", zIndex: 0, top: 0, left: 0 }}
      >
        {particlesRef.current.map((particle) => (
          <div
            key={particle.id}
            className="position-absolute bg-primary rounded-circle"
            style={{
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              transform: `translate(${scrollY * particle.speedX}px, ${
                scrollY * particle.speedY
              }px)`,
              animation: "pulse 2s infinite",
            }}
          />
        ))}
      </div>
     
      {/* Custom styles */}
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translateX(0) translateY(0) scale(1);
          }
          33% {
            transform: translateX(30px) translateY(-50px) scale(1.1);
          }
          66% {
            transform: translateX(-20px) translateY(20px) scale(0.9);
          }
        }

        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.8;
          }
        }

        .card:hover {
          transform: translateY(-8px) !important;
        }

        .form-control:focus,
        .form-select:focus {
          background-color: rgba(255, 255, 255, 0.15) !important;
          border-color: rgba(59, 130, 246, 0.5) !important;
          box-shadow: 0 0 0 0.2rem rgba(59, 130, 246, 0.25) !important;
          color: white !important;
        }

        .form-control::placeholder {
          color: rgba(255, 255, 255, 0.5) !important;
        }

        .btn:hover {
          transform: translateY(-2px);
        }

        .navbar-brand:hover .bg-gradient {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
};

export default VelocityForgeWebsite;
