// Local responsive derivatives keep the website independent of image services.
export default function PropertyImage({ src, alt, width, height, sizes = "(max-width: 767px) 100vw, 50vw", className, priority = false }) {
  const smallSrc = src.replace(/\/([^/]+)\.webp$/, "/responsive/$1-640.webp");
  return (
    <img src={src} srcSet={width > 800 ? `${smallSrc} 640w, ${src} ${width}w` : undefined} sizes={width > 800 ? sizes : undefined} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding={priority ? "auto" : "async"} className={className} />
  );
}
