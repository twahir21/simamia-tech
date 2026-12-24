import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  /** Drawn over the screen. Position it in percent of the screen. */
  children?: React.ReactNode;
}

export function Phone({ src, alt, sizes, preload, className = "", children }: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border-[6px] border-navy-deep bg-white shadow-[0_24px_48px_-16px_rgba(6,33,61,0.45)] ${className}`}
    >
      <Image src={src} alt={alt} width={720} height={1338} sizes={sizes} preload={preload} className="h-auto w-full" />
      {children}
    </div>
  );
}
