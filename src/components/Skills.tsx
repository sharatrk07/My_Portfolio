import { learning, skills } from "../data";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with" muted>
      <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="text-sm font-semibold text-zinc-900 dark:text-white">{s.group}</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span
                  key={i}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
                >
                  {i}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-sm">
        <span className="font-semibold text-zinc-900 dark:text-white">Currently learning: </span>
        {learning.join(" · ")}
      </p>
    </Section>
  );
}
