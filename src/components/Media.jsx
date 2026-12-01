// Shows a photo or video, or a soft placeholder when no file is set yet.
export default function Media({ src, type = "image", alt = "", className = "", onClick }) {
  if (!src) {
    return (
      <div className={`media placeholder ${className}`} onClick={onClick} role="img" aria-label={alt || "Photo placeholder"}>
        <span>{type === "video" ? "🎬" : "📷"}</span>
        <small>Your {type === "video" ? "video" : "photo"} here</small>
      </div>
    );
  }
  if (type === "video") {
    return (
      <video className={`media ${className}`} src={src} controls playsInline preload="metadata" onClick={onClick} />
    );
  }
  return <img className={`media ${className}`} src={src} alt={alt} loading="lazy" onClick={onClick} draggable="false" />;
}
