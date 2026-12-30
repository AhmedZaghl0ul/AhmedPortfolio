import { Badge } from "@/components/ui/badge";

interface SkillGroup {
  category: string;
  items: string[];
}

export default function Skills() {
  const skillGroups: SkillGroup[] = [
    {
      category: "AI & Deep Learning",
      items: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "MediaPipe",
        "scikit-learn",
        "XGBoost",
        "dlib",
        "LSTM",
        "Transfer Learning",
        "NLP",
      ],
    },
    {
      category: "Data Analysis & Visualization",
      items: [
        "SQL",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Power BI",
        "Tableau",
        "Excel",
      ],
    },
    {
      category: "Backend & Tools",
      items: ["FastAPI", "Git", "GitHub", "Kaggle", "Google Colab"],
    },
  ];

  return (
    <>
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-[calc(100vw)] bg-slate-950/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:z-auto lg:mx-0 lg:mb-8 lg:w-auto lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-base font-bold uppercase tracking-widest text-slate-200 sm:text-lg">
          Skills
        </h2>
      </div>
      <div className="space-y-8">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
              {group.category}
            </h3>
            <ul
              className="flex flex-wrap gap-2"
              aria-label={group.category}
            >
              {group.items.map((item) => (
                <li key={item}>
                  <Badge
                    variant="secondary"
                    className="rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 font-mono text-xs font-medium leading-5 tracking-tight text-teal-300 hover:bg-teal-400/20"
                  >
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
