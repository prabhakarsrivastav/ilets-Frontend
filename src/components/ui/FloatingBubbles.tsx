import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Bubble {
  id: number;
  size: number;
  left: string;
  duration: number;
  delay: number;
  color: string;
}

const FloatingBubbles = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const colors = ["bg-gold/20", "bg-primary/20", "bg-accent/10", "bg-white/10"];
    const newBubbles = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      size: Math.random() * 100 + 20, // 20px to 120px
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 20 + 10, // 10s to 30s
      delay: -Math.random() * 20, // Start mid-animation
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className={`absolute rounded-full ${bubble.color} backdrop-blur-[1px]`}
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
            bottom: -150,
          }}
          animate={{
            y: [0, -1000],
            x: [0, Math.sin(bubble.id) * 100, 0],
            opacity: [0, 0.4, 0],
            scale: [1, 1.1, 0.9, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingBubbles;
