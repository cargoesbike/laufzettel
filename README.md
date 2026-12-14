# CARGOESBIKE Werkstatt-Laufzettel

Digitale Laufzettel für **Aufbau** (neues Rad) und **Inspektion**, gemacht fürs iPhone.
Am Ende wird ein zweiseitiger A4-Laufzettel gedruckt oder als PDF gesichert:

- **Seite 1, für den Kunden:** erledigte Punkte, bei der Inspektion auch „Austausch nötig“ und „Nicht geprüft“, eine Unterschrift der Werkstatt.
- **Seite 2, intern:** nicht geprüfte Punkte mit Begründung, Wiedervorlagen, Mängel, interne Angaben, Verantwortliche.

## Datenschutz

- Alle Eingaben (auch Kundenname, Telefon, Leasing-ID) bleiben **nur im Browser des Geräts** (localStorage). Es gibt keinen Server, keine Datenbank, kein Tracking.
- Nach dem Druck fragt die App, ob der Druck geklappt hat, und löscht den Laufzettel dann vom Gerät.
- Schriften liegen im Repository (`*.woff2`), es werden keine Google-Server angefragt.
- Die App-Dateien selbst liefert GitHub Pages aus. GitHub sieht dabei, wie bei jeder Website, die IP-Adresse des Geräts. Laufzettel-Daten werden nie übertragen.

## Veröffentlichen mit GitHub Pages

1. Auf github.com ein neues Repository anlegen, z. B. `werkstatt-laufzettel`.
   Es kann **privat** sein, wenn euer GitHub-Tarif Pages für private Repos erlaubt, sonst **öffentlich** (der Code enthält keine Kundendaten).
2. Alle Dateien hochladen („Add file“ → „Upload files“). Alle Dateien liegen auf einer Ebene, es gibt keine Unterordner.
3. **Settings → Pages**: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
4. Nach etwa einer Minute ist die App erreichbar unter
   `https://<euer-github-name>.github.io/werkstatt-laufzettel/`

## Auf dem iPhone installieren (wichtig)

1. Die Adresse in **Safari** öffnen.
2. Teilen-Symbol → **„Zum Home-Bildschirm“** → Hinzufügen.
3. Die App ab jetzt **nur noch über das Symbol auf dem Home-Bildschirm** öffnen.

Warum: Läuft die App nur als Website in Safari, kann iOS die gespeicherten Laufzettel löschen,
wenn die Seite 7 Tage lang nicht aufgerufen wurde. Als Home-Bildschirm-App gilt diese Regel nicht.

Achtung: Home-Bildschirm-App und Safari haben **getrennte Speicher**. Ein Laufzettel, der in Safari
angelegt wurde, ist in der Home-Bildschirm-App nicht zu sehen.

## Drucken und PDF

Die App erzeugt das PDF selbst auf dem Gerät. Es wird nichts hochgeladen.

1. „Drucken“ in der App → Vorschau → **„PDF erstellen“** (dauert ein paar Sekunden).
2. **„Drucken / Sichern“** öffnet das Teilen-Menü des iPhones:
   - **Drucken** → AirPrint-Drucker wählen
   - **In Dateien sichern** → z. B. in einen Drive- oder OneDrive-Ordner
3. Danach fragt die App: „Sind beide Seiten gedruckt?“ → Ja → Löschen.

Ausweichwege in der Vorschau:
- **PDF öffnen** zeigt das PDF im Browser, dort über das Teilen-Symbol drucken oder sichern.
- **Browser-Druck** nutzt den Druckbefehl des Browsers (funktioniert am Computer und auf Android, auf dem iPhone nicht zuverlässig).

## Updates einspielen

1. Geänderte Dateien im Repository ersetzen.
2. In `sw.js` die Zeile `const CACHE='laufzettel-v4';` hochzählen (`v5`, `v6`, …).
3. Die App auf dem iPhone einmal mit Netz öffnen, schließen, wieder öffnen.

Gespeicherte Laufzettel bleiben bei Updates erhalten (Speicherschlüssel `cgb-laufzettel-v1`).

## Checklisten anpassen

Die Punkte stehen in `index.html` im Objekt `T` (`aufbau` und `insp`). Kurzformen:

| Kürzel | Bedeutung |
|---|---|
| `C('Text')` | Aufgabe: ✓ erledigt / ! Problem (Inspektion: ✓ / Wiedervorlage / !) |
| `Q('Frage?')` | Prüffrage: Ja (gut) / Nein (Kommentar Pflicht) |
| `D('Schaden', 1)` | Schadensfrage: Nein (gut) / Ja (Kommentar „Wo?“ Pflicht) |
| `YN`, `TX`, `DT`, `TA`, `NU`, `SE` | Ja/Nein-Feld, Text, Datum, Textfeld, Zahl, Auswahl |
| `{x:1}` | nur intern, nie auf der Kundenseite |

Die Kennung eines Punkts entsteht aus seinem Text. Wird ein Text umbenannt, gehen dafür bereits
erfasste Werte in offenen Laufzetteln verloren. Deshalb Texte möglichst ändern, wenn keine
Laufzettel offen sind.

## Lizenzen

Schriften Oswald und Roboto: SIL Open Font License, siehe `LICENSE-Oswald.txt` und `LICENSE-Roboto.txt`.
PDF-Erzeugung: jsPDF 4.2.1 und html2canvas 1.4.1, MIT-Lizenz, siehe `LICENSE-jsPDF.txt` und `LICENSE-html2canvas.txt`.
