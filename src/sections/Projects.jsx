import { ExternalLink, Github } from "lucide-react";
import { projects } from "../data/portfolio.js";
import Section from "../components/ui/Section.jsx";
import Card from "../components/ui/Card.jsx";
import Pill from "../components/ui/Pill.jsx";
import Button from "../components/ui/Button.jsx";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="projects" title="Things I've built">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Card key={project.title} delay={i * 0.06} className="flex flex-col overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={640}
              height={360}
              loading="lazy"
              className="h-44 w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft dark:text-text-dark-soft">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Pill key={tech} className="px-2.5 py-1 text-xs">
                    {tech}
                  </Pill>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <Button
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  icon={Github}
                  className="flex-1"
                >
                  Code
                </Button>
                {project.demo && (
                  <Button
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                    icon={ExternalLink}
                    className="flex-1"
                  >
                    Live
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
