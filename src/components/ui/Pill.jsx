export default function Pill({ children, className = "" }) {
  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-xl
        border

        border-zinc-200
        dark:border-zinc-700

        bg-zinc-100
        dark:bg-zinc-800/70

        px-4
        py-2

        text-sm
        font-medium

        text-zinc-700
        dark:text-slate-300

        transition-all
        duration-200

        hover:bg-zinc-200
        dark:hover:bg-zinc-700

        hover:border-accent
        hover:text-accent

        ${className}
      `}
    >
      {children}
    </span>
  );
}