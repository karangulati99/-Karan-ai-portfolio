'use client';

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import ContactForm from "@/components/ContactForm";
import { useState, useEffect } from "react";

const projects = [
  {
    title: "Broadridge Reference Data Platform (Current)",
    description:
      "Building and optimizing CI/CD pipelines, complex SQL objects, and enterprise data integrations for Broadridge Reference Data Product Suites. Collaborating across Dev, QA, DevOps teams in Agile environment.",
    tags: ["CI/CD", "MS SQL Server", "Groovy", "TeamCity"],
    impact: "Ongoing — Dublin-based role",
  },
  {
    title: "Enterprise ETL Data Warehouse",
    description:
      "Streamlined ETL pipelines for Vodafone UK data warehouse using Oracle Data Integrator, PL/SQL, and UNIX, increasing data availability by 35.6%.",
    tags: ["ODI", "PL/SQL", "Data Warehouse"],
    impact: "35.6% availability increase",
  },
  {
    title: "Multi-Client Analytics Platform",
    description:
      "Delivered high-performance ETL solutions and reporting for banking/insurance clients, improving campaign efficiency by 58.5% and data quality by 40%.",
    tags: ["ETL", "Tableau", "Analytics"],
    impact: "58.5% efficiency gain",
  },
];

const testimonials = [
  {
    quote: "Exceptional problem-solver who consistently delivers robust, scalable solutions. Karan's SQL expertise and attention to detail made him invaluable to our team.",
    author: "Manager at EXL Analytics",
  },
  {
    quote: "Built mission-critical ETL workflows that improved our data reliability significantly. Great communicator and collaborator across teams.",
    author: "Tech Lead at Vodafone",
  },
];

const skills = [
  "SQL (T-SQL)",
  "ETL Development",
  "Data Integration",
  "MS SQL Server",
  "Python",
  "Talend",
  "Oracle Data Integrator",
  "CI/CD",
];

export default function Home() {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [typedText, setTypedText] = useState("");
  const fullText = "Turning messy data into reliable, scalable pipelines.";

  // Typing animation effect
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, []);

  // Scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeIn");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY) {
        setIsNavVisible(true);
      } else if (currentScrollY > 100) {
        setIsNavVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
      {/* Sticky Navigation */}
      <nav 
        className={`sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/95 transition-all duration-300 transform ${
          isNavVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{
          backgroundColor: '#ffffff',
          borderBottomColor: '#e5e5e5',
          color: '#000000'
        }}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#" className="text-lg font-semibold" style={{ color: '#000000' }}>
            Karan
          </a>
          <div className="hidden flex-wrap gap-8 text-sm md:flex">
            <a href="#about" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white" style={{ color: '#666666' }}>
              About
            </a>
            <a href="#projects" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white" style={{ color: '#666666' }}>
              Projects
            </a>
            <a href="/case-studies" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white" style={{ color: '#666666' }}>
              Case Studies
            </a>
            <a href="/faq" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white" style={{ color: '#666666' }}>
              FAQ
            </a>
            <a href="/resume" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white" style={{ color: '#666666' }}>
              Resume
            </a>
            <a href="#contact" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white" style={{ color: '#666666' }}>
              Contact
            </a>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </nav>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-12 md:px-10 lg:px-12">
        <header className="flex flex-col gap-10 pt-8">
          <section className="grid gap-10 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 via-white to-white p-10 dark:border-white/10 dark:bg-gradient-to-br dark:from-white/10 dark:via-white/5 dark:to-transparent md:grid-cols-[1.2fr_0.8fr]">
            <div className="flex flex-col gap-6">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-600 dark:text-zinc-400">
                Software Engineer — ETL Developer
              </p>
              <h1 className="text-4xl font-semibold leading-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400 md:text-5xl min-h-[120px]">
                {typedText}<span className="animate-pulse">|</span>
              </h1>
              <p className="text-lg text-gray-700 dark:text-zinc-300">
                I design and build robust ETL systems, optimize databases, and
                ship mission-critical data solutions. Specialized in SQL, data
                integration, and high-performance analytics infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#availability"
                  className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:scale-105 hover:shadow-lg dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500 inline-flex items-center gap-2"
                >
                  For Recruiters
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <Link
                  href="/resume"
                  className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-black transition-all hover:border-gray-600 hover:scale-105 dark:border-white/20 dark:text-white dark:hover:border-white/60"
                >
                  View Resume
                </Link>
                <a
                  href="#contact"
                  className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-black transition-all hover:border-gray-600 hover:scale-105 dark:border-white/20 dark:text-white dark:hover:border-white/60 inline-flex items-center gap-2"
                >
                  Contact
                  <span>✉</span>
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl border-l-4 border-l-blue-600 border-r border-t border-b border-gray-200 bg-white p-6 dark:border-l-blue-500 dark:border-r-white/10 dark:border-t-white/10 dark:border-b-white/10 dark:bg-black/40 transition-all hover:shadow-xl hover:-translate-y-1">
              <div>
                <p className="text-sm text-gray-600 dark:text-zinc-400">Current focus</p>
                <p className="text-lg font-semibold text-black dark:text-white">Enterprise ETL solutions</p>
              </div>
              <div className="grid gap-3 text-sm text-gray-700 dark:text-zinc-300">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3 dark:border-white/10">
                  <span>Data Accuracy</span>
                  <span className="font-semibold text-black dark:text-white">55%+ improvement</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-200 pb-3 dark:border-white/10">
                  <span>System Availability</span>
                  <span className="font-semibold text-black dark:text-white">35.6% increase</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Performance</span>
                  <span className="font-semibold text-black dark:text-white">Optimized pipelines</span>
                </div>
              </div>
            </div>
          </section>
        </header>

        <section id="about" className="grid gap-10 md:grid-cols-[1fr_1fr] scroll-animate">
          <div className="space-y-5">
            <h2 className="text-3xl font-semibold text-black dark:text-white">About</h2>
            <p className="text-gray-700 dark:text-zinc-300">
              As a Software Engineer – ETL Developer, I build and optimize
              data pipelines that power enterprise systems. My expertise spans
              complex SQL engineering, CI/CD automation, and cross-functional
              collaboration to deliver reliable, scalable data solutions.
            </p>
            <p className="text-gray-700 dark:text-zinc-300">
              I specialize in crafting high-performance database objects, managing
              vendor data integrations, and providing expert-level support that
              keeps systems running smoothly. Whether it's stored procedures,
              performance tuning, or end-to-end ETL workflows, I deliver results
              that matter.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/5 transition-all hover:shadow-xl hover:-translate-y-1">
            <h3 className="text-xl font-semibold text-black dark:text-white">Core Stack</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-800 dark:border-white/15 dark:bg-black/40 dark:text-zinc-200 transition-all hover:scale-110 hover:border-blue-500 hover:shadow-md cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-8 scroll-animate">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold text-black dark:text-white">Featured Projects</h2>
              <p className="text-gray-700 dark:text-zinc-300">
                Delivered ETL solutions with measurable business impact.
              </p>
            </div>
            <span className="rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-600 dark:border-white/10 dark:text-zinc-300">
              2020 — 2026
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-blue-400 hover:shadow-xl hover:-translate-y-2 dark:border-white/10 dark:bg-white/5 dark:hover:border-blue-400"
              >
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black dark:text-white">{project.title}</h3>
                  <p className="text-sm text-gray-700 dark:text-zinc-300">
                    {project.description}
                  </p>
                  <div className="rounded-lg bg-green-100 px-3 py-2 dark:bg-green-500/10">
                    <p className="text-xs font-semibold text-green-700 dark:text-green-300">
                      {project.impact}
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gray-300 px-3 py-1 text-xs text-gray-700 dark:border-white/15 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8 scroll-animate">
          <h2 className="text-3xl font-semibold text-black dark:text-white">What Others Say</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/5 transition-all hover:shadow-xl hover:-translate-y-1">
                <p className="mb-4 text-lg italic text-gray-800 dark:text-zinc-300">
                  "{testimonial.quote}"
                </p>
                <p className="text-sm font-semibold text-gray-600 dark:text-zinc-400">
                  — {testimonial.author}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="availability" className="grid gap-8 rounded-3xl border border-green-300 bg-gradient-to-br from-green-100 to-green-50 p-10 dark:border-white/10 dark:bg-gradient-to-br dark:from-green-500/10 dark:to-transparent scroll-animate">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-semibold text-green-700 dark:text-green-400">
                Available for Work
              </span>
            </div>
            <h2 className="text-3xl font-semibold text-black dark:text-white">For Recruiters & Hiring Managers</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-300 bg-white p-6 dark:border-white/10 dark:bg-black/40">
              <h3 className="mb-3 font-semibold text-black dark:text-zinc-100">Looking For</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                <li>✓ Full-time ETL & Data Engineering roles</li>
                <li>✓ Contract & freelance opportunities</li>
                <li>✓ Remote or Dublin-based positions</li>
                <li>✓ SQL development & pipeline optimization</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-300 bg-white p-6 dark:border-white/10 dark:bg-black/40">
              <h3 className="mb-3 font-semibold text-black dark:text-zinc-100">Why Hire Me</h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                <li>✓ 4+ years enterprise data engineering</li>
                <li>✓ Currently at Broadridge Ireland</li>
                <li>✓ Available for immediate start</li>
                <li>✓ MSc Business Analytics (UCD)</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
            >
              Let's Talk
            </a>
            <a
              href="/resume"
              className="rounded-full border border-gray-400 px-6 py-3 text-sm font-semibold text-black transition hover:border-gray-600 dark:border-white/20 dark:text-white dark:hover:border-white/60"
            >
              Download Full Resume
            </a>
          </div>
        </section>

        <section id="contact" className="grid gap-8 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-10 dark:border-white/10 dark:bg-gradient-to-br dark:from-white/10 dark:to-transparent md:grid-cols-[1.1fr_0.9fr] scroll-animate">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-black dark:text-white">Let's Build Together</h2>
            <p className="text-gray-700 dark:text-zinc-300">
              Have a data project that needs expert ETL development or want to discuss opportunities? Let's connect.
            </p>
            <div className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
              <p>Email: gulatikaran99@gmail.com</p>
              <p>Location: Dublin, Ireland · GMT+5:30</p>
              <p>Available: Immediately</p>
            </div>
          </div>
          <ContactForm />
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 py-8 text-sm text-gray-500 dark:border-white/10 dark:text-zinc-500 relative">
          <span>© 2026 Karan. All rights reserved.</span>
          <div className="flex gap-6 items-center">
            <a href="https://www.linkedin.com/in/karan-gulati-91222518b/" className="transition hover:text-black dark:hover:text-white hover:scale-110">
              LinkedIn
            </a>
            <a href="https://github.com/karangulati99" className="transition hover:text-black dark:hover:text-white hover:scale-110">
              GitHub
            </a>
            <a href="mailto:gulatikaran99@gmail.com" className="transition hover:text-black dark:hover:text-white hover:scale-110">
              Email
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="ml-4 rounded-full bg-blue-600 p-2 text-white transition-all hover:bg-blue-700 hover:scale-110 hover:shadow-lg dark:bg-blue-600 dark:hover:bg-blue-500"
              title="Back to top"
            >
              ↑
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
