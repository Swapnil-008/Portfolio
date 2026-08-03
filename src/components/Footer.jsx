import { profile, socials } from "../data/portfolio.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line dark:border-line-dark">
      <div className="container-page flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-ink-soft dark:text-text-dark-soft">
          © {year} {profile.name}. Built with React & Tailwind.
        </p>
        <SocialLinks socials={socials} />
      </div>
    </footer>
  );
}
