'use client';
import { ConsentProvider } from '../contexts/ConsentContext';
import { SkipLink } from '../components/SkipLink';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConsentProvider>
      <SkipLink />
      {children}
    </ConsentProvider>
  );
}
