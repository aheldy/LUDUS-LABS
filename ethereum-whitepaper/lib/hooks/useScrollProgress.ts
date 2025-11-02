import { useState, useEffect } from 'react';
import { getScrollProgress, isInSection } from '@/lib/utils';

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollProgress(getScrollProgress());
    };

    handleScroll(); // Initial call
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return scrollProgress;
}

export function useInSection(start: number, end: number) {
  const scrollProgress = useScrollProgress();
  return isInSection(scrollProgress, start, end);
}
