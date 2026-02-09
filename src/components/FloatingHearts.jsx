import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();
      const newHeart = {
        id,
        x: Math.random() * 100,
        scale: 0.5 + Math.random(),
        duration: 3 + Math.random() * 4,
        color: ['#ff69b4', '#ff1744', '#ad1457', '#e91e63', '#f48fb1'][Math.floor(Math.random() * 5)]
      };

      setHearts((prev) => [...prev, newHeart]);

      // Remove heart after animation to keep DOM clean
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, newHeart.duration * 1000);
    }, 800); // spawn rate

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0, scale: 0 }}
            animate={{ 
              y: "-10vh", 
              opacity: [0, 1, 1, 0], 
              scale: heart.scale,
              rotate: [0, 45, -45, 0] 
            }}
            transition={{ duration: heart.duration, ease: "easeOut" }}
            className="absolute text-4xl"
            style={{ color: heart.color }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingHearts;
