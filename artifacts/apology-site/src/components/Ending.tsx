import { motion } from "framer-motion";

export function Ending() {
  return (
    <section className="py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-2xl mx-auto space-y-8"
      >
        <p className="text-2xl md:text-3xl font-sans text-foreground leading-relaxed">
          But in all seriousness... I am truly sorry. You mean the world to me, and I promise to do better.
        </p>
        <p className="text-4xl md:text-5xl font-handwriting text-primary transform rotate-1 pt-8">
          Yours, always.
        </p>
      </motion.div>
    </section>
  );
}
