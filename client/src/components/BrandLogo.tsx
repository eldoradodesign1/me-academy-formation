/** ME Academy by Eldo — marque Mon Essentiel transparente, adaptée sans déformation aux thèmes clair et sombre. */
type BrandLogoProps = { className?: string; alt?: string };

export function BrandLogo({ className = "", alt = "Logo Mon Essentiel" }: BrandLogoProps) {
  return <span className={`me-logo ${className}`}>
    <img className="me-logo__color" src="/manus-storage/me-academy-wave-alpha-color_84ece181.png" alt={alt} />
    <img className="me-logo__white" src="/manus-storage/me-academy-wave-alpha-white_503b744e.png" alt="" aria-hidden="true" />
  </span>;
}
