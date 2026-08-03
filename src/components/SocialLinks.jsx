import { Code2, Github, Linkedin, Mail } from "lucide-react";

const ICONS = { Github, Linkedin, Mail, Code2 };

export default function SocialLinks({ socials, className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map(({ label, href, icon }) => {
        const Icon = ICONS[icon];
        return (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line dark:border-line-dark text-ink-soft dark:text-text-dark-soft transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {Icon && <Icon size={17} strokeWidth={1.8} />}
          </a>
        );
      })}
    </div>
  );
}
