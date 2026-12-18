"use client";

import React, { useState , useEffect, useRef} from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Mail,
  Star,
  Menu,
  X,
  Globe,
  Smartphone,
  Gamepad2,
  Box,
} from "lucide-react";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const focusAreas = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "Responsive full-stack apps, dashboards, and REST APIs using Next.js, React, Python, Node.js, and PHP.",
  },
  {
    icon: Smartphone,
    title: "Mobile & Software",
    desc: "Cross-platform mobile apps with Flutter & React Native, plus native Android in Kotlin & Java.",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    desc: "Interactive 2D/3D environments, gameplay mechanics, physics, and scripting in Unity and Godot.",
  },
  {
    icon: Box,
    title: "3D & Animation",
    desc: "3D modeling, texturing, rigging, lighting, and character/product animations in Blender.",
  },
];

const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "Kotlin", "Java", "C", "PHP", "HTML5", "CSS3"],
  },
  {
    title: "Frontend & Mobile",
    items: ["React", "Next.js", "React Native", "Flutter", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend & Databases",
    items: ["Node.js", "Express", "FastAPI", "MySQL", "PostgreSQL", "Firebase", "REST APIs", "Auth"],
  },
  {
    title: "3D, Game Dev & Tools",
    items: ["Blender 3D", "Unity", "Godot", "Git & GitHub", "Linux", "VS Code"],
  },
];

const fallbackProjects = [
  {
    id: 1,
    name: "Full-Stack Web Applications",
    language: "Next.js • Python",
    description: "Modern responsive interfaces and REST APIs built with Next.js, React, FastAPI, and Node.js.",
    html_url: "https://github.com/Uhuru4925",
    stargazers_count: 0,
  },
  {
    id: 2,
    name: "Interactive 2D/3D Games",
    language: "Unity • Godot",
    description: "Gameplay prototypes, physics systems, and interactive environments built from scratch.",
    html_url: "https://github.com/Uhuru4925",
    stargazers_count: 0,
  },
  {
    id: 3,
    name: "Blender 3D Assets & Animations",
    language: "Blender 3D",
    description: "Custom 3D modeling, lighting studies, rigging, and product animations.",
    html_url: "https://github.com/Uhuru4925",
    stargazers_count: 0,
  },
];

