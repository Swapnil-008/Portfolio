import { Award, BadgeCheck, Briefcase } from "lucide-react";
import { experience } from "../data/portfolio.js";
import Section from "../components/ui/Section.jsx";
import Card from "../components/ui/Card.jsx";

const ICONS = {
  work: Briefcase,
  achievement: Award,
  certification: BadgeCheck,
};

export default function Experience() {
  return (
    <Section id="experience" eyebrow="experience" title="Where I've spent my time">
      <div className="space-y-4">
        {experience.map((item, i) => {
          const Icon = ICONS[item.type] ?? Award;
          return (
            <Card key={item.title} delay={i * 0.06} className="flex gap-5 p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent dark:bg-accent/15">
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-medium">{item.title}</h3>
                  <span className="font-mono text-xs text-ink-soft dark:text-text-dark-soft">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-accent">{item.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-text-dark-soft">
                  {item.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
