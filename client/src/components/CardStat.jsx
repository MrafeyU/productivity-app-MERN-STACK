import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function CardStat({ color = "gray", title, value, icon }) {
  const [animatedValue, setAnimatedValue] = useState(0);

  const colorClasses = {
    success: "bg-green-500",
    warning: "bg-yellow-400",
    info: "bg-blue-500",
    purple: "bg-purple",
    gray: "bg-gray-400",
  };

  // Animate number increment
  useEffect(() => {
    let start = 0;
    const duration = 800; // ms
    const increment = value / (duration / 16); // assuming ~60fps
    const counter = setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        clearInterval(counter);
      }
      setAnimatedValue(Math.round(start));
    }, 16);

    return () => clearInterval(counter);
  }, [value]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className={`${colorClasses[color]} rounded-xl p-5 flex flex-col justify-between text-white shadow-md`}
      >
        <div className="flex items-center justify-between">
          <div className="bg-white/20 rounded-full p-2">{icon}</div>
          <motion.span
            key={animatedValue}
            className="text-2xl font-bold"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {animatedValue}
          </motion.span>
        </div>
        <p className="mt-4 text-sm font-medium">{title}</p>
      </motion.div>
    </AnimatePresence>
  );
}
