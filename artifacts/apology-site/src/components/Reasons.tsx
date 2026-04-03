import { motion } from "framer-motion";

const reasons = [
  "I was being profoundly stubborn.",
  "I let my ego get in the way of something important.",
  "I forgot how lucky I am to even have you in my life.",
  "I completely misread the situation.",
  "I acted like an absolute idiot."
];

export function Reasons() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center">
      <div className="max-w-2xl w-full text-center space-y-12">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Let's review the facts.
        </motion.h2>

        <div className="space-y-6 text-left">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-6 bg-card rounded-2xl shadow-sm border border-border"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 1 : -1 }}
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold font-sans">
                {index + 1}
              </div>
              <p className="text-xl md:text-2xl font-handwriting text-foreground pt-1">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="font-handwriting text-3xl text-primary transform rotate-2 pt-8"
        >
          Is this enough groveling yet?
        </motion.div>
      </div>
    </section>
  );
}
