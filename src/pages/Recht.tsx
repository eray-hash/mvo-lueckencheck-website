import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Site, useTitle } from "../components/Shell";
import { FIRMA } from "../config";
import { DISCLAIMER } from "../data/texte";

const Ph = ({ children }: { children: ReactNode }) => <span className="ph">[PLATZHALTER: {children}]</span>;

function Legal({ title, draft, children }: { title: string; draft: string; children: ReactNode }) {
  useTitle(title);
  return (
    <Site>
      <section className="light">
        <div className="wrap legal">
          <Link to="/" className="mono dim-l" style={{ display: "inline-block", padding: "14px 0" }}>
            ← Zur Startseite
          </Link>
          <h1>{title}</h1>
          <div className="draft" role="note">
            <i className="dot dot-warn" />
            <span>
              <strong>Entwurf – vor Veröffentlichung rechtlich prüfen.</strong> {draft}
            </span>
          </div>
          <div className="legal-body">{children}</div>
        </div>
      </section>
    </Site>
  );
}

export function Impressum() {
  return (
    <Legal title="Impressum" draft="Alle Angaben in [PLATZHALTER] müssen ergänzt werden.">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <address>
          {FIRMA}
          <br />
          <Ph>Rechtsform</Ph>
          <br />
          <Ph>Straße und Hausnummer</Ph>
          <br />
          <Ph>PLZ Ort</Ph>
          <br />
          Deutschland
        </address>
      </section>
      <section>
        <h2>Vertreten durch</h2>
        <p>
          <Ph>Vertretungsberechtigte Person(en), z. B. Geschäftsführer/in</Ph>
        </p>
      </section>
      <section>
        <h2>Kontakt</h2>
        <p>
          Telefon: <Ph>Telefonnummer</Ph>
          <br />
          E-Mail: <Ph>E-Mail-Adresse</Ph>
        </p>
      </section>
      <section>
        <h2>Registereintrag</h2>
        <p>
          Registergericht: <Ph>Amtsgericht</Ph>
          <br />
          Registernummer: <Ph>HRB …</Ph>
          <br />
          <em>(entfällt, falls keine Eintragung im Handelsregister besteht)</em>
        </p>
      </section>
      <section>
        <h2>Umsatzsteuer-ID</h2>
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
          <br />
          <Ph>USt-IdNr. DE…</Ph>
        </p>
      </section>
      <section>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          <Ph>Name, Anschrift</Ph>
        </p>
      </section>
      <section>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          <Ph>Hinweis prüfen und anpassen</Ph> Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
          einer Verbraucherschlichtungsstelle teilzunehmen. Unser Angebot richtet sich ausschließlich an Unternehmen.
        </p>
      </section>
      <section>
        <h2>Hinweis zum Angebot</h2>
        <p>{DISCLAIMER}</p>
      </section>
      <section>
        <h2>Haftung für Inhalte und Links</h2>
        <p>
          <Ph>optionaler Haftungshinweis – rechtlich prüfen lassen</Ph>
        </p>
      </section>
    </Legal>
  );
}

