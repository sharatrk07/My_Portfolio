import { profile } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { SocialLink } from "./Hero";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-1">
          <SocialLink href={profile.github} label="GitHub"><GitHubIcon /></SocialLink>
          <SocialLink href={profile.linkedin} label="LinkedIn"><LinkedInIcon /></SocialLink>
          <SocialLink href={`mailto:${profile.email}`} label="Email"><MailIcon /></SocialLink>
        </div>
      </div>
    </footer>
  );
}
