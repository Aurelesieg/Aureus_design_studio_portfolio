type SegmentedBarProps = {
  segments: number;
  filled: number;
};

export function SegmentedBar({ segments, filled }: SegmentedBarProps) {
  const count = Math.max(0, Math.floor(segments));
  const filledCount = Math.min(count, Math.max(0, Math.floor(filled)));

  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`h-1 flex-1 rounded-full ${index < filledCount ? "bg-accent" : "bg-border"}`}
        />
      ))}
    </div>
  );
}
