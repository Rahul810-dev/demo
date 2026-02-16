import { motion } from 'motion/react';

interface WarriorAnimationProps {
  position: 'left' | 'right';
  emoji?: string;
}

export function WarriorAnimation({ position, emoji }: WarriorAnimationProps) {
  const isLeft = position === 'left';
  const defaultEmoji = isLeft ? '⚔️' : '🛡️';
  
  return (
    <motion.div
      className="text-7xl md:text-8xl"
      animate={{
        x: isLeft ? [0, 12, 0] : [0, -12, 0],
        scale: [1, 1.02, 0.98, 1],
      }}
      transition={{
        duration: 1.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.3))',
      }}
    >
      {emoji || defaultEmoji}
    </motion.div>
  );
}

/* 
DEVELOPER NOTE:
For production, replace emoji with:
- Lottie animation using lottie-react
- Or custom SVG with Framer Motion
- Or Spline 3D warrior models

Animation spec:
- translateX: ±12px
- scale: 0.98–1.02
- duration: 1.2s
- easing: ease-in-out
- loop: infinite
*/