export function Datenschutz() {
  return (
    <Legal
      title="Datenschutzerklärung"
      draft="Alle Angaben in [PLATZHALTER] müssen ergänzt werden. Abschnitte 5 und 6 erst finalisieren, wenn Formular-Backend, Kundenportal und Hosting feststehen."
    >
      <section>
        <h2>1. Verantwortlicher</h2>
        <address>
          {FIRMA}
          <br />
          <Ph>Straße und Hausnummer</Ph>
          <br />
          <Ph>PLZ Ort</Ph>
          <br />
          E-Mail: <Ph>E-Mail-Adresse</Ph>
          <br />
          Vertreten durch: <Ph>Vertretungsberechtigte Person(en)</Ph>
        </address>
        <p>
          <Ph>Datenschutzbeauftragte/r, falls bestellt – sonst Absatz streichen</Ph>
        </p>
      </section>
      <section>
        <h2>2. Überblick</h2>
        <p>Diese Website ist bewusst sparsam aufgebaut:</p>
        <ul>
          <li>
            <strong>Keine Cookies.</strong> Diese Website setzt keine Cookies.
          </li>
          <li>
            <strong>Kein Tracking.</strong> Es werden keine Analyse-, Tracking- oder Marketing-Werkzeuge eingesetzt.
          </li>
          <li>
            <strong>Keine externen Schriften oder Inhalte.</strong> Schriften und Skripte werden vom selben Server wie
            die Website geladen. Es werden keine Inhalte von Servern Dritter nachgeladen.
          </li>
        </ul>
      </section>
      <section>
        <h2>3. Hosting und Server-Logdateien</h2>
        <p>
          Beim Aufruf dieser Website verarbeitet der Hosting-Anbieter technisch notwendige Daten (z. B. IP-Adresse, Datum
          und Uhrzeit des Abrufs, abgerufene Datei, Browsertyp) in Server-Logdateien.
        </p>
        <p>
          Hosting-Anbieter: <Ph>Name und Anschrift des Hosting-Anbieters, ggf. Drittlandtransfer und Garantien</Ph>
          <br />
          Speicherdauer der Logdateien: <Ph>Dauer</Ph>
          <br />
          Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb der
          Website).
        </p>
      </section>
      <section>
        <h2>4. Kontaktaufnahme per E-Mail oder Telefon</h2>
        <p>
          Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihrer Anfrage.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO.
        </p>
      </section>
      <section>
        <h2>5. Beta-Anfrage und Wartelisten-Formular</h2>
        <p>
          Wenn Sie das Formular absenden, werden folgende Angaben verschlüsselt (TLS) an unser Kundenverwaltungssystem
          übertragen und dort gespeichert:
        </p>
        <ul>
          <li>Name, Firma, E-Mail-Adresse (Pflichtangaben)</li>
          <li>Anliegen, Anzahl Baureihen, Maschinenart (Pflichtangaben)</li>
          <li>Telefonnummer, Nachricht (freiwillig)</li>
        </ul>
        <p>
          <strong>Zweck:</strong> Bearbeitung Ihrer Anfrage und Kontaktaufnahme zur Abstimmung der Beta-Teilnahme bzw.
          Information über den Verkaufsstart.
        </p>
        <p>
          <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen auf Ihre Anfrage)
          sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Die Einwilligung können Sie jederzeit mit Wirkung für
          die Zukunft widerrufen. <Ph>Rechtsgrundlage prüfen</Ph>
        </p>
        <p>
          <strong>Empfänger / Auftragsverarbeiter:</strong> Supabase Inc. (Datenbank-Hosting, Rechenzentrum Frankfurt am
          Main, EU). <Ph>AV-Vertrag mit Supabase abschließen und hier bestätigen</Ph>
        </p>
        <p>
          <strong>Speicherdauer:</strong>{" "}
          <Ph>z. B. bis zur Erledigung der Anfrage bzw. bis zum Widerruf, sofern keine gesetzlichen Aufbewahrungspflichten bestehen</Ph>
        </p>
        <p>
          <Ph>Kundenportal: eigener Abschnitt, sobald das Portal (Anbieter, Serverstandort, AVV) feststeht</Ph>
        </p>
      </section>
      <section>
        <h2>6. Hochgeladene Unterlagen</h2>
        <p>
          Die Unterlagen, die Sie für den Check bereitstellen, werden vertraulich behandelt und ausschließlich für den
          Check verwendet. Details zur Datenverarbeitung folgen vor dem Start der Beta.{" "}
          <Ph>Speicherort, eingesetzte Dienstleister, Speicherdauer, Löschung – erst eintragen, wenn verbindlich festgelegt</Ph>
        </p>
      </section>
      <section>
        <h2>7. Ihre Rechte</h2>
        <p>Sie haben im Rahmen der gesetzlichen Vorgaben das Recht auf:</p>
        <ul>
          <li>Auskunft (Art. 15 DSGVO)</li>
          <li>Berichtigung (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          <li>Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p>
          Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig ist:{" "}
          <Ph>zuständige Landesdatenschutzbehörde</Ph>
        </p>
      </section>
      <section>
        <h2>8. Stand</h2>
        <p>
          <Ph>Datum</Ph>
        </p>
      </section>
    </Legal>
  );
}

