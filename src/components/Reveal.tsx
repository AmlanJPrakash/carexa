import { type ReactNode } from 'react';
import AnimatedContent from './AnimatedContent';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <AnimatedContent
      distance={56}
      direction="vertical"
      duration={0.8}
      ease="power3.out"
      blur={4}
      threshold={0.1}
      delay={delay / 1000}
      className={className}
    >
      {children}
    </AnimatedContent>
  );
}
