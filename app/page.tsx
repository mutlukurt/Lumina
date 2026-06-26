"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { 
  m,
  LazyMotion,
  domAnimation,
  useScroll, 
  useTransform, 
  AnimatePresence, 
  useSpring
} from "framer-motion";
import { 
  ArrowUpRight, 
  ChevronDown, 
  ArrowRight,
  Menu,
  X,
  Check
} from "lucide-react";
import blurData from "./blur-data.json";

// Types
interface CaseStudy {
  id: string;
  title: string;
  category: string;
  image: string;
  year: string;
  span: string;
}

interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string[];
}

interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

interface Metric {
  id: string;
  value: string;
  label: string;
  description: string;
}

// Mock Data
const CASE_STUDIES: CaseStudy[] = [
  {
    id: "eclipse",
    title: "ECLIPSE",
    category: "Haute Couture Digital Flagship",
    image: "/case-eclipse.webp",
    year: "2026",
    span: "md:col-span-7"
  },
  {
    id: "apex",
    title: "APEX CONFIGURATOR",
    category: "Real-time 3D Hypercar Experience",
    image: "/case-apex.webp",
    year: "2026",
    span: "md:col-span-5 md:mt-24"
  },
  {
    id: "kronos",
    title: "KRONOS",
    category: "Swiss Timepiece Web Architecture",
    image: "/case-kronos.webp",
    year: "2025",
    span: "md:col-span-5"
  },
  {
    id: "aether",
    title: "AETHER DEFI",
    category: "Decentralized Liquidity Interface",
    image: "/case-aether.webp",
    year: "2026",
    span: "md:col-span-7 md:-mt-24"
  }
];

const SERVICES: Service[] = [
  {
    id: "brand",
    number: "01",
    title: "BRAND ARCHITECTURE",
    description: "We define high-contrast identity systems, visual guidelines, and digital standards that elevate premium brands.",
    details: ["Creative Direction", "Typography Systems", "Identity Design", "Digital Strategy"]
  },
  {
    id: "digital",
    number: "02",
    title: "HIGH-END EXPERIENCES",
    description: "We build bespoke digital environments with premium styling, clean motion choreography, and cinematic feel.",
    details: ["Interaction Design", "Next-Gen Web Apps", "Awwwards-Grade Design", "Responsive Layouts"]
  },
  {
    id: "spatial",
    number: "03",
    title: "INTERACTIVE 3D & WEBGL",
    description: "We engineer interactive physical-digital boundaries, blending high-fidelity assets into lightweight web execution.",
    details: ["Real-time Rendering", "Bespoke Shaders", "3D Product Configurators", "Spatial Computing Layouts"]
  },
  {
    id: "motion",
    number: "04",
    title: "FRAMERATE ENGINEERING",
    description: "We write highly optimized React and Next.js applications that maintain locked 60/120fps motion profiles.",
    details: ["Performance Audits", "Framer Motion Fine-Tuning", "GSAP Integration", "Lighthouse 100 Scores"]
  }
];

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discovery",
    number: "01",
    title: "DEEP DISCOVERY",
    description: "We audit your competitive landscape, define the core visual anchors, and establish the technical and creative constraints for the project."
  },
  {
    id: "strategy",
    number: "02",
    title: "INTERACTION STRATEGY",
    description: "We map out user flows, frame-rate milestones, and custom motion behaviors. No static wireframes — we test motion prototypes from day one."
  },
  {
    id: "execution",
    number: "03",
    title: "PRODUCTION & CRAFT",
    description: "Our elite designers and developers build in unison. We write production-ready code with pixel-perfect fidelity, locked animations, and micro-interactions."
  },
  {
    id: "optimization",
    number: "04",
    title: "MOMENTUM OPTIMIZATION",
    description: "We stress-test the application across screens and browsers, optimize asset payloads, and fine-tune rendering pipelines for maximum performance."
  }
];

