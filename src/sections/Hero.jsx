import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { profile, socials } from "../data/portfolio.js";
import Button from "../components/ui/Button.jsx";
import TerminalWindow from "../components/ui/TerminalWindow.jsx";
import SocialLinks from "../components/SocialLinks.jsx";

const statusLines = [
  `whoami`,
  `${profile.name} — ${profile.role}`,
  `cat status.txt`,
  profile.status,
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-radial-glow pt-16 sm:pt-24"
    >
      <div className="container-page grid items-center gap-14 pb-20 sm:pb-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="eyebrow mb-5">{`// hello, world`}</p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-lg text-lg text-ink-soft dark:text-text-dark-soft">
            {profile.tagline}
          </p>
          <p className="mt-3 max-w-lg text-sm text-ink-soft dark:text-text-dark-soft">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={profile.resumeUrl} icon={Download} download>
              Download Résumé
            </Button>
            <SocialLinks socials={socials} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-full bg-accent/20 blur-3xl" />

          <div className="overflow-hidden rounded-[999px] border border-line shadow-xl dark:border-line-dark
                h-[200px] w-[160px]
                sm:h-[260px] sm:w-[200px]
                lg:h-[300px] lg:w-[230px]">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
          </div>
        </div>
          <TerminalWindow lines={statusLines} className="w-full max-w-sm" />
        </motion.div>
      </div>
    </section>
  );
}
