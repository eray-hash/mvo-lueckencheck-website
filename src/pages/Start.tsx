import { lazy, Suspense, useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { clock, useCountdown } from "../components/Countdown";
import { Disclaimer, Site, useSection, useTitle } from "../components/Shell";
import { ANFRAGE_API, BETA_PLAETZE_FREI, BETA_PLAETZE_GESAMT, PORTAL_URL } from "../config";

const HeroScene = lazy(() => import("../components/HeroScene"));

function Kicker({ no, children }: { no: string; children: string }) {
  return (
    <p className="kicker mono">
      <span className="no">{no}</span>
      <span>{children}</span>
    </p>
  );
}

export const ANLIEGEN = [
  "Beta-Check (kostenlos)",
  "MVO-Lückencheck (490 €)",
  "3er-Paket (1.190 €)",
  "Ergebnis-Besprechung (149 €)",
  "Warteliste: Regel-Radar",
  "Partner-Lizenz",
] as const;

/** Springt zum Anfrage-Formular und wählt dort das passende Anliegen vor. */
function useAnfrage() {
  const go = useSection();
  return (anliegen: (typeof ANLIEGEN)[number]) => {
    window.dispatchEvent(new CustomEvent("mv-anliegen", { detail: anliegen }));
    go("beta");
  };
}

function Hero() {
  const rest = useCountdown();
  const go = useSection();
  const anfrage = useAnfrage();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
      <div className="hero-shade" />
      <div className="hero-body">
        <div className="wrap">
          <p className="status-line mono reveal">
            <span className="dot dot-warn dot-pulse" />
            Stichtag 20.01.2027 · Maschinenverordnung (EU) 2023/1230
          </p>
          <h1 id="hero-title" className="h1 reveal">
            Ab dem 20.&nbsp;Januar gilt neues Maschinen&shy;recht.
          </h1>
          <div className="hero-foot reveal reveal-2">
            <p className="lede">
              <strong>Wissen Sie, wo Ihre CE-Unterlagen Lücken haben?</strong> Der MVO-Lückencheck zeigt es Ihnen –
              belegt, priorisiert, mit konkreten To-dos.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button type="button" className="pill" onClick={() => anfrage(ANLIEGEN[0])}>
                Beta-Platz sichern <span className="arr">→</span>
              </button>
              <button type="button" className="pill pill-ghost" onClick={() => go("beispiel")}>
                Beispielergebnis ansehen
              </button>
            </div>
          </div>
          <dl className="hero-facts reveal reveal-3" aria-label="Eckdaten">
            <div className="fact-warn">
              <dt>
                {rest.past ? "Die Maschinenverordnung gilt seit dem 20.01.2027" : "bis zum Geltungsbeginn am 20.01.2027"}
                {!rest.past && (
                  <span className="ticker" aria-hidden="true">
                    + {clock(rest)}
                  </span>
                )}
              </dt>
              <dd aria-live="off">
                {rest.past ? "in Kraft" : rest.days}
                {!rest.past && <small>{rest.days === 1 ? "Tag" : "Tage"}</small>}
              </dd>
            </div>
            <div>
              <dt>Rechtsakt, löst die Maschinenrichtlinie 2006/42/EG ab</dt>
              <dd>2023/1230</dd>
            </div>
            <div>
              <dt>kostenlose Beta-Plätze, je 1 Baureihe</dt>
              <dd>
                {BETA_PLAETZE_FREI}
                <small>von {BETA_PLAETZE_GESAMT}</small>
              </dd>
            </div>
            <div>
              <dt>Festpreis je Baureihe, netto – statt offener Beratertage</dt>
              <dd>490 €</dd>
            </div>
          </dl>
        </div>
      </div>
      <span className="mono scroll-hint">Scrollen</span>
    </section>
  );
}

const FAKTEN = [
  {
    t: "Auch Serienmaschinen und Umbauten",
    d: "Langlaufende Baureihen und wesentlich veränderte Bestandsmaschinen brauchen eine Dokumentation nach neuem Recht.",
  },
  {
    t: "Harmonisierte Normen fehlen noch",
    d: "Die gewohnte Vermutungswirkung steht für viele Anforderungen noch nicht zur Verfügung.",
  },
  {
    t: "Selbst prüfen kostet Tage",
    d: "Anforderung für Anforderung gegen die eigenen Unterlagen abgleichen – neben dem Tagesgeschäft.",
  },
  {
    t: "Externe Beratung ist teuer",
    d: "Offene Beratertage für eine Bestandsaufnahme, bevor die eigentliche Arbeit beginnt.",
  },
];

