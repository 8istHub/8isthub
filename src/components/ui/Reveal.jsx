import { motion } from 'framer-motion';

/** Fades and lifts its children into view the first time they scroll on screen. */
export default function Reveal({ delay = 0, y = 24, className, children }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
