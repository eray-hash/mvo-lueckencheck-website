import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FIRMA, PORTAL_URL, PRODUKT } from "../config";
import { DISCLAIMER } from "../data/texte";

export function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · ${PRODUKT}`;
  }, [title]);
}

/** Bildmarke: Raster aus Unterlagen, eine Stelle fehlt (die Lücke). */
export function Mark({ gap = "#f59e0b" }: { gap?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) =>
          r === 1 && c === 1 ? (
            <rect key={`${r}${c}`} x={7.5} y={7.5} width={5} height={5} fill="none" stroke={gap} strokeWidth={1.2} />
          ) : (
            <rect key={`${r}${c}`} x={c * 7 + 0.5} y={r * 7 + 0.5} width={5} height={5} fill="currentColor" />
          ),
        ),
      )}
    </svg>
  );
}

/**
 * Sprung zu einem Abschnitt der Startseite. HashRouter belegt das #, deshalb wird per Skript gescrollt.
 */
export function useSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (id: string) => {
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
        return;
      }
    }
    navigate("/", { state: { section: id } });
  };
}

const NAV = [
  { id: "problem", label: "Warum jetzt" },
  { id: "ablauf", label: "Ablauf" },
  { id: "beispiel", label: "Beispiel" },
  { id: "preise", label: "Preise" },
  { id: "faq", label: "FAQ" },
];

export function Nav() {
  const go = useSection();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  // Menü schließt bei Seitenwechsel
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 140);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const jump = (id: string) => {
    setOpen(false);
    go(id);
  };

  return (
    <>
      <a href="#inhalt" className="skip" onClick={(e) => {
        e.preventDefault();
        document.getElementById("inhalt")?.focus();
      }}>
        Zum Inhalt springen
      </a>
      <header className="nav" data-away={away && !open ? "" : undefined} data-solid={solid && !open ? "" : undefined}>
        <div className="wrap nav-row">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <Mark />
            <span className="mono">{PRODUKT}</span>
          </Link>
          <nav className="nav-links mono" aria-label="Hauptnavigation">
            {NAV.map((n) => (
              <button key={n.id} type="button" onClick={() => jump(n.id)}>
                {n.label}
              </button>
            ))}
            <a href={PORTAL_URL}>Kunden-Login</a>
            <button type="button" className="nav-cta" onClick={() => jump("beta")}>
              Beta-Platz sichern
            </button>
          </nav>
          <button
            type="button"
            className="menu-btn mono"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Schließen" : "Menü"}
          </button>
        </div>
      </header>
      <div id="menu" className="menu" hidden={!open}>
        <nav className="wrap" aria-label="Menü">
          {NAV.map((n) => (
            <button key={n.id} type="button" onClick={() => jump(n.id)}>
              {n.label}
            </button>
          ))}
          <a href={PORTAL_URL} onClick={() => setOpen(false)}>
            Kunden-Login
          </a>
          <button type="button" onClick={() => jump("beta")}>
            Beta-Platz sichern
          </button>
        </nav>
      </div>
    </>
  );
}

export function Disclaimer({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`note ${dark ? "note-dark" : ""}`} role="note">
      <span className="mono">Hinweis</span>
      <p>{DISCLAIMER}</p>
    </div>
  );
}

export function Footer() {
  const go = useSection();
  return (
    <footer className="rule-top">
      <div className="wrap foot">
        <div className="foot-grid">
          <div>
            <Link to="/" className="brand">
              <Mark />
              <span className="mono">{PRODUKT}</span>
            </Link>
            <p className="foot-big">Wissen, wo die Lücken sind – bevor der Stichtag kommt.</p>
            <p className="dim-d" style={{ marginTop: 16 }}>
              Ein Angebot von {FIRMA}.
            </p>
          </div>
          <div>
            <h4 className="mono dim-d">Produkt</h4>
            <ul>
              <li><button type="button" onClick={() => go("ablauf")}>Ablauf</button></li>
              <li><button type="button" onClick={() => go("beispiel")}>Beispielergebnis</button></li>
              <li><button type="button" onClick={() => go("preise")}>Preise</button></li>
              <li><button type="button" onClick={() => go("faq")}>FAQ</button></li>
            </ul>
          </div>
          <div>
            <h4 className="mono dim-d">Kundenbereich</h4>
            <ul>
              <li><a href={PORTAL_URL}>Kunden-Login</a></li>
              <li><button type="button" onClick={() => go("beta")}>Beta-Platz anfragen</button></li>
            </ul>
          </div>
          <div>
            <h4 className="mono dim-d">Rechtliches</h4>
            <ul>
              <li><Link to="/impressum">Impressum</Link></li>
              <li><Link to="/datenschutz">Datenschutz</Link></li>
              <li><Link to="/agb">AGB</Link></li>
            </ul>
          </div>
        </div>
        <Disclaimer dark />
        <div className="foot-bottom mono">
          <span>© {new Date().getFullYear()} {FIRMA}</span>
          <span>Keine Cookies · Kein Tracking · Keine externen Schriften</span>
        </div>
      </div>
    </footer>
  );
}

/** Rahmen der öffentlichen Seiten. */
export function Site({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="inhalt" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
