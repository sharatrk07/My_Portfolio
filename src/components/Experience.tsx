import { experience } from "../data";
import Section, { Tag } from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked" muted>
      <ol className="space-y-10">
        {experience.map((job) => (
          <li
            key={job.company}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                {job.role} <span className="text-teal-700 dark:text-teal-400">· {job.company}</span>
              </h3>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {job.period} · {job.location}
              </p>
            </div>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-teal-600">
              {job.points.map((pt) => (
                <li key={pt.slice(0, 24)}>{pt}</li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {job.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
