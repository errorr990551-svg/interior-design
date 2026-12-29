// An image with its visible caption. Renders are always labelled as renders.
export default function Figure({ image, eager = false, className = '', imgClassName = '' }) {
  return (
    <figure className={className}>
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={eager ? undefined : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
        className={`w-full h-auto rounded-2xl ${imgClassName}`}
      />
      {image.caption && <figcaption className="mt-3 text-xs opacity-65 leading-relaxed">{image.caption}</figcaption>}
    </figure>
  );
}
