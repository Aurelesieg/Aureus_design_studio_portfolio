import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icons";

type ButtonProps = {
  variant?: "primary" | "outline";
  href?: string;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
};

export function Button({
  variant = "primary",
  href,
  arrow = false,
  className = "",
  children,
  onClick,
}: ButtonProps) {
  const baseClassName = "inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium transition-colors";
  const variantClassName = variant === "primary"
    ? "bg-accent text-accent-text hover:bg-accent-secondary"
    : "border border-border text-text hover:bg-bg-card";
  const combinedClassName = `${baseClassName} ${variantClassName} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={`flex size-7 items-center justify-center rounded-full ${variant === "primary" ? "bg-accent-text/15" : "border border-border"}`}>
          <Icon name="ArrowUpRight" size={16} />
        </span>
      )}
    </>
  );

  if (href) {
    return <Link href={href} className={combinedClassName} onClick={onClick}>{content}</Link>;
  }

  return <button type="button" className={combinedClassName} onClick={onClick}>{content}</button>;
}
