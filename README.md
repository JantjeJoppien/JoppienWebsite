# Joppien.dev

Gemeinsame Website von Jantje und Maximilian Joppien: eine Startseite für die Familie und zwei persönliche Portfolios. Das Projekt ist eine statische Single-Page-App mit React, TypeScript und Vite.

## Seiten

| Pfad | Inhalt |
| --- | --- |
| `/` | Vorstellung, Paarfoto mit Tageszähler, Links zu den Portfolios und die drei Hunde |
| `/jantje/` | Berufserfahrung, Studium, Projekte und Kontakt von Jantje |
| `/maximilian/` | Berufserfahrung, Kenntnisse, Interessen, Projekte und Kontakt von Maximilian |
| `/impressum` · `/datenschutz` · `/cookies` | Rechtliche Seiten mit gemeinsamer Navigation |

Die Profilabschnitte haben eigene URLs, z. B. `/jantje/about` und `/maximilian/projects`. `/main` öffnet weiterhin die Startseite.

## Lokal starten

Voraussetzung ist Node.js **22.12 oder neuer** (empfohlen), alternativ **20.19.x oder neuer innerhalb der 20er-Reihe**, sowie npm. Das entspricht den Anforderungen von Vite 8.

```bash
npm ci
npm run dev
```

Die lokale Adresse steht im Terminal. Falls nach einer Node.js-Installation unter Windows `npm` noch nicht gefunden wird, WebStorm bzw. PowerShell einmal neu starten.

| Befehl | Ergebnis |
| --- | --- |
| `npm run dev` | Entwicklungsserver mit sofort aktualisierter Vorschau |
| `npm run lint` | ESLint-Prüfung |
| `npm run build` | TypeScript-Prüfung und Produktions-Build in `dist/` |
| `npm run preview` | Lokale Vorschau des letzten Produktions-Builds |

## Aufbau und Gestaltung

- [App.tsx](./src/App.tsx) rendert die Seiten und verwaltet den Hell-/Dunkelmodus während der Navigation. [siteRouting.ts](./src/siteRouting.ts) definiert die Seiten und Abschnittslinks.
- In [src/components/](./src/components/) liegen Startseite, Portfolios, rechtliche Seiten und der gemeinsame Rahmen aus Navigation und Footer für Startseite und rechtliche Seiten.
- Die Startseite und die rechtlichen Seiten nutzen eine Indigo-/Porzellan-Palette, Jantjes Profil Blaubeere und Flieder, Maximilians Profil Graphit und Mint. Die drei Hero-Bereiche teilen sich ein responsives Raster für Textbeginn und Bildformat.
- Die verwendeten Fotos liegen als WebP in [src/assets/](./src/assets/). Globale Styles und Abstände für iPhone-Bildschirmränder liegen in [src/index.css](./src/index.css) und den jeweiligen Komponenten-Stylesheets.

## Vor dem Veröffentlichen

```bash
npm run lint
npm run build
npm run preview
```

In der Vorschau die Startseite, beide Portfolios und die drei rechtlichen Seiten öffnen. Auf schmalem und breitem Bildschirm Bildgrößen und Navigation prüfen, einmal das Farbschema wechseln und einen Profilabschnitt direkt per URL neu laden.

## Deployment

Das [Dockerfile](./Dockerfile) baut die App mit Node.js und liefert `dist/` über Nginx aus. Die [Nginx-Konfiguration](./nginx.conf) leitet Seitenaufrufe ohne passende statische Datei an `index.html` weiter, damit ein Neuladen von Unterseiten funktioniert.

Ein Push auf `main` startet das [Deployment per GitHub Actions](./.github/workflows/deploy.yml). Der Workflow aktualisiert den Checkout auf dem Server per SSH, baut und startet den Docker-Compose-Dienst neu und räumt nicht mehr referenzierte Zwischen-Images auf. Für die SSH-Verbindung nutzt er die GitHub Actions Secrets `SERVER_IP_ADDRESS`, `SERVER_USER` und `SERVER_SSH_KEY`. Die Werte gehören nicht ins Repository.
