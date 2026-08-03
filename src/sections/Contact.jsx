import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "../data/portfolio.js";
import Section from "../components/ui/Section.jsx";
import Card from "../components/ui/Card.jsx";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="contact" title="Let's talk">
      <Card className="flex flex-col items-start gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <h3 className="text-xl font-semibold sm:text-2xl">
            {profile.status}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-text-dark-soft">
            The fastest way to reach me is email — I try to reply within a day.
            Feel free to also connect on LinkedIn or check out my code on GitHub
            and LeetCode.
          </p>
        </div>

        <div className="grid w-full max-w-xs gap-3 sm:w-auto">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex items-center justify-between rounded-xl border border-line dark:border-line-dark px-5 py-3.5 text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              {label}
              <ArrowUpRight
                size={16}
                className="text-ink-soft transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:text-text-dark-soft"
              />
            </a>
          ))}
        </div>
      </Card>
    </Section>
  );
}
