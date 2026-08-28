/** ME Academy by Eldo — marque Mon Essentiel transparente, adaptée sans déformation aux thèmes clair et sombre. */
type BrandLogoProps = { className?: string; alt?: string };

export function BrandLogo({ className = "", alt = "Logo Mon Essentiel" }: BrandLogoProps) {
  return <span className={`me-logo ${className}`}>
    <img className="me-logo__color" src="/manus-storage/me-academy-logo-color-transparent_1f58281c.png" alt={alt} />
    <img className="me-logo__white" src="/manus-storage/me-academy-logo-white-transparent_7d4f888d.png" alt="" aria-hidden="true" />
  </span>;
}
