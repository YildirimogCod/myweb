import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px', ...options });
  return { ref, inView };
}
