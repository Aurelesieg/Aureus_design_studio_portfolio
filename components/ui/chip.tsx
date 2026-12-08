import Link from "next/link";
import type { ReactNode } from "react";
import type { IconName } from "./icons";
import { Icon } from "./icons";

type ChipProps = {
  label: string;
  icon?: IconName;
  active?: boolean;
  href?: string;
  className?: string;
};

export function Chip({ label, icon, active = false, href, className = "" }: ChipProps) {
  const classNames = `inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors ${active ? "border-transparent bg-text text-bg" : "text-text-muted hover:text-text"} ${className}`.trim();
  const content: ReactNode = <>{icon && <Icon name={icon} size={16} />}<span>{label}</span></>;

  if (href) {
    return <Link href={href} className={classNames}>{content}</Link>;
  }

  return <span className={classNames}>{content}</span>;
}