const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function PortfolioView({ repos }: { repos: Repo[] }) {
  const [activeNav, setActiveNav] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

const yearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (yearRef.current) {
      yearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  const displayProjects = repos.length > 0 ? repos : fallbackProjects;
  
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-neutral-100">
      {/* Top Animated Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-orange-600 to-amber-400 origin-left z-50"
      />

      {/* NAVBAR */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-40 px-[6%] py-5 flex items-center justify-between bg-gradient-to-b from-[#0b0b0b]/95 to-transparent backdrop-blur-md"
      >
        <a href="#home" className="flex items-center gap-2.5 font-serif text-lg font-medium">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-900 border border-white/20 grid place-items-center text-sm font-semibold text-white">
            G
          </span>
          <span>Gracious Khonje</span>
        </a>

        {/* Floating Pill Nav with Animated Active Indicator */}
        <nav className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
          {navLinks.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveNav(link.id)}
                className={`relative px-4 py-1.5 text-sm transition-colors ${
                  isActive ? "text-white" : "text-neutral-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-orange-500/15 border border-orange-500/30 -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.96 }}
          className="hidden md:inline-flex bg-orange-500 hover:bg-orange-400 text-[#0b0b0b] font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg shadow-orange-500/20 transition-colors"
        >
          Let&apos;s Talk
        </motion.a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-white"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.header>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-20 left-[6%] right-[6%] z-40 bg-[#141414] border border-white/10 rounded-2xl p-5 flex flex-col gap-3 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  setActiveNav(link.id);
                  setMobileOpen(false);
                }}
                className="text-neutral-300 hover:text-orange-400 py-1.5 text-sm"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

{/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen px-[6%] pt-24 pb-10 flex items-center relative overflow-hidden"
      >
        <div className="max-w-[1140px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Left: Portrait + Richer Burnt-Orange Studio Spotlight */}
          <div className="lg:col-span-6 relative flex justify-center items-end min-h-[420px] sm:min-h-[500px] lg:min-h-[560px]">
            {/* Wide Outer Burnt-Orange Aura */}
            <motion.div
              animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-[420px] h-[420px] sm:w-[620px] sm:h-[620px] lg:w-[680px] lg:h-[680px] top-[52%] left-[47%] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(249,115,22,0.88) 0%, rgba(217,70,8,0.62) 32%, rgba(154,52,18,0.34) 55%, rgba(11,11,11,0) 75%)",
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[400px] sm:max-w-[460px] lg:max-w-[500px] pointer-events-none"
            >
              <img
                src="/gracious.png"
                alt="Gracious Khonje"
                className="w-full h-auto max-h-[600px] object-contain scale-105 lg:scale-110 origin-bottom brightness-[0.80] contrast-[1.06] saturate-[0.90] drop-shadow-[0_24px_45px_rgba(0,0,0,0.9)] [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
              />
            </motion.div>
          </div>

          {/* Right: Editorial Copy Brought Closer to the Image */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end text-center lg:text-right z-10 lg:pr-4">
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.15}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.02] text-[11px] tracking-[0.18em] uppercase text-neutral-300 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </span>
              Available for collaborations &amp; projects
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.25}
              className="font-serif text-5xl sm:text-6xl xl:text-7xl font-medium leading-[1.06] tracking-tight mb-4"
            >
              Hi, I&apos;m <span className="text-orange-500 italic">Gracious.</span>
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.35}
              className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-neutral-400 font-medium mb-6"
            >
              Software &amp; Web Developer • Game Dev &amp; 3D Animator
            </motion.p>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.45}
              className="max-w-md text-neutral-300 text-[15px] sm:text-base leading-relaxed mb-8"
            >
              I build interactive digital experiences from the ground up — combining clean full-stack
              code, responsive interfaces, games, and 3D visuals in Blender.
            </motion.p>

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.55}
              className="flex flex-wrap items-center justify-center lg:justify-end gap-3.5"
            >
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-[#0b0b0b] font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-orange-500/25 transition-colors"
              >
                View Projects <ArrowRight size={16} />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 text-white font-medium text-sm px-6 py-3.5 rounded-full transition-colors"
              >
                <Mail size={16} /> Contact Me
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT & FOCUS AREAS */}
      <section id="about" className="px-[6%] py-24 border-t border-white/[0.08]">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <span className="block text-xs tracking-[0.22em] uppercase text-orange-500 mb-2.5">
            About Me
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium">
            Building across code, <em className="text-orange-500 italic">games</em> &amp; 3D.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-5 text-neutral-300 leading-relaxed"
          >
            <p>
              I&apos;m <strong className="text-white">Gracious Khonje</strong>, an aspiring developer
              and creator growing across <strong className="text-white">Software Development</strong>,{" "}
              <strong className="text-white">Web Development</strong>,{" "}
              <strong className="text-white">Game Development</strong>, and{" "}
              <strong className="text-white">Blender &amp; 3D Animation</strong>.
            </p>
            <p>
              I enjoy exploring how different systems work together—from REST APIs and mobile apps
              to interactive game mechanics and 3D asset pipelines.
            </p>
            <div className="inline-block px-4 py-3 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-200 text-sm">
              🎯 Goal: Becoming a well-rounded developer &amp; 3D creator, one project at a time.
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={idx * 0.08}
                  whileHover={{ y: -4 }}
                  className="bg-[#141414] border border-white/[0.08] hover:border-orange-500/40 rounded-2xl p-6 transition-colors"
                >
                  <Icon className="text-orange-500 mb-3" size={24} />
                  <h3 className="font-serif text-xl text-white mb-1.5">{area.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{area.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="skills" className="px-[6%] py-24 border-t border-white/[0.08]">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12"
        >
          <span className="block text-xs tracking-[0.22em] uppercase text-orange-500 mb-2.5">
            Tech Stack
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium">
            Technologies I&apos;m <em className="text-orange-500 italic">using</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx * 0.08}
              className="bg-[#141414] border border-white/[0.08] hover:border-orange-500/30 rounded-2xl p-7 transition-colors"
            >
              <h3 className="font-serif text-xl text-white mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -2, borderColor: "rgba(249,115,22,0.8)" }}
                    className="px-3.5 py-1.5 rounded-full text-xs bg-white/[0.03] border border-white/[0.08] text-neutral-200 hover:text-orange-400 transition-colors cursor-default"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GITHUB PROJECTS */}
      <section id="portfolio" className="px-[6%] py-24 border-t border-white/[0.08]">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-12">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="block text-xs tracking-[0.22em] uppercase text-orange-500 mb-2.5">
              Selected Work
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium">
              GitHub <em className="text-orange-500 italic">Projects</em>
            </h2>
          </motion.div>

          <a
            href="https://github.com/Uhuru4925"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-sm px-5 py-2.5 rounded-full transition-colors"
          >
            <GithubIcon size={16} /> View All on GitHub
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((repo, idx) => (
            <motion.article
              key={repo.id}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={idx * 0.08}
              whileHover={{ y: -6 }}
              className="bg-[#141414] border border-white/[0.08] hover:border-orange-500/45 rounded-2xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-[11px] uppercase tracking-widest text-orange-500 font-semibold">
                    {repo.language || "Project"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                    <Star size={13} /> {repo.stargazers_count}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-white mb-2.5 capitalize">
                  {repo.name.replace(/[-_]/g, " ")}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                  {repo.description ||
                    "Check out the source code and implementation details on GitHub."}
                </p>
              </div>

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:underline"
              >
                View Repository <ArrowRight size={14} />
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-[6%] py-24 border-t border-white/[0.08]">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-3xl mx-auto rounded-3xl border border-white/[0.08] p-10 sm:p-14 text-center"
          style={{
            background:
              "radial-gradient(circle at top left, rgba(234,88,12,0.22), #141414 62%)",
          }}
        >
          <span className="block text-xs tracking-[0.22em] uppercase text-orange-500 mb-3">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium mb-4">
            Let&apos;s build something <em className="text-orange-500 italic">great.</em>
          </h2>
          <p className="text-neutral-400 max-w-md mx-auto mb-7 text-sm sm:text-base">
            Open to software/web development projects, game dev collaborations, and 3D animation work.
          </p>

          <a
            href="mailto:khonjegracious4@gmail.com"
            className="inline-block font-serif text-xl sm:text-3xl text-orange-500 border-b border-orange-500/40 pb-1 mb-8 hover:text-orange-400 transition-colors"
          >
            khonjegracious4@gmail.com
          </a>

          <div className="flex flex-wrap justify-center gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              href="https://github.com/Uhuru4925"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-[#0b0b0b] font-semibold text-sm px-6 py-3 rounded-full transition-colors"
            >
              <GithubIcon size={16} /> GitHub
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="https://linkedin.com/in/gracious-khonje-3551aa334"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-sm px-6 py-3 rounded-full transition-colors"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="mailto:khonjegracious4@gmail.com"
              className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-sm px-6 py-3 rounded-full transition-colors"
            >
              <Mail size={16} /> Email Me
            </motion.a>
          </div>
        </motion.div>
      </section>

     <footer className="text-center py-7 px-[6%] border-t border-white/[0.08] text-xs text-neutral-500">
        © <span ref={yearRef}>2026</span> Gracious Khonje. Built with Next.js, Tailwind &amp; Motion.
      </footer>
    </div>
  );
}