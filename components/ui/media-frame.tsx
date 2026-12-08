import Image from "next/image";

type MediaFrameProps = {
  src?: string;
  alt: string;
  ratio?: string;
};

export function MediaFrame({ src, alt, ratio = "4/5" }: MediaFrameProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${src ? "" : "flex items-center justify-center border border-border bg-bg-card"}`}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover grayscale" />
      ) : (
        <span className="font-mono text-xs text-text-muted">Photo</span>
      )}
    </div>
  );
}
