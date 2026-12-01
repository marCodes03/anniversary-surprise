// Shared page frame with an optional back button.
export default function Screen({ title, subtitle, onBack, backLabel = "Back to the box", children, className = "" }) {
  return (
    <main className={`screen ${className}`}>
      {onBack && (
        <button className="back" onClick={onBack}>
          ← {backLabel}
        </button>
      )}
      {title && <h1 className="title">{title}</h1>}
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {children}
    </main>
  );
}
