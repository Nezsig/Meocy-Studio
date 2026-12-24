'use client';
import { MotionConfig } from 'framer-motion';
import { ConsentProvider } from '../contexts/ConsentContext';
import { SkipLink } from '../components/SkipLink';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConsentProvider>
        {/* Visitors who ask for reduced motion get no transform/slide animations (opacity fades remain). */}
        <MotionConfig reducedMotion="user">
          <SkipLink />
          {children}
        </MotionConfig>
    </ConsentProvider>
  );
}
