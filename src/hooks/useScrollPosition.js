import { useEffect, useState } from 'react';

/** Returns true once the page has scrolled past `threshold` pixels. */
export default function useScrollPosition(threshold = 20) {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const onScroll = () => setPassed(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return passed;
}
