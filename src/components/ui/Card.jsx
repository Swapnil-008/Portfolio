import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  delay = 0,
  as = "div",
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      whileHover={{ y: -5 }}
      className={`
        rounded-2xl
        border
        border-line
        dark:border-zinc-800
        bg-white
        dark:bg-zinc-900/80
        shadow-card
        dark:shadow-card-dark
        backdrop-blur-sm
        transition-all
        duration-300
        hover:border-accent/50
        hover:shadow-xl
        ${className}
      `}
    >
      {children}
    </Component>
  );
}