import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Agb, Datenschutz, Impressum, NichtGefunden, PortalFolgt } from "./pages/Recht";
import Start from "./pages/Start";

/** Neue Seite beginnt oben (die Startseite springt bei Bedarf selbst zu einem Abschnitt). */
function ScrollToTop() {
  const { pathname, state } = useLocation() as { pathname: string; state: { section?: string } | null };
  useEffect(() => {
    if (!state?.section) window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
}

/** HashRouter: GitHub Pages braucht so keine Umleitungsregeln. */
export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/agb" element={<Agb />} />
        <Route path="/portal-folgt" element={<PortalFolgt />} />
        <Route path="*" element={<NichtGefunden />} />
      </Routes>
    </HashRouter>
  );
}
