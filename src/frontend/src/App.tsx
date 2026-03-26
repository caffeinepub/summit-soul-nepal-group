import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  Award,
  CheckCircle,
  ChevronRight,
  Compass,
  Globe,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  PlaneTakeoff,
  TrendingUp,
  Users,
  Wind,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ─── Intro Splash ──────────────────────────────────────────────────────────
function IntroSplash({ onDone }: { onDone: () => void }) {
  const letters = "SUMMIT SOUL".split("");

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: "#0B1216" }}
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={(def) => {
        if ((def as { opacity?: number }).opacity === 0) {
          onDone();
        }
      }}
    >
      {/* Logo */}
      <motion.img
        src="/assets/generated/summit-soul-logo-transparent.dim_200x200.png"
        alt="Summit Soul Nepal Group"
        className="w-24 h-24 object-contain mb-8"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* SUMMIT SOUL letter-by-letter */}
      <div className="flex gap-0.5 mb-3">
        {letters.map((letter, i) => {
          const letterKey = `letter-${i}-${letter}`;
          return letter === " " ? (
            <span key={letterKey} className="w-4" />
          ) : (
            <motion.span
              key={letterKey}
              className="text-2xl font-black tracking-widest"
              style={{ color: "#D8B77A" }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.05 }}
            >
              {letter}
            </motion.span>
          );
        })}
      </div>

      {/* NEPAL GROUP */}
      <motion.p
        className="text-xs tracking-[0.4em] uppercase text-[#8CA5B4] mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        Nepal Group
      </motion.p>

      {/* Gold line */}
      <div className="relative h-px w-48 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #D8B77A, transparent)",
          }}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.6, delay: 1.6, ease: "easeOut" }}
        />
      </div>

      {/* Auto-dismiss after 2.6s */}
      <AutoDismiss delay={2600} onDone={onDone} />
    </motion.div>
  );
}

function AutoDismiss({ delay, onDone }: { delay: number; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, delay);
    return () => clearTimeout(t);
  }, [delay, onDone]);
  return null;
}

