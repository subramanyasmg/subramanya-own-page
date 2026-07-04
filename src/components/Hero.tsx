import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/resume";

export default function Hero() {
  const telHref = `tel:${profile.contact.phone.replace(/\s+/g, "")}`;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white dark:from-slate-900/60 dark:via-slate-950 dark:to-slate-950"
    >
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <h1
          id="hero-heading"
          className="animate-hero-in text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
        >
          {profile.name}
        </h1>
        <p className="animate-hero-in animate-hero-in-1 mt-3 text-lg font-medium text-slate-600 sm:text-xl dark:text-slate-400">
          {profile.title}
        </p>
        <p className="animate-hero-in animate-hero-in-2 mx-auto mt-4 max-w-2xl text-base text-slate-700 sm:text-lg dark:text-slate-300">
          {profile.intro}
        </p>

        <ul
          role="list"
          aria-label="Contact details"
          className="animate-hero-in animate-hero-in-3 mx-auto mt-8 flex max-w-xl flex-col items-stretch gap-3 text-sm text-slate-700 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center dark:text-slate-300"
        >
          <li>
            <a
              href={`mailto:${profile.contact.email}`}
              className="flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 break-all shadow-sm transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-700 hover:shadow-md sm:break-normal dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-400 dark:hover:text-blue-300"
            >
              <Mail size={16} aria-hidden="true" className="shrink-0" />
              {profile.contact.email}
            </a>
          </li>
          <li>
            <a
              href={telHref}
              className="flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-400 dark:hover:text-blue-300"
            >
              <Phone size={16} aria-hidden="true" className="shrink-0" />
              {profile.contact.phone}
            </a>
          </li>
          <li className="flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <MapPin size={16} aria-hidden="true" className="shrink-0" />
            {profile.contact.location}
          </li>
        </ul>
      </div>
    </section>
  );
}
