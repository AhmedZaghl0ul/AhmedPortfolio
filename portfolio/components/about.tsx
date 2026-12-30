export default function About() {
  return (
    <>
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-[calc(100vw)] bg-slate-950/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:z-auto lg:mx-0 lg:mb-8 lg:w-auto lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-base font-bold uppercase tracking-widest text-slate-200 sm:text-lg">
          About
        </h2>
      </div>
      <div className="space-y-4 text-slate-300/90 leading-relaxed">
        <p>
          I am an{" "}
          <span className="font-medium text-slate-100">AI Engineer</span>{" "}
          and Computer Science Teaching Assistant passionate about building
          intelligent systems that solve real-world problems. My core focus
          spans{" "}
          <span className="font-medium text-slate-100">Machine Learning</span>,{" "}
          <span className="font-medium text-slate-100">Deep Learning</span>,{" "}
          <span className="font-medium text-slate-100">Computer Vision</span>,
          and <span className="font-medium text-slate-100">Data Analysis</span>.
        </p>
        <p>
          I work across the full pipeline with{" "}
          <span className="font-medium text-slate-100">Python</span>,{" "}
          <span className="font-medium text-slate-100">TensorFlow</span>,{" "}
          <span className="font-medium text-slate-100">Keras</span>,{" "}
          <span className="font-medium text-slate-100">OpenCV</span>,{" "}
          <span className="font-medium text-slate-100">MediaPipe</span>,{" "}
          <span className="font-medium text-slate-100">scikit-learn</span>, and{" "}
          <span className="font-medium text-slate-100">FastAPI</span> — focused
          on deploying models that perform reliably in real-world conditions,
          not just inside notebooks.
        </p>
        <p>
          When I&apos;m not training models or mentoring students, I explore
          recent research in computer vision and look for meaningful open-source
          projects to contribute to.
        </p>
      </div>
    </>
  );
}
