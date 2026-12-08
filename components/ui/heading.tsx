import type { ElementType } from "react";

type HeadingProps = {
  text: string;
  level?: 1 | 2 | 3;
  className?: string;
};

export function Heading({ text, level = 2, className = "" }: HeadingProps) {
  const Tag = `h${level}` as ElementType;
  const segments = text.split(/(\*[^*]+\*)/g);

  return (
    <Tag className={`font-sans text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl ${className}`.trim()}>
      {segments.map((segment, index) => {
        if (segment.startsWith("*") && segment.endsWith("*")) {
          return <em key={`${segment}-${index}`} className="font-serif font-normal italic">{segment.slice(1, -1)}</em>;
        }
        return <span key={`${segment}-${index}`}>{segment}</span>;
      })}
    </Tag>
  );
}
