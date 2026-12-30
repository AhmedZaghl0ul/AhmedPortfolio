import { Badge } from "@/components/ui/badge";

export default function Experience() {
  const experiences = [
    {
      date: "Nov 2025 — Jun 2026",
      title: "Internship — Machine Learning Specialist",
      company: "Digital Egypt Pioneers (DEPI)",
      link: "https://depi.gov.eg/content/home",
      description:
        "Completed intensive applied training covering Machine Learning, Deep Learning, Computer Vision, and NLP — building and evaluating end-to-end models in Python.",
      skills: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "MediaPipe",
        "scikit-learn",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      date: "Aug 2025 — Oct 2025",
      title: "Internship — Machine Learning",
      company: "National Telecommunication Institute (NTI)",
      link: "https://www.nti.sci.eg/",
      description:
        "Built classical machine learning pipelines before progressing to Deep Learning architectures and Transfer Learning workflows for computer vision tasks.",
      skills: [
        "Python",
        "TensorFlow",
        "OpenCV",
        "scikit-learn",
        "Pandas",
        "NumPy",
      ],
    },
    {
      date: "Apr 2024 — Dec 2024",
      title: "Internship — Data Analyst Specialist",
      company: "Digital Egypt Pioneers (DEPI)",
      link: "https://depi.gov.eg/content/home",
      description:
        "Completed a practical training program focused on data cleaning, exploratory analysis, and dashboard visualization using Python, SQL, Power BI, and Tableau.",
      skills: [
        "Python",
        "SQL",
        "Power BI",
        "Tableau",
        "Excel",
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      date: "Jul 2023 — Sep 2023",
      title: "Internship — Python Training",
      company: "Thebes Academy",
      link: "https://www.thebes.edu.eg/",
      description:
        "Built a strong foundation in Python programming and core scientific libraries for data manipulation and visualization.",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib"],
    },
  ];

  return (
    <>
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-[calc(100vw)] bg-slate-950/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:z-auto lg:mx-0 lg:mb-8 lg:w-auto lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-base font-bold uppercase tracking-widest text-slate-200 sm:text-lg">
          Internships &amp; Training
        </h2>
      </div>
      <div>
        <ol className="group/list">
          {experiences.map((job) => (
            <li key={`${job.title}-${job.date}`} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <header
                  className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400 sm:col-span-2"
                  aria-label={job.date}
                >
                  {job.date}
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-200">
                    <div>
                      <a
                        className="inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link"
                        href={job.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${job.title} at ${job.company}`}
                      >
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                        <span>
                          {job.title} ·{" "}
                          <span className="inline-block">
                            {job.company}{" "}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </span>
                        </span>
                      </a>
                    </div>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                    {job.description}
                  </p>
                  <ul
                    className="mt-2 flex flex-wrap"
                    aria-label="Technologies used"
                  >
                    {job.skills.map((skill) => (
                      <li key={skill} className="mr-1.5 mt-2">
                        <Badge
                          variant="secondary"
                          className="rounded-full border-none bg-teal-400/10 px-3 py-1 font-mono text-xs font-medium leading-5 tracking-tight text-teal-300 hover:bg-teal-400/20"
                        >
                          {skill}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <a
            className="group inline-flex items-center font-semibold leading-tight text-slate-200"
            aria-label="View Full Resume"
            href="https://drive.google.com/file/d/1TBffMGpo_NIX13Z9WWXtrgp2HXu-3Wjs/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <span className="border-b border-transparent pb-px transition group-hover:border-teal-300 motion-reduce:transition-none">
                View Full Resume
              </span>
              <span className="whitespace-nowrap">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="ml-1 inline-block h-4 w-4 shrink-0 -translate-y-px transition-transform group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </span>
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
