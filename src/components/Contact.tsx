import { useState, type FormEvent } from "react";
import { profile } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import Section from "./Section";

// Web3Forms public access key (safe to expose; it only allows sending messages to my inbox)
const ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) || "bfe77181-53a0-4013-856e-e662670dc27f";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Without a Web3Forms key, fall back to the visitor's email app.
    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      data.append("access_key", ACCESS_KEY);
      data.append("subject", `New portfolio message from ${data.get("name")}`);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const input =
    "mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white";

  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together" muted>
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-lg leading-relaxed">
            I'm open to new opportunities and collaborations. Send a message and I'll get back to you soon.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 hover:text-teal-700 dark:hover:text-teal-400">
                <MailIcon /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-teal-700 dark:hover:text-teal-400">
                <LinkedInIcon /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-teal-700 dark:hover:text-teal-400">
                <GitHubIcon /> github.com/sharatrk07
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-3">
          {/* Spam trap for bots (hidden from people) */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-zinc-900 dark:text-white">
              Name
              <input name="name" required autoComplete="name" className={input} placeholder="Your name" />
            </label>
            <label className="block text-sm font-medium text-zinc-900 dark:text-white">
              Email
              <input name="email" type="email" required autoComplete="email" className={input} placeholder="you@example.com" />
            </label>
          </div>
          <label className="block text-sm font-medium text-zinc-900 dark:text-white">
            Message
            <textarea name="message" required rows={5} className={input} placeholder="How can I help?" />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && <span className="text-teal-700 dark:text-teal-400">Thanks! Your message has been sent.</span>}
              {status === "error" && (
                <span className="text-red-600 dark:text-red-400">
                  Something went wrong. Please email me at {profile.email}.
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
