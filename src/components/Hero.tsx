import type { ReactNode } from "react";
import { highlights, profile } from "../data";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft background accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-teal-100/60 blur-3xl dark:bg-teal-500/10"
      />
      <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-36 sm:pb-28 sm:pt-44">
        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          <MapPinIcon /> {profile.location}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl font-semibold text-teal-700 dark:text-teal-400 sm:text-2xl">{profile.role}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.summary}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
          >
            Get in touch
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            <DownloadIcon /> Resume
          </a>
          <div className="ml-1 flex items-center gap-1">
            <SocialLink href={profile.github} label="GitHub"><GitHubIcon /></SocialLink>
            <SocialLink href={profile.linkedin} label="LinkedIn"><LinkedInIcon /></SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label="Email"><MailIcon /></SocialLink>
          </div>
        </div>

        <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{h.label}</dt>
              <dd className="order-first text-3xl font-bold text-zinc-900 dark:text-white">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
    >
      {children}
    </a>
  );
}
