import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center relative">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="space-y-8"
      >
        <motion.p 
          className="text-primary font-medium tracking-widest uppercase text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          A formal declaration of regret
        </motion.p>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-tight">
          I really, really <br/>
          <span className="italic text-primary font-light relative inline-block">
            messed up.
            <motion.svg 
              className="absolute -bottom-4 left-0 w-full h-4 text-secondary/50" 
              viewBox="0 0 200 20" 
              preserveAspectRatio="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
            >
              <path 
                d="M 0,10 Q 50,20 100,10 T 200,10" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.svg>
          </span>
        </h1>

        <motion.div 
          className="font-handwriting text-3xl md:text-5xl text-muted-foreground mt-8 transform -rotate-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          (And yes, I made a whole website about it)
        </motion.div>
      </motion.div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <p className="text-sm uppercase tracking-widest mb-2 font-sans">Scroll for groveling</p>
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
