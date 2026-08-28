/** ME Academy by Eldo — marque Mon Essentiel transparente, adaptée sans déformation aux thèmes clair et sombre. */
type BrandLogoProps = { className?: string; alt?: string };

export function BrandLogo({ className = "", alt = "Logo Mon Essentiel" }: BrandLogoProps) {
  return <span className={`me-logo ${className}`}>
    <img className="me-logo__color" src="/manus-storage/me-academy-logo-alpha-real-color_41d4694a.png" alt={alt} />
    <img className="me-logo__white" src="/manus-storage/me-academy-logo-alpha-real-white_05bec7ca.png" alt="" aria-hidden="true" />
  </span>;
}
