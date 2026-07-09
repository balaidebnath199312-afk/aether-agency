"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowDown,
  Layers,
  Compass,
  Code,
  Cpu,
  Award,
  Phone,
  Mail,
  MapPin,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle2,
  Sparkles,
  Menu,
  X,
  Activity,
  Globe,
  Figma
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Register GSAP ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Types
interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
  gradient: string;
}

interface StatItem {
  value: string;
  label: string;
  description: string;
}

// ----------------------------------------------------------------------
// MAGNETIC COMPONENT FOR BUTTONS (AWWWARDS-STYLE INTERACTION)
// ----------------------------------------------------------------------
interface MagneticProps {
  children: React.ReactElement;
  range?: number;
}

const Magnetic: React.FC<MagneticProps> = ({ children, range = 35 }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      const distance = Math.sqrt(x * x + y * y);
      if (distance < rect.width * 1.5) {
        gsap.to(el, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: "power2.out",
        });
      } else {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    };

    window.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <div ref={ref} className="inline-block">{children}</div>;
};

// ----------------------------------------------------------------------
// CANVA BASED PARTICLES (NEURAL CELESTIAL BACKGROUND)
// ----------------------------------------------------------------------
const ParticlesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
    }> = [];

    const colors = ["#6C63FF", "#00D4FF", "#FF4ECD"];

    // Initialize particles
    const count = Math.min(65, Math.floor((width * height) / 22000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw and connect particles
      particles.forEach((p, idx) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse attraction/repulsion
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          p.x -= (dx / dist) * 0.2;
          p.y -= (dy / dist) * 0.2;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        // Connect with close neighbors
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distanceX = p.x - p2.x;
          const distanceY = p.y - p2.y;
          const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${0.08 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 opacity-45" />;
};

// ----------------------------------------------------------------------
// INFINITE CLIENT LOGO MARQUEE (ESTABLISHES DESIGN AUTHORITY)
// ----------------------------------------------------------------------
const ClientMarquee: React.FC = () => {
  const partners = [
    "AURA CREATIVE", "AWARDS SOTD", "COCA COLA LABS", "BMW DIGITAL", "GOOGLE INSIGHTS", "NETFLIX MOVIE", "STRIPE INTERACTIVE", "FWA CRAFT"
  ];
  return (
    <div className="relative py-12 bg-white/[0.01] border-y border-white/5 overflow-hidden w-full z-10">
      <div className="flex select-none overflow-hidden gap-12 w-full">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ ease: "linear", duration: 24, repeat: Infinity }}
          className="flex shrink-0 items-center justify-around gap-16 min-w-full"
        >
          {partners.map((partner, i) => (
            <span key={i} className="font-space text-sm md:text-lg font-bold tracking-widest text-[#A8B2D1]/25 hover:text-white/80 transition-colors uppercase">
              ✦ {partner}
            </span>
          ))}
        </motion.div>
        <motion.div 
          aria-hidden
          animate={{ x: [0, -1000] }}
          transition={{ ease: "linear", duration: 24, repeat: Infinity }}
          className="flex shrink-0 items-center justify-around gap-16 min-w-full"
        >
          {partners.map((partner, i) => (
            <span key={`dup-${i}`} className="font-space text-sm md:text-lg font-bold tracking-widest text-[#A8B2D1]/25 hover:text-white/80 transition-colors uppercase">
              ✦ {partner}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// MAIN HOME PAGE EXPORT WITH GSAP + LENIS + SHADED FROST GLASS THEME
// ----------------------------------------------------------------------
export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Navigation & Scroll State
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Custom Cursor/Glow Coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Web Design",
    budget: "$25k - $50k",
    message: ""
  });

  // Refs for scroll target elements
  const homeRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // GSAP animation targets
  const servicesGridRef = useRef<HTMLDivElement>(null);
  const contactLeftRef = useRef<HTMLDivElement>(null);
  const contactRightRef = useRef<HTMLDivElement>(null);
  const statsRowRef = useRef<HTMLDivElement>(null);

  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  // Custom Lenis Smooth Scroll & GSAP Integration
  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    // Sync scroll event with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Coordinate GSAP ticker with Lenis raf
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
    };
  }, []);

  // GSAP ScrollTrigger Section Reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Content staggered Reveal (blur-up reveal)
      gsap.fromTo(
        ".hero-reveal",
        { opacity: 0, y: 50, filter: "blur(12px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.15
        }
      );

      // 2. Parallax Scroll effect on Hero floating cards
      gsap.to(".floating-card-1", {
        y: -70,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(".floating-card-2", {
        y: 45,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(".floating-card-3", {
        y: -35,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(".hero-orb", {
        scale: 1.1,
        y: -25,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      // 3. Staggered Services Cards reveal
      if (servicesGridRef.current) {
        gsap.fromTo(
          ".service-card-trigger",
          { opacity: 0, y: 60, filter: "blur(4px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: servicesGridRef.current,
              start: "top 80%"
            }
          }
        );
      }

      // 4. Stats Counters staggered reveal
      if (statsRowRef.current) {
        gsap.fromTo(
          ".stats-reveal",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statsRowRef.current,
              start: "top 90%"
            }
          }
        );
      }

      // 5. Split Contact section reveal
      if (contactLeftRef.current && contactRightRef.current) {
        gsap.fromTo(
          contactLeftRef.current,
          { opacity: 0, x: -45, filter: "blur(5px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#contact",
              start: "top 75%"
            }
          }
        );

        gsap.fromTo(
          contactRightRef.current,
          { opacity: 0, x: 45, filter: "blur(5px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#contact",
              start: "top 75%"
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // GSAP Smooth lerp custom follow cursor with Event Delegation
  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    if (!cursor || !dot) return;

    const onMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Circle follow (with slight delay lag)
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power2.out"
      });

      // Pointer dot follow (super tight lag)
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
        ease: "power1.out"
      });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.tagName === "INPUT" || 
        target.tagName === "TEXTAREA" || 
        target.tagName === "SELECT" || 
        target.closest("button") || 
        target.closest("a")
      ) {
        setCursorHovered(true);
      } else {
        setCursorHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  // Track active navigation section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        { id: "home", ref: homeRef },
        { id: "services", ref: servicesRef },
        { id: "contact", ref: contactRef }
      ];

      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        if (section.ref.current) {
          const top = section.ref.current.offsetTop;
          const height = section.ref.current.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom Smooth Scroll link helper
  const scrollTo = (sectionId: string) => {
    setMobileMenuOpen(false);
    let targetRef: React.RefObject<HTMLElement | null>;
    
    if (sectionId === "home") targetRef = homeRef;
    else if (sectionId === "services") targetRef = servicesRef;
    else targetRef = contactRef;

    if (targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: "smooth" });
      
      // Auto focus contact form name if contact selected
      if (sectionId === "contact") {
        setTimeout(() => {
          nameInputRef.current?.focus();
        }, 800);
      }
    }
  };

  // Form handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "We'd love to know your name.";
    if (!formData.email.trim()) {
      errors.email = "Please provide an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "That email address looks a bit unusual.";
    }
    if (!formData.message.trim()) errors.message = "Tell us a little bit about your vision.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1400);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      company: "",
      projectType: "Web Design",
      budget: "$25k - $50k",
      message: ""
    });
    setFormSubmitted(false);
  };

  // Services Dataset
  const services: ServiceCard[] = [
    {
      icon: <Layers className="w-6 h-6 text-[#6C63FF]" />,
      title: "Web Design",
      description: "Crafting visually dramatic, custom UI layouts backed by seamless transitions, luxurious typography, and rich identity integration.",
      tag: "Interactive Design",
      gradient: "from-[#6C63FF] to-[#00D4FF]"
    },
    {
      icon: <Figma className="w-6 h-6 text-[#00D4FF]" />,
      title: "UI/UX Design",
      description: "Engineering fluid user paths and digital layouts optimized for extreme visual quality, physical feedback, and Conversion Rate Optimization.",
      tag: "Product Architecture",
      gradient: "from-[#00D4FF] to-[#FF4ECD]"
    },
    {
      icon: <Compass className="w-6 h-6 text-[#FF4ECD]" />,
      title: "Brand Identity",
      description: "Developing luxurious, high-end design assets, precise typography specs, brand guidelines, and unique conceptual positioning.",
      tag: "Brand Core",
      gradient: "from-[#FF4ECD] to-[#6C63FF]"
    },
    {
      icon: <Code className="w-6 h-6 text-[#6C63FF]" />,
      title: "Web Development",
      description: "Building bleeding-edge, high-speed custom interfaces powered by React, Next.js, and complex animation micro-architectures.",
      tag: "Full-Stack Craft",
      gradient: "from-[#6C63FF] to-[#FF4ECD]"
    },
    {
      icon: <Cpu className="w-6 h-6 text-[#00D4FF]" />,
      title: "Motion Design",
      description: "Composing buttery smooth interactive animation loops, custom loader sequences, and scroll-triggered physics.",
      tag: "Cinematic Motion",
      gradient: "from-[#00D4FF] to-[#6C63FF]"
    },
    {
      icon: <Activity className="w-6 h-6 text-[#FF4ECD]" />,
      title: "Digital Strategy",
      description: "Aligning digital presence, narrative-driven SEO schemas, organic market targeting, and scalable technical growth modeling.",
      tag: "Creative Strategy",
      gradient: "from-[#FF4ECD] to-[#00D4FF]"
    }
  ];

  // Stats Dataset
  const stats: StatItem[] = [
    { value: "250+", label: "Projects Delivered", description: "World-class digital releases" },
    { value: "98%", label: "Client Satisfaction", description: "Flawless ongoing partnerships" },
    { value: "12+", label: "Industry Awards", description: "Accolades for design precision" }
  ];

  if (!mounted) {
    return (
      <div className="relative min-h-screen bg-[#050816] text-white flex flex-col items-center justify-center overflow-hidden">
        {/* Ambient background glows so there's no solid black flash */}
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#6C63FF] rounded-full blur-[120px] opacity-10" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#FF4ECD] rounded-full blur-[150px] opacity-10" />
        
        {/* Minimalist loader */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 font-space text-4xl font-bold tracking-widest text-white animate-pulse">
            <span>AETHER</span>
            <div className="w-2.5 h-2.5 rounded-full bg-[#00D4FF] shadow-[0_0_15px_#00D4FF]" />
          </div>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen selection:bg-[#6C63FF]/30 text-white overflow-x-hidden">
      
      {/* ---------------------------------------------------------------------- */}
      {/* EXQUISITE INTERACTIVE CURSOR */}
      {/* ---------------------------------------------------------------------- */}
      <div 
        ref={cursorRef}
        className={`hidden lg:block fixed w-8 h-8 rounded-full border border-white/20 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] transition-transform duration-300 ${
          cursorHovered ? "scale-[1.75] bg-white/5 border-[#00D4FF]/80" : "scale-100"
        }`}
      />
      <div 
        ref={cursorDotRef}
        className={`hidden lg:block fixed w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[10000] shadow-[0_0_10px_rgba(0,212,255,0.8)] transition-transform duration-300 ${
          cursorHovered ? "scale-50 opacity-40" : "scale-100"
        }`}
      />

      {/* Background celestial mesh particle field */}
      <ParticlesBackground />

      {/* Decorative colored glow lights */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#6C63FF] rounded-full blur-[120px] opacity-15" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#FF4ECD] rounded-full blur-[150px] opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00D4FF] rounded-full blur-[180px] opacity-10" />
      </div>

      {/* FLOATING GLASS NAVIGATION BAR */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 sm:px-6 md:px-12 py-4 ${
          scrolled ? "top-2" : "top-0"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div 
            className={`w-full flex items-center justify-between transition-all duration-300 rounded-2xl ${
              scrolled 
                ? "bg-slate-950/40 backdrop-blur-xl border border-white/10 px-6 py-3 shadow-2xl" 
                : "bg-transparent px-2 py-4"
            }`}
          >
            {/* Logo */}
            <button 
              onClick={() => scrollTo("home")}
              className="group flex items-center gap-2 font-space text-2xl font-bold tracking-tight text-white cursor-pointer"
            >
              <span className="relative overflow-hidden inline-block">
                <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-accent-secondary group-hover:to-highlight transition-all duration-500">
                  AETHER
                </span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </span>
              <div className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]" />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-2.5 rounded-full">
              {[
                { id: "home", label: "Home" },
                { id: "services", label: "Services" },
                { id: "contact", label: "Contact" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="relative py-1 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer text-[#A8B2D1] hover:text-[#00D4FF]"
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* CTA Start Project Button */}
            <div className="hidden md:flex items-center">
              <Magnetic>
                <button
                  onClick={() => scrollTo("contact")}
                  className="relative overflow-hidden px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase border border-[#6C63FF]/30 bg-white/5 hover:border-white/20 text-white cursor-pointer"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#6C63FF] to-[#FF4ECD] opacity-0 hover:opacity-10 transition-opacity duration-300" />
                  <span className="relative z-10 flex items-center gap-2">
                    Start a Project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </Magnetic>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden p-2 rounded-lg text-[#A8B2D1] hover:text-white hover:bg-white/5 transition-all cursor-pointer z-50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* MOBILE NAV MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#050816]/98 backdrop-blur-3xl flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-8 text-left max-w-md mx-auto w-full">
              {[
                { id: "home", label: "Home" },
                { id: "services", label: "Our Expertise" },
                { id: "contact", label: "Get in Touch" }
              ].map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  onClick={() => scrollTo(item.id)}
                  className="font-space text-4xl font-bold tracking-tight text-left text-white/85 hover:text-[#00D4FF] transition-colors cursor-pointer"
                >
                  <span className="text-[#6C63FF] font-mono text-sm mr-4">0{idx + 1}.</span>
                  {item.label}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-8 border-t border-white/10 mt-4"
              >
                <button
                  onClick={() => scrollTo("contact")}
                  className="w-full text-center bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white font-semibold py-4 rounded-xl text-sm uppercase tracking-wider transition-all"
                >
                  Start a Project
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* HERO SECTION */}
      <section
        id="home"
        ref={homeRef}
        className="relative min-h-screen flex items-center justify-center pt-32 pb-16 px-4 sm:px-6 md:px-12 lg:px-16 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-8">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Tagline Badge */}
            <div className="hero-reveal inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold text-[#00D4FF] mb-6 shadow-md">
              <Sparkles className="w-3 h-3 text-[#FF4ECD] animate-pulse" />
              Next-Gen Creative Agency
            </div>

            {/* Headline */}
            <h1 className="font-space font-bold leading-[0.9] tracking-tighter text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] mb-6">
              <span className="hero-reveal block">Designing Digital</span>
              <span className="hero-reveal block text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] via-[#00D4FF] to-[#FF4ECD] text-glow">Experiences</span>
              <span className="hero-reveal block">That Inspire.</span>
            </h1>

            {/* Subheadline */}
            <p className="hero-reveal text-[#A8B2D1] text-base sm:text-lg font-normal leading-relaxed max-w-xl mb-10">
              We build premium brands, immersive websites, and high-performance digital experiences that ignite growth and redefine industries.
            </p>

            {/* CTAs */}
            <div className="hero-reveal flex flex-wrap gap-4 items-center">
              <Magnetic>
                <button
                  onClick={() => scrollTo("contact")}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_30px_rgba(108,99,255,0.35)] cursor-pointer"
                >
                  Start Your Project
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  onClick={() => scrollTo("services")}
                  className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                  Explore Our Work
                  <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Right Visuals (Orbs & Parallax Floating Glass Cards) */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[460px]">
            {/* The Orb container with backglow */}
            <div className="hero-orb relative w-72 h-72 sm:w-80 sm:h-80 rounded-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/30 to-[#FF4ECD]/30 rounded-full blur-3xl animate-pulse" />
              <div className="absolute inset-4 border border-white/10 rounded-full flex items-center justify-center">
                <div className="w-3/4 h-3/4 bg-white/5 backdrop-blur-3xl rounded-full border border-white/20 shadow-2xl overflow-hidden relative">
                  {/* Inner ambient glows */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D4FF]/25 rounded-full blur-xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#6C63FF]/25 rounded-full blur-xl" />
                </div>
              </div>

              {/* Floating Service Card 1 (UI/UX) */}
              <div className="floating-card-1 absolute top-0 -right-4 w-44 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl transform -rotate-3 z-10 text-left">
                <div className="w-8 h-8 rounded-lg bg-[#6C63FF]/20 flex items-center justify-center mb-3">
                  <Figma className="w-4 h-4 text-[#6C63FF]" />
                </div>
                <h3 className="font-bold text-xs">UI/UX Design</h3>
                <p className="text-[9px] text-[#A8B2D1] mt-1 font-normal">Modern visual systems and user journeys.</p>
              </div>

              {/* Floating Service Card 2 (Web Dev) */}
              <div className="floating-card-2 absolute bottom-2 -left-6 w-48 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl transform rotate-6 z-10 text-left">
                <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/20 flex items-center justify-center mb-3">
                  <Code className="w-4 h-4 text-[#00D4FF]" />
                </div>
                <h3 className="font-bold text-xs">Web Development</h3>
                <p className="text-[9px] text-[#A8B2D1] mt-1 font-normal">High-performance immersive websites.</p>
              </div>

              {/* Floating Service Card 3 (Brand) */}
              <div className="floating-card-3 absolute top-1/2 -right-8 w-40 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl transform rotate-12 z-10 text-left">
                <div className="w-8 h-8 rounded-lg bg-[#FF4ECD]/20 flex items-center justify-center mb-3">
                  <Compass className="w-4 h-4 text-[#FF4ECD]" />
                </div>
                <h3 className="font-bold text-xs">Brand Core</h3>
                <p className="text-[9px] text-[#A8B2D1] mt-1 font-normal">Unique creative direction and positioning.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE CLIENT PARTNERS MARQUEE */}
      <ClientMarquee />

      {/* SERVICES SECTION */}
      <section
        id="services"
        ref={servicesRef}
        className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#0B1120] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-20 text-left">
            <div className="font-mono text-xs uppercase tracking-widest text-[#00D4FF] mb-4 font-bold flex items-center gap-2">
              <div className="w-8 h-[1px] bg-[#00D4FF]" />
              Our Expertise
            </div>

            <h2 className="font-space text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              We Combine Strategy, Creativity, & Technology.
            </h2>

            <p className="text-[#A8B2D1] text-base sm:text-lg leading-relaxed">
              We combine precise architecture with high-end aesthetic value to establish dominant brand entities. Every card represents a crafted domain of production.
            </p>
          </div>

          {/* Service Cards Grid reveal triggered by GSAP */}
          <div ref={servicesGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <ServiceCardComponent key={idx} service={service} index={idx} />
            ))}
          </div>

          {/* HERO STATISTICS INCLUDED AT BOTTOM OF SERVICES TO MAINTAIN FLOW */}
          <div ref={statsRowRef} className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-28 pt-12 border-t border-white/10">
            {stats.map((stat, idx) => (
              <div key={idx} className="stats-reveal flex flex-col items-start text-left">
                <div className="font-space text-5xl sm:text-6xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-[#00D4FF]">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-widest text-[#A8B2D1] mt-2 font-bold font-mono">
                  {stat.label}
                </div>
                <div className="text-xs text-[#A8B2D1]/60 mt-1">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* CONTACT SECTION */}
      <section
        id="contact"
        ref={contactRef}
        className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 lg:px-16 overflow-hidden bg-[#050816] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Side Info */}
            <div ref={contactLeftRef} className="lg:col-span-5 text-left">
              <div className="font-mono text-xs uppercase tracking-widest text-[#FF4ECD] mb-4 font-bold flex items-center gap-2">
                <div className="w-8 h-[1px] bg-[#FF4ECD]" />
                Next Chapter
              </div>

              <h2 className="font-space text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-8">
                Let&apos;s Create Something Extraordinary.
              </h2>

              <p className="text-[#A8B2D1] text-base leading-relaxed mb-12">
                Our creative directors analyze each inquiry individually. Provide your parameters below, and we will customize a bespoke interactive launch strategy.
              </p>

              {/* Contacts Details */}
              <div className="space-y-6">
                {[
                  { icon: <Mail className="w-5 h-5 text-[#6C63FF]" />, label: "Email", value: "hello@aurastudio.com", href: "mailto:hello@aurastudio.com" },
                  { icon: <Phone className="w-5 h-5 text-[#00D4FF]" />, label: "Phone", value: "+1 (555) 234-5678", href: "tel:+15552345678" },
                  { icon: <MapPin className="w-5 h-5 text-[#FF4ECD]" />, label: "Office Location", value: "88 Luxury Avenue, Floor 42, San Francisco, CA", href: "#" }
                ].map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {detail.icon}
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-[#A8B2D1] font-semibold">{detail.label}</div>
                      {detail.href !== "#" ? (
                        <a href={detail.href} className="text-white hover:text-[#00D4FF] font-medium text-sm transition-colors">
                          {detail.value}
                        </a>
                      ) : (
                        <span className="text-white font-medium text-sm">{detail.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-12">
                {[
                  { icon: <Twitter className="w-5 h-5" />, label: "Twitter", href: "https://twitter.com" },
                  { icon: <Instagram className="w-5 h-5" />, label: "Instagram", href: "https://instagram.com" },
                  { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", href: "https://linkedin.com" }
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-[#A8B2D1] hover:text-white transition-all cursor-pointer shadow-md"
                    title={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Right Side Form (Frosted Glass Card) */}
            <div ref={contactRightRef} className="lg:col-span-7 w-full">
              <div className="w-full bg-white/5 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
                {/* Visual Accent glow */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#6C63FF] via-[#FF4ECD] to-[#00D4FF]" />

                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="contact-form"
                      onSubmit={submitForm}
                      className="space-y-6 text-left"
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Name Input */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] uppercase tracking-wider text-[#A8B2D1] font-bold">Your Name *</label>
                          <input
                            ref={nameInputRef}
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border ${
                              formErrors.name ? "border-rose-500/50 focus:border-rose-500" : "border-white/10 focus:border-[#6C63FF]"
                            } text-white placeholder-white/20 focus:outline-none focus:bg-white/[0.05] transition-all text-sm`}
                          />
                          {formErrors.name && (
                            <span className="text-rose-400 text-xs mt-1 font-medium">{formErrors.name}</span>
                          )}
                        </div>

                        {/* Email Input */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] uppercase tracking-wider text-[#A8B2D1] font-bold">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="john@company.com"
                            className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border ${
                              formErrors.email ? "border-rose-500/50 focus:border-rose-500" : "border-white/10 focus:border-[#6C63FF]"
                            } text-white placeholder-white/20 focus:outline-none focus:bg-white/[0.05] transition-all text-sm`}
                          />
                          {formErrors.email && (
                            <span className="text-rose-400 text-xs mt-1 font-medium">{formErrors.email}</span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Company Input */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] uppercase tracking-wider text-[#A8B2D1] font-bold">Company Name</label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Acme Corp"
                            className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#6C63FF] text-white placeholder-white/20 focus:outline-none focus:bg-white/[0.05] transition-all text-sm"
                          />
                        </div>

                        {/* Project Type */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] uppercase tracking-wider text-[#A8B2D1] font-bold">Project Type</label>
                          <select
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-white/10 focus:border-[#6C63FF] text-white focus:outline-none transition-all text-sm cursor-pointer"
                          >
                            <option value="Web Design">Web Design</option>
                            <option value="UI/UX Design">UI/UX Design</option>
                            <option value="Brand Identity">Brand Identity</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Motion Design">Motion Design</option>
                            <option value="Digital Strategy">Digital Strategy</option>
                          </select>
                        </div>
                      </div>

                      {/* Budget Selector */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-[#A8B2D1] font-bold">Project Budget</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {["<$10k", "$10k - $25k", "$25k - $50k", "$50k+"].map((tier) => (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, budget: tier }))}
                              className={`py-2 px-3 rounded-lg text-xs font-semibold tracking-wider transition-all border cursor-pointer ${
                                formData.budget === tier
                                  ? "bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] border-transparent text-white shadow-md"
                                  : "bg-white/[0.02] border-white/10 text-[#A8B2D1] hover:text-white hover:bg-white/[0.05]"
                              }`}
                            >
                              {tier}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message Input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-[#A8B2D1] font-bold">Your Vision *</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          placeholder="What would you like to build with AETHER?"
                          className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border ${
                            formErrors.message ? "border-rose-500/50 focus:border-rose-500" : "border-white/10 focus:border-[#6C63FF]"
                          } text-white placeholder-white/20 focus:outline-none focus:bg-white/[0.05] transition-all text-sm resize-none`}
                        />
                        {formErrors.message && (
                          <span className="text-rose-400 text-xs mt-1 font-medium">{formErrors.message}</span>
                        )}
                      </div>

                      {/* Submit Button */}
                      <Magnetic>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full relative group overflow-hidden py-4 rounded-xl font-bold uppercase text-xs tracking-widest text-white cursor-pointer bg-gradient-to-r from-[#6C63FF] via-[#FF4ECD] to-[#00D4FF] shadow-lg hover:shadow-[0_0_25px_rgba(108,99,255,0.4)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Establishing Connection...
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-1.5">
                              Send Inquiry
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                            </span>
                          )}
                        </button>
                      </Magnetic>
                    </motion.form>
                  ) : (
                    /* ANIMATED SUCCESS STATE */
                    <motion.div
                      key="success-form"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-12 text-center flex flex-col items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="w-20 h-20 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#6C63FF] flex items-center justify-center mb-6 shadow-xl"
                      >
                        <CheckCircle2 className="w-10 h-10 text-white" />
                      </motion.div>
                      
                      <h3 className="font-space text-3xl font-bold mb-4">Inquiry Received.</h3>
                      <p className="text-[#A8B2D1] max-w-md mx-auto text-sm leading-relaxed mb-8">
                        Thank you, <span className="text-white font-bold">{formData.name}</span>! Our creative directors have received your vision for <span className="text-white font-bold">{formData.projectType}</span>. We will analyze your budget tier (<span className="text-[#00D4FF] font-mono font-bold">{formData.budget}</span>) and reach out to schedule an extraordinary kickoff within 24 hours.
                      </p>

                      <button
                        onClick={resetForm}
                        className="px-6 py-2.5 rounded-full border border-white/10 hover:border-white/30 text-[#A8B2D1] hover:text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#050816] py-16 px-4 sm:px-6 md:px-12 lg:px-16 relative border-t border-white/5 overflow-hidden">
        <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#6C63FF]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Subtle animated gradient divider line */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#6C63FF]/30 to-transparent mb-12 relative overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2 font-space text-3xl font-bold tracking-tight text-white">
                <span>AETHER</span>
                <div className="w-2 h-2 rounded-full bg-[#FF4ECD] shadow-[0_0_10px_#FF4ECD]" />
              </div>
              <p className="text-[#A8B2D1] text-sm leading-relaxed max-w-sm">
                © 2026 AURA DESIGN STUDIO — BASED IN NEW YORK
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-mono text-white font-bold">Quick Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => scrollTo("home")} className="text-[#A8B2D1] hover:text-white transition-colors cursor-pointer">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo("services")} className="text-[#A8B2D1] hover:text-white transition-colors cursor-pointer">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollTo("contact")} className="text-[#A8B2D1] hover:text-white transition-colors cursor-pointer">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Accolades / Badges Column */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-mono text-white font-bold">Accolades</h4>
              <div className="flex flex-wrap gap-2">
                {["Awwwards SOTD", "CSSDA Best UI/UX", "FWA Site of the Day", "Webby Nominated"].map((badge, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] text-[#A8B2D1]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright & Scroll indication footer row */}
          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#A8B2D1]">
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-[#A8B2D1]">Scroll To Explore</span>
              <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center p-1">
                <motion.div 
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1 h-1.5 bg-white rounded-full" 
                />
              </div>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

// ----------------------------------------------------------------------
// SERVICE CARD COMPONENT WITH NEON GRADIENTS & LIGHT HOVER SPOTLIGHTS
// ----------------------------------------------------------------------
interface ServiceCardComponentProps {
  service: ServiceCard;
  index: number;
}

const ServiceCardComponent: React.FC<ServiceCardComponentProps> = ({ service, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="service-card-trigger relative bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 text-left group shadow-lg"
    >
      {/* Spotlight interaction overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(180px circle at ${coords.x}px ${coords.y}px, rgba(108, 99, 255, 0.08), transparent 80%)`,
        }}
      />

      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-white/20 group-hover:bg-gradient-to-tr group-hover:from-[#6C63FF]/20 group-hover:to-[#00D4FF]/20 flex items-center justify-center transition-all duration-300 shadow-md">
          {service.icon}
        </div>
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#A8B2D1] font-semibold bg-white/[0.02] border border-white/5 rounded-full px-3 py-1">
          {service.tag}
        </span>
      </div>

      <h3 className="font-space text-xl font-bold mb-3 text-white group-hover:text-[#00D4FF] transition-colors relative z-10">
        {service.title}
      </h3>
      <p className="text-[#A8B2D1] text-sm leading-relaxed group-hover:text-white/90 transition-colors relative z-10">
        {service.description}
      </p>

      {/* Dynamic bottom glow border accent */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#6C63FF] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  );
};
