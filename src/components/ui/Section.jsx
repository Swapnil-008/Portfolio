import { motion } from "framer-motion";

/**
 * Consistent section shell: id for nav anchoring, a mono "// comment"
 * style eyebrow, a display heading, and a fade-up reveal on scroll.
 */
export default function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`pt-10 pb-8 sm:pt-12 sm:pb-10 ${className}`}>
      <div className="container-page">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-12 sm:mb-16"
          >
            {eyebrow && <p className="eyebrow mb-3">{`// ${eyebrow}`}</p>}
            {title && (
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
