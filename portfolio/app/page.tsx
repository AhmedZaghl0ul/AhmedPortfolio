"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Nav from "@/components/nav";
import About from "@/components/about";
import WorkExperience from "@/components/work-experience";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import MouseFollower from "@/components/mouse-follower";

const RESUME_URL =
  "https://drive.google.com/file/d/1NOmGol4pyIqAQMTgpK7716Dw8H-AbfYz/view?usp=sharing";
const EMAIL_ADDRESS = "a7m.zaghl0ul@gmail.com";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = [
      "about",
      "work-experience",
      "internships-and-training",
      "skills",
      "projects",
      "contact",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (
          element &&
          element.offsetTop <= scrollPosition &&
          element.offsetTop + element.offsetHeight > scrollPosition
        ) {
          setActiveSection(section);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-950 text-slate-300 selection:bg-teal-300 selection:text-teal-900">
      <MouseFollower />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-20">
            <div>
              <div className="mb-5">
                <Image
                  src="/profile.jpg"
                  alt="Ahmed Alaa Zaghloul"
                  width={96}
                  height={96}
                  className="rounded-full object-cover object-top ring-2 ring-slate-700 transition-all duration-300 hover:ring-teal-400"
                  style={{ width: 96, height: 96 }}
                  priority
                />
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
                <a href="/">Ahmed Alaa Zaghloul</a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                AI Engineer · Computer Vision &amp; Deep Learning
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                Building reliable, real-world AI systems from raw video and data
                to production APIs.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/25 bg-teal-400/10 px-2.5 py-1 font-medium text-teal-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden="true" />
                  Open to opportunities
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Egypt
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-teal-300 px-3.5 py-2 text-xs font-semibold text-teal-950 transition hover:bg-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  View Resume
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-md border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-teal-300/60 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  Get In Touch
                </a>
              </div>

              <Nav activeSection={activeSection} />
            </div>

            <ul
              className="ml-1 mt-8 flex items-center"
              aria-label="Social media"
            >
              <li className="mr-5 text-xs">
                <a
                  className="block text-slate-400 transition hover:text-teal-300"
                  href="https://github.com/AhmedZaghl0ul"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="sr-only">GitHub</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                </a>
              </li>
              <li className="mr-5 text-xs">
                <a
                  className="block text-slate-400 transition hover:text-teal-300"
                  href="https://www.linkedin.com/in/ahmedalaazaghloul/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                  </svg>
                </a>
              </li>
              <li className="mr-5 text-xs">
                <a
                  className="block text-slate-400 transition hover:text-teal-300"
                  href="https://x.com/AhmedAlaa839958"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="sr-only">X (Twitter)</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </li>
              <li className="mr-5 text-xs">
                <a
                  className="block text-slate-400 transition hover:text-teal-300"
                  href={`mailto:${EMAIL_ADDRESS}`}
                >
                  <span className="sr-only">Email</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </li>
            </ul>
          </header>
          <main id="content" className="pb-20 pt-20 lg:w-1/2 lg:py-20">
            <section
              id="about"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="About me"
            >
              <About />
            </section>
            <section
              id="work-experience"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Work experience"
            >
              <WorkExperience />
            </section>
            <section
              id="internships-and-training"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Internships & Training"
            >
              <Experience />
            </section>
            <section
              id="skills"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Technical skills"
            >
              <Skills />
            </section>
            <section
              id="projects"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Selected projects"
            >
              <Projects />
            </section>
            <section
              id="contact"
              className="mb-16 scroll-mt-16 md:mb-20 lg:mb-24 lg:scroll-mt-24"
              aria-label="Contact me"
            >
              <Contact />
            </section>
            <footer className="max-w-md border-t border-slate-800/80 pb-16 pt-8 text-sm text-slate-400 sm:pb-0">
              <p>
                © {new Date().getFullYear()} Ahmed Alaa Zaghloul. Built with{" "}
                <a
                  href="https://nextjs.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-slate-300 hover:text-teal-300"
                >
                  Next.js
                </a>{" "}
                and{" "}
                <a
                  href="https://tailwindcss.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-slate-300 hover:text-teal-300"
                >
                  Tailwind CSS
                </a>
                .
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="hover:text-teal-300"
                >
                  {EMAIL_ADDRESS}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://github.com/AhmedZaghl0ul"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-teal-300"
                >
                  GitHub
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-teal-300"
                >
                  Resume
                </a>
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
