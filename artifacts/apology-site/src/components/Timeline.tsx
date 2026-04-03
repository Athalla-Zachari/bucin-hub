import { motion } from "framer-motion";

const timelineEvents = [
  { time: "The incident", desc: "My brain temporarily stopped working." },
  { time: "1 hour later", desc: "Realization sets in. Panic ensues." },
  { time: "1 day later", desc: "Drafting 47 different apology texts. Sending none." },
  { time: "Present day", desc: "Learning React and Tailwind to build this website." }
];

export function Timeline() {
  return (
    <section className="py-32 flex flex-col items-center">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        A timeline of my regret
      </motion.h2>

      <div className="max-w-2xl w-full relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
        
        {timelineEvents.map((event, index) => (
          <motion.div 
            key={index}
            className={`relative flex items-center mb-12 last:mb-0 ${
              index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
            } flex-row`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 z-10 ring-4 ring-background" />
            
            <div className="ml-12 md:ml-0 md:w-1/2 px-8">
              <div className={`p-6 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow ${
                index % 2 === 0 ? 'md:text-right md:mr-8' : 'md:text-left md:ml-8'
              }`}>
                <span className="text-sm font-bold text-primary tracking-wider uppercase mb-2 block font-sans">
                  {event.time}
                </span>
                <p className="text-xl font-handwriting text-foreground">
                  {event.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
