import { profile } from "../data/resume";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20">
      <Reveal>
        <h2
          id="about-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          About
        </h2>
        <p className="mt-5 max-w-prose text-base leading-loose text-pretty text-slate-700 sm:text-lg dark:text-slate-300">
          {profile.summary}
        </p>
      </Reveal>
    </section>
  );
}
