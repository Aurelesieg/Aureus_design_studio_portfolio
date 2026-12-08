import type { SVGProps } from "react";

export type IconName = "ArrowUpRight" | "Dot" | "Grid" | "Sparkle" | "Diamond" | "Dollar" | "Mail";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function ArrowUpRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  );
}

function DotIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <circle cx="8" cy="8" r="3" />
    </svg>
  );
}

function GridIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
    </svg>
  );
}

function SparkleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m8 1.75 1.55 4.7 4.7 1.55-4.7 1.55L8 14.25l-1.55-4.7-4.7-1.55 4.7-1.55L8 1.75Z" />
    </svg>
  );
}

function DiamondIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...props}>
      <path d="m3.25 2.75 9.5 0 2 3.25L8 14 1.25 6l2-3.25Z" />
      <path d="m1.5 6h13M6 3l-1 3 3 7 3-7-1-3" />
    </svg>
  );
}

function DollarIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M10.75 4.5C10.25 3.75 9.4 3.25 8 3.25c-1.65 0-2.75.85-2.75 2.1 0 3.15 5.5 1.15 5.5 4.3 0 1.3-1.15 2.35-2.9 2.35-1.35 0-2.45-.5-3.1-1.4M8 1.75v12.5" />
    </svg>
  );
}

function MailIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="m3 5 5 4 5-4" />
    </svg>
  );
}

const icons = {
  ArrowUpRight: ArrowUpRightIcon,
  Dot: DotIcon,
  Grid: GridIcon,
  Sparkle: SparkleIcon,
  Diamond: DiamondIcon,
  Dollar: DollarIcon,
  Mail: MailIcon,
} satisfies Record<IconName, (props: IconProps) => React.JSX.Element>;

export function Icon({ name, size = 16, ...props }: IconProps & { name: IconName }) {
  const IconComponent = icons[name];
  return <IconComponent size={size} {...props} />;
}
