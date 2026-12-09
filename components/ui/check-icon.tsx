type CheckIconProps = {
  variant?: "check" | "dash";
  className?: string;
};

export function CheckIcon({ variant = "check", className = "" }: CheckIconProps) {
  return variant === "check" ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`size-4 shrink-0 ${className}`.trim()}>
      <path d="m3.25 8.25 3 3 6.5-6.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={`size-4 shrink-0 ${className}`.trim()}>
      <path d="M3.5 8h9" />
    </svg>
  );
}
