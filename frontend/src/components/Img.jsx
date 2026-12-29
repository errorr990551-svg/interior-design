import variants from '../content/image-variants.json';

// <img> for the site's own JPEGs that also offers WebP at several widths (see scripts/optimize-images.py).
// width/height default to the file's real size so the browser reserves space (no layout shift).
// <picture> uses display:contents so existing layout classes on the <img> keep working.
export default function Img({ src, sizes = '100vw', width, height, ...rest }) {
  const v = variants[src];
  if (!v) return <img src={src} width={width} height={height} {...rest} />;
  const base = src.replace(/\.jpg$/, '');
  const srcSet = v.widths.map((w) => `${base}${w === v.w ? '' : `-${w}`}.webp ${w}w`).join(', ');
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img src={src} width={width ?? v.w} height={height ?? v.h} {...rest} />
    </picture>
  );
}
