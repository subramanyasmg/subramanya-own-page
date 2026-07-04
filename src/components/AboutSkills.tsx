import About from "./About";
import Skills from "./Skills";

// About and Skills share one banded region, laid out as two columns from
// lg up (About left, Skills right with a divider) and stacked on mobile.
export default function AboutSkills() {
  return (
    <div className="border-y border-slate-200/80 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-900/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-8 lg:py-24">
        <About />
        <Skills />
      </div>
    </div>
  );
}
