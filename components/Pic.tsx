type Props = { name: string; alt: string; sizes: string; className?: string; eager?: boolean; wide?: boolean; position?: string };

/** Local, pre-sized WebP with a real srcset (next/image runs unoptimized in this project). */
export function Pic({ name, alt, sizes, className, eager, wide, position }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`/img/${name}-1600.webp`}
      srcSet={`/img/${name}-760.webp 760w, /img/${name}-1600.webp 1600w${wide ? `, /img/${name}-1920.webp 1920w` : ""}`}
      sizes={sizes}
      width={1600}
      height={1067}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
