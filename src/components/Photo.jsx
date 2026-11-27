export default function Photo({ photo, priority = false, sizes, width, height }) {
  const base = photo.src.replace(/&w=\d+$/, "");

  return (
    <img
      className={priority ? "hero-photo" : undefined}
      src={photo.src}
      srcSet={`${base}&w=700 700w, ${base}&w=1200 1200w, ${base}&w=1800 1800w`}
      sizes={sizes}
      alt={photo.alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      style={{ objectPosition: photo.position }}
    />
  );
}
