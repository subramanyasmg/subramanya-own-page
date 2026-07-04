import { Briefcase, Users } from "lucide-react";
import { experience } from "../data/resume";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <h2
        id="experience-heading"
        className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
      >
        Experience
      </h2>

      <ul role="list" className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {experience.map((item, index) => (
          <li key={`${item.company}-${item.project}`}>
            <Reveal delayMs={(index % 3) * 90} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-5 shadow-sm transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-slate-300 hover:border-l-blue-600 hover:shadow-lg dark:border-slate-800 dark:border-l-blue-500 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:border-l-blue-500">
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.company}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.project}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={14} aria-hidden="true" className="shrink-0 text-slate-400 dark:text-slate-500" />
                    <strong className="font-medium text-slate-800 dark:text-slate-200">Role:</strong> {item.role}
                  </span>
                  {item.team && (
                    <span className="flex items-center gap-1.5">
                      <Users size={14} aria-hidden="true" className="shrink-0 text-slate-400 dark:text-slate-500" />
                      <strong className="font-medium text-slate-800 dark:text-slate-200">Team:</strong> {item.team}
                    </span>
                  )}
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.description}
                </p>

                <ul role="list" className="mt-4 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <li
                      key={t}
                      className="cursor-default rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 transition-all duration-200 ease-premium hover:-translate-y-0.5 hover:scale-105 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
