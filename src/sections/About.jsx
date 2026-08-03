import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { education, profile } from "../data/portfolio.js";
import Section from "../components/ui/Section.jsx";
import Card from "../components/ui/Card.jsx";

const facts = [
  {
    icon: GraduationCap,
    label: "Education",
    value: `${education.degree}, ${education.institution}`,
    sub: `${education.duration}`,
  },
  {
    icon: Sparkles,
    label: "Currently",
    value: "Recent Information Technology Graduate",
    sub: profile.status,
  },
  {
    icon: MapPin,
    label: "Based in",
    value: profile.location,
    sub: "Open to remote & relocation",
  },
];

export default function About() {
  return (
    <Section id="about" eyebrow="about" title="A little about me">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <p className="max-w-xl text-base leading-relaxed text-ink-soft dark:text-text-dark-soft">
          {profile.summary} Outside of coursework, I spend most of my time building
          side projects end to end — from database schema to deployed UI — and
          sharpening problem-solving fundamentals through daily algorithm practice.
          I care about code that's easy for the next person to read, and products
          that feel fast and obvious to use.
        </p>

        <div className="space-y-4">
          {facts.map(({ icon: Icon, label, value, sub }, i) => (
            <Card key={label} delay={i * 0.08} className="flex items-start gap-4 p-5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent dark:bg-accent/15">
                <Icon size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-ink-soft dark:text-text-dark-soft">
                  {label}
                </p>
                <p className="mt-1 font-medium">{value}</p>
                <p className="mt-0.5 text-sm text-ink-soft dark:text-text-dark-soft">{sub}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
