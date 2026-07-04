import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/resume";
import Reveal from "./Reveal";

export default function Footer() {
  const telHref = `tel:${profile.contact.phone.replace(/\s+/g, "")}`;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-slate-900 text-slate-300 dark:bg-slate-950"
    >
      <Reveal className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Contact
        </h2>

        <ul
          role="list"
          aria-label="Contact details"
          className="mt-6 flex flex-col items-center gap-3 text-sm sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8"
        >
          <li>
            <a
              href={`mailto:${profile.contact.email}`}
              className="flex items-center gap-2 rounded-sm transition-colors duration-200 hover:text-blue-300"
            >
              <Mail size={16} aria-hidden="true" className="shrink-0" />
              {profile.contact.email}
            </a>
          </li>
          <li>
            <a
              href={telHref}
              className="flex items-center gap-2 rounded-sm transition-colors duration-200 hover:text-blue-300"
            >
              <Phone size={16} aria-hidden="true" className="shrink-0" />
              {profile.contact.phone}
            </a>
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" className="shrink-0" />
            {profile.contact.location}
          </li>
        </ul>

        <p className="mt-4 text-sm text-slate-400">Languages: {profile.contact.languages.join(", ")}</p>

        <p className="mt-8 border-t border-slate-800 pt-6 text-xs text-slate-400">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </Reveal>
    </footer>
  );
}