function Problem() {
  return (
    <section id="problem" className="light" aria-labelledby="problem-title">
      <div className="wrap section">
        <Kicker no="01">Problem &amp; Risiko</Kicker>
        <h2 id="problem-title" className="h2">
          Neues Recht für jede Maschine, die ab dem Stichtag in Verkehr kommt.
        </h2>
        <p className="intro">
          Ab dem 20.01.2027 gilt die Maschinenverordnung (EU) 2023/1230 anstelle der bisherigen Maschinenrichtlinie. Die
          Unterlagen müssen dann dem neuen Recht entsprechen – auch bei Maschinen, die Sie seit Jahren unverändert bauen.
        </p>
        <ol className="rows">
          {FAKTEN.map((f, i) => (
            <li key={f.t}>
              <span className="mono no">{String.fromCharCode(65 + i)}</span>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </li>
          ))}
        </ol>

        <div className="split" style={{ marginTop: "clamp(64px, 8vw, 120px)" }}>
          <div>
            <p className="mono dim-l" style={{ margin: "0 0 18px" }}>
              Neue bzw. geschärfte Pflichten, zum Beispiel
            </p>
            <ul className="refs">
              <li>
                <span className="mono">Anh. III 1.2.1</span>
                <span>Sicherheit und Zuverlässigkeit von Steuerungen – einschließlich Software</span>
              </li>
              <li>
                <span className="mono">Anh. III 1.1.9</span>
                <span>Schutz gegen Korrumpierung und Manipulation</span>
              </li>
              <li>
                <span className="mono">Betriebsanl.</span>
                <span>Anforderungen an die Betriebsanleitung</span>
              </li>
              <li>
                <span className="mono">EU-KE</span>
                <span>EU-Konformitätserklärung nach neuem Recht</span>
              </li>
            </ul>
          </div>
          <div>
            <p className="mono dim-l" style={{ margin: "0 0 18px" }}>
              Was ohne passende Dokumentation droht
            </p>
            <ol className="chain">
              <li>
                <strong>Keine rechtmäßige CE-Kennzeichnung</strong>
                <span>Ohne Dokumentation nach MVO kein Verkauf in der EU.</span>
              </li>
              <li>
                <strong>Marktüberwachung</strong>
                <span>Behörden können den Verkauf untersagen oder Rückrufe anordnen.</span>
              </li>
              <li>
                <strong>Kunden fordern Nachweise</strong>
                <span>Einkauf und Betreiber fragen nach Belegen für die Konformität.</span>
              </li>
              <li>
                <strong>Haftungsfragen im Schadensfall</strong>
                <span>Lücken in der Dokumentation werden dann zum Problem.</span>
              </li>
            </ol>
            <p style={{ margin: "20px 0 0", fontSize: 19, letterSpacing: "-0.015em" }}>
              Je früher Sie wissen, wo die Lücken liegen, desto mehr Zeit bleibt, sie zu schließen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ablauf() {
  const steps = [
    {
      t: "Unterlagen hochladen",
      d: "Sie laden die vorhandenen CE-Unterlagen einer Baureihe hoch – z. B. Risikobeurteilung, PL-Bewertung, Betriebsanleitung, Konformitätserklärung.",
    },
    {
      t: "Regel für Regel prüfen",
      d: "Die Unterlagen werden Anforderung für Anforderung gegen die Vorgaben der Maschinenverordnung abgeglichen.",
    },
    {
      t: "Lückenliste erhalten",
      d: "Sie erhalten eine Liste aller gefundenen Lücken – jeweils mit Fundstelle in Ihren Unterlagen und in der Verordnung, Dringlichkeit und konkretem To-do.",
    },
  ];
  return (
    <section id="ablauf" aria-labelledby="ablauf-title">
      <div className="wrap section">
        <Kicker no="02">So funktioniert's</Kicker>
        <h2 id="ablauf-title" className="h2">
          Drei Schritte zur Lückenliste.
        </h2>
        <p className="intro">Sie müssen nichts neu erstellen. Geprüft wird, was Sie für eine Baureihe bereits haben.</p>
        <div className="cols" style={{ ["--n" as string]: 3 }}>
          {steps.map((s, i) => (
            <div key={s.t} className="col">
              <span className="big-no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
        <div className="note note-dark">
          <span className="mono">Umfang</span>
          <p>Je Durchlauf eine Baureihe. Das Ergebnis erhalten Sie in kurzer Zeit – ohne offene Beratertage.</p>
        </div>
      </div>
    </section>
  );
}

type Bew = "ok" | "warn" | "gap";
const BEISPIEL: { req: string; ref: string; bew: Bew; befund: string; src?: string; todo?: string }[] = [
  {
    req: "Bewertung der Sicherheitsfunktionen",
    ref: "Anh. III 1.2.1",
    bew: "warn",
    befund: "Lichtschranke LS1 fehlt in der PL-Bewertung",
    src: "Nachweis S. 2",
    todo: "bewerten und ergänzen",
  },
  {
    req: "Wiederanlauf nach Rücksetzen",
    ref: "Anh. III 1.2.1",
    bew: "warn",
    befund: "Anlaufverhalten nach Freigabe LS1 nicht belegt",
    todo: "festlegen und nachweisen",
  },
  {
    req: "Schutz gegen Korrumpierung",
    ref: "Anh. III 1.1.9",
    bew: "gap",
    befund: "Kein Abschnitt zu Manipulation über Fernzugang gefunden",
    src: "Risikobeurteilung",
    todo: "Gefährdung betrachten und dokumentieren",
  },
  {
    req: "Stillsetzen im Notfall",
    ref: "Anh. III 1.2.4.3",
    bew: "ok",
    befund: "Not-Halt Kat. 3 / PL d belegt",
    src: "Nachweis S. 4",
  },
];
const BEW: Record<Bew, { label: string; cls: string; dot: string }> = {
  ok: { label: "erfüllt", cls: "badge-ok", dot: "dot" },
  warn: { label: "teilweise", cls: "badge-warn", dot: "dot dot-warn" },
  gap: { label: "fehlt", cls: "badge-gap", dot: "dot dot-gap" },
};

function Beispiel() {
  const count = (b: Bew) => BEISPIEL.filter((r) => r.bew === b).length;
  return (
    <section id="beispiel" className="light" aria-labelledby="beispiel-title">
      <div className="wrap section">
        <Kicker no="03">Beispielergebnis</Kicker>
        <h2 id="beispiel-title" className="h2">
          So sieht eine Lückenliste aus.
        </h2>
        <p className="intro">
          Jede Zeile: Anforderung, Bewertung, Befund mit Fundstelle – und was als Nächstes zu tun ist.
        </p>

        <figure className="report">
          <div className="report-head">
            <span className="t">Lückenliste · Baureihe [Beispiel]</span>
            <span className="report-tally mono">
              <span>Bezug (EU) 2023/1230</span>
              {(["gap", "warn", "ok"] as Bew[]).map((b) => (
                <span key={b}>
                  <i className={BEW[b].dot} /> {count(b)} {BEW[b].label}
                </span>
              ))}
            </span>
          </div>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Beispiel-Lückenliste" tabIndex={0}>
            <table className="gaps">
              <thead>
                <tr>
                  <th className="mono" scope="col">Anforderung</th>
                  <th className="mono" scope="col">Bewertung</th>
                  <th className="mono" scope="col">Befund / To-do</th>
                </tr>
              </thead>
              <tbody>
                {BEISPIEL.map((r) => (
                  <tr key={r.req}>
                    <td>
                      <span className="req">{r.req}</span>
                      <span className="ref mono">{r.ref}</span>
                    </td>
                    <td>
                      <span className={`badge mono ${BEW[r.bew].cls}`}>
                        <i className={BEW[r.bew].dot} />
                        {BEW[r.bew].label}
                      </span>
                    </td>
                    <td>
                      {r.befund}
                      {r.src && <span className="src mono">{r.src}</span>}
                      {r.todo && <span className="todo">{r.todo}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="report-foot">
            Beispiel, gekürzt. Darstellung zur Veranschaulichung; Inhalte und Umfang einer echten Lückenliste hängen von
            Ihren Unterlagen ab.
          </figcaption>
        </figure>

        <div className="cols" style={{ ["--n" as string]: 3, marginTop: "clamp(40px,5vw,72px)" }}>
          <div className="col">
            <span className="mono dim-l">Fundstelle</span>
            <p>Wo steht es in Ihren Unterlagen – und welche Anforderung der Verordnung ist betroffen.</p>
          </div>
          <div className="col">
            <span className="mono dim-l">Dringlichkeit</span>
            <p>Welche Lücke zuerst angegangen werden sollte.</p>
          </div>
          <div className="col">
            <span className="mono dim-l">To-do</span>
            <p>Was konkret zu ergänzen, festzulegen oder nachzuweisen ist.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Vorteile() {
  const items = [
    { k: "Klarheit", t: "Wo Sie stehen", d: "Sie sehen, wo Ihre Unterlagen stehen – und was zuerst zu tun ist." },
    {
      k: "Belegt",
      t: "Jeder Befund mit Fundstelle",
      d: "Zitate aus Ihren Unterlagen werden maschinell Wort für Wort gegen die Dokumente geprüft.",
    },
    { k: "Planbar", t: "Festpreis je Baureihe", d: "Ein fester Preis pro Baureihe statt offener Beratertage." },
    {
      k: "Dauerhaft aktuell",
      t: "Regel-Radar",
      d: "Sie werden benachrichtigt, wenn eine Rechtsänderung Ihre Maschine betrifft.",
    },
  ];
  return (
    <section id="vorteile" aria-labelledby="vorteile-title">
      <div className="wrap section">
        <Kicker no="04">Vorteile</Kicker>
        <h2 id="vorteile-title" className="h2">
          Was Sie davon haben.
        </h2>
        <ol className="rows">
          {items.map((i, n) => (
            <li key={i.t}>
              <span className="mono no">{String(n + 1).padStart(2, "0")}</span>
              <h3>
                {i.t}
                <span className="mono dim-d" style={{ display: "block", marginTop: 8 }}>
                  {i.k}
                </span>
              </h3>
              <p>{i.d}</p>
            </li>
          ))}
        </ol>
        <div className="note note-dark">
          <span className="mono">Abgrenzung</span>
          <p>
            <strong style={{ color: "var(--mv-white)", fontWeight: 500 }}>Keine vollständige CE-Software.</strong> Der
            MVO-Lückencheck ist eine fokussierte Prüfung der Unterlagen, die Sie bereits haben. Er zeigt, wo
            nachgearbeitet werden muss – die Nacharbeit selbst bleibt bei Ihnen bzw. Ihren Fachleuten.
          </p>
        </div>
      </div>
    </section>
  );
}

function Radar() {
  return (
    <section id="regel-radar" className="light" aria-labelledby="radar-title">
      <div className="wrap section split">
        <div>
          <Kicker no="05">Regel-Radar</Kicker>
          <h2 id="radar-title" className="h2 h2-s">
            Nach dem Check ist vor der nächsten Rechtsänderung.
          </h2>
          <p className="intro">
            Das Regel-Radar beobachtet für Ihre Baureihen, ob sich relevante Vorgaben ändern – und meldet sich, wenn
            eine Änderung Ihre Maschine betrifft.
          </p>
          <ul className="refs refs-arrow" style={{ marginTop: 36 }}>
            <li>
              <span className="mono">→</span>
              <span>Benachrichtigung, wenn eine Rechtsänderung Ihre Maschine betrifft</span>
            </li>
            <li>
              <span className="mono">→</span>
              <span>Später auch Cyber Resilience Act und AI Act</span>
            </li>
            <li>
              <span className="mono">→</span>
              <span>Monatlich, je nach Anzahl der Baureihen</span>
            </li>
          </ul>
        </div>
        <div>
          <p className="mono dim-l" style={{ margin: "0 0 28px" }}>
            Relevante Termine
          </p>
          <ol className="timeline timeline-light">
            <li className="now">
              <span className="d">20.01.2027</span>
              <span className="w">Maschinenverordnung (EU) 2023/1230 gilt</span>
            </li>
            <li>
              <span className="d">11.12.2027</span>
              <span className="w">Cyber Resilience Act · später im Radar</span>
            </li>
            <li>
              <span className="d">AI Act</span>
              <span className="w">KI-Verordnung · später im Radar</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Berater() {
  const anfrage = useAnfrage();
  return (
    <section id="berater" aria-labelledby="berater-title">
      <div className="wrap section split">
        <div>
          <Kicker no="06">Für CE-Berater &amp; Ingenieurbüros</Kicker>
          <h2 id="berater-title" className="h2 h2-s">
            Partner, nicht Konkurrenz.
          </h2>
          <p className="intro">
            Der MVO-Lückencheck ersetzt keine Fachberatung. Er nimmt Ihnen die zeitraubende Bestandsaufnahme ab – damit
            Sie schneller zu dem kommen, wofür Ihre Kunden Sie brauchen.
          </p>
          <p className="intro" style={{ marginTop: 16 }}>
            Für CE-Berater und Ingenieurbüros gibt es eine Partner-Lizenz. Konditionen auf Anfrage.
          </p>
          <div style={{ marginTop: 36 }}>
            <button type="button" className="arrow-link" onClick={() => anfrage(ANLIEGEN[5])}>
              Partner-Lizenz anfragen
            </button>
          </div>
        </div>
        <div className="compare" role="table" aria-label="Aufgabenteilung">
          <div role="row" className="mono">
            <span role="columnheader">MVO-Lückencheck</span>
            <span role="columnheader">CE-Berater / Ingenieurbüro</span>
          </div>
          {[
            ["Unterlagen Regel für Regel abgleichen", "Lücken fachlich bewerten und schließen"],
            ["Lückenliste mit Fundstelle und Dringlichkeit", "Risikobeurteilung, Nachweise, Dokumentation erstellen"],
            ["Ausgangslage schnell sichtbar machen", "Hersteller beraten und begleiten"],
          ].map(([a, b]) => (
            <div role="row" key={a}>
              <span role="cell">{a}</span>
              <span role="cell">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Preise() {
  const anfrage = useAnfrage();
  const frei = BETA_PLAETZE_FREI > 0;
  return (
    <section id="preise" className="light" aria-labelledby="preise-title">
      <div className="wrap section">
        <Kicker no="07">Preise</Kicker>
        <h2 id="preise-title" className="h2">
          Feste Preise je Baureihe.
        </h2>
        <div className="flags mono">
          <span className="flag">Einführungspreise (netto)</span>
          <span className="flag">Verkauf startet nach der Beta-Phase</span>
        </div>

        <div className="plans">
          <div className="plan plan-beta">
            <span className="mono" style={{ color: "var(--mv-ok-ink)", display: "flex", alignItems: "center", gap: 8 }}>
              <i className="dot" style={{ background: "var(--mv-ok-ink)" }} /> {frei ? "Jetzt anfragen" : "Ausgebucht"}
            </span>
            <span className="plan-name" style={{ marginTop: 14 }}>
              Beta-Check
            </span>
            <span className="plan-price">kostenlos</span>
            <span className="plan-unit">1 Baureihe – gegen Feedback und Referenz</span>
            <div className="slots mono dim-l" aria-label={`${BETA_PLAETZE_FREI} von ${BETA_PLAETZE_GESAMT} Plätzen frei`}>
              {Array.from({ length: BETA_PLAETZE_GESAMT }, (_, i) => (
                <i key={i} className={i < BETA_PLAETZE_FREI ? "" : "taken"} />
              ))}
              <span>nur {BETA_PLAETZE_GESAMT} Plätze</span>
            </div>
            <ul>
              <li>Check einer Baureihe</li>
              <li>Lückenliste mit Fundstelle, Dringlichkeit, To-do</li>
              <li>Im Gegenzug: Ihr Feedback und eine Referenz</li>
            </ul>
            {frei && (
              <button type="button" className="pill pill-dark" onClick={() => anfrage(ANLIEGEN[0])}>
              Beta-Platz sichern <span className="arr">→</span>
            </button>
            )}
          </div>
          <div className="plan">
            <span className="plan-name">MVO-Lückencheck</span>
            <span className="plan-price">490 €</span>
            <span className="plan-unit">je Baureihe, netto</span>
            <ul>
              <li>Check einer Baureihe</li>
              <li>Lückenliste mit Fundstelle, Dringlichkeit, To-do</li>
            </ul>
            <button type="button" className="pill pill-ghost" onClick={() => anfrage(ANLIEGEN[1])}>
              Anfragen
            </button>
          </div>
          <div className="plan">
            <span className="plan-name">3er-Paket</span>
            <span className="plan-price">1.190 €</span>
            <span className="plan-unit">für 3 Baureihen, netto</span>
            <ul>
              <li>Check von 3 Baureihen</li>
              <li>Je Baureihe eine Lückenliste</li>
            </ul>
            <button type="button" className="pill pill-ghost" onClick={() => anfrage(ANLIEGEN[2])}>
              Anfragen
            </button>
          </div>
          <div className="plan">
            <span className="plan-name">Ergebnis-Besprechung</span>
            <span className="plan-price">149 €</span>
            <span className="plan-unit">je Termin, netto · 60 Minuten mit Fachexperte</span>
            <ul>
              <li>Lückenliste gemeinsam durchgehen</li>
              <li>Rückfragen zu Befunden und To-dos</li>
              <li>Zubuchbar zu jedem Check</li>
            </ul>
            <button type="button" className="pill pill-ghost" onClick={() => anfrage(ANLIEGEN[3])}>
              Anfragen
            </button>
          </div>
        </div>

        <div className="extras">
          <div className="extra">
            <span className="plan-name">Regel-Radar</span>
            <p>Benachrichtigung bei Rechtsänderungen, die Ihre Maschinen betreffen. Jährlich: 2 Monate geschenkt.</p>
            <div className="tiers">
              <div>
                <strong>Start</strong>
                <span className="m">39 €</span>
                <span className="dim-l">/Monat · 1 Baureihe</span>
              </div>
              <div>
                <strong>Team</strong>
                <span className="m">99 €</span>
                <span className="dim-l">/Monat · bis 5</span>
              </div>
              <div>
                <strong>Werk</strong>
                <span className="m">199 €</span>
                <span className="dim-l">/Monat · bis 20</span>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 24 }}>
              <span className="mono dim-l">Preise netto · Warteliste</span>
              <button type="button" className="pill pill-ghost pill-sm" onClick={() => anfrage(ANLIEGEN[4])}>
              Auf die Warteliste
            </button>
            </div>
          </div>
          <div className="extra" style={{ display: "flex", flexDirection: "column" }}>
            <span className="plan-name">Für CE-Berater &amp; Ingenieurbüros</span>
            <p>Partner-Lizenz für den Einsatz bei Ihren Kunden.</p>
            <span className="plan-price" style={{ marginTop: "auto", paddingTop: 32, fontSize: "clamp(30px,3vw,44px)" }}>
              auf Anfrage
            </span>
          </div>
        </div>

        <Disclaimer />
      </div>
    </section>
  );
}

function Vertraulichkeit() {
  return (
    <section id="vertraulichkeit" aria-labelledby="vertraulich-title">
      <div className="wrap section split">
        <div>
          <Kicker no="08">Vertraulichkeit</Kicker>
          <h2 id="vertraulich-title" className="h2 h2-s">
            Ihre Unterlagen sind Ihr Know-how.
          </h2>
          <p className="intro">
            Risikobeurteilungen, Schaltpläne und Nachweise sind sensibel. Entsprechend gehen wir mit ihnen um.
          </p>
        </div>
        <div>
          <ol className="rows" style={{ marginTop: 0 }}>
            <li style={{ gridTemplateColumns: "40px minmax(0,1fr)" }}>
              <span className="mono no">01</span>
              <div>
                <h3>Vertrauliche Behandlung</h3>
                <p style={{ marginTop: 8 }}>Ihre Dokumente werden vertraulich behandelt.</p>
              </div>
            </li>
            <li style={{ gridTemplateColumns: "40px minmax(0,1fr)" }}>
              <span className="mono no">02</span>
              <div>
                <h3>Zweckbindung</h3>
                <p style={{ marginTop: 8 }}>Ihre Dokumente werden ausschließlich für den Check verwendet.</p>
              </div>
            </li>
          </ol>
          <p className="mono dim-d" style={{ marginTop: 24, display: "flex", gap: 10, alignItems: "center" }}>
            <i className="dot dot-warn" /> Details zur Datenverarbeitung folgen vor dem Start der Beta.
          </p>
        </div>
      </div>
    </section>
  );
}

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Ersetzt der MVO-Lückencheck eine Benannte Stelle?",
    a: (
      <p>
        <strong>Nein.</strong> Der MVO-Lückencheck unterstützt Sie bei der Selbstprüfung Ihrer Unterlagen. Er ist keine
        Konformitätsbestätigung und ersetzt weder die Prüfung durch eine Benannte Stelle noch Rechts- oder
        Fachberatung. Die Verantwortung für die Konformität bleibt beim Hersteller.
      </p>
    ),
  },
  {
    q: "Welche Unterlagen brauche ich?",
    a: (
      <>
        <p>Die vorhandenen CE-Unterlagen einer Baureihe, insbesondere:</p>
        <ul>
          <li>Risikobeurteilung</li>
          <li>Sicherheitsnachweise (PL-Bewertung)</li>
          <li>Betriebsanleitung</li>
          <li>Konformitätserklärung</li>
          <li>Schaltpläne, soweit vorhanden</li>
        </ul>
      </>
    ),
  },
  {
    q: "Gilt das auch für Serienmaschinen, die wir schon lange bauen?",
    a: (
      <p>
        <strong>Ja.</strong> Jede Maschine, die ab dem 20.01.2027 in Verkehr gebracht wird, braucht eine Dokumentation
        nach der Maschinenverordnung – auch langlaufende Serienmaschinen. Das gilt ebenso für veränderte
        Bestandsmaschinen.
      </p>
    ),
  },
  {
    q: "Was kostet die Beta?",
    a: (
      <p>
        <strong>Nichts.</strong> Der Beta-Check für eine Baureihe ist kostenlos. Im Gegenzug bitten wir um Ihr Feedback
        und eine Referenz. Es gibt nur {BETA_PLAETZE_GESAMT} Plätze.
      </p>
    ),
  },
  {
    q: "Muss ich online bezahlen?",
    a: (
      <p>
        <strong>Nein.</strong> Sie senden eine Anfrage mit Baureihe und Maschinenart. Wir bestätigen Ihre Buchung
        persönlich. Die Zahlung erfolgt per Rechnung.
      </p>
    ),
  },
  {
    q: "Ist das eine vollständige CE-Software?",
    a: (
      <p>
        Nein. Der MVO-Lückencheck ist eine fokussierte Prüfung der Unterlagen, die Sie bereits haben. Er zeigt, wo Lücken
        gegenüber den Anforderungen der Maschinenverordnung bestehen, was zuerst zu tun ist und wo der Befund belegt
        ist.
      </p>
    ),
  },
  {
    q: "Arbeiten wir bereits mit einem CE-Berater – passt das trotzdem?",
    a: (
      <p>
        Ja. CE-Berater und Ingenieurbüros sehen wir als Partner. Die Lückenliste ist eine strukturierte Ausgangslage,
        mit der Ihr Berater schneller arbeiten kann.
      </p>
    ),
  },
];

function Faq() {
  return (
    <section id="faq" className="light" aria-labelledby="faq-title">
      <div className="wrap section">
        <Kicker no="09">Häufige Fragen</Kicker>
        <h2 id="faq-title" className="h2">
          FAQ
        </h2>
        <div className="faq">
          {FAQ.map((f, i) => (
            <details key={f.q}>
              <summary>
                <span className="mono dim-l">{String(i + 1).padStart(2, "0")}</span>
                <span>{f.q}</span>
              </summary>
              <div className="ans">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const FELD = { name: "", firma: "", email: "", telefon: "", anzahl: "", art: "", nachricht: "" };

function Beta() {
  const [anliegen, setAnliegen] = useState<string>(ANLIEGEN[0]);
  const [f, setF] = useState(FELD);
  const [ok, setOk] = useState(false);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  // Vorauswahl aus den Knöpfen bei Preisen, Hero und Partner-Abschnitt
  useEffect(() => {
    const on = (e: Event) => setAnliegen((e as CustomEvent<string>).detail);
    window.addEventListener("mv-anliegen", on);
    return () => window.removeEventListener("mv-anliegen", on);
  }, []);

  const set = (k: keyof typeof FELD) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });
  const fehlt = {
    name: !f.name.trim(),
    firma: !f.firma.trim(),
    email: !/^\S+@\S+\.\S+$/.test(f.email.trim()),
    anzahl: !f.anzahl,
    art: !f.art.trim(),
    ok: !ok,
  };
  const valid = !Object.values(fehlt).some(Boolean);

  // Die Anfrage landet direkt als Lead im CRM (Supabase-Funktion web_anfrage, ohne Login aufrufbar).
  const [busy, setBusy] = useState(false);
  const [fehler, setFehler] = useState("");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    setFehler("");
    if (!valid || busy) return;
    setBusy(true);
    try {
      const r = await fetch(`${ANFRAGE_API.url}/rest/v1/rpc/web_anfrage`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: ANFRAGE_API.key },
        body: JSON.stringify({
          p_name: f.name.trim(),
          p_firma: f.firma.trim(),
          p_email: f.email.trim(),
          p_telefon: f.telefon.trim(),
          p_anliegen: anliegen,
          p_anzahl: f.anzahl,
          p_maschinenart: f.art.trim(),
          p_nachricht: f.nachricht.trim(),
          p_einwilligung: ok,
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setSent(true);
    } catch {
      setFehler("Die Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es gleich noch einmal.");
    } finally {
      setBusy(false);
    }
  };
  const inv = (k: keyof typeof fehlt) => (tried && fehlt[k] ? true : undefined);

  return (
    <section id="beta" aria-labelledby="beta-title">
      <div className="wrap section split">
        <div>
          <Kicker no="10">Beta-Anfrage</Kicker>
          <h2 id="beta-title" className="h2">
            Beta-Platz sichern.
          </h2>
          <p className="intro">
            Kostenloser Check einer Baureihe – gegen Feedback und Referenz. Wir melden uns persönlich bei Ihnen.
          </p>
          <div className="slots mono dim-d" style={{ marginTop: 28 }}>
            {Array.from({ length: BETA_PLAETZE_GESAMT }, (_, i) => (
              <i key={i} style={{ background: i < BETA_PLAETZE_FREI ? "var(--mv-ok)" : "var(--mv-line-dark)" }} />
            ))}
            <span>
              {BETA_PLAETZE_FREI > 0 ? `nur ${BETA_PLAETZE_GESAMT} Plätze` : "Beta-Plätze vergeben"}
            </span>
          </div>
          <ol className="rows" style={{ marginTop: 48 }}>
            {[
              ["Anfrage senden", "Mit Baureihe und Maschinenart. Keine Zahlung, kein Vertrag per Klick."],
              ["Persönliche Abstimmung", "Wir klären Baureihe und Unterlagen mit Ihnen ab."],
              ["Lückenliste erhalten", "Mit Fundstelle, Dringlichkeit und To-do je Befund."],
            ].map(([t, d], i) => (
              <li key={t} style={{ gridTemplateColumns: "40px minmax(0,1fr)" }}>
                <span className="mono no">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t}</h3>
                  <p style={{ marginTop: 8 }}>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="dim-d" style={{ marginTop: 28, fontSize: 15 }}>
            Bereits Kunde?{" "}
            <a href={PORTAL_URL} className="textbtn" style={{ color: "var(--mv-white)" }}>
              Zum Kunden-Login
            </a>
          </p>
        </div>

        <form className="beta-form" onSubmit={submit} noValidate aria-describedby="beta-hinweis">
          <div className="field field-full">
            <label htmlFor="b-anliegen" className="label mono dim-d">
              Anliegen
            </label>
            <select id="b-anliegen" className="input" value={anliegen} onChange={(e) => setAnliegen(e.target.value)}>
              {ANLIEGEN.filter((a) => BETA_PLAETZE_FREI > 0 || a !== ANLIEGEN[0]).map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="b-name" className="label mono dim-d">Name *</label>
            <input id="b-name" className="input" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={inv("name")} />
          </div>
          <div className="field">
            <label htmlFor="b-firma" className="label mono dim-d">Firma *</label>
            <input id="b-firma" className="input" autoComplete="organization" value={f.firma} onChange={set("firma")} aria-invalid={inv("firma")} />
          </div>
          <div className="field">
            <label htmlFor="b-email" className="label mono dim-d">E-Mail *</label>
            <input id="b-email" type="email" className="input" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={inv("email")} />
          </div>
          <div className="field">
            <label htmlFor="b-tel" className="label mono dim-d">Telefon (optional)</label>
            <input id="b-tel" type="tel" className="input" autoComplete="tel" value={f.telefon} onChange={set("telefon")} />
          </div>
          <div className="field">
            <label htmlFor="b-anzahl" className="label mono dim-d">Anzahl Baureihen *</label>
            <select id="b-anzahl" className="input" value={f.anzahl} onChange={set("anzahl")} aria-invalid={inv("anzahl")}>
              <option value="">Bitte wählen</option>
              {["1", "2–3", "4–5", "6–20", "mehr als 20"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="b-art" className="label mono dim-d">Maschinenart *</label>
            <input id="b-art" className="input" placeholder="z. B. Verpackungsmaschine" value={f.art} onChange={set("art")} aria-invalid={inv("art")} />
          </div>
          <div className="field field-full">
            <label htmlFor="b-msg" className="label mono dim-d">Nachricht (optional)</label>
            <textarea
              id="b-msg"
              className="input"
              rows={3}
              placeholder="Welche Baureihe möchten Sie prüfen lassen?"
              value={f.nachricht}
              onChange={set("nachricht")}
            />
          </div>
          <label className="check field-full">
            <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} aria-invalid={inv("ok")} />
            <span>
              Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Hinweise in der{" "}
              <Link to="/datenschutz">Datenschutzerklärung</Link>. *
            </span>
          </label>
          <div className="field-full" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18 }}>
            <button className="pill" type="submit" disabled={busy || sent}>
              {sent ? "Anfrage gesendet" : busy ? "Wird gesendet …" : "Anfrage senden"} <span className="arr">→</span>
            </button>
            {fehler && (
              <span className="mono" style={{ color: "#fca5a5" }} role="alert">
                {fehler}
              </span>
            )}
            {tried && !valid && (
              <span className="mono" style={{ color: "#fca5a5" }} role="alert">
                Bitte Pflichtfelder (*) ausfüllen.
              </span>
            )}
          </div>
          <p id="beta-hinweis" className="field-full dim-d" style={{ margin: 0, fontSize: 14 }}>
            {sent
              ? "Vielen Dank – Ihre Anfrage ist bei uns eingegangen. Wir melden uns persönlich bei Ihnen."
              : "Ihre Angaben werden verschlüsselt an unser Kundensystem (Server in Frankfurt) übertragen und nur zur Bearbeitung Ihrer Anfrage genutzt."}
          </p>
        </form>
      </div>
    </section>
  );
}

export default function Start() {
  useTitle("CE-Unterlagen gegen die Maschinenverordnung prüfen");
  const { state } = useLocation() as { state: { section?: string } | null };

  // Sprung zu einem Abschnitt, wenn man von einer Unterseite kommt
  useEffect(() => {
    if (!state?.section) {
      window.scrollTo(0, 0);
      return;
    }
    const id = state.section;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
    return () => window.clearTimeout(t);
  }, [state]);

  return (
    <Site>
      <Hero />
      <Problem />
      <Ablauf />
      <Beispiel />
      <Vorteile />
      <Radar />
      <Berater />
      <Preise />
      <Vertraulichkeit />
      <Faq />
      <Beta />
    </Site>
  );
}
