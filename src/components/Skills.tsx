import { skills } from "../data/resume";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 lg:border-l lg:border-slate-200 lg:pl-12 dark:lg:border-slate-800"
    >
      <Reveal delayMs={100}>
        <h2
          id="skills-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          Skills
        </h2>

        <div className="mt-8">
          <h3 className="text-sm font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
            Key Impact Areas
          </h3>
          <ul role="list" className="mt-3 flex flex-wrap gap-2">
            {skills.keyImpactAreas.map((skill) => (
              <li
                key={skill}
                className="cursor-default rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800 ring-1 ring-blue-200 transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:scale-105 hover:shadow-sm dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-900"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="text-sm font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
            Technical Purview
          </h3>
          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            {skills.technicalPurview.map((group) => (
              <div key={group.category}>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">{group.category}</h4>
                <ul role="list" className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="cursor-default rounded-md border border-slate-200 bg-white px-2.5 py-1 text-sm text-slate-700 transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:scale-105 hover:border-blue-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-sm font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
            Soft Skills
          </h3>
          <ul role="list" className="mt-3 flex flex-wrap gap-2">
            {skills.softSkills.map((skill) => (
              <li
                key={skill}
                className="cursor-default rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:scale-105 hover:border-blue-400 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
