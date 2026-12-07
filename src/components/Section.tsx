import { useEffect, useRef, type ReactNode } from "react";

/** Adds the `is-visible` class once the element scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  muted?: boolean;
};

export default function Section({ id, eyebrow, title, children, muted }: Props) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={muted ? "bg-zinc-50 dark:bg-zinc-900/40" : undefined}
    >
      <div ref={ref} className="reveal mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-600/20 dark:bg-teal-400/10 dark:text-teal-300 dark:ring-teal-400/20">
      {children}
    </li>
  );
}
