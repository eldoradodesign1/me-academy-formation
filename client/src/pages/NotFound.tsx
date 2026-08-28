/** ME Academy by Eldo — écran de secours dessiné sur mesure, cohérent avec les thèmes et la signature de marque. */
import { AlertCircle, ArrowRight, Home } from "lucide-react";
import { useLocation } from "wouter";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  const [, setLocation] = useLocation();
  return <main className="me-not-found"><div className="me-not-found__orb me-not-found__orb--one" /><div className="me-not-found__orb me-not-found__orb--two" /><section><BrandLogo className="me-not-found__logo" /><p className="eyebrow">ME ACADEMY BY ELDO</p><div className="me-not-found__icon"><AlertCircle size={26} /></div><h1>Cette page a dérivé hors du parcours.</h1><p>L’adresse demandée n’existe pas ou n’est plus disponible. Revenez à votre tableau de bord pour reprendre votre formation.</p><button type="button" onClick={() => setLocation("/")}><Home size={17} /> Retourner à ME Academy <ArrowRight size={16} /></button></section></main>;
}
