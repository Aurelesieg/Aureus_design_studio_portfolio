import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-3xl border border-border bg-bg-card p-6 ${className}`.trim()}>
      {children}
    </div>
  );
}
