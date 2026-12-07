import { education } from "../data";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <ul className="grid gap-6 sm:grid-cols-2">
        {education.map((e) => (
          <li key={e.school} className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{e.period}</p>
            <h3 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-white">{e.degree}</h3>
            <p className="mt-1">{e.school}</p>
            <p className="mt-3 text-sm font-semibold text-teal-700 dark:text-teal-400">{e.score}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