const METRICS: Metric[] = [
  {
    id: "fps",
    value: "99.9%",
    label: "FRAME RATE LOCKED",
    description: "Choreographed animations running at native device refresh rates."
  },
  {
    id: "honors",
    value: "24+",
    label: "DESIGN HONORS",
    description: "Awwwards, FWA, and CSS Design Awards recognizing exceptional craft."
  },
  {
    id: "funding",
    value: "$1.2B+",
    label: "CLIENT CAPITAL VALUE",
    description: "Valuation of our venture-backed and enterprise client roster."
  },
  {
    id: "retention",
    value: "100%",
    label: "TAILORED CODE",
    description: "Bespoke solutions crafted with zero templates or off-the-shelf blocks."
  }
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Custom Smooth Scroll Scroll progress tracker for Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth scroll springs
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Hero Section Parallax References
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY: heroScrollY } = useScroll();
  const heroBgY = useTransform(heroScrollY, [0, 800], [0, 200]);
  const heroTextY = useTransform(heroScrollY, [0, 800], [0, -80]);
  const heroOpacity = useTransform(heroScrollY, [0, 600], [1, 0]);

  // Mid-Page Bold Statement Transform.
  // As the user scrolls down through the section, the block rises upward (parallax)
  // while gently scaling up — driven directly by scroll position.
  const sloganRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sloganScrollProgress } = useScroll({
    target: sloganRef,
    offset: ["start end", "end start"]
  });
  const sloganSmooth = useSpring(sloganScrollProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });
  const sloganY = useTransform(sloganSmooth, [0, 1], [70, -70]);
  const sloganScale = useTransform(sloganSmooth, [0, 1], [0.92, 1.04]);

  // Services Parallax Transform
  const servicesParallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: servicesScrollProgress } = useScroll({
    target: servicesParallaxRef,
    offset: ["start end", "end start"]
  });
  const servicesBgY = useTransform(servicesScrollProgress, [0, 1], [-100, 100]);

  // State
  const [isTalkOpen, setIsTalkOpen] = useState(false);
  const [talkSubmitted, setTalkSubmitted] = useState(false);
  const [emailFormValue, setEmailFormValue] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveServiceTab] = useState<string>("brand");
  const [currentTime, setCurrentTime] = useState<string>("20:56");

  // Contact Form Inputs
  const [contactName, setContactFormName] = useState("");
  const [contactEmail, setContactFormEmail] = useState("");
  const [contactMessage, setContactFormMessage] = useState("");

  // Update real-time clock in header to show Awwwards detail
  useEffect(() => {
    const updateClock = () => {
      const date = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Europe/London"
      };
      setCurrentTime(new Intl.DateTimeFormat("en-GB", options).format(date));
    };
    
    updateClock();
    const interval = setInterval(updateClock, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setTalkSubmitted(true);
    setTimeout(() => {
      setIsTalkOpen(false);
      setTalkSubmitted(false);
      setContactFormName("");
      setContactFormEmail("");
      setContactFormMessage("");
    }, 2500);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailFormValue) return;
    setEmailSubmitted(true);
    setTimeout(() => {
      setEmailSubmitted(false);
      setEmailFormValue("");
    }, 3000);
  };

  // Mobile navigation: close the menu first, then scroll after the exit animation
  // settles so the collapsing layout doesn't cancel the browser's scroll.
  const handleMobileNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 350);
  };

  return (
    <LazyMotion features={domAnimation} strict>
    <div ref={containerRef} className="relative w-full bg-black text-[#f5f5f5] selection:bg-white selection:text-black">
      {/* Dynamic Background Grid Pattern */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-70" />
      
      {/* Decorative Radial Vignette Overlay */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.85)_100%)]" />

      {/* Progress Bar (Subtle, High-end) */}
      <m.div 
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white origin-left" 
        style={{ scaleX: smoothProgress }}
      />

      {/* 1. NAVBAR */}
      <header className="fixed top-0 left-0 z-40 w-full border-b border-white/10 bg-black/90 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
          {/* Logo */}
          <a href="#hero" className="group flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
            <span className="font-mono text-xs tracking-[0.4em] text-white/50 transition-colors group-hover:text-white">●</span>
            <span className="font-sans text-xl font-bold tracking-[0.15em] text-white transition-all duration-300 group-hover:tracking-[0.25em]">
              LUMINA
            </span>
          </a>

          {/* Center Navigation Links (Minimalist) */}
          <nav className="hidden md:flex items-center gap-10">
            <a href="#manifesto" className="text-xs font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white">
              Vision
            </a>
            <a href="#case-studies" className="text-xs font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white">
              Case Studies
            </a>
            <a href="#services" className="text-xs font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white">
              Services
            </a>
            <a href="#metrics" className="text-xs font-medium uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white">
              Scale
            </a>
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-6">
            {/* Clock Overlay (Awwwards design touch) */}
            <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-white/40">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
              </span>
              LDN {currentTime} GMT
            </span>

            <button 
              onClick={() => setIsTalkOpen(true)}
              className="relative hidden sm:inline-block overflow-hidden px-6 py-2.5 border border-white/20 rounded-none bg-transparent text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:border-white hover:text-black group"
            >
              {/* Slide-up Background Block */}
              <span className="absolute inset-0 bg-white translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0" />
              <span className="relative z-10 flex items-center gap-1">
                Let's Talk <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 transition-colors hover:text-white md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

          {/* Mobile Menu Slide-out */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-x-0 top-20 z-30 border-b border-white/10 bg-black/95 px-6 py-8 md:hidden overflow-hidden max-h-[calc(100vh-5rem)] overflow-y-auto no-scrollbar"
          >
            <div className="flex flex-col gap-6">
              <a 
                href="#manifesto" 
                onClick={(e) => handleMobileNav(e, "manifesto")}
                className="text-sm font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white py-2"
              >
                Vision
              </a>
              <a 
                href="#case-studies" 
                onClick={(e) => handleMobileNav(e, "case-studies")}
                className="text-sm font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white py-2"
              >
                Case Studies
              </a>
              <a 
                href="#services" 
                onClick={(e) => handleMobileNav(e, "services")}
                className="text-sm font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white py-2"
              >
                Services
              </a>
              <a 
                href="#metrics" 
                onClick={(e) => handleMobileNav(e, "metrics")}
                className="text-sm font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white py-2"
              >
                Scale
              </a>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsTalkOpen(true);
                }}
                className="w-full py-4 border border-white/20 bg-white text-black text-center text-xs font-semibold uppercase tracking-[0.2em] mt-4"
              >
                Let's Talk
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* 2. HERO SECTION */}
      <section 
        id="hero" 
        ref={heroRef} 
        className="relative flex min-h-[85svh] md:min-h-screen w-full items-center justify-center overflow-hidden pt-24 pb-16 md:pb-24"
      >
        {/* Parallax Background Media */}
        <m.div 
          style={{ y: heroBgY, opacity: heroOpacity }}
          className="absolute inset-0 z-0 h-[120%] w-full"
        >
          {/* Deep cinematic overlay on background */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/70 to-black z-10" />
          <Image 
            src="/hero-bg.webp" 
            alt="Cinematic abstract dark digital backdrop" 
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={blurData["hero-bg.webp"]}
            className="object-cover filter brightness-[0.45] contrast-[1.10] grayscale"
          />
        </m.div>

        {/* Hero Copy / Layout Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-12">
          {/* Slogan badge (Minimalist & Clinical) */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-3 border border-white/5 bg-white/[0.02] px-4 py-1.5 text-[9px] font-mono tracking-[0.35em] text-white/50"
          >
            <span className="h-1 w-1 rounded-full bg-white/40 animate-pulse" />
            LUMINA SYSTEMS // INT 2026
          </m.div>

          {/* Parallax group — headline + subheading drift together on scroll,
              while each child still plays its own cinematic entrance. */}
          <m.div style={{ y: heroTextY }} className="flex flex-col items-center will-change-transform">
            {/* Massive LUMINA Reveal Typography (cinematic slow rise + fade) */}
            <div className="overflow-hidden pb-[0.12em]">
              <m.h1 
                initial={{ y: "55%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="text-[13vw] font-sans font-black leading-[0.8] tracking-[-0.05em] text-white sm:text-[14vw]"
              >
                LUMINA
              </m.h1>
            </div>

            {/* Subheading / Copy block */}
            <m.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-8 max-w-xl"
            >
              <p className="font-sans text-sm font-light uppercase tracking-[0.45em] text-white/50 sm:text-base">
                Digital Momentum <span className="text-white/20">//</span> Beyond Design
              </p>
              <p className="mt-6 text-xs text-white/30 tracking-[0.1em] font-light max-w-md mx-auto sm:text-sm">
                We design and engineer bespoke web systems that accelerate engagement, command authority, and operate at locked framerates.
              </p>
            </m.div>
          </m.div>
        </div>

        {/* Bottom Action Arrows / Links (Positioned relative to the full viewport screen) */}
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
        >
          <a href="#manifesto" className="flex flex-col items-center group">
            <span className="font-mono text-[8px] md:text-[9px] tracking-[0.25em] md:tracking-[0.3em] text-white/40 uppercase group-hover:text-white transition-colors duration-300">
              SCROLL TO ENTER
            </span>
            <m.div 
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="mt-1 md:mt-2 text-white/30 group-hover:text-white transition-colors duration-300"
            >
              <ChevronDown className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </m.div>
          </a>
        </m.div>
      </section>

      {/* 3. MANIFESTO (Sticky Section) */}
      <section 
        id="manifesto" 
        className="relative mx-auto max-w-7xl px-6 py-16 md:py-28 sm:px-10 lg:px-12 border-t border-white/10"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Side: Sticky Vision */}
          <div className="lg:col-span-4 lg:h-[70vh] lg:sticky lg:top-24 flex flex-col justify-between py-6">
            <div>
              <span className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                01 / MANIFESTO
              </span>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
                The Vision
              </h2>
            </div>
            
            <div className="hidden lg:block border-l border-white/10 pl-6 mt-12">
              <p className="text-[11px] font-mono tracking-[0.2em] text-white/30 uppercase leading-relaxed">
                WE REFUSE COMPROMISE.<br />
                WE ENGINEERING SCALE.<br />
                WE DESIGN TO BE FELT.
              </p>
            </div>
          </div>

          {/* Right Side: Large Scrolling Copy Blocks with reveals */}
          <div className="lg:col-span-8 flex flex-col gap-16 lg:py-12">
            <m.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white/90">
                Traditional agencies perfected the art of the pitch.<br />
                <span className="text-white font-bold underline decoration-white/20 decoration-2 underline-offset-4">We perfected the art of the work.</span>
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-white/60 font-light">
                In a world saturated with digital noise, command is established through surgical restraint and clinical execution. We do not decorate. We build silent, powerful force fields of momentum that align your presentation with your structural value.
              </p>
            </m.div>

            <m.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-lg sm:text-xl font-semibold uppercase tracking-[0.2em] text-white/40">
                // BEYOND SPECIFICATION
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-white/60 font-light">
                When you require design that matches the speed of your technological ambition, you need a different species of agency. Lumina integrates visual artists with performance engineers from day one, forming a cohesive architecture that doesn't just display — it performs.
              </p>
            </m.div>

            <m.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="text-lg sm:text-xl font-semibold uppercase tracking-[0.2em] text-white/40">
                // INTUITION DRIVEN
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-white/60 font-light">
                We design for human eyes and high-fidelity screens. By locking dynamic visual components to native browser frame loops, we create a haptic connection between swipe, hover, and presentation. We design digital landmarks.
              </p>
            </m.div>
          </div>
        </div>
      </section>

      {/* 4. CASE STUDIES (Asymmetrical Masonry Grid) */}
      <section 
        id="case-studies" 
        className="relative mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-12 border-t border-white/10"
      >
        <div className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
              02 / SELECTED WORK
            </span>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
              Case Studies
            </h2>
          </div>
          <span className="font-mono text-xs tracking-[0.2em] text-white/30 uppercase max-w-xs leading-relaxed">
            A CRITICAL ASSORTMENT OF HIGH-DENSITY DIGITAL LAUNCHES DESIGNED AND SHIPPED TO GLOBALLY DOMINATE.
          </span>
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Left Column (span 7) */}
          <div className="md:col-span-7 flex flex-col gap-16 md:gap-32">
            {CASE_STUDIES.filter((p) => p.id === "eclipse" || p.id === "aether").map((project, idx) => (
              <m.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="flex flex-col group cursor-pointer"
              >
                {/* Image Frame Wrapper */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 border border-white/5">
                  {/* Year Indicator Badge */}
                  <div className="absolute top-4 right-4 z-20 border border-white/10 bg-black/60 px-3 py-1 text-[10px] font-mono tracking-[0.1em] text-white/80">
                    {project.year}
                  </div>

                  {/* Dark Vignette Overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-10 opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

                  {/* Image */}
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
                    placeholder="blur"
                    blurDataURL={blurData[project.image.slice(1) as keyof typeof blurData]}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Hover Reveal Grid Detail */}
                  <div className="absolute inset-0 z-15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
                </div>

                {/* Text Area */}
                <div className="mt-6 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-[0.05em] text-white/90 group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs font-mono tracking-[0.1em] text-white/40">
                      {project.category}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center border border-white/10 rounded-full transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </m.div>
            ))}
          </div>

          {/* Right Column (span 5) */}
          <div className="md:col-span-5 flex flex-col gap-16 md:gap-32 md:pt-40">
            {CASE_STUDIES.filter((p) => p.id === "apex" || p.id === "kronos").map((project, idx) => (
              <m.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="flex flex-col group cursor-pointer"
              >
                {/* Image Frame Wrapper */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 border border-white/5">
                  {/* Year Indicator Badge */}
                  <div className="absolute top-4 right-4 z-20 border border-white/10 bg-black/60 px-3 py-1 text-[10px] font-mono tracking-[0.1em] text-white/80">
                    {project.year}
                  </div>

                  {/* Dark Vignette Overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-10 opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

                  {/* Image */}
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
                    placeholder="blur"
                    blurDataURL={blurData[project.image.slice(1) as keyof typeof blurData]}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Hover Reveal Grid Detail */}
                  <div className="absolute inset-0 z-15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
                </div>

                {/* Text Area */}
                <div className="mt-6 flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-[0.05em] text-white/90 group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs font-mono tracking-[0.1em] text-white/40">
                      {project.category}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center border border-white/10 rounded-full transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* MID-PAGE BOLD STATEMENT SECTION */}
      <section 
        ref={sloganRef}
        className="relative flex h-[45vh] md:h-[60vh] w-full items-center justify-center overflow-hidden border-y border-white/10 bg-[#020202]"
      >
        {/* Subtle glowing light behind the statement */}
        <div className="absolute h-96 w-96 rounded-full bg-white/5 filter blur-[120px] pointer-events-none" />

        <m.div
          style={{ y: sloganY, scale: sloganScale }}
          className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center will-change-transform origin-center"
        >
          <div
            className="mx-auto max-w-full text-xl font-sans font-black leading-[1.1] tracking-[-0.05em] text-white sm:text-4xl md:text-6xl"
          >
            "WE DELIVER MORE THAN DESIGN.<br />
            WE DELIVER MOMENTUM."
          </div>
          <p className="mt-6 font-mono text-[10px] tracking-[0.25em] md:tracking-[0.3em] uppercase text-white/60">
            // OPERATING GLOBALLY FROM AN ELITE ARCHITECTURE
          </p>
        </m.div>
      </section>

      {/* 5. SERVICES SECTION (Parallax Imagery & Interaction) */}
      <section 
        id="services" 
        ref={servicesParallaxRef}
        className="relative mx-auto max-w-7xl px-6 py-16 md:py-28 sm:px-10 lg:px-12"
      >
        <div className="mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
            03 / CAPABILITIES
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
            Services
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Interactive Service Panel */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {SERVICES.map((service) => (
              <m.div 
                key={service.id}
                onClick={() => setActiveServiceTab(service.id)}
                className={`p-8 border cursor-pointer transition-all duration-500 ${
                  activeTab === service.id 
                    ? "bg-[#050505] border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.02)]" 
                    : "bg-transparent border-white/5 hover:border-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <span className={`font-mono text-xs tracking-[0.1em] transition-colors duration-300 ${
                      activeTab === service.id ? "text-white" : "text-white/30"
                    }`}>
                      {service.number}
                    </span>
                    <h3 className={`text-xl font-bold tracking-[0.05em] transition-colors duration-300 ${
                      activeTab === service.id ? "text-white" : "text-white/60"
                    }`}>
                      {service.title}
                    </h3>
                  </div>
                  <div className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    activeTab === service.id ? "bg-white scale-110" : "bg-transparent border border-white/20"
                  }`} />
                </div>

                <AnimatePresence initial={false}>
                  {activeTab === service.id && (
                    <m.div 
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 20 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm leading-relaxed text-white/50 font-light pr-4">
                        {service.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.details.map((detail, idx) => (
                          <span 
                            key={idx} 
                            className="border border-white/10 bg-white/5 px-3 py-1 text-[10px] tracking-[0.1em] text-white/70 uppercase"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.div>
            ))}
          </div>

          {/* Right Column: Full-Width Parallax Image Layer */}
          <div className="lg:col-span-5 relative aspect-[3/4] w-full overflow-hidden bg-zinc-950 border border-white/5 lg:sticky lg:top-24">
            <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-15" />
            
            <m.div 
              style={{ y: servicesBgY }}
              className="absolute inset-x-0 top-[-10%] bottom-[-10%] h-[120%] w-full"
            >
              <Image 
                src="/service-bg.webp" 
                alt="Minimal monochrome structural service texture" 
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                placeholder="blur"
                blurDataURL={blurData["service-bg.webp"]}
                className="object-cover filter brightness-[0.55] contrast-[1.15] grayscale"
              />
            </m.div>

            {/* Static overlay content summarizing capability excellence */}
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <span className="font-mono text-[9px] tracking-[0.3em] text-white/50 uppercase block mb-2">
                // SYSTEM CORE
              </span>
              <p className="text-xs text-white/40 tracking-[0.1em] font-light leading-relaxed">
                WE ALIGN YOUR DIGITAL INTERFACE WITH UNCOMPROMISING ENGINEERING EXCELLENCE, LOCKING FRAMERATES AND STRENGTHENING ENGAGEMENT CHANNELS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION (Sticky / Scroll-linked Grid) */}
      <section 
        id="process" 
        className="relative mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-12 border-t border-white/10"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left side: Sticky info */}
          <div className="lg:col-span-4 lg:h-[65vh] lg:sticky lg:top-24 flex flex-col justify-between py-6">
            <div>
              <span className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                04 / THE SYSTEM
              </span>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
                Our Process
              </h2>
            </div>
            
            <div className="hidden lg:block border-l border-white/10 pl-6 mt-12">
              <p className="text-[11px] font-mono tracking-[0.2em] text-white/30 uppercase leading-relaxed">
                NO GUESSWORK.<br />
                NO BLACK BOXES.<br />
                PURE MATHEMATICS.
              </p>
            </div>
          </div>

          {/* Right side: Scrolling step list */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {PROCESS_STEPS.map((step, idx) => (
              <m.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group border-b border-white/10 pb-12 last:border-none last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  {/* Step Number */}
                  <span className="font-mono text-xs tracking-[0.1em] text-white/30 group-hover:text-white transition-colors duration-300">
                    {step.number} //
                  </span>

                  {/* Step copy */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold tracking-[0.05em] text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/50 font-light max-w-xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. METRICS & SCALE SECTION */}
      <section 
        id="metrics" 
        className="relative border-t border-white/10 bg-[#030303]"
      >
        <div className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-12">
          <div className="mb-16">
            <span className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
              05 / SCALE & EVIDENCE
            </span>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
              Metrics
            </h2>
          </div>

          {/* Clean 4-Column Grid with 1px Borders */}
          <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
            {METRICS.map((metric, idx) => (
              <m.div 
                key={metric.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group p-8 transition-colors duration-500 hover:bg-white/[0.01]"
              >
                {/* Number */}
                <div className="overflow-hidden">
                  <m.div 
                    initial={{ y: "40%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-4xl font-black tracking-[-0.03em] text-white sm:text-5xl"
                  >
                    {metric.value}
                  </m.div>
                </div>

                {/* Metric Label */}
                <h3 className="mt-4 font-mono text-[11px] tracking-[0.2em] text-white/40 group-hover:text-white transition-colors duration-300">
                  {metric.label}
                </h3>

                {/* Description */}
                <p className="mt-4 text-xs leading-relaxed text-white/40 font-light group-hover:text-white/60 transition-colors duration-300">
                  {metric.description}
                </p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="relative border-t border-white/10 bg-[#000000] overflow-hidden">
        {/* Fine vertical accents */}
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/5 pointer-events-none hidden lg:block" />
        <div className="absolute top-0 bottom-0 left-2/4 w-[1px] bg-white/5 pointer-events-none hidden lg:block" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/5 pointer-events-none hidden lg:block" />

        <div className="mx-auto max-w-7xl px-6 pt-24 pb-12 sm:px-10 lg:px-12">
          {/* Top Form Row */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-20">
            {/* Left Prompt */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                // WORK WITH US
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl max-w-sm">
                Let's construct your digital momentum.
              </h3>
              <p className="mt-4 text-xs text-white/40 tracking-[0.05em] font-light max-w-xs leading-relaxed">
                Connect with our team to initiate audit procedures, design benchmarks, or schedule development slots.
              </p>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 flex flex-col justify-end">
              <form onSubmit={handleEmailSubmit} className="relative flex flex-col sm:flex-row items-center w-full border-b border-white/15 focus-within:border-white/40 transition-colors duration-300 py-2">
                <input 
                  type="email" 
                  value={emailFormValue}
                  onChange={(e) => setEmailFormValue(e.target.value)}
                  placeholder="Enter your email coordinates"
                  required
                  className="w-full bg-transparent border-none text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-0 px-2 py-4 font-sans tracking-[0.1em]"
                />
                
                <button 
                  type="submit"
                  disabled={emailSubmitted}
                  className="w-full sm:w-auto px-6 py-4 sm:py-0 bg-white text-black sm:bg-transparent sm:text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:text-white hover:opacity-80 flex items-center justify-center gap-2 group whitespace-nowrap self-stretch"
                >
                  {emailSubmitted ? (
                    <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-green-400">
                      CONNECTED <Check className="h-3.5 w-3.5" />
                    </span>
                  ) : (
                    <>
                      CONNECT <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Links & Details Grid */}
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4 mb-24">
            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase mb-4">
                NAVIGATION
              </h4>
              <ul className="space-y-2">
                <li><a href="#hero" className="text-xs text-white/50 hover:text-white transition-colors">Hero</a></li>
                <li><a href="#manifesto" className="text-xs text-white/50 hover:text-white transition-colors">Vision</a></li>
                <li><a href="#case-studies" className="text-xs text-white/50 hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#services" className="text-xs text-white/50 hover:text-white transition-colors">Services</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase mb-4">
                CORE OFFICES
              </h4>
              <ul className="space-y-1 font-sans text-xs text-white/50 font-light">
                <li>London, UK (HQ)</li>
                <li>Zurich, CH</li>
                <li>Tokyo, JP</li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase mb-4">
                SOCIAL COORDINATES
              </h4>
              <ul className="space-y-2">
                <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white transition-colors">Twitter // X</a></li>
                <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white transition-colors">Instagram</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="https://read.cv" target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white transition-colors">Read.cv</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase mb-4">
                ESTABLISHED
              </h4>
              <p className="font-sans text-xs text-white/50 font-light leading-relaxed">
                LUMINA DESIGN SYSTEMS INC.<br />
                © 2026. ALL INTEGRITY PRESERVED.<br />
                CRAFTED IN UNISON.
              </p>
            </div>
          </div>

          {/* Massive Wordmark */}
          <div className="overflow-hidden border-t border-white/5 pt-8 select-none pointer-events-none">
            <m.div 
              initial={{ y: "20%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[17vw] font-sans font-black leading-[0.75] tracking-[-0.05em] text-[#070707] text-center"
            >
              LUMINA
            </m.div>
          </div>
        </div>
      </footer>

      {/* 8. LET'S TALK DRAWER / SLIDE-OUT MODAL */}
      <AnimatePresence>
        {isTalkOpen && (
          <>
            {/* Solid Dark Backdrop Overlay */}
            <m.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTalkOpen(false)}
              className="fixed inset-0 z-40 bg-black"
            />

            {/* Sidebar drawer containing custom form */}
            <m.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-[#050505] border-l border-white/10 p-8 sm:p-12 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-white/40">
                    // DISPATCH PROCEDURE
                  </span>
                  <button 
                    onClick={() => setIsTalkOpen(false)}
                    className="p-2 border border-white/10 text-white/60 hover:text-white hover:border-white transition-colors duration-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-8 text-3xl font-extrabold tracking-[-0.04em] text-white">
                  Let's construct digital momentum.
                </h2>
                <p className="mt-3 text-xs text-white/50 tracking-[0.05em] font-light leading-relaxed">
                  Provide your operational details below. An Lumina partner will connect to define scopes within 12 standard business hours.
                </p>

                {/* Form fields */}
                <form onSubmit={handleContactSubmit} className="mt-10 space-y-6">
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase mb-2">
                      OPERATIONAL NAME
                    </label>
                    <input 
                      type="text" 
                      value={contactName}
                      onChange={(e) => setContactFormName(e.target.value)}
                      placeholder="e.g. Alexander Vance"
                      required
                      className="w-full bg-[#0a0a0a] border border-white/10 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 px-4 py-3.5 tracking-[0.1em] rounded-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase mb-2">
                      EMAIL COORDINATE
                    </label>
                    <input 
                      type="email" 
                      value={contactEmail}
                      onChange={(e) => setContactFormEmail(e.target.value)}
                      placeholder="e.g. alex@company.design"
                      required
                      className="w-full bg-[#0a0a0a] border border-white/10 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 px-4 py-3.5 tracking-[0.1em] rounded-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase mb-2">
                      OPERATIONAL REQUIREMENTS
                    </label>
                    <textarea 
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactFormMessage(e.target.value)}
                      placeholder="Detail your digital scale, visual milestones, and timing restrictions."
                      required
                      className="w-full bg-[#0a0a0a] border border-white/10 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 px-4 py-3.5 tracking-[0.1em] rounded-none resize-none leading-relaxed"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={talkSubmitted}
                    className="w-full py-4 bg-white text-black text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white/90 flex items-center justify-center gap-2 group"
                  >
                    {talkSubmitted ? (
                      <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-green-600">
                        DISPATCHED SUCCESS <Check className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <>
                        DISPATCH INQUIRY <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Drawer footer details */}
              <div className="border-t border-white/5 pt-6 mt-8">
                <p className="text-[10px] font-mono tracking-[0.15em] text-white/30 uppercase text-center leading-relaxed">
                  SECURE END-TO-END TLS DISPATCH SECURED // LUMINA INC
                </p>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </div>
    </LazyMotion>
  );
}
