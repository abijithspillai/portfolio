import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function SingleRowLogoCloud({
  label = "Tech Stack",
  items = [],
  intervalMs = 2400,
  chunkSize = 6,
}) {
  const sets = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    sets.push(items.slice(i, i + chunkSize));
  }

  const [activeSetIndex, setActiveSetIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (sets.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setActiveSetIndex((prev) => (prev + 1) % sets.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [sets.length, intervalMs, isPaused]);

  const currentItems = sets[activeSetIndex] || [];

  return (
    <div
      className="single-row-logo-cloud"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <span className="logo-cloud-label">{label}</span>

      <div className="logo-cloud-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSetIndex}
            className="logo-cloud-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {currentItems.map((item, idx) => (
              <motion.div
                key={item.name}
                className="logo-cloud-entry"
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{
                  duration: 0.32,
                  delay: idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img src={item.icon} alt={`${item.name} logo`} />
                <span>{item.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
