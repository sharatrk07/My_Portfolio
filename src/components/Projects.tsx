import { projects } from "../data";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import Section, { Tag } from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li
            key={p.name}
            className="flex flex-col rounded-2xl border border-zinc-200 p-6 transition-shadow hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{p.period}</p>
            <h3 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-white">{p.name}</h3>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400">{p.tagline}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed">
              {p.points.map((pt) => (
                <li key={pt.slice(0, 24)} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {p.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
            {p.code && (
              <a
                href={p.code}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-zinc-900 hover:text-teal-700 dark:text-white dark:hover:text-teal-400"
              >
                <GitHubIcon className="h-4 w-4" /> View code <ArrowUpRightIcon className="h-3.5 w-3.5" />
                <span className="sr-only">for {p.name} (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
