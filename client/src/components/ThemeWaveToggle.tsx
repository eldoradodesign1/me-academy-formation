/** ME Academy by Eldo — commande de thème dessinée comme une capsule de vagues, sans contrôle natif. */
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export function ThemeWaveToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  return <button className={`theme-wave-toggle ${dark ? "is-dark" : "is-light"}`} type="button" role="switch" aria-checked={dark} onClick={toggleTheme} aria-label={dark ? "Activer le thème clair" : "Activer le thème sombre"}>
    <span className="theme-wave-toggle__track" aria-hidden="true"><i /><i /><i /></span>
    <span className="theme-wave-toggle__thumb">{dark ? <Moon size={14} /> : <Sun size={15} />}</span>
    <span className="theme-wave-toggle__label">{dark ? "Nuit" : "Jour"}</span>
  </button>;
}
