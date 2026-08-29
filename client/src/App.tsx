/** ME Academy by Eldo — enveloppe immersive dotée de composants dessinés sur mesure et de thèmes adaptatifs. */
import NotFound from "@/pages/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";


function Router() {
  const githubPagesBase = window.location.hostname.endsWith(".github.io") ? "/me-academy-formation" : "";
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const homePath = githubPagesBase || "/";
  return pathname === homePath ? <Home /> : <NotFound />;
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <Router />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
