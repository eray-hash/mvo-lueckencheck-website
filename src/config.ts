/**
 * Zentrale Einstellungen der Website.
 * Der Firmenname ist noch offen. Er erscheint nur in Fußzeile und Rechtstexten
 * und wird überall aus dieser Konstante gerendert.
 */
export const FIRMA = "[Firmenname folgt]";

/** Produktname (bleibt unabhängig vom Firmennamen). */
export const PRODUKT = "MVO-Lückencheck";

/** Geltungsbeginn der Maschinenverordnung (EU) 2023/1230, 00:00 Uhr deutscher Zeit. */
export const STICHTAG = new Date("2027-01-20T00:00:00+01:00");

/**
 * Freie Beta-Plätze. Bei 0 zeigt die Website "ausgebucht" statt der Anfrage-Knöpfe.
 */
export const BETA_PLAETZE_GESAMT = 3;
export const BETA_PLAETZE_FREI = 3;

/** Kontaktadresse für Fragen und Partner-Lizenz. Noch offen, wie der Firmenname. */
export const KONTAKT_EMAIL = "{{KONTAKT_EMAIL}}";

/**
 * Adresse des Kundenportals (separate CRM-App, siehe ../crm/).
 * Solange es nicht live ist, zeigt "#/portal-folgt" eine kurze Hinweisseite.
 * Später z. B. "https://portal.example.de" eintragen.
 */
export const PORTAL_URL = "#/portal-folgt";
