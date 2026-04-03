import { motion } from "framer-motion";

const promises = [
  "I will never let my pride win again.",
  "I will listen first and talk second.",
  "I will make you your favorite coffee every morning for a month.",
  "I will admit when I am wrong (even when it hurts).",
  "I will never make you feel like you aren't my priority."
];

export function Promises() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-secondary/20 -skew-y-3 origin-top-left -z-10" />
      
      <div className="max-w-3xl w-full text-center space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            My solemn vows
          </h2>
          <p className="text-muted-foreground font-sans italic text-lg">
            (Legally binding, probably)
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {promises.map((promise, index) => (
            <motion.div
              key={index}
              className={`p-8 bg-card rounded-3xl shadow-sm border border-border/50 flex flex-col justify-center ${
                index === promises.length - 1 ? 'md:col-span-2' : ''
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="text-primary/30 mb-4 font-serif text-6xl leading-none h-8">"</div>
              <p className="text-xl md:text-2xl font-handwriting text-foreground">
                {promise}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