export function Agb() {
  return (
    <Legal
      title="Allgemeine Geschäftsbedingungen"
      draft="Vorlage ohne Rechtsprüfung. Alle Angaben in [PLATZHALTER] müssen von einer Fachperson ausgearbeitet werden."
    >
      <section>
        <h2>§ 1 Geltungsbereich</h2>
        <p>
          Diese Bedingungen gelten für alle Leistungen von {FIRMA} rund um den MVO-Lückencheck. Das Angebot richtet sich
          ausschließlich an Unternehmer im Sinne von § 14 BGB. <Ph>Geltungsbereich prüfen</Ph>
        </p>
      </section>
      <section>
        <h2>§ 2 Leistungsbeschreibung</h2>
        <p>
          Der MVO-Lückencheck ist eine Prüfung der vom Kunden bereitgestellten Unterlagen einer Baureihe gegen
          Anforderungen der Maschinenverordnung (EU) 2023/1230. Ergebnis ist eine Lückenliste mit Fundstelle,
          Dringlichkeit und To-do. <Ph>Leistungsumfang, Lieferform, Fristen</Ph>
        </p>
        <p>{DISCLAIMER}</p>
      </section>
      <section>
        <h2>§ 3 Vertragsschluss</h2>
        <p>
          Eine Anfrage über die Website ist unverbindlich. Der Vertrag kommt erst mit unserer persönlichen
          Bestätigung zustande. <Ph>Ablauf prüfen</Ph>
        </p>
      </section>
      <section>
        <h2>§ 4 Beta-Check</h2>
        <p>
          <Ph>Bedingungen des kostenlosen Beta-Checks: Feedback, Referenz, Nutzungsrechte am Feedback</Ph>
        </p>
      </section>
      <section>
        <h2>§ 5 Preise und Zahlung</h2>
        <p>
          Alle Preise verstehen sich netto zuzüglich gesetzlicher Umsatzsteuer. Die Zahlung erfolgt per Rechnung.{" "}
          <Ph>Zahlungsziel</Ph>
        </p>
      </section>
      <section>
        <h2>§ 6 Mitwirkung des Kunden</h2>
        <p>
          Der Kunde stellt die Unterlagen vollständig bereit und versichert, zur Weitergabe berechtigt zu sein.{" "}
          <Ph>Mitwirkungspflichten</Ph>
        </p>
      </section>
      <section>
        <h2>§ 7 Vertraulichkeit</h2>
        <p>
          <Ph>Vertraulichkeit, Zweckbindung, Löschung der Unterlagen nach Abschluss</Ph>
        </p>
      </section>
      <section>
        <h2>§ 8 Haftung</h2>
        <p>
          <Ph>Haftungsregelung – zwingend durch Fachanwalt ausarbeiten lassen</Ph>
        </p>
      </section>
      <section>
        <h2>§ 9 Schlussbestimmungen</h2>
        <p>
          <Ph>Gerichtsstand, anwendbares Recht, salvatorische Klausel</Ph>
        </p>
      </section>
    </Legal>
  );
}

export function NichtGefunden() {
  useTitle("Seite nicht gefunden");
  return (
    <Site>
      <section className="hero" style={{ alignItems: "flex-end" }}>
        <div className="wrap" style={{ paddingBottom: "clamp(56px, 9vh, 104px)" }}>
          <p className="status-line mono">
            <span className="dot dot-gap" />
            Fehler 404
          </p>
          <h1 className="h1">Hier ist eine Lücke.</h1>
          <div className="hero-foot">
            <p className="lede">Diese Seite gibt es nicht.</p>
            <Link to="/" className="pill">
              Zur Startseite
            </Link>
          </div>
        </div>
      </section>
    </Site>
  );
}

/** Platzhalter, bis das Kundenportal (separate CRM-App) live ist. Ziel von PORTAL_URL. */
export function PortalFolgt() {
  useTitle("Kundenportal");
  return (
    <Site>
      <section className="hero soon">
        <div className="wrap" style={{ paddingBottom: "clamp(56px, 9vh, 104px)", paddingTop: 140 }}>
          <p className="status-line mono">
            <span className="dot dot-warn dot-pulse" />
            Kunden-Login
          </p>
          <h1 className="h1">Kundenportal startet in Kürze.</h1>
          <div className="hero-foot">
            <p className="lede">
              Hier laden Sie bald Ihre Unterlagen hoch und erhalten Ihre Lückenliste. Bis dahin stimmen wir alles
              persönlich mit Ihnen ab.
            </p>
            <Link to="/" state={{ section: "beta" }} className="pill">
              Beta-Platz anfragen <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </section>
    </Site>
  );
}
