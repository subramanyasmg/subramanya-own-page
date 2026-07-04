import { GraduationCap } from "lucide-react";
import { education } from "../data/resume";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <h2
          id="education-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          Education
        </h2>

        <ul role="list" className="mt-8 grid gap-4 sm:grid-cols-2">
          {education.map((item, index) => (
            <li key={item.degree}>
              <Reveal
                delayMs={index * 100}
                className="flex h-full items-start gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
              >
                <GraduationCap className="mt-1 shrink-0 text-blue-700 dark:text-blue-400" size={22} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.degree}</h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{item.institution}</p>
                  {item.affiliation && (
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.affiliation}</p>
                  )}
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.year}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
