import { cn } from "../../utils/cn.js";

const VARIANTS = {
  primary:
    "bg-ink text-paper dark:bg-text-dark dark:text-surface-dark hover:bg-accent hover:text-white dark:hover:bg-accent dark:hover:text-white",
  outline:
    "border border-line dark:border-line-dark text-ink dark:text-text-dark hover:border-accent hover:text-accent",
  ghost: "text-ink-soft dark:text-text-dark-soft hover:text-accent",
};

/**
 * Shared button/link element. Renders an <a> when `href` is passed,
 * otherwise a <button>, so it works for both actions and navigation.
 */
export default function Button({
  as = "button",
  href,
  variant = "primary",
  icon: Icon,
  iconPosition = "left",
  className = "",
  children,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none";
  const classes = cn(base, VARIANTS[variant], className);

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon size={16} strokeWidth={2} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={16} strokeWidth={2} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
