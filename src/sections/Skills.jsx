import { skills } from "../data/portfolio.js";
import Section from "../components/ui/Section.jsx";
import Card from "../components/ui/Card.jsx";
import Pill from "../components/ui/Pill.jsx";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="skills"
      title="Tools I reach for"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {skills.map(({ category, items }, i) => (
          <Card
            key={category}
            delay={i * 0.06}
            className="p-8"
          >
            <h3 className="mb-5 text-sm font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-slate-400">
              {category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {items.map((item) => (
                <Pill key={item}>
                  {item}
                </Pill>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}