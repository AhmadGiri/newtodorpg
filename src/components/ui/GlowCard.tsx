import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

export default function GlowCard({
  children,
  className = '',
}: Props) {
  return (
    <div
      className={`surface p-5 transition-colors duration-200 hover:border-[#454b3d] ${className}`}
    >
      {children}
    </div>
  );
}