// ─── Scroll Reveal Hook ────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Animated Counter ─────────────────────────────────────────────────────
function AnimatedCounter({
  target,
  suffix,
}: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useScrollReveal();
  const started = useRef(false);

  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [visible, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

// ─── Section Reveal Wrapper ───────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Adventures", href: "#impact" },
  { label: "Impact", href: "#stats" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = useCallback((href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-nav-scrolled" : "glass-nav"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/assets/generated/summit-soul-logo-transparent.dim_200x200.png"
              alt="Summit Soul Nepal Group"
              className="w-10 h-10 object-contain flex-shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold tracking-widest uppercase gold-text leading-tight whitespace-nowrap">
                Summit Soul
              </span>
              <span className="text-[10px] text-muted-custom tracking-wider uppercase leading-tight hidden sm:block">
                Nepal Group
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-7"
            data-ocid="main_nav"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-sm font-medium text-muted-custom hover:text-[#F2F5F7] tracking-wide transition-colors duration-200"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNav("#partnership")}
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#D8B77A] text-[#0B1216] hover:bg-[#E8C98A] transition-all duration-300 tracking-wide"
              data-ocid="nav.partner.button"
            >
              Partner With Us
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden text-[#F2F5F7] p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.menu.toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden glass-nav border-t border-white/5"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="text-left text-sm font-medium text-[#F2F5F7] py-2 border-b border-white/5"
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav("#partnership")}
                className="mt-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#D8B77A] text-[#0B1216] text-center"
                data-ocid="nav.mobile.partner.button"
              >
                Partner With Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('/assets/generated/hero-himalaya-aerial.dim_1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.08]"
          style={{
            background: "radial-gradient(circle, #D8B77A 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs font-semibold tracking-[0.35em] uppercase gold-text mb-6"
        >
          Summit Soul Nepal Group &mdash; Est. 2024
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none mb-6"
          style={{ color: "#F2F5F7", letterSpacing: "-0.02em" }}
        >
          Nepal&apos;s Leading <span className="gold-gradient">Adventure</span>
          <br />
          Ecosystem
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 text-muted-custom"
        >
          Uniting trekking, climbing, air sports, and outdoor innovation under
          one vision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#ecosystem")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-7 py-3.5 rounded-full font-semibold text-sm bg-[#D8B77A] text-[#0B1216] hover:bg-[#E8C98A] transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(216,183,122,0.35)] flex items-center gap-2"
            data-ocid="hero.explore_brands.button"
          >
            Explore Our Brands <ChevronRight size={16} />
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#stats")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-7 py-3.5 rounded-full font-semibold text-sm border border-[#D8B77A]/50 text-[#D8B77A] hover:bg-[#D8B77A]/10 transition-all duration-300"
            data-ocid="hero.our_impact.button"
          >
            Our Impact
          </button>
          <a
            href="https://wa.me/9779708075788"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-full font-semibold text-sm border border-white/20 text-[#F2F5F7] hover:bg-white/8 transition-all duration-300 flex items-center gap-2"
            data-ocid="hero.whatsapp.button"
          >
            <MessageCircle size={16} /> Contact Us
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-widest uppercase text-muted-custom">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#D8B77A]/60 to-transparent" />
      </motion.div>
    </section>
  );
}

// ─── BRAND ECOSYSTEM ──────────────────────────────────────────────────────
const BRANDS = [
  {
    icon: Mountain,
    name: "Apex8 Expedition",
    category: "Elite Mountaineering",
    description:
      "World-class trekking and mountaineering expeditions. From Everest Base Camp to technical high-altitude climbs — we redefine what's possible at altitude.",
    color: "#5B8AB0",
    photo: "/assets/generated/brand-apex8-expedition.dim_800x600.jpg",
  },
  {
    icon: Compass,
    name: "Apex8 Outdoor",
    category: "Outdoor Experiences",
    description:
      "Immersive outdoor adventures including camping, wilderness exploration, and multi-day overland journeys across Nepal's most spectacular terrain.",
    color: "#4A9E7F",
    photo: "/assets/generated/brand-apex8-outdoor.dim_800x600.jpg",
  },
  {
    icon: PlaneTakeoff,
    name: "Delta Skydiving",
    category: "Extreme Air Sports",
    description:
      "High-altitude skydiving over the Himalayas — the most breathtaking freefall experience on Earth. Tandem jumps and advanced training programs.",
    color: "#A06BAC",
    photo: "/assets/generated/brand-delta-skydiving.dim_800x600.jpg",
  },
  {
    icon: Wind,
    name: "Delta Paragliding",
    category: "Scenic Flight Experiences",
    description:
      "Soar above Pokhara's legendary valley with certified pilots. Panoramic Himalayan views from Annapurna to Dhaulagiri during your tandem flight.",
    color: "#D8B77A",
    photo: "/assets/generated/brand-delta-paragliding.dim_800x600.jpg",
  },
];

function EcosystemSection() {
  return (
    <section id="ecosystem" className="py-28 px-4 mountain-bg">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Our Portfolio
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7] mb-4">
            The Adventure Ecosystem
          </h2>
          <p className="text-muted-custom max-w-xl mx-auto text-base">
            Four specialized brands. One unified vision for Nepal&apos;s
            adventure future.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRANDS.map((brand, i) => (
            <Reveal key={brand.name} delay={i * 0.12} className="h-full">
              <div
                className="card-glass rounded-2xl p-6 h-full flex flex-col group hover:border-[rgba(216,183,122,0.25)] transition-all duration-500 hover:-translate-y-1"
                data-ocid={`ecosystem.brand.card.${i + 1}`}
              >
                {/* Brand photo */}
                <div className="w-full h-40 rounded-xl overflow-hidden mb-5 -mt-1 flex-shrink-0">
                  <img
                    src={brand.photo}
                    alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 flex-shrink-0"
                  style={{
                    background: `${brand.color}22`,
                    border: `1px solid ${brand.color}44`,
                  }}
                >
                  <brand.icon size={22} style={{ color: brand.color }} />
                </div>
                <p
                  className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-1"
                  style={{ color: brand.color }}
                >
                  {brand.category}
                </p>
                <h3 className="text-lg font-bold text-[#F2F5F7] mb-3 leading-tight">
                  {brand.name}
                </h3>
                <p className="text-sm text-muted-custom leading-relaxed flex-1">
                  {brand.description}
                </p>
                <button
                  type="button"
                  className="mt-5 flex items-center gap-1.5 text-sm font-semibold transition-all duration-300 group-hover:gap-2.5"
                  style={{ color: brand.color }}
                  data-ocid={`ecosystem.brand.explore.button.${i + 1}`}
                >
                  Explore Brand <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────
const STATS = [
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Happy Clients",
    sublabel: "Adventure travelers served",
  },
  {
    icon: Globe,
    value: 25,
    suffix: "+",
    label: "Countries",
    sublabel: "International client reach",
  },
  {
    icon: Mountain,
    value: 1000,
    suffix: "+",
    label: "Expeditions",
    sublabel: "Successfully completed",
  },
  {
    icon: Award,
    value: 5,
    suffix: "+",
    label: "Years",
    sublabel: "Of excellence in Nepal",
  },
];

function StatsSection() {
  return (
    <section
      id="stats"
      className="py-24 px-4"
      style={{
        background: "linear-gradient(180deg, #0D1A20 0%, #0B1216 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Our Impact
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7]">
            By the Numbers
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-white/10">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="text-center px-6 py-8">
                <stat.icon
                  size={20}
                  className="mx-auto mb-4 opacity-50"
                  style={{ color: "#D8B77A" }}
                />
                <div className="text-4xl sm:text-5xl font-black gold-text mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-bold text-[#F2F5F7] mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-muted-custom">{stat.sublabel}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── VISION & MISSION ─────────────────────────────────────────────────────
const MISSION_POINTS = [
  "Develop world-class tourism infrastructure across Nepal",
  "Promote sustainable adventure tourism and eco-responsibility",
  "Empower local communities through employment and training",
  "Innovate in global travel experiences through technology",
];

function VisionSection() {
  return (
    <section
      id="about"
      className="py-28 px-4"
      style={{
        background:
          "linear-gradient(180deg, #0B1216 0%, #0D1C26 50%, #0B1216 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-20">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Our Foundation
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7]">
            Vision &amp; Mission
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Vision */}
          <Reveal delay={0.1}>
            <div className="card-glass rounded-3xl p-8 lg:p-10 h-full">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: "rgba(216,183,122,0.12)",
                  border: "1px solid rgba(216,183,122,0.3)",
                }}
              >
                <Globe size={18} style={{ color: "#D8B77A" }} />
              </div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase gold-text mb-3">
                Vision
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-[#F2F5F7] leading-snug">
                To transform Nepal into the world&apos;s ultimate adventure
                destination.
              </p>
            </div>
          </Reveal>

          {/* Mission */}
          <Reveal delay={0.2}>
            <div className="card-glass rounded-3xl p-8 lg:p-10 h-full">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: "rgba(216,183,122,0.12)",
                  border: "1px solid rgba(216,183,122,0.3)",
                }}
              >
                <TrendingUp size={18} style={{ color: "#D8B77A" }} />
              </div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase gold-text mb-5">
                Mission
              </p>
              <ul className="space-y-4">
                {MISSION_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[#F2F5F7]"
                  >
                    <CheckCircle
                      size={16}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: "#D8B77A" }}
                    />
                    <span className="text-sm leading-relaxed text-muted-custom">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── ROADMAP ──────────────────────────────────────────────────────────────
const ROADMAP = [
  {
    year: "2024",
    title: "Foundation",
    desc: "Established core brands and operations across trekking, outdoor, and air sports verticals.",
  },
  {
    year: "2025",
    title: "Expansion",
    desc: "Scale adventure operations, expand team, and launch new expedition routes.",
  },
  {
    year: "2026",
    title: "Global Partnerships",
    desc: "Strategic alliances with international travel companies and adventure brands.",
  },
  {
    year: "2027",
    title: "Tech Innovation",
    desc: "Introduce digital booking, AR/VR previews, and AI-driven travel personalization.",
  },
  {
    year: "2028",
    title: "World Leader",
    desc: "Establish Nepal as the #1 adventure tourism destination globally.",
  },
];

function RoadmapSection() {
  return (
    <section id="roadmap" className="py-28 px-4 mountain-bg overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            The Journey Ahead
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7]">
            Strategic Roadmap
          </h2>
        </Reveal>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Line */}
          <div
            className="absolute top-[2.25rem] left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(216,183,122,0.4) 10%, rgba(216,183,122,0.4) 90%, transparent)",
            }}
          />
          <div className="grid grid-cols-5 gap-4">
            {ROADMAP.map((step, i) => (
              <Reveal key={step.year} delay={i * 0.12}>
                <div className="flex flex-col items-center text-center">
                  <div
                    className="w-[18px] h-[18px] rounded-full border-2 mb-4 flex-shrink-0 relative z-10"
                    style={{
                      borderColor: "#D8B77A",
                      background: i <= 1 ? "#D8B77A" : "#0B1216",
                      boxShadow:
                        i <= 1 ? "0 0 12px rgba(216,183,122,0.6)" : "none",
                    }}
                  />
                  <span className="text-xs font-black tracking-widest gold-text mb-2">
                    {step.year}
                  </span>
                  <span className="text-sm font-bold text-[#F2F5F7] mb-2">
                    {step.title}
                  </span>
                  <p className="text-xs text-muted-custom leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden space-y-0">
          {ROADMAP.map((step, i) => (
            <Reveal key={step.year} delay={i * 0.1}>
              <div className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div
                    className="w-4 h-4 rounded-full border-2 flex-shrink-0 mt-1"
                    style={{
                      borderColor: "#D8B77A",
                      background: i <= 1 ? "#D8B77A" : "#0B1216",
                    }}
                  />
                  {i < ROADMAP.length - 1 && (
                    <div
                      className="w-px flex-1 min-h-12"
                      style={{ background: "rgba(216,183,122,0.25)" }}
                    />
                  )}
                </div>
                <div className="pb-10">
                  <span className="text-xs font-black tracking-widest gold-text">
                    {step.year}
                  </span>
                  <h4 className="text-base font-bold text-[#F2F5F7] mt-1 mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-custom leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PARTNERSHIP ──────────────────────────────────────────────────────────
function PartnershipSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
    inquiryType: "Partner",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await actor?.submitInquiryForm(
        form.name,
        form.company,
        form.email,
        form.message,
        form.inquiryType,
      );
      setSubmitted(true);
      toast.success("Inquiry submitted! We'll be in touch soon.");
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="partnership" className="py-28 px-4 partner-bg">
      <div className="max-w-4xl mx-auto">
        {/* Headline band */}
        <Reveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Collaboration
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7] mb-6">
            Shape the Future of Nepal&apos;s Adventure Tourism
          </h2>
          <p className="text-muted-custom max-w-xl mx-auto mb-8 text-base">
            Join us in building the world&apos;s most ambitious adventure
            ecosystem. We&apos;re seeking strategic partners, investors, and
            collaborators.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:apex8expedition@gmail.com"
              className="px-7 py-3.5 rounded-full text-sm font-semibold bg-[#D8B77A] text-[#0B1216] hover:bg-[#E8C98A] transition-all duration-300"
              data-ocid="partnership.partner.button"
            >
              Partner With Us
            </a>
            <button
              type="button"
              onClick={() => {
                document
                  .querySelector("#partnership-form")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-7 py-3.5 rounded-full text-sm font-semibold border border-[#D8B77A]/50 text-[#D8B77A] hover:bg-[#D8B77A]/10 transition-all duration-300"
              data-ocid="partnership.invest.button"
            >
              Invest in Nepal Tourism
            </button>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal>
          <div
            id="partnership-form"
            className="card-glass rounded-3xl p-8 lg:p-12"
          >
            <h3 className="text-xl font-bold text-[#F2F5F7] mb-7">
              Send a Partnership Inquiry
            </h3>

            {submitted ? (
              <div
                className="text-center py-12"
                data-ocid="partnership.success_state"
              >
                <CheckCircle
                  size={48}
                  className="mx-auto mb-4"
                  style={{ color: "#D8B77A" }}
                />
                <p className="text-xl font-bold text-[#F2F5F7] mb-2">
                  Thank you!
                </p>
                <p className="text-muted-custom">
                  Your inquiry has been received. We&apos;ll respond within 48
                  hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="partnership.form"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="pship-name"
                      className="block text-xs font-semibold text-muted-custom tracking-wider uppercase mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none transition-all"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      id="pship-name"
                      placeholder="John Smith"
                      data-ocid="partnership.name.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pship-company"
                      className="block text-xs font-semibold text-muted-custom tracking-wider uppercase mb-2"
                    >
                      Company / Organization
                    </label>
                    <input
                      value={form.company}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, company: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none transition-all"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      id="pship-company"
                      placeholder="Adventure Corp"
                      data-ocid="partnership.company.input"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="pship-email"
                      className="block text-xs font-semibold text-muted-custom tracking-wider uppercase mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="pship-email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none transition-all"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      placeholder="john@example.com"
                      data-ocid="partnership.email.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pship-type"
                      className="block text-xs font-semibold text-muted-custom tracking-wider uppercase mb-2"
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="pship-type"
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, inquiryType: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] outline-none transition-all cursor-pointer"
                      style={{
                        background: "rgba(15,26,32,0.9)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      data-ocid="partnership.type.select"
                    >
                      <option value="Partner">Strategic Partner</option>
                      <option value="Investor">Investor</option>
                      <option value="Media">Media / Press</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="pship-msg"
                    className="block text-xs font-semibold text-muted-custom tracking-wider uppercase mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="pship-msg"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none resize-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                    placeholder="Tell us about your collaboration idea..."
                    data-ocid="partnership.message.textarea"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-10 py-3.5 rounded-full text-sm font-semibold bg-[#D8B77A] text-[#0B1216] hover:bg-[#E8C98A] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                  data-ocid="partnership.submit.button"
                >
                  {submitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : null}
                  {submitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote:
      "Apex8 Expedition delivered the most professional Everest Base Camp experience I've ever had. The guides were world-class and the logistics were flawless.",
    name: "Marcus Thompson",
    location: "London, United Kingdom",
    tag: "Everest Base Camp Trekker",
  },
  {
    quote:
      "Delta Paragliding over Pokhara was the most breathtaking moment of my entire trip to Nepal. The views of Annapurna from the air are absolutely indescribable.",
    name: "Yuki Nakamura",
    location: "Tokyo, Japan",
    tag: "Paragliding Adventure",
  },
  {
    quote:
      "Summit Soul Nepal Group operates at a truly global standard. Their attention to safety, experience design, and customer care is what sets them apart from every other operator.",
    name: "Elena Vasquez",
    location: "Barcelona, Spain",
    tag: "Corporate Partner",
  },
];

function TestimonialsSection() {
  return (
    <section
      className="py-28 px-4"
      style={{
        background:
          "linear-gradient(180deg, #0B1216 0%, #0D1822 50%, #0B1216 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Social Proof
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7]">
            What Our Clients Say
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <div
                className="card-glass rounded-2xl p-7 h-full flex flex-col"
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <div className="flex gap-1 mb-5">
                  {["s1", "s2", "s3", "s4", "s5"].map((sk) => (
                    <span key={sk} className="text-[#D8B77A] text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-[#B7C1C8] text-sm leading-relaxed flex-1 mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: "rgba(216,183,122,0.15)",
                      color: "#D8B77A",
                    }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F2F5F7]">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-custom">{t.location}</p>
                    <span
                      className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full mt-1 inline-block"
                      style={{
                        background: "rgba(216,183,122,0.12)",
                        color: "#D8B77A",
                      }}
                    >
                      {t.tag}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────
const GALLERY_ITEMS = [
  {
    src: "/assets/generated/gallery-sunrise-annapurna.dim_800x600.jpg",
    caption: "Annapurna Sunrise",
  },
  {
    src: "/assets/generated/gallery-trekking-forest.dim_800x600.jpg",
    caption: "Forest Trails",
  },
  {
    src: "/assets/generated/gallery-ice-climbing.dim_800x600.jpg",
    caption: "Ice Climbing",
  },
  {
    src: "/assets/generated/brand-apex8-expedition.dim_800x600.jpg",
    caption: "Himalayan Expeditions",
  },
];

function GallerySection() {
  return (
    <section
      className="py-28 px-4"
      style={{
        background: "linear-gradient(180deg, #0B1216 0%, #0D1A20 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Visual Stories
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7]">
            Adventure Gallery
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={item.caption} delay={i * 0.1}>
              <div
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                style={{ aspectRatio: "4/3" }}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark overlay with caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p
                    className="text-xs font-semibold tracking-[0.2em] uppercase"
                    style={{ color: "#D8B77A" }}
                  >
                    {item.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────
function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await actor?.submitContactForm(form.name, form.email, form.message);
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you soon.");
    } catch {
      toast.error("Failed to send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-4 mountain-bg">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase gold-text mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#F2F5F7]">
            Contact Us
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <Reveal delay={0.1}>
            <div className="card-glass rounded-3xl p-8">
              <h3 className="text-lg font-bold text-[#F2F5F7] mb-6">
                Send a Message
              </h3>
              {submitted ? (
                <div
                  className="text-center py-10"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle
                    size={40}
                    className="mx-auto mb-3"
                    style={{ color: "#D8B77A" }}
                  />
                  <p className="text-lg font-bold text-[#F2F5F7] mb-1">
                    Message Received!
                  </p>
                  <p className="text-muted-custom text-sm">
                    We&apos;ll respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  data-ocid="contact.form"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-muted-custom uppercase tracking-wider mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      id="contact-name"
                      placeholder="Jane Doe"
                      data-ocid="contact.name.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-muted-custom uppercase tracking-wider mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      placeholder="jane@example.com"
                      data-ocid="contact.email.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-semibold text-muted-custom uppercase tracking-wider mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-msg"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl text-sm text-[#F2F5F7] placeholder:text-[#5A7080] outline-none resize-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      placeholder="Your message..."
                      data-ocid="contact.message.textarea"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full text-sm font-semibold bg-[#D8B77A] text-[#0B1216] hover:bg-[#E8C98A] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                    data-ocid="contact.submit.button"
                  >
                    {submitting ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Mail size={16} />
                    )}
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact details */}
          <Reveal delay={0.2}>
            <div className="space-y-6 pt-4">
              <div>
                <h3 className="text-sm font-bold text-[#F2F5F7] uppercase tracking-wider mb-6">
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  <a
                    href="https://wa.me/9779708075788"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                    data-ocid="contact.whatsapp.link"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                      style={{
                        background: "rgba(37,211,102,0.15)",
                        border: "1px solid rgba(37,211,102,0.3)",
                      }}
                    >
                      <MessageCircle size={18} style={{ color: "#25D366" }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-custom uppercase tracking-wider mb-0.5">
                        WhatsApp
                      </p>
                      <p className="text-sm font-medium text-[#F2F5F7] group-hover:text-[#D8B77A] transition-colors">
                        +977 970 807 5788
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:apex8expedition@gmail.com"
                    className="flex items-center gap-4 group"
                    data-ocid="contact.email.link"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                      style={{
                        background: "rgba(216,183,122,0.12)",
                        border: "1px solid rgba(216,183,122,0.25)",
                      }}
                    >
                      <Mail size={18} style={{ color: "#D8B77A" }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-custom uppercase tracking-wider mb-0.5">
                        Email
                      </p>
                      <p className="text-sm font-medium text-[#F2F5F7] group-hover:text-[#D8B77A] transition-colors">
                        apex8expedition@gmail.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/apex8expedition"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                    data-ocid="contact.instagram.link"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                      style={{
                        background: "rgba(193,53,132,0.12)",
                        border: "1px solid rgba(193,53,132,0.25)",
                      }}
                    >
                      <Instagram size={18} style={{ color: "#C13584" }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-custom uppercase tracking-wider mb-0.5">
                        Instagram
                      </p>
                      <p className="text-sm font-medium text-[#F2F5F7] group-hover:text-[#D8B77A] transition-colors">
                        @apex8expedition
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "rgba(216,183,122,0.08)",
                        border: "1px solid rgba(216,183,122,0.15)",
                      }}
                    >
                      <MapPin size={18} style={{ color: "#D8B77A" }} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-custom uppercase tracking-wider mb-0.5">
                        Location
                      </p>
                      <p className="text-sm font-medium text-[#F2F5F7]">
                        Kathmandu, Nepal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer
      className="pt-20 pb-10 px-4"
      style={{
        background: "linear-gradient(180deg, #0B1216 0%, #060D10 100%)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/assets/generated/summit-soul-logo-transparent.dim_200x200.png"
                alt="Summit Soul Nepal Group"
                className="w-10 h-10 object-contain"
              />
              <div>
                <p className="text-sm font-bold tracking-widest uppercase gold-text">
                  Summit Soul
                </p>
                <p className="text-[10px] text-muted-custom tracking-wider uppercase">
                  Nepal Group
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-custom leading-relaxed max-w-xs mb-6">
              Nepal&apos;s leading adventure ecosystem. Uniting trekking,
              climbing, and air sports under one visionary brand.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/9779708075788"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                aria-label="WhatsApp"
                data-ocid="footer.whatsapp.link"
              >
                <MessageCircle size={15} className="text-muted-custom" />
              </a>
              <a
                href="mailto:apex8expedition@gmail.com"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                aria-label="Email"
                data-ocid="footer.email.link"
              >
                <Mail size={15} className="text-muted-custom" />
              </a>
              <a
                href="https://instagram.com/apex8expedition"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                aria-label="Instagram"
                data-ocid="footer.instagram.link"
              >
                <Instagram size={15} className="text-muted-custom" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2F5F7] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-sm text-muted-custom hover:text-[#D8B77A] transition-colors"
                    data-ocid={`footer.${link.label.toLowerCase()}.link`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2F5F7] mb-5">
              Our Brands
            </h4>
            <ul className="space-y-3">
              {BRANDS.map((b) => (
                <li key={b.name}>
                  <span className="text-sm text-muted-custom">{b.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="pt-8 border-t"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-custom">
              &copy; {year} Summit Soul Nepal Group. All rights reserved.
            </p>
            <p className="text-xs text-muted-custom">
              Built with ❤️ using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D8B77A] transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [showSplash, setShowSplash] = useState(
    () => !sessionStorage.getItem("splash_shown"),
  );

  const handleSplashDone = useCallback(() => {
    sessionStorage.setItem("splash_shown", "true");
    setShowSplash(false);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0B1216" }}>
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "rgba(27,42,51,0.95)",
            border: "1px solid rgba(216,183,122,0.25)",
            color: "#F2F5F7",
          },
        }}
      />

      {/* Intro splash */}
      <AnimatePresence>
        {showSplash && <IntroSplash onDone={handleSplashDone} />}
      </AnimatePresence>

      <Navbar />
      <main>
        <Hero />
        <EcosystemSection />
        <StatsSection />
        <VisionSection />
        <RoadmapSection />
        <PartnershipSection />
        <TestimonialsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
