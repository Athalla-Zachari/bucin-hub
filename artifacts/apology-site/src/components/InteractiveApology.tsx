import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Confetti } from "./Confetti";

export function InteractiveApology() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isDodging, setIsDodging] = useState(false);

  const dodgeButton = () => {
    if (!isDodging) setIsDodging(true);
    const newX = (Math.random() - 0.5) * 300;
    const newY = (Math.random() - 0.5) * 200;
    setNoPosition({ x: newX, y: newY });
  };

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center relative py-20">
      {accepted && <Confetti />}
      
      <div className="text-center space-y-12 max-w-2xl relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-4xl md:text-6xl font-bold">
            So, what do you say?
          </h2>
          <p className="text-xl text-muted-foreground italic font-sans">
            (Please don't make me build another page)
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div 
              key="buttons"
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 pt-12 relative"
            >
              <button
                onClick={() => setAccepted(true)}
                className="px-12 py-4 bg-primary text-primary-foreground rounded-full text-xl font-bold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all active:scale-95 font-sans"
              >
                I forgive you
              </button>

              <motion.button
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseEnter={dodgeButton}
                onClick={dodgeButton}
                className="px-12 py-4 bg-secondary text-secondary-foreground rounded-full text-xl font-bold shadow-sm border border-border absolute md:relative z-20 font-sans"
              >
                Absolutely not
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="pt-12 space-y-6"
            >
              <h3 className="text-5xl md:text-7xl font-handwriting text-primary transform -rotate-3">
                Best decision ever!
              </h3>
              <p className="text-2xl font-sans text-foreground">
                Thank you for being so wonderful.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
