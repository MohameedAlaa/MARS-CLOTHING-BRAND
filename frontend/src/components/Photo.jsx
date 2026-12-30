/** A wide campaign photo, in the smaller size for small screens. */
export function Banner({ name, alt, className = "", eager = false, sizes = "100vw" }) {
  return (
    <img
      src={`/img/${name}-2200.webp`}
      srcSet={`/img/${name}-1000.webp 1000w, /img/${name}-2200.webp 2200w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchpriority={eager ? "high" : undefined}
      className={`object-cover ${className}`}
    />
  );
}

export function ProductPhoto({ src, alt = "", className = "", eager = false, style }) {
  return (
    <img
      src={src}
      style={style}
      alt={alt}
      width="420"
      height="630"
      loading={eager ? "eager" : "lazy"}
      className={`aspect-[2/3] w-full bg-mist-light object-cover ${className}`}
    />
  );
}
