/* Landmanagement I – Interaktives Lernskript + Klausur-Cheatsheet
   Drei Teile: Städtebauliche Planung, Liegenschaftskataster, Ländliche Neuordnung (Prof. Dr. D. Wenzel, Modul 6018008).
   Die IDs lm1-01 … lm1-09 stammen aus den alten Missionen und dürfen sich nicht ändern (Lesefortschritt).
   Quellen: Vorlesungsskripte, Übungsaufgaben mit Lösungen, Mitschrift. */
window.CONTENT = window.CONTENT || {};
(function(){
const R = String.raw;
CONTENT.lm1 = {
  title: "Landmanagement I",
  lead: "Städtebauliche Planung (Kapitel 1 bis 4), Liegenschaftskataster (5 bis 8) und Ländliche Neuordnung (9 bis 13), dazu ein Klausurtraining. Schwerpunkte: Ausgleichsbedarf, B-Plan, Urberechnung, Katastervermessung, Flurbereinigungsverfahren und Wertermittlung.",
  sources: [
    "Skripte Städtebauliche Planung I, Liegenschaftskataster I, Ländliche Neuordnung I (Prof. Dr. Daniela Wenzel)",
    "Übungsblätter und Musterlösungen zu allen drei Teilen, Arbeitsblätter, Planzeichenverordnung, Mitschrift",
    "Rechtsstand wie im Skript. Paragraphen im Zweifel im aktuellen Gesetz nachschlagen."
  ],
  chapters: []
};
const C = CONTENT.lm1.chapters;

C.push({
  id: "lm1-08-raumplanung", title: "Raumplanung: LEP, Regionalplan, FNP und Aufstellungsverfahren",
  intro: "Die Planungsebenen bauen aufeinander auf: Der Bund gibt Leitbilder vor, Bayern das LEP, die 18 Regionen den Regionalplan, die Gemeinde FNP und B-Plan. Jede Ebene passt sich an die darüber an, umgekehrt werden die Belange der unteren Ebenen oben berücksichtigt (<b>Gegenstromprinzip</b>).",
  sources: ["Skript Städtebauliche Planung I: Einführung, Planungsebenen, LEP, Regionalplan, Bauleitplanung, FNP", "Übungsaufgaben Städtebauliche Planung 1 bis 9", "Arbeitsblatt B-Plan / FNP"],
  blocks: [
    { callout: "def", title: "Planung", body: "Geistige Vorwegnahme von künftigem Handeln. Wesentliche Eigenschaften: <b>zukunftsorientiert</b> und <b>nachhaltig</b>." },
    { callout: "def", title: "Bauleitplanung (§ 1 (2) BauGB)", body: "Sie bereitet die bauliche und sonstige Nutzung der Grundstücke in der Gemeinde vor und leitet sie. Zwei Stufen: <b>FNP</b> (vorbereitend) und <b>B-Plan</b> (verbindlich)." },
    { p: "<b>Beitrag der Vermessung:</b> Geobasisdaten als Arbeitsgrundlage (Liegenschaftskarte, digitale Orthophotos, Geländemodell) und Bestandsaufnahmen. <b>Fachplaner</b> neben der Stadtplanung: Landschaftsplanung, Tiefbau, Umwelt, Verkehr, Geologie." },
    { h3: "Planungsebenen" },
    { table: { head: ["Instrument", "Gebiet", "Träger"], rows: [
      ["Raumordnung des Bundes (ROG, MKRO)", "Deutschland", "Bund (Leitbilder)"],
      ["Landesentwicklungsprogramm (LEP)", "Bundesland", "Freistaat Bayern"],
      ["Regionalplan", "Region (18 in Bayern)", "Regionaler Planungsverband"],
      ["Flächennutzungsplan", "Gemeinde", "Kommune"],
      ["Bebauungsplan", "Teil des Gemeindegebiets", "Kommune"],
      ["Bauvorhaben", "Grundstück", "Bauherr/in"]
    ]}},
    { p: "Die EU plant nicht rechtsverbindlich (zu heterogen), steuert aber über Fördermittel (EFRE, ESF+ …)." },
    { h3: "Landesentwicklungsprogramm (LEP, aktuell LEP 2023)" },
    { list: ["Gesamtkonzept der Staatsregierung für ca. <b>10 Jahre</b>. Grundlage: ROG + Bayerisches Landesplanungsgesetz (BayLplG)", "<b>Ziele</b> = Beachtenspflicht (verbindlich) · <b>Grundsätze</b> = Berücksichtigungspflicht (in der Abwägung)", "Teil A überfachlich (Raumstruktur, <b>zentrale Orte</b>), Teil B fachlich (Verkehr, Wirtschaft, Energie …)", "Zweck: Disparitäten Stadt/Land abbauen, Fachbereiche koordinieren, Rahmen für Regionalplanung setzen"] },
    { table: { head: ["Landesplanungsbehörde", "Wer?"], rows: [
      ["Oberste", "Staatsministerium für Wirtschaft, Landesentwicklung und Energie"],
      ["Höhere", "Bezirksregierung (mit dem/der Regionsbeauftragten)"],
      ["Untere", "Kreisverwaltungsbehörde (Landratsamt, kreisfreie Stadt)"]
    ]}},
    { h3: "Regionalplan" },
    { p: "Konkretisiert das LEP für eine von <b>18 Regionen</b> (Würzburg = Region 2). Träger ist der <b>Regionale Planungsverband</b> (alle Kommunen der Region: Verbandsversammlung, Planungsausschuss, Vorsitz). Die fachliche Arbeit macht der/die <b>Regionsbeauftragte</b> an der Bezirksregierung." },
    { h3: "Flächennutzungsplan (§ 5 BauGB)" },
    { list: ["Vorbereitender Bauleitplan, <b>ganzes Gemeindegebiet</b>, Zielhorizont <b>10–15 Jahre</b>", "<b>Anpassungsgebot</b>: Bauleitpläne sind den Zielen der Raumordnung anzupassen", "Inhalt nach § 5 (2) „insbesondere“ (<b>nicht</b> abschließend), der B-Plan nach § 9 (1) ist dagegen abschließend", "<b>Nachrichtliche Übernahmen</b>: Wasserschutz-, Natur-/Landschaftsschutzgebiete, Biotopkartierung, Leitungen", "Bestandteile: Planzeichnung + Legende, Begründung, Umweltbericht"] },
    { h3: "Aufstellungsverfahren eines Bauleitplans" },
    { p: "1 Aufstellungsbeschluss (Gemeinderat, ortsüblich bekannt machen) → 2 Vorentwurf (mit Umweltbericht) → 3 frühzeitige Beteiligung von Öffentlichkeit und Behörden/TöB → 4 Abwägung → 5 Billigungs- und Auslegungsbeschluss → 6 öffentliche Auslegung (<b>1 Monat</b>) → 7 Behandlung der Stellungnahmen → 8 ggf. erneute Auslegung → 9 Feststellungsbeschluss (FNP) bzw. Satzungsbeschluss (B-Plan) → 10 Genehmigung, falls nötig (fiktiv nach <b>3 Monaten</b>) → 11 Ausfertigung und Bekanntmachung. Dauer etwa 1 Jahr." },
    { table: { head: ["Sonderverfahren", "Wann?", "Erleichterung"], rows: [
      ["Vereinfacht (§ 13)", "Grundzüge der Planung unberührt, Lückenschließung", "kein Umweltbericht, keine frühzeitige Beteiligung, verkürzte Auslegung"],
      ["Beschleunigt (§ 13a)", "Innenentwicklung, < 20.000 m² Grundfläche (bis 70.000 m² mit Vorprüfung)", "wie § 13. Unter 20.000 m² <b>keine Eingriffsregelung</b>"]
    ]}},
    { h3: "Entwicklungsstufen von Land" },
    { table: { head: ["Stufe", "Auslöser", "Wert (zu baureifem Land)"], rows: [
      ["Agrarland", "–", "< 10 %"],
      ["Bauerwartungsland", "FNP", "25–50 %"],
      ["Rohbauland", "B-Plan", "50–80 %"],
      ["Baureifes Land", "Umlegung + Erschließung", "100 %"]
    ]}},
    { h3: "Warum ein förmliches Verfahren?" },
    { p: "Bauleitplanung greift ins <b>Eigentum</b> ein (Art. 14 (1) GG: Inhalt und Schranken bestimmen die Gesetze). Das Verfahren sichert, dass alle öffentlichen und privaten Belange eingebracht und gegeneinander abgewogen werden. <b>Immer zu beteiligen:</b> Träger öffentlicher Belange, Fachbehörden und Öffentlichkeit." },
    { table: { head: ["Genehmigung", "FNP", "B-Plan"], rows: [
      ["nötig?", "ja, durch die höhere Verwaltungsbehörde (§ 6 BauGB)", "grundsätzlich nein, wenn aus dem FNP entwickelt"],
      ["Rechtsnorm?", "nein, Plan durch Gemeinderatsbeschluss", "ja, Satzung"],
      ["Inhaltskatalog", "§ 5 (2) BauGB „insbesondere“, nicht abschließend", "§ 9 (1) BauGB abschließend + Art. 81 BayBO"]
    ]}},
    { callout: "info", title: "Ziele vs. Grundsätze", body: "Merksatz: <b>Ziele</b> muss man <b>beachten</b> (keine Abwägung möglich), <b>Grundsätze</b> muss man <b>berücksichtigen</b> (in die Abwägung einstellen, können überwunden werden)." },
    { callout: "info", title: "Planungshoheit", body: "Warum plant die Gemeinde? Wegen der kommunalen Selbstverwaltung (Art. 28 II GG, Art. 11 II BV) mit der <b>Planungshoheit</b>." },
    { callout: "trap", title: "Regionalplan macht der Bezirk", body: "Träger ist der <b>Regionale Planungsverband</b>. Die Bezirksregierung stellt nur den/die Regionsbeauftragte/n (fachliche Vorarbeit)." },
    { callout: "trap", title: "FNP ist eine Satzung", body: "Der FNP wird per einfachem Gemeinderatsbeschluss festgestellt (behördenverbindlich). Satzung ist nur der B-Plan." },
    { quiz: [
      { type: "mc", q: "Wer ist Träger des Regionalplans in Bayern?", options: ["Bezirksregierung", "Regionaler Planungsverband", "Landratsamt", "Staatsministerium für Wirtschaft"], answer: 1, explain: "Der Regionale Planungsverband (alle Kommunen der Region). Die Regionsbeauftragten sitzen an der Bezirksregierung." },
      { type: "mc", q: "Was unterscheidet ein ZIEL von einem GRUNDSATZ im LEP?", options: ["Ziele sind Empfehlungen", "Ziele haben Beachtenspflicht, Grundsätze Berücksichtigungspflicht", "Grundsätze sind verbindlicher als Ziele", "Es gibt keinen Unterschied"], answer: 1, explain: "Ziele sind verbindlich, Grundsätze gehen in die Abwägung ein." },
      { type: "mc", q: "Für welchen Zeitraum plant ein Flächennutzungsplan typischerweise?", options: ["2–3 Jahre", "10–15 Jahre", "50 Jahre", "unbegrenzt"], answer: 1, explain: "Der FNP ist ein Zielplan für die nächsten 10–15 Jahre." },
      { type: "order", q: "Bringe das Aufstellungsverfahren eines B-Plans in die richtige Reihenfolge:", steps: ["Aufstellungsbeschluss", "Vorentwurf mit Umweltbericht", "Frühzeitige Beteiligung", "Billigungs- und Auslegungsbeschluss", "Öffentliche Auslegung (1 Monat)", "Satzungsbeschluss", "Ausfertigung und Bekanntmachung"], explain: "Die Abwägung liegt zwischen der Beteiligung und dem Beschluss. Die Genehmigung kommt nur, falls sie nötig ist." },
      { type: "mc", q: "Ein B-Plan der Innenentwicklung mit 15.000 m² Grundfläche im beschleunigten Verfahren (§ 13a). Brauchst du die Eingriffsregelung?", options: ["Ja, immer", "Nein, unter 20.000 m² entfällt sie", "Nur bei GRZ > 0,3", "Nur im Außenbereich"], answer: 1, explain: "Unter 20.000 m² Grundfläche entfällt im § 13a-Verfahren die Eingriffsregelung." },
      { type: "mc", q: "Welche Behörde ist die OBERSTE Landesplanungsbehörde in Bayern?", options: ["StMELF", "Staatsministerium für Wirtschaft, Landesentwicklung und Energie", "LDBV", "Bezirksregierung"], answer: 1, explain: "Das Wirtschaftsministerium. Das StMELF ist für die Ländliche Entwicklung zuständig." },
      { type: "mc", q: "Woran erkennt man, dass der Inhaltskatalog des FNP NICHT abschließend ist?", options: ["Am Wort „insbesondere“ in § 5 (2) BauGB", "Am Umweltbericht", "Daran, dass er eine Satzung ist", "An der Planzeichenverordnung"], answer: 0, explain: "„Insbesondere“ leitet eine offene Aufzählung ein. § 9 (1) BauGB (B-Plan) ist dagegen abschließend." }
    ]}
  ]
});

C.push({
  id: "lm1-04-bplan", title: "Bebauungsplan: Nutzungsschablone, GRZ/GFZ und Arten",
  intro: "Der B-Plan setzt als Satzung fest, was wo und wie groß gebaut werden darf. In den Übungen kommen immer wieder dieselben Aufgaben: Nutzungsschablone erklären, GRZ und GFZ nachrechnen, Zulässigkeit begründen und die Arten von B-Plänen unterscheiden.",
  sources: ["Skript Städtebauliche Planung I: Kap. Bebauungsplan und BauNVO", "Übungsaufgaben Städtebauliche Planung 4, 10, 11", "Übungsbesprechung, Fall 3 (Bebauungsplan)"],
  blocks: [
    { h3: "FNP vs. B-Plan" },
    { table: { head: ["", "Flächennutzungsplan", "Bebauungsplan"], rows: [
      ["Typ", "vorbereitender Bauleitplan", "verbindlicher Bauleitplan"],
      ["Rechtscharakter", "Gemeindebeschluss (behördenverbindlich)", "<b>Satzung</b> (Gesetz auf kommunaler Ebene)"],
      ["Umfang", "ganzes Gemeindegebiet", "Teile des Gemeindegebiets"],
      ["Inhalt", "Darstellungen (Bauflächen W, M, G, S)", "Festsetzungen (Baugebiete WR, WA, MI …)"]
    ]}},
    { p: "Träger der Bauleitplanung ist die <b>Gemeinde</b>. Rechtsgrundlagen: BauGB, BauNVO (gilt die Fassung zum Satzungsbeschluss), PlanZV, Art. 81 BayBO. Grundkarte meist 1:1000 / 1:500." },
    { h3: "Maß der baulichen Nutzung" },
    { math: R`\text{GRZ} = \frac{\text{Grundfläche}}{\text{Grundstücksfläche}} \qquad \text{GFZ} = \frac{\text{Geschossfläche (alle Vollgeschosse)}}{\text{Grundstücksfläche}}` },
    { p: "BMZ = m³ Baumasse je m² Grundstück. Nach § 19 (4) BauNVO dürfen Nebenanlagen (Garage, Zufahrt) die GRZ um <b>50 %</b> überschreiten, Kappungsgrenze <b>0,8</b>." },
    { table: { head: ["Gebiet (§ 17 BauNVO)", "GRZ", "GFZ", "BMZ"], rows: [
      ["WS / Wochenendhaus", "0,2", "0,4 / 0,2", "–"],
      ["WR, WA", "0,4", "1,2", "–"],
      ["WB", "0,6", "1,6", "–"],
      ["MD, MI, MDW", "0,6", "1,2", "–"],
      ["MU", "0,8", "3,0", "–"],
      ["MK", "1,0", "3,0", "–"],
      ["GE, GI, SO", "0,8", "2,4", "10,0"]
    ]}},
    { h3: "Überbaubare Fläche & Bauweise" },
    { list: ["<b>Baugrenze</b>: darf nicht überschritten werden, innerhalb ist man frei", "<b>Baulinie</b>: <i>an</i> ihr muss gebaut werden (einheitliche Fassade)", "Offene Bauweise: mit Grenzabstand, max. 50 m Länge (E, D, H). Geschlossene Bauweise: ohne Grenzabstand"] },
    { h3: "Arten von Bebauungsplänen" },
    { table: { head: ["Art", "§", "Merkmal"], rows: [
      ["Qualifiziert", "§ 30 (1) BauGB", "Art + Maß + überbaubare Fläche + örtliche Verkehrsflächen"],
      ["Einfach", "§ 30 (3) BauGB", "nicht alles festgesetzt → Rest nach §§ 34/35"],
      ["Sektoral", "§ 9 (2d) BauGB", "Wohnraumversorgung im Innenbereich, befristet"],
      ["Vorhabenbezogen", "§ 12 BauGB", "für ein konkretes Vorhaben eines Investors"]
    ]}},
    { h3: "Veränderungssperre (§ 14 BauGB)" },
    { p: "Sichert die Planung, solange der B-Plan noch nicht fertig ist. <b>Voraussetzung:</b> Aufstellungsbeschluss gefasst und Planung hinreichend konkret. <b>Folge:</b> keine wertsteigernden Veränderungen, bauliche Anlagen dürfen weder errichtet noch beseitigt werden. <b>Dauer:</b> höchstens 2 Jahre, Verlängerung um 1 Jahr möglich." },
    { h3: "Art der baulichen Nutzung (BauNVO)" },
    { table: { head: ["Baufläche (FNP)", "Baugebiete (B-Plan)"], rows: [
      ["Wohnbaufläche W", "WS, WR, WA, WB"],
      ["Gemischte Baufläche M", "MD, MDW, MI, MU, MK"],
      ["Gewerbliche Baufläche G", "GE, GI"],
      ["Sonderbaufläche S", "SO"]
    ]}},
    { p: "<b>Räume für freie Berufe (§ 13 BauNVO):</b> in WS, WR, WA und WB nur <b>einzelne Räume</b>, der Charakter als Wohnhaus muss bleiben. Ab MD, MI usw. sind ganze Gebäude möglich. Über § 1 (4) bis (10) BauNVO kann die Gemeinde einzelne Nutzungen ausschließen oder nur ausnahmsweise zulassen, aber nur im B-Plan selbst." },
    { h3: "Nutzungsschablone lesen" },
    { figure: "<svg viewBox=\"0 0 520 210\" role=\"img\" aria-label=\"Nutzungsschablone: WA, III, GRZ 0,3, GFZ 0,7, Wandhöhe 8,5 m, Firsthöhe 13,5 m, offene Bauweise, nur Einzel- und Doppelhäuser\" style=\"width:100%;max-width:520px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" font-family=\"inherit\" font-size=\"15\"><path d=\"M170 15h180v180h-180zM170 60h180M170 105h180M170 150h180M260 15v135\"/><circle cx=\"305\" cy=\"82\" r=\"18\"/><path d=\"M272 185l18-28 18 28zM120 37h50M120 82h50M120 127h50M120 172h50M350 37h40M350 82h40M350 127h40\"/><g fill=\"currentColor\" stroke=\"none\"><g text-anchor=\"middle\"><text x=\"215\" y=\"43\">WA</text><text x=\"305\" y=\"43\">III</text><text x=\"215\" y=\"88\">0,3</text><text x=\"305\" y=\"87\" font-size=\"14\">0,7</text><text x=\"215\" y=\"133\">8,5 m</text><text x=\"305\" y=\"133\">13,5 m</text><text x=\"245\" y=\"179\">o ;</text><text x=\"290\" y=\"182\" font-size=\"10\">ED</text></g><g font-size=\"13\"><g text-anchor=\"end\"><text x=\"114\" y=\"41\">Art der Nutzung</text><text x=\"114\" y=\"86\">GRZ</text><text x=\"114\" y=\"131\">Wandhöhe</text><text x=\"114\" y=\"176\">Bauweise</text></g><text x=\"396\" y=\"41\">max. Vollgeschosse</text><text x=\"396\" y=\"86\">GFZ</text><text x=\"396\" y=\"131\">Firsthöhe</text></g></g></svg>", caption: "Nutzungsschablone aus Übungsaufgabe 10 (nachgezeichnet). GFZ steht im Kreis, die Hausform im Dreieck." },
    { table: { head: ["Angabe", "Bedeutung"], rows: [
      ["WA", "Allgemeines Wohngebiet (§ 4 BauNVO)"],
      ["III", "höchstens 3 Vollgeschosse"],
      ["0,3", "GRZ: 30 % des Grundstücks dürfen überbaut werden"],
      ["0,7 im Kreis", "GFZ: 0,7 m² Geschossfläche je m² Grundstück"],
      ["8,5 m / 13,5 m", "Wandhöhe / Firsthöhe"],
      ["o", "offene Bauweise, seitlicher Grenzabstand"],
      ["ED im Dreieck", "nur Einzel- und Doppelhäuser, also <b>keine Reihenhäuser</b>"]
    ]}},
    { callout: "trap", title: "Bezugspunkt fehlt", body: "8,5 m und 13,5 m sind ohne <b>Bezugspunkt</b> (Höhe über NN, z. B. Oberkante Straße) nicht prüfbar. Danach fragt die Übung ausdrücklich." },
    { steps: { title: "Bauvorhaben mit der Schablone prüfen", task: "Grundstück 630 m², Einfamilienhaus mit 200 m² Grundfläche und 2 Vollgeschossen. Schablone wie oben.", steps: [
      { t: "Art und Hausform", b: "WA erlaubt Wohnen, ED erlaubt ein Einzelhaus → passt." },
      { t: "Vollgeschosse", b: "2 geplant, III zulässig → passt." },
      { t: "Grundfläche", b: R`zulässig: $630 \cdot 0{,}3 = 189\ \text{m}^2$, geplant: 200 m² → <b>überschritten</b>.` },
      { t: "Geschossfläche", b: R`zulässig: $630 \cdot 0{,}7 = 441\ \text{m}^2$, geplant: $2 \cdot 200 = 400\ \text{m}^2$ → passt.` },
      { t: "Antwortsatz", b: "Das Vorhaben ist <b>nicht zulässig</b>, weil die Grundfläche die GRZ von 0,3 überschreitet." }
    ]}},
    { steps: { title: "Zweites Beispiel: 560 m²", task: "Grundstück 560 m², Einfamilienhaus mit 145 m² Grundfläche und 2 Vollgeschossen, gleiche Schablone.", steps: [
      { t: "Grundfläche", b: R`$560 \cdot 0{,}3 = 168\ \text{m}^2 \ge 145\ \text{m}^2$ → passt.` },
      { t: "Geschossfläche", b: R`$560 \cdot 0{,}7 = 392\ \text{m}^2 \ge 2 \cdot 145 = 290\ \text{m}^2$ → passt.` },
      { t: "Antwortsatz", b: "Art, Hausform und Vollgeschosse passen ebenfalls → das Vorhaben ist <b>zulässig</b>." }
    ]}},
    { callout: "info", title: "Umsetzung eines B-Plans", body: "Vor den ersten Häusern kommen <b>Baulandumlegung</b> (Bodenordnung + Vermessung) und <b>Erschließung</b> (Straße, Kanal, Wasser), danach Versorgungsleitungen, Widmung, Straßennamen und Hausnummern." },
    { callout: "trap", title: "GFZ nur mit Erdgeschoss rechnen", body: "Die GFZ zählt die Fläche <b>aller Vollgeschosse</b>. Bei 2 Geschossen mit 200 m² sind das 400 m²." },
    { callout: "trap", title: "Bauflächen im B-Plan", body: "Bauflächen (W, M, G, S) gehören in den FNP, Baugebiete (WR, WA, MI …) in den B-Plan." },
    { quiz: [
      { type: "mc", q: "Grundstück 500 m², WA mit GRZ 0,4. Wie groß darf die Grundfläche des Hauses sein (ohne Nebenanlagen)?", options: ["160 m²", "200 m²", "300 m²", "600 m²"], answer: 1, explain: "500 × 0,4 = <b>200 m²</b>. Mit Nebenanlagen wären bis zu 300 m² möglich (+50 %, Kappung bei 0,8)." },
      { type: "mc", q: "Grundstück 630 m², GRZ 0,3, GFZ 0,7. Geplant: 200 m² Grundfläche, 2 Vollgeschosse. Zulässig?", options: ["Ja", "Nein, weil die GFZ überschritten ist", "Nein, weil die GRZ überschritten ist (200 > 189 m²)", "Nein, zu viele Vollgeschosse"], answer: 2, explain: "Die GFZ (400 ≤ 441) passt, aber die Grundfläche 200 m² liegt über 189 m²." },
      { type: "mc", q: "Welche Festsetzungen braucht ein QUALIFIZIERTER B-Plan (§ 30 (1) BauGB)?", options: ["Nur Art der Nutzung", "Art, Maß, überbaubare Grundstücksfläche, örtliche Verkehrsflächen", "Nur Grünordnung", "Art und Dachform"], answer: 1, explain: "Fehlt etwas davon, ist es ein einfacher B-Plan nach § 30 (3)." },
      { type: "mc", q: "Welchen Rechtscharakter hat ein B-Plan nach Inkrafttreten?", options: ["Verwaltungsakt", "Satzung", "Gemeindebeschluss ohne Außenwirkung", "Bundesgesetz"], answer: 1, explain: "Satzung = Gesetz auf kommunaler Ebene, für jeden verbindlich." },
      { type: "mc", q: "Was gilt an einer BAULINIE?", options: ["Sie darf nur unterschritten werden", "An ihr muss gebaut werden", "Sie gilt nur für Garagen", "Sie ist nur eine Empfehlung"], answer: 1, explain: "Baulinie = es muss genau dort gebaut werden. Baugrenze = darf nicht überschritten werden." },
      { type: "mc", q: "Wie lange gilt eine Veränderungssperre (§ 14 BauGB) maximal ohne Sonderfall?", options: ["6 Monate", "1 Jahr", "2 Jahre (+1 Jahr Verlängerung möglich)", "10 Jahre"], answer: 2, explain: "Max. 2 Jahre, bei materiell schwierigem Verfahren um ein Jahr verlängerbar." },
      { type: "gap", q: "Grundstück 720 m², GFZ 0,7. Wie viel Geschossfläche ist höchstens zulässig?", answer: 504, unit: "m²", explain: R`$720 \cdot 0{,}7 = 504\ \text{m}^2$.`, tol: 0.5 },
      { type: "mc", q: "Im B-Plan steht „o; ED“. Jemand will sechs Reihenhäuser bauen. Zulässig?", options: ["Nein, nur Einzel- und Doppelhäuser", "Ja, Reihenhäuser gehören zur offenen Bauweise", "Ja, mit Zustimmung der Nachbarn", "Nur wenn die GFZ passt"], answer: 0, explain: "In offener Bauweise wären Hausgruppen zwar allgemein möglich, das Dreieck ED beschränkt aber auf Einzel- und Doppelhäuser." }
    ]}
  ]
});

C.push({
  id: "lm1-11-zulaessigkeit", title: "Zulässigkeit von Vorhaben, VEP und Baugenehmigung",
  intro: "Darf hier gebaut werden? Die Antwort hängt zuerst davon ab, in welchem Bereich das Grundstück liegt. Danach folgt die Prüfung nach dem passenden Paragraphen. Die Fallaufgaben der Übung laufen alle nach diesem Muster.",
  sources: ["Skript Städtebauliche Planung I, Kap. Zulässigkeit von Vorhaben", "Übungsbesprechung Städtebauliche Planung I (VEP, Fälle zu B-Plan und Zulässigkeit)"],
  blocks: [
    { h3: "Welcher Paragraph gilt?" },
    { table: { head: ["Lage", "§ BauGB", "Zulässig, wenn …"], rows: [
      ["Qualifizierter B-Plan", "§ 30 (1)", "Festsetzungen eingehalten + Erschließung gesichert"],
      ["Einfacher B-Plan", "§ 30 (3)", "Festsetzungen eingehalten, <b>der Rest nach § 34 oder § 35</b> + Erschließung"],
      ["B-Plan in Aufstellung", "§ 33", "Beteiligung durchgeführt, Vorhaben widerspricht den künftigen Festsetzungen nicht, Antragsteller erkennt sie schriftlich an, Erschließung gesichert"],
      ["Innenbereich", "§ 34", "fügt sich in die <b>Eigenart der näheren Umgebung</b> ein, Erschließung, gesunde Wohn- und Arbeitsverhältnisse, Ortsbild nicht beeinträchtigt"],
      ["Außenbereich", "§ 35", "privilegiert und keine öffentlichen Belange stehen entgegen, Erschließung gesichert"]
    ]}},
    { callout: "merke", title: "Vier Kriterien beim Einfügen (§ 34)", body: "<b>Art</b> der Nutzung · <b>Maß</b> der Nutzung · <b>Bauweise</b> · <b>überbaubare Grundstücksfläche</b>. Maßstab ist der <b>tatsächliche Bestand</b>. Beispiel: Liegt die GRZ in der Umgebung zwischen 0,25 und 0,5, ist das der Rahmen." },
    { h3: "Ausnahme und Befreiung (§ 31)" },
    { table: { head: ["", "Ausnahme § 31 (1)", "Befreiung § 31 (2)"], rows: [
      ["Wann?", "im B-Plan selbst <b>vorgesehen</b>", "im B-Plan <b>nicht</b> vorgesehen"],
      ["Bedingung", "Art und Umfang im Plan geregelt", "Grundzüge der Planung bleiben unberührt, Nachbarn gewürdigt, mit öffentlichen Belangen vereinbar, dazu ein Grund: Wohl der Allgemeinheit, städtebaulich vertretbar oder unbeabsichtigte Härte"]
    ]}},
    { h3: "Außenbereich: drei Gruppen (§ 35)" },
    { table: { head: ["Gruppe", "Beispiele"], rows: [
      ["Privilegiert (1)", "Land- und Forstwirtschaft (Scheune, Maschinenhalle), Gartenbau, öffentliche Versorgung, Wind- und Wasserkraft, Biomasse, Anlagen mit nachteiliger Wirkung oder besonderer Zweckbestimmung (Schweinemast, Aussichtsturm)"],
      ["Sonstige (2)", "alles andere, nur wenn öffentliche Belange <b>nicht beeinträchtigt</b> werden"],
      ["Teilprivilegiert (4)", "Umnutzung eines Hofgebäudes (höchstens 5 Wohnungen je Hofstelle), Ersatzbau für ein mangelhaftes, selbst genutztes Wohnhaus, Wiederaufbau nach Brand, angemessene Betriebserweiterung"]
    ]}},
    { h3: "Vorhabenbezogener B-Plan und VEP (§ 12 BauGB)" },
    { p: "Ein Investor plant ein konkretes Projekt und übernimmt Planung und Erschließung. Drei Bestandteile gehören zusammen:" },
    { olist: ["<b>Vorhaben- und Erschließungsplan</b> des Vorhabenträgers", "<b>Vorhabenbezogener Bebauungsplan</b> der Gemeinde (Satzung)", "<b>Durchführungsvertrag</b> zwischen beiden (Fristen, Kosten)"] },
    { table: { head: ["", "Vorhabenträger", "Gemeinde"], rows: [
      ["Pflichten", "Antrag, Planung, Kosten ganz oder teilweise, Bau in der Frist, Übertragung der Straßenflächen", "beschließt den B-Plan als Satzung"],
      ["Vorteile", "schnellere Erschließung, früherer Baubeginn", "keine Kosten, trotzdem Gewerbe oder Wohnraum"]
    ]}},
    { list: ["<b>Frist abgelaufen?</b> Die Gemeinde kann die Satzung <b>entschädigungslos aufheben</b>.", "<b>Eigentum</b> am Grundstück ist nicht nötig, eine <b>Bebauungsbefugnis</b> schon.", "<b>Trägerwechsel</b> (Firma wird aufgekauft): mit Zustimmung der Gemeinde möglich, wenn die fristgerechte Durchführung nicht gefährdet ist."] },
    { h3: "Bauaufsichtliche Verfahren (BayBO)" },
    { p: "<b>Bauplanungsrecht</b> (Bund, BauGB) regelt, wo, was und wie gebaut werden darf. <b>Bauordnungsrecht</b> (Land, BayBO) regelt das Verfahren. Untere Bauaufsichtsbehörde: Landratsamt, kreisfreie Gemeinde, Große Kreisstadt." },
    { table: { head: ["Verfahren", "Art. BayBO", "Kern"], rows: [
      ["Verfahrensfrei", "57", "z. B. Gebäude bis 75 m³, Garagen bis 50 m², Mauern bis 2 m. B-Plan und örtliche Vorschriften gelten <b>trotzdem</b>"],
      ["Genehmigungsfreistellung", "58", "im qualifizierten B-Plan, keine Sonderbauten. Gemeinde kann binnen <b>1 Monat</b> ein Verfahren verlangen, sonst Baubeginn"],
      ["Vereinfachtes Verfahren", "59", "Standard. Antrag bei der Gemeinde → Einvernehmen → untere Bauaufsicht"],
      ["Genehmigungsverfahren", "60", "Sonderbauten, volle Prüfung"]
    ]}},
    { list: ["<b>Gemeindliches Einvernehmen (§ 36 BauGB)</b>: nötig bei §§ 31, 33 bis 35. Gilt nach <b>2 Monaten</b> ohne Verweigerung als erteilt. Rechtswidrig verweigert → die Bauaufsicht ersetzt es.", "<b>Vorbescheid</b>: klärt vorab, ob ein Vorhaben zulässig ist. Gilt <b>3 Jahre</b>, die Baugenehmigung <b>4 Jahre</b>, beide um bis zu 2 Jahre verlängerbar.", "<b>Verstoß</b> (Art. 75 ff. BayBO): Baueinstellung, Nutzungsuntersagung, Beseitigung, dazu Zwangsgeld oder Ersatzvornahme."] },
    { recipe: { title: "Lösungsschema für jeden Baufall", steps: ["Lage bestimmen: B-Plan, Innenbereich oder Außenbereich?", "Passenden Paragraphen nennen (§ 30, 33, 34, 35).", "Voraussetzungen einzeln prüfen, dabei die BauNVO heranziehen.", "Verfahren klären: verfahrensfrei, Einvernehmen, Genehmigung?", "Ergebnis in einem Satz mit Begründung und Paragraph."] } },
    { h3: "Fälle aus der Übung" },
    { steps: { title: "Büro im reinen Wohngebiet", task: "Ein Architekt will im WR zwei von drei Stockwerken seines Wohnhauses als Büro nutzen.", steps: [
      { t: "Rechtsgrundlage", b: "WR: § 3 BauNVO, freie Berufe: § 13 BauNVO." },
      { t: "Prüfung", b: "Im WR sind nur <b>einzelne Räume</b> erlaubt, das Haus muss ein Wohnhaus bleiben. Hier wären zwei Drittel Büro." },
      { t: "Ergebnis", b: "Die Nutzungsänderung wird <b>versagt</b>." }
    ]}},
    { steps: { title: "Kleiner Supermarkt im WA", task: "Der Stadtrat verweigert das Einvernehmen, auch weil Einzelhändler Konkurrenz fürchten.", steps: [
      { t: "Rechtsgrundlage", b: "§ 4 (2) Nr. 2 BauNVO: Läden, die der Versorgung des Gebiets dienen, sind im WA zulässig." },
      { t: "Folge", b: "Das Landratsamt erteilt die Genehmigung und <b>ersetzt das Einvernehmen</b>." },
      { t: "Was die Stadt hätte tun können", b: "Solche Läden im B-Plan nach § 1 (5) und (9) BauNVO ausschließen. Jetzt geht das nur noch über eine städtebaulich begründete <b>Änderung des B-Plans</b>." }
    ]}},
    { steps: { title: "Pkw-Verkaufsfläche neben dem Gewerbegebiet", task: "Ein Händler teert ca. 500 m² <b>außerhalb</b> des B-Plans und stellt dort Autos zum Verkauf ab.", steps: [
      { t: "§ 30 BauGB", b: "greift nicht, die Fläche liegt außerhalb des Geltungsbereichs." },
      { t: "§ 35 BauGB", b: "Außenbereich, nicht privilegiert. Natur und Landschaft werden beeinträchtigt (§ 35 (3)), ggf. Widerspruch zum FNP." },
      { t: "Art. 57 BayBO", b: "auch nicht verfahrensfrei." },
      { t: "Folge", b: "<b>Nutzungsverbot, Rückbau, Rekultivierung</b> (Art. 75 ff. BayBO)." }
    ]}},
    { steps: { title: "Haus am Ortsrand", task: "Ein geerbtes Grundstück liegt am Rand des Orts, nördlich davon verläuft ein Weg.", steps: [
      { t: "Abgrenzung", b: "Der Weg bildet die Grenze zwischen Innen- und Außenbereich, das Grundstück liegt noch <b>innen</b>." },
      { t: "Ergebnis", b: "Nach § 34 genehmigungsfähig. Zusätzlich prüfen, ob es eine <b>Klarstellungs- oder Einbeziehungssatzung</b> gibt." }
    ]}},
    { steps: { title: "Grenzgarage des Nachbarn", task: "8 m lang, 3 m breit, Firsthöhe 5 m, direkt an der Grenze gebaut.", steps: [
      { t: "Verfahren", b: "Art. 57 (1) Nr. 1b BayBO: keine Baugenehmigung nötig." },
      { t: "Aber", b: "B-Plan und örtliche Bauvorschriften müssen eingehalten sein." },
      { t: "Ergebnis", b: "Das Vorhaben ist <b>rechtens</b>, die Beschwerde hat keinen Erfolg." }
    ]}},
    { steps: { title: "Vorbescheid gegen B-Plan-Änderung", task: "August 2010: Vorbescheid für einen Lebensmittelmarkt im GE. Oktober 2010: Die Gemeinde schließt dort Einzelhandel aus. März 2011: Bauantrag.", steps: [
      { t: "B-Plan-Änderung", b: "zulässig nach § 1 (5) und (9) BauNVO." },
      { t: "Vorbescheid", b: "gilt 3 Jahre und bindet, also bis August 2013." },
      { t: "Ergebnis", b: "<b>Beides ist rechtens</b>. Der Markt darf gebaut werden, ein weiterer danach nicht mehr." }
    ]}},
    { steps: { title: "Pferdezucht im Außenbereich", task: "Ein Chefarzt will Ställe und Wohnhaus auf seinen Feldern bauen.", steps: [
      { t: "Landwirtschaft?", b: "Nur wenn die Tierhaltung überwiegend auf <b>eigener Futtergrundlage</b> beruht." },
      { t: "Betrieb?", b: "Dauerhaft und mit <b>Gewinnerzielungsabsicht</b>. Liebhaberei reicht nicht." },
      { t: "Dienen?", b: "Auch das Wohnen muss dem Betrieb dienen. Es scheidet aus, wenn der Betrieb von der Ortslage aus funktioniert." },
      { t: "Ergebnis", b: "<b>Nicht zulässig</b> nach § 35." }
    ]}},
    { quiz: [
      { type: "mc", q: "Nach welchem Paragraphen beurteilst du ein Vorhaben im unbeplanten Innenbereich?", options: ["§ 30 BauGB", "§ 33 BauGB", "§ 34 BauGB", "§ 35 BauGB"], answer: 2, explain: "§ 34: Das Vorhaben muss sich in die Eigenart der näheren Umgebung einfügen." },
      { type: "mc", q: "Welche drei Teile gehören zum vorhabenbezogenen B-Plan nach § 12 BauGB?", options: ["VEP, vorhabenbezogener B-Plan, Durchführungsvertrag", "FNP, B-Plan, Umweltbericht", "Umlegungsplan, Erschließungsplan, Kaufvertrag", "Vorbescheid, Bauantrag, Genehmigung"], answer: 0, explain: "Vorhaben- und Erschließungsplan, vorhabenbezogener B-Plan und Durchführungsvertrag." },
      { type: "mc", q: "Die Gemeinde äußert sich drei Monate lang nicht zum Bauantrag nach § 34. Was gilt?", options: ["Das Einvernehmen gilt als erteilt", "Der Antrag ist abgelehnt", "Die Frist beginnt neu", "Das Verfahren ruht"], answer: 0, explain: "Nach 2 Monaten ohne Verweigerung gilt das Einvernehmen als erteilt (§ 36 BauGB)." },
      { type: "mc", q: "Eine verfahrensfreie Garage widerspricht dem B-Plan. Was gilt?", options: ["Sie ist unzulässig, der B-Plan gilt trotzdem", "Sie ist zulässig, weil kein Verfahren nötig ist", "Der B-Plan gilt nur für Wohnhäuser", "Der Nachbar muss zustimmen"], answer: 0, explain: "Verfahrensfrei heißt nur: kein Antrag. Das materielle Recht muss eingehalten werden." },
      { type: "gap", q: "Wie viele Jahre gilt ein Vorbescheid (ohne Verlängerung)?", answer: 3, unit: "Jahre", explain: "3 Jahre, Verlängerung um bis zu 2 Jahre auf Antrag.", tol: 0 },
      { type: "order", q: "Bringe das vereinfachte Genehmigungsverfahren in die richtige Reihenfolge:", steps: ["Bauantrag bei der Gemeinde", "Einvernehmen der Gemeinde (§ 36 BauGB)", "Weiterleitung an die untere Bauaufsicht", "Prüfung nach §§ 29 bis 38 BauGB", "Baugenehmigung"], explain: "Der Antrag geht immer über die Gemeinde." }
    ]}
  ]
});

C.push({
  id: "lm1-01-eingriff", title: "Eingriffsregelung und Ausgleichsbedarf",
  intro: "Wer Natur und Landschaft beeinträchtigt, muss das vermeiden oder ausgleichen. Gerechnet wird in <b>Wertpunkten (WP)</b>. Laut Vorlesung ist das <b>ganze Thema klausurrelevant</b>, die Übersichtstabelle zum Ausgleichsbedarf wird in der Klausur gestellt. Das Schema musst du sicher anwenden können.",
  sources: ["Skript Städtebauliche Planung I: Kap. Eingriffsregelung (Folien 3 bis 23)", "Übungsaufgabe Eingriffsregelung mit Lösung", "Übungsaufgaben Städtebauliche Planung 12, 13 mit Lösung"],
  blocks: [
    { h3: "Rechtsgrundlagen" },
    { list: ["§ 1a BauGB (sparsamer Umgang mit Grund und Boden, Vermeidung + Ausgleich von Eingriffen)", "§§ 12 ff. BNatSchG · Art. 6 Abs. 1 BayNatSchG · BayKompV", "Leitfaden „Bauen im Einklang mit Natur und Landschaft“ (StMB)", "In Bayern seit <b>01.01.2001</b> in jeder Bauleitplanung verpflichtend zu prüfen und abzuwägen"] },
    { h3: "Was ist ein Eingriff?" },
    { p: "Veränderung der Gestalt oder Nutzung von Grundflächen (oder des Grundwasserspiegels), die den Naturhaushalt oder das Landschaftsbild <b>erheblich</b> beeinträchtigen kann. Reihenfolge: <b>vermeiden → ausgleichen</b>. Nicht ausgleichbare Beeinträchtigungen (z. B. streng geschützte Arten) machen den Eingriff unzulässig." },
    { callout: "merke", body: "<b>Landwirtschaftsklausel:</b> Land-, forst- und fischereiwirtschaftliche Nutzung ist kein Eingriff, wenn die Ziele des Naturschutzes berücksichtigt werden." },
    { h3: "4 Modelle für den Ausgleich" },
    { table: { head: ["Modell", "Wo?"], rows: [
      ["A", "auf dem Baugrundstück selbst"],
      ["B", "im sonstigen Geltungsbereich des B-Plans (z. B. grüner Ortsrand)"],
      ["C", "auf einer anderen Fläche (z. B. intensive Wiese → Obst-/Magerwiese), oft über 2. B-Plan"],
      ["D", "zeitlich vorgezogen: <b>Ökokonto</b> (§ 135a Abs. 2 BauGB), später dem B-Plan zugeordnet"]
    ]}},
    { p: "Das Ökokonto steht nur Gemeinden offen (in Abstimmung mit der Unteren Naturschutzbehörde). Vorteile: größere zusammenhängende Flächen, kein Zeitdruck beim Erwerb und eine „Verzinsung“ von ca. 3 % pro Jahr bis zur Abbuchung." },
    { h3: "Vereinfachtes Verfahren oder Regelverfahren?" },
    { p: "Das <b>vereinfachte Verfahren</b> geht nur, wenn alles zutrifft: B-Plan mit integriertem Grünordnungsplan, WR/WA, <b>GRZ ≤ 0,3</b>, Geltungsbereich <b>≤ 2 ha</b>, <b>nicht im Hang- oder Auenbereich</b>, an bestehende Bebauung angrenzend, nur Flächen geringer Bedeutung, kein Grundwassereingriff. Sonst gilt das <b>Regelverfahren</b>." },
    { h3: "Regelverfahren – die 5 Schritte" },
    { table: { head: ["Bedeutung BNT", "WP", "Beeinträchtigungsfaktor", "Planungsfaktor"], rows: [
      ["gering (Biotopwert 1–5)", "3", "GRZ", "bis −20 %"],
      ["mittel (Biotopwert 6–10)", "8", "GRZ", "bis −20 %"],
      ["hoch (Biotopwert 11–15)", "11–15 (tatsächlicher Wert)", "1", "bis −20 %"]
    ]}},
    { math: R`\begin{aligned}\text{Bedarf} &= \text{Fläche} \times \text{WP} \\ &\quad \times \text{Beeinträchtigungsfaktor} \\ &\quad \times (1 - \text{Planungsfaktor})\end{aligned}` },
    { p: "Der Beeinträchtigungsfaktor liegt zwischen 0,3 und 1. Bei unterschiedlichen GRZ rechnest du für jede Teilfläche einzeln und summierst. Der Planungsfaktor (max. 20 %) gibt es nur für <b>konkrete Vermeidungsmaßnahmen</b>." },
    { math: R`\text{Ausgleichsumfang [WP]} = \text{Fläche} \times (\text{WP}_{\text{Prognose}} - \text{WP}_{\text{Ausgang}})` },
    { p: "<b>Bilanz</b> = Ausgleichsumfang − Ausgleichsbedarf. Ist sie negativ, muss mehr ausgeglichen werden (Ökokonto oder Flächen außerhalb des Geltungsbereichs). Zum Schluss werden die Flächen ans Ökoflächenkataster des LfU gemeldet." },
    { p: "<b>Timelag</b> (Entwicklungszeit bis zum Zielbiotop): 26–49 J. → −1 WP, 50–79 J. → −2 WP, ≥ 80 J. → −3 WP. <b>Entsiegelung</b>: Aufwertung × 1,5 (ungebundene Befestigung) bzw. × 3 (Asphalt/Beton)." },
    { h3: "Planung und Landschaftsplanung nebeneinander" },
    { table: { head: ["Gebiet", "Planungsinstrument", "Landschaftsplanung"], rows: [
      ["Bundesland", "LEP", "Landschaftsprogramm"],
      ["Region", "Regionalplan", "Landschaftsrahmenplan"],
      ["Gemeinde", "FNP", "Landschaftsplan (überschlägiger Bedarf)"],
      ["Teil der Gemeinde", "B-Plan", "Grünordnungsplan (konkrete Maßnahmen)"]
    ]}},
    { h3: "Rechenbeispiele aus den Übungen" },
    { steps: { title: "Gewerbegebiet auf Acker", task: "Geltungsbereich 14.176 m², davon 1.106 m² für den Ausgleich im Gebiet. Ackerbau (BNT gering), GE mit GRZ 0,8, keine Vermeidungsmaßnahmen angegeben.", steps: [
      { t: "Eingriffsfläche", b: R`Die Ausgleichsfläche wird nicht bebaut: $14.176 - 1.106 = 13.070\ \text{m}^2$.` },
      { t: "WP und Faktor", b: "BNT gering → 3 WP. Beeinträchtigungsfaktor = GRZ = 0,8 (steht in der Nutzungsschablone des B-Plans)." },
      { t: "Ausgleichsbedarf", b: R`$13.070 \cdot 3 \cdot 0{,}8 = \mathbf{31.368\ WP}$` }
    ]}},
    { steps: { title: "Vier Wohngebiete, zwei Biotoptypen", task: "Geltungsbereich 3,1 ha. WR 1: 0,6 ha, GRZ 0,4, extensive Wiese (12 WP). WR 2: 0,75 ha, GRZ 0,3. WR 3: 0,75 ha, GRZ 0,4. WR 4: 0,6 ha, GRZ 0,3. WR 2 bis 4 liegen auf Acker. Eine wertvolle Hecke (0,3 ha) und ein Grünstreifen (0,1 ha) bleiben frei.", steps: [
      { t: "Eingriffsfläche", b: "Nur WR 1 bis WR 4, zusammen 2,7 ha. Hecke und Grünstreifen (0,4 ha) sind kein Eingriff." },
      { t: "WR 1 (BNT hoch)", b: R`Faktor <b>1</b>, nicht die GRZ: $6.000 \cdot 12 \cdot 1 = 72.000$` },
      { t: "WR 2 (Acker)", b: R`$7.500 \cdot 3 \cdot 0{,}3 = 6.750$` },
      { t: "WR 3 (Acker)", b: R`$7.500 \cdot 3 \cdot 0{,}4 = 9.000$` },
      { t: "WR 4 (Acker)", b: R`$6.000 \cdot 3 \cdot 0{,}3 = 5.400$` },
      { t: "Summe", b: R`$72.000 + 6.750 + 9.000 + 5.400 = \mathbf{93.150\ WP}$` }
    ]}},
    { steps: { title: "Bedarf, Umfang und Bilanz", task: "Baugebiet in Hanglage: Geltungsbereich 8,9 ha, WR 1 bis 4 zusammen 4,7 ha (1,5 + 0,8 + 1,7 + 0,7), GRZ 0,4, BNT mittel. Bundesstraße 1,3 ha. Ausgleichsfläche im Gebiet 2,9 ha, heute BNT mittel (8 WP), Ziel 12 WP.", steps: [
      { t: "Verfahren wählen", b: "Hanglage und mehr als 2 ha → <b>Regelverfahren</b>." },
      { t: "Eingriffsfläche", b: "Nur die Baugebiete: 47.000 m². Die Bundesstraße gibt es schon, sie liegt nur wegen der Einmündung im Geltungsbereich." },
      { t: "Ausgleichsbedarf", b: R`$47.000 \cdot 8 \cdot 0{,}4 = 150.400\ \text{WP}$` },
      { t: "Ausgleichsumfang", b: R`$29.000 \cdot (12 - 8) = 116.000\ \text{WP}$` },
      { t: "Bilanz", b: R`$116.000 - 150.400 = \mathbf{-34.400\ WP}$` },
      { t: "Antwortsatz", b: "Der Ausgleich im Gebiet reicht nicht. Die Gemeinde gleicht zusätzlich über das <b>Ökokonto</b> oder über Flächen <b>außerhalb</b> des Geltungsbereichs aus." }
    ]}},
    { steps: { title: "Mit Planungsfaktor, Timelag und Entsiegelung", task: "Eigenes Beispiel. Eingriff: 20.000 m², BNT mittel, GRZ 0,4, Vermeidungsmaßnahmen mit 15 %. Ausgleich: 6.000 m² Wiese (6 WP) werden zu einem Biotop mit 13 WP und 60 Jahren Entwicklungszeit. Dazu 400 m² Asphalt (0 WP) → Biotop mit 6 WP.", steps: [
      { t: "Bedarf ohne Planungsfaktor", b: R`$20.000 \cdot 8 \cdot 0{,}4 = 64.000\ \text{WP}$` },
      { t: "Planungsfaktor", b: R`$64.000 \cdot (1 - 0{,}15) = 54.400\ \text{WP}$` },
      { t: "Timelag", b: "60 Jahre → Abschlag 2 WP. Prognosewert: 13 − 2 = 11 WP." },
      { t: "Umfang Wiese", b: R`$6.000 \cdot (11 - 6) = 30.000\ \text{WP}$` },
      { t: "Umfang Entsiegelung", b: R`Asphalt → Faktor 3: $400 \cdot (6 - 0) \cdot 3 = 7.200\ \text{WP}$` },
      { t: "Bilanz", b: R`$37.200 - 54.400 = \mathbf{-17.200\ WP}$ → es fehlt noch Ausgleich.` }
    ]}},
    { callout: "trap", title: "Planungsfaktor falsch abgezogen", body: "In der Folienformel steht „− Planungsfaktor“. Gemeint sind bis zu <b>20 Prozent</b> weniger, also mal (1 − PF). Nicht 0,2 oder 20 WP abziehen. Ohne konkrete Vermeidungsmaßnahmen gibt es keinen Abzug." },
    { callout: "info", title: "Klausur-Schema in 4 Zeilen", body: "1) Eingriffsfläche bestimmen (was wird wirklich neu bebaut?) · 2) BNT → WP und GRZ ablesen · 3) Bedarf = Fläche × WP × GRZ (× (1−PF)) · 4) Umfang = Ausgleichsfläche × Aufwertung, dann Bilanz + Satz zur Alternative." },
    { callout: "trap", title: "Bei BNT hoch die GRZ nehmen", body: "Bei hoher Bedeutung ist der Beeinträchtigungsfaktor immer <b>1</b>." },
    { callout: "trap", title: "Ausgleichsfläche mit vollem WP rechnen", body: "Angerechnet wird nur die <b>Aufwertung</b> (Prognose − Ausgang), z. B. 12 − 8 = 4 WP/m², nicht 12." },
    { callout: "trap", title: "Bestandsflächen als Eingriff zählen", body: "Bestehende Straßen oder Flächen, die nicht verändert werden, sind kein Eingriff, auch wenn sie im Geltungsbereich liegen." },
    { quiz: [
      { type: "mc", q: "Eingriffsfläche 10.000 m², BNT mittlerer Bedeutung, GRZ 0,35, konkrete Vermeidungsmaßnahmen → Planungsfaktor 10 %. Wie groß ist der Ausgleichsbedarf?", options: ["28.000 WP", "25.200 WP", "80.000 WP", "35.000 WP"], answer: 1, explain: "10.000 × 8 × 0,35 = 28.000 WP, abzüglich 10 % → <b>25.200 WP</b>." },
      { type: "mc", q: "Die Ausgleichsfläche (heute BNT mittel, 8 WP) wird zu einem Biotop mit 12 WP entwickelt. Wie viel m² brauchst du für 25.200 WP?", options: ["2.100 m²", "3.150 m²", "6.300 m²", "25.200 m²"], answer: 2, explain: "Aufwertung 12 − 8 = 4 WP/m² → 25.200 / 4 = <b>6.300 m²</b>." },
      { type: "mc", q: "Welcher Beeinträchtigungsfaktor gilt für eine Teilfläche mit BNT hoher Bedeutung im WR mit GRZ 0,3?", options: ["0,3", "0,8", "1", "Planungsfaktor"], answer: 2, explain: "BNT hoch → immer Faktor 1, die GRZ zählt nur bei geringer/mittlerer Bedeutung." },
      { type: "mc", q: "Ein Baugebiet (WA, GRZ 0,3, 1,8 ha) liegt in Hanglage. Welches Verfahren?", options: ["Vereinfachtes Verfahren", "Regelverfahren", "Keine Eingriffsregelung nötig", "Landwirtschaftsklausel"], answer: 1, explain: "Hang- oder Auenbereich schließt das vereinfachte Verfahren aus → Regelverfahren." },
      { type: "order", q: "Bringe das Regelverfahren in die richtige Reihenfolge:", steps: ["Bestandserfassung: BNT bewerten, WP × Fläche", "Eingriffsschwere: Beeinträchtigungsfaktor (GRZ bzw. 1)", "Ausgleichsbedarf ermitteln (ggf. − Planungsfaktor)", "Geeignete Ausgleichsmaßnahmen und Ausgangszustand bestimmen", "Ausgleichsumfang berechnen und bilanzieren"], explain: "Schritte 1–5 aus dem Leitfaden (Folien 16–21)." },
      { type: "mc", q: "Die Bilanz ist negativ (−34.400 WP). Was kann die Gemeinde tun?", options: ["Nichts, der B-Plan ist trotzdem fertig", "Ausgleich über Ökokonto oder Flächen außerhalb des Geltungsbereichs", "Den Planungsfaktor auf 50 % erhöhen", "Die Landwirtschaftsklausel anwenden"], answer: 1, explain: "Genau so steht es in der Musterlösung: Ökokonto oder andere Flächen außerhalb des Geltungsbereichs (Modell C/D)." },
      { type: "gap", q: "Eingriff 8.500 m² auf Acker (BNT gering), GRZ 0,4, kein Planungsfaktor. Ausgleichsbedarf?", answer: ["10.200", 10200], unit: "WP", explain: R`$8.500 \cdot 3 \cdot 0{,}4 = 10.200$ WP.`, tol: 1 },
      { type: "gap", q: "Ausgleichsfläche 5.000 m², heute 6 WP, Ziel 11 WP nach 30 Jahren (Timelag). Ausgleichsumfang?", answer: ["20.000", 20000], unit: "WP", explain: R`30 Jahre → −1 WP: $5.000 \cdot (11 - 1 - 6) = 20.000$ WP.`, tol: 1 }
    ]}
  ]
});

C.push({
  id: "lm1-07-grundbuch", title: "Recht, dingliche Rechte und Grundbuch",
  intro: "Das Liegenschaftskataster zeigt, <b>wo</b> und <b>wie groß</b> ein Grundstück ist. Das Grundbuch zeigt, <b>wem</b> es gehört und <b>wer Rechte daran hat</b>. Typische Klausurfrage: Welches Recht wird in welcher Abteilung eingetragen?",
  sources: ["Skript Liegenschaftskataster I: Kap. 1 bis 3", "Übungsaufgaben Liegenschaftskataster 1e bis 1i, 5", "Mitschrift (Eigentumsformen)"],
  blocks: [
    { h3: "Öffentliches Recht vs. Privatrecht" },
    { table: { head: ["", "Öffentliches Recht", "Privatrecht"], rows: [
      ["Verhältnis", "Über-/Unterordnung (Staat ↔ Bürger)", "Gleichordnung der Bürger"],
      ["Handeln", "Verwaltungsakt", "Rechtsgeschäft (Vertrag)"],
      ["Beispiele", "Bauantrag, Verwarnung, Abmarkung", "Baumaterialbestellung, Rechtsberatung, Grenzfeststellungsvertrag"]
    ]}},
    { p: "<b>Verwaltungsakt</b> (Art. 35 BayVwVfG), 5 Merkmale: <b>Behörde</b> · <b>hoheitliche Maßnahme</b> auf dem Gebiet des öffentlichen Rechts · <b>Regelung</b> · eines <b>Einzelfalls</b> · mit <b>Außenwirkung</b>. Aufbau: Bescheid, Begründung, Rechtsbehelfsbelehrung. Gegen einen VA: Widerspruch innerhalb 1 Monat (in der Vermessungsverwaltung weggefallen → direkt Klage)." },
    { h3: "Eigentum, Besitz & BGB" },
    { list: ["BGB in 5 Büchern: Allgemeiner Teil, Schuldrecht, <b>Sachenrecht</b>, Familienrecht, Erbrecht", "<b>Eigentum</b> = rechtliche Herrschaft · <b>Besitz</b> = tatsächliche Herrschaft (der Mieter besitzt, der Vermieter ist Eigentümer)", "<b>Wesentliche Bestandteile</b> (§§ 93 ff.: Gebäude, Pflanzen) teilen das Schicksal des Grundstücks. <b>Zubehör</b> (§ 97: z. B. Maschinen in der Mühle) ist beweglich und keine Bestandteile", "<b>Wohnungseigentum</b> (WEG): Sondereigentum + Miteigentumsanteil, braucht Abgeschlossenheitsbescheinigung und Aufteilungsplan, eigenes Wohnungsgrundbuch", "<b>Erbbaurecht</b>: Recht zu bauen auf fremdem Grund (meist 99 oder 75 Jahre), Erbbauzins, 1. Rang auf dem belasteten Blatt + eigenes Erbbaugrundbuch"] },
    { h3: "Beschränkt dingliche Rechte" },
    { table: { head: ["Recht", "subjektiv dinglich (hängt am Grundstück)", "subjektiv persönlich (hängt an der Person)"], rows: [
      ["Grunddienstbarkeit (z. B. Wegerecht)", "✓", ""],
      ["Beschränkt persönliche Dienstbarkeit (z. B. Leitungsrecht der Stadtwerke)", "", "✓"],
      ["Nießbrauch", "", "✓"],
      ["Vorkaufsrecht (BGB)", "✓", "✓"],
      ["Reallast", "✓", "✓"],
      ["Grundpfandrechte", "– (weder noch)", "– (weder noch)"]
    ]}},
    { p: "Nach Inhalt: <b>Nutzungsrechte</b> (Dienstbarkeiten), <b>Verwertungsrechte</b> (Grundpfandrechte), <b>Erwerbsrechte</b> (Vorkaufsrecht). Öffentlich-rechtliche Lasten (Erschließungsbeiträge, gesetzliche Vorkaufsrechte der Gemeinde) stehen <b>nicht</b> im Grundbuch." },
    { h3: "Aufbau eines Grundbuchblatts" },
    { table: { head: ["Teil", "Inhalt"], rows: [
      ["Aufschrift", "Amtsgericht, Gemarkung (Grundbuchbezirk), Blattnummer"],
      ["Bestandsverzeichnis", "Gemarkung, Flurstücksnummer, Lage, Wirtschaftsart, Größe (aus dem Kataster), grundstücksgleiche Rechte"],
      ["Abteilung I", "Eigentümer + Grundlage des Erwerbs (z. B. Auflassung)"],
      ["Abteilung II", "Lasten und Beschränkungen: alle beschränkt dinglichen Rechte <b>außer</b> Grundpfandrechten"],
      ["Abteilung III", "Grundpfandrechte: Hypothek, Grundschuld, Rentenschuld"]
    ]}},
    { list: ["Gleiche Abteilung → die <b>Reihenfolge der Eintragung</b> bestimmt den Rang", "<b>Öffentlicher Glaube</b>: Vermutung der Richtigkeit des Grundbuchs", "Einsicht nur bei <b>berechtigtem Interesse</b>", "<b>Rötung ≠ Löschung</b>: maßgeblich ist der Löschungsvermerk", "Realfolium (§ 3 GBO: ein Blatt je Grundstück, Regelfall) vs. Personalfolium (§ 4: mehrere Grundstücke eines Eigentümers)", "Seit 01.10.1910 ist das Grundbuch für ganz Bayern angelegt"] },
    { h3: "Flurstück vs. Grundstück" },
    { table: { head: ["", "Liegenschaftskataster", "Grundbuch"], rows: [
      ["Einheit", "Flurstück (eigene Nummer in der Flurkarte)", "Grundstück (eigene Nummer im Bestandsverzeichnis)"],
      ["aus 1 mach 2", "<b>Zerlegung</b>", "<b>Teilung</b>"],
      ["aus 2 mach 1", "<b>Verschmelzung</b>", "<b>Vereinigung</b>"],
      ["Aufgabe", "örtlicher Bezug, amtliches Verzeichnis (§ 2 (2) GBO)", "Eigentum, Rechte Dritter, Rang"]
    ]}},
    { callout: "merke", body: "Ein Grundstück kann aus mehreren Flurstücken bestehen, aber ein Flurstück nie aus mehreren Grundstücken." },
    { h3: "Ablauf nach einem Verwaltungsakt" },
    { olist: ["Behörde erlässt den Verwaltungsakt mit Rechtsbehelfsbelehrung.", "<b>Kein Widerspruch</b> innerhalb 1 Monats → der Verwaltungsakt wird rechtskräftig.", "<b>Widerspruch</b> bei der zuständigen Behörde → begründet: <b>Abhilfebescheid</b>, erledigt.", "Unbegründet: <b>Widerspruchsbescheid</b> → Klage beim Verwaltungsgericht → Urteil."] },
    { h3: "Formen des Eigentums" },
    { table: { head: ["Form", "Kern"], rows: [
      ["Alleineigentum", "eine Person"],
      ["Miteigentum nach Bruchteilen", "jeder hat einen bestimmten Anteil (z. B. 1/2) und kann über <b>seinen Anteil</b> allein verfügen"],
      ["Miteigentum zur gesamten Hand", "allen gehört alles gemeinsam (z. B. Erbengemeinschaft), Verfügung über das Grundstück nur <b>gemeinsam</b>"]
    ]}},
    { callout: "info", title: "Klausur-Muster aus der LIKA-Übung", body: "Nachbar will seinen Abwasserkanal sichern → <b>Leitungsrecht</b> (Dienstbarkeit) in <b>Abt. II</b>. Bank will das Darlehen sichern → <b>Grundpfandrecht</b> in <b>Abt. III</b>." },
    { callout: "info", title: "Hypothek vs. Grundschuld", body: "Die Hypothek ist <b>akzessorisch</b>, sie existiert nur so lange wie die Forderung. Die Grundschuld ist davon unabhängig, deshalb nehmen Banken heute fast immer die Grundschuld." },
    { callout: "trap", title: "Grundschuld in Abt. II", body: "Alle Grundpfandrechte stehen in Abt. III. Abt. II hat alles andere (Dienstbarkeiten, Nießbrauch, Vorkaufsrecht, Reallast, Auflassungsvormerkung …)." },
    { callout: "trap", title: "Gerötet = gelöscht", body: "Rötung hat keine rechtliche Wirkung. Ohne Löschungsvermerk besteht das Recht weiter." },
    { callout: "trap", title: "Zerlegung im Grundbuch", body: "Zerlegung und Verschmelzung passieren im <b>Kataster</b>, Teilung und Vereinigung im <b>Grundbuch</b>." },
    { quiz: [
      { type: "mc", q: "Der Nachbar möchte, dass sein Abwasserkanal unter deinem Grundstück dinglich gesichert wird. Was wird wo eingetragen?", options: ["Vorkaufsrecht in Abt. II", "Leitungsrecht (Dienstbarkeit) in Abt. II", "Grundschuld in Abt. III", "Leitungsrecht in Abt. III"], answer: 1, explain: "Dienstbarkeiten stehen in Abt. II. Abt. III ist nur für Grundpfandrechte." },
      { type: "mc", q: "Die Bank finanziert den Hallenbau und will sich absichern. Welches Recht, welche Abteilung?", options: ["Nießbrauch, Abt. II", "Grundpfandrecht, Abt. III", "Grundpfandrecht, Abt. I", "Reallast, Abt. II"], answer: 1, explain: "Grundschuld oder Hypothek → Abt. III." },
      { type: "mc", q: "Welches Recht ist IMMER subjektiv dinglich, hängt also am Grundstück und nicht an einer Person?", options: ["Nießbrauch", "Beschränkt persönliche Dienstbarkeit", "Grunddienstbarkeit", "Grundschuld"], answer: 2, explain: "Die Grunddienstbarkeit steht dem jeweiligen Eigentümer des herrschenden Grundstücks zu." },
      { type: "mc", q: "Ein Recht ist im Grundbuch rot unterstrichen, aber es gibt keinen Löschungsvermerk. Besteht es noch?", options: ["Nein, gerötet heißt gelöscht", "Ja, maßgeblich ist der Löschungsvermerk", "Nur wenn der Notar zustimmt", "Nur in Abt. III"], answer: 1, explain: "Die Rötung dient nur der Übersicht, sie hat keine rechtliche Wirkung." },
      { type: "mc", q: "Aus einem Flurstück werden zwei. Wie heißt das im Kataster?", options: ["Teilung", "Zerlegung", "Vereinigung", "Verschmelzung"], answer: 1, explain: "Kataster: Zerlegung/Verschmelzung. Grundbuch: Teilung/Vereinigung." },
      { type: "mc", q: "Was ist KEIN Merkmal eines Verwaltungsakts?", options: ["Regelung eines Einzelfalls", "Wirkung nach außen", "Gleichordnung der Beteiligten", "Handeln einer Behörde"], answer: 2, explain: "Gleichordnung ist typisch für das Privatrecht. Der VA ist hoheitlich (Über-/Unterordnung)." },
      { type: "order", q: "Ordne den Aufbau eines Grundbuchblatts von vorne nach hinten:", steps: ["Aufschrift (Amtsgericht, Gemarkung, Blatt)", "Bestandsverzeichnis (Flurstücke, Größe, Lage)", "Abteilung I (Eigentümer)", "Abteilung II (Lasten und Beschränkungen)", "Abteilung III (Grundpfandrechte)"], explain: "Aufschrift → Bestandsverzeichnis → Abt. I → II → III." },
      { type: "mc", q: "Eine Erbengemeinschaft besitzt ein Grundstück. Welche Eigentumsform ist das?", options: ["Gesamthandseigentum", "Bruchteilseigentum", "Alleineigentum", "Erbbaurecht"], answer: 0, explain: "Bei der Gesamthand kann niemand allein über das Grundstück verfügen." }
    ]}
  ]
});

C.push({
  id: "lm1-10-kataster-alkis", title: "Liegenschaftskataster, ALKIS, Geodaten und UTM",
  intro: "Was steht im Kataster, wofür steht ALKIS und welche Produkte liefert die Vermessungsverwaltung? Dazu kommen die beiden UTM-Rechenaufgaben und die Zeichen im Riss.",
  sources: ["Skript Liegenschaftskataster I, Kap. 4, 5 und 7, Kap. 6 (ETRS89/UTM)", "LIKA-Übungsaufgaben 1a, 1h, 6 bis 9 mit Lösung"],
  blocks: [
    { callout: "def", title: "ALKIS", body: "<b>A</b>mtliches <b>L</b>iegenschafts<b>k</b>ataster-<b>I</b>nformations<b>s</b>ystem. Führt Karte und Sachdaten <b>integriert</b>, objektorientiert und bundesweit einheitlich, Austauschformat <b>NAS</b>. Eingeführt durch die AdV, in Bayern 2012/15 zusammen mit ETRS89/UTM." },
    { h3: "Inhalte des Liegenschaftskatasters" },
    { p: "Die Übung verlangt sieben Benennungen. Diese elf stehen zur Auswahl:" },
    { olist: ["<b>Flurstücke</b> (Grenzen, Flächen, Hinweis „strittige Grenze“)", "<b>Gebäude</b>", "<b>Grenz- und Vermessungspunkte</b>", "<b>Gemarkungen</b>", "<b>Tatsächliche Nutzung</b>", "<b>Lagebezeichnungen</b>", "<b>Eigentümerdaten</b> (nachrichtlich aus dem Grundbuch)", "<b>Buchungsdaten</b> (Grundbuch)", "<b>Bodenschätzung</b>", "<b>Jagdkataster</b>", "<b>Öffentlich-rechtliche Festlegungen</b> (z. B. laufende Flurbereinigung, Umlegung)"] },
    { callout: "trap", title: "Was das ADBV nicht weiß", body: "Beim ADBV erfährt man Fläche, Lage und Eigentümer. <b>Nicht</b> dort: Grundpfandrechte (Grundbuch, Abt. III), Ökopunkte (Ökoflächenkataster des LfU) und Bauleitpläne in Aufstellung (Gemeinde)." },
    { h3: "Flurstück im Detail" },
    { list: ["<b>Nummer:</b> ursprünglich ab 1 im Ortskern, spiralförmig rechtsdrehend. Bei der Fortführung bleibt die Stammnummer, Teile bekommen Bruchnummern (585/4). In der Flurbereinigung wird frei neu nummeriert.", "<b>Fläche:</b> in ganzen m², aus Koordinaten berechnet, mit Flächenreduktion wegen der Erdkrümmung. Unter 0,5 m² = Minimalfläche mit einer Nachkommastelle.", "<b>Grenzen in der Karte:</b> festgestellt = <b>durchgezogen</b>, nicht festgestellt oder strittig = <b>gestrichelt</b>.", "<b>Veränderungen:</b> Zerlegung, Verschmelzung, Wasser- und Straßengesetze, Umlegung, Flurbereinigung, Gerichtsurteil."] },
    { h3: "Gebäude" },
    { table: { head: ["Objekt", "Einmessungspflicht ab"], rows: [
      ["geschlossene Gebäude", "13 m²"],
      ["Erweiterungen, Anbauten", "5 m²"],
      ["sonstige Gebäude (Carport, Schuppen mit Lattung)", "35 m²"]
    ]}},
    { p: "<b>Warum Gebäude erfasst werden:</b> Bestandteil des Katasters, Grundlage für Fachinformationssysteme (Rettung, Energie, Navigation), Planungsgrundlage, Kontrolle der Bauausführung, zentimetergenaue Koordinaten, Bezug zur Grenze (Überbau). Die Kosten trägt der Grundstückseigentümer." },
    { h3: "Elemente im Riss erkennen" },
    { table: { head: ["Darstellung", "Bedeutung"], rows: [
      ["schwarz durchgezogen", "vorhandene, festgestellte Grenze"],
      ["schwarz gestrichelt", "vorhandene, nicht festgestellte Grenze"],
      ["rot durchgezogen", "neue Grenze"],
      ["roter Punkt mit Kürzel", "neuer Grenzpunkt mit Abmarkungsart (z. B. Meißelzeichen)"],
      ["schwarzer Punkt mit Kürzel", "vorhandener Grenzpunkt (z. B. Grenznagel), oft Passpunkt"],
      ["Maß entlang der Grenze zwischen Strichen", "Spannmaß, hier berechnet"],
      ["gestrichelte Linie im Gebäude", "Firstlinie, daneben die Firsthöhe"],
      ["große Zahl in der Fläche", "Flurstücksnummer"]
    ]}},
    { h3: "Bodenschätzung im Kataster" },
    { p: "Klassenbeschrieb lesen: <b>SL 5 Lö 43/40</b> = Bodenart sandiger Lehm, Zustandsstufe 5, Entstehung Löss, <b>Bodenzahl 43</b>, nach Zu- und Abschlägen für Klima und Gelände <b>Ackerzahl 40</b>. Bezug: 8 °C Jahresmittel, 600 mm Niederschlag, ebenes bis schwach geneigtes Gelände." },
    { h3: "Produkte der Vermessungsverwaltung" },
    { table: { head: ["Produkt", "Merkmal"], rows: [
      ["Digitales Orthophoto (DOP)", "entzerrtes Luftbild, 20 cm Bodenauflösung, RGBI"],
      ["Hauskoordinaten", "georeferenzierte Adressen, ca. 3 Mio., täglich aktuell"],
      ["3D-Gebäudemodell", "LoD 1 Klötzchen (Grundriss + Höhe), LoD 2 mit Standarddachformen, LoD 3 Detailmodell, LoD 4 begehbar"],
      ["ATKIS Basis-DLM", "Landschaftsmodell 1:25 000 nach Objektartenkatalog, Grundlage der topographischen Karten"],
      ["Digitale Ortskarte", "1:10 000, automatisch abgeleitet, alle 3 Monate"],
      ["Topographische Karten", "ATK25, TK50, ATK100, ÜK500, digital als DTK"],
      ["Geländemodell (DGM)", "aus Airborne Laserscanning, z. B. für Hochwasserschutz"],
      ["SAPOS HEPS", "Echtzeit: Lage 1–2 cm, Höhe 2–3 cm"],
      ["SAPOS GPPS", "Postprocessing: Lage unter 1 cm, Höhe 1–2 cm"]
    ]}},
    { p: "<b>Geobasisdaten</b> kommen flächendeckend, aktuell und standardisiert von der Vermessungsverwaltung. <b>Geofachdaten</b> stammen aus Umwelt, Verkehr, Landwirtschaft und anderen Fachbereichen." },
    { h3: "Organisation" },
    { p: "Vermessung ist <b>Ländersache</b> (Art. 70 GG). Die <b>AdV</b> stimmt die Länder ab (ALKIS, ATKIS, ETRS89/UTM). In Bayern: Staatsministerium der Finanzen und für Heimat → LDBV → 51 ADBV mit 22 Außenstellen (Art. 12 VermKatG)." },
    { h3: "ETRS89/UTM" },
    { list: ["Ellipsoid <b>GRS80</b>, Bezugssystem <b>ETRS89</b>, transversale Mercator-Projektion, winkeltreu.", "<b>North</b> = Abstand vom Äquator. <b>East</b> = Abstand vom Mittelmeridian + <b>500.000 m</b>.", "Bayern-West: Zone 32, Mittelmeridian 9° Ost."] },
    { formula: R`E = 500.000\ \text{m} + \Delta \qquad \Delta \gt 0:\ \text{östlich}, \quad \Delta \lt 0:\ \text{westlich}`, vars: [R`$\Delta$ Abstand vom Mittelmeridian`] },
    { steps: { title: "Koordinate deuten", task: "32 U, N = 5.380.000 m, E = 480.000 m. Wo liegt der Punkt?", steps: [
      { t: "Äquator", b: "N direkt ablesen: <b>5380 km</b> nördlich des Äquators." },
      { t: "Mittelmeridian", b: R`$480.000 - 500.000 = -20.000\ \text{m}$` },
      { t: "Antwort", b: "<b>20 km westlich</b> des 9°-Meridians." }
    ]}},
    { steps: { title: "Koordinate aufstellen", task: "P liegt 3317,47 m östlich des 9°-Meridians, sein Fußpunkt 5595,73552 km nördlich des Äquators.", steps: [
      { t: "East", b: R`$500.000 + 3.317{,}47 = 503.317{,}47\ \text{m}$` },
      { t: "North", b: R`$5595{,}73552\ \text{km} = 5.595.735{,}52\ \text{m}$` },
      { t: "Antwort", b: "32 U, E = 503.317,47 m, N = 5.595.735,52 m." }
    ]}},
    { quiz: [
      { type: "mc", q: "Wofür steht ALKIS?", options: ["Amtliches Liegenschaftskataster-Informationssystem", "Allgemeines Landeskarten-Informationssystem", "Amtliches Landschafts- und Karteninformationssystem", "Automatisierte Liegenschaftskarte in Software"], answer: 0, explain: "Amtliches Liegenschaftskataster-Informationssystem. ATKIS ist das topographische Gegenstück." },
      { type: "mc", q: "Welche Auskunft bekommst du NICHT beim ADBV?", options: ["Eingetragene Grundschuld", "Flächeninhalt", "Eigentümer", "Lage"], answer: 0, explain: "Grundpfandrechte stehen in Abt. III des Grundbuchs." },
      { type: "gap", q: "32 U, E = 531.250 m. Wie viele km östlich des Mittelmeridians liegt der Punkt?", answer: 31.25, unit: "km", explain: R`$531.250 - 500.000 = 31.250\ \text{m} = 31{,}25\ \text{km}$.`, tol: 0.01 },
      { type: "mc", q: "Eine Grenze ist in der Karte gestrichelt. Was heißt das?", options: ["Nicht festgestellt oder strittig", "Neu gebildet", "Gemarkungsgrenze", "Festgestellt"], answer: 0, explain: "Durchgezogen = festgestellt, gestrichelt = nicht festgestellt oder strittig." },
      { type: "mc", q: "Welches Modell enthält Standarddachformen, aber keine Innenräume und Texturen?", options: ["LoD 1", "LoD 2", "LoD 4", "ATKIS Basis-DLM"], answer: 1, explain: "LoD 1 = Klötzchen, LoD 2 = plus Standarddach, LoD 3 = Detail, LoD 4 = innen." }
    ]}
  ]
});

C.push({
  id: "lm1-05-urberechnung", title: "Uraufnahme, Tagwerk und Flächenberichtigung",
  intro: "Viele Grundbuchflächen stammen noch aus der Uraufnahme des 19. Jahrhunderts, in <b>Tagwerk</b> graphisch berechnet und mehrfach gerundet. Ergibt eine neue Vermessung eine andere Fläche, entscheidet die Fehlergrenze, ob das Grundbuch berichtigt wird.",
  sources: ["Skript Liegenschaftskataster I: Kap. 6 Entstehung des Katasters", "Übungsaufgaben Liegenschaftskataster 3, 12, 13 mit Lösung"],
  blocks: [
    { h3: "Geschichte in 4 Sätzen" },
    { list: ["Uraufnahme in Bayern Anfang des 19. Jh. für eine <b>gerechte und einheitliche Grundbesteuerung</b>", "Messtischaufnahme, Flurkarten 1:5000 (Ortslagen/Franken 1:2500), Kennzeichnung der Grenzen durch die Eigentümer, Abmarkung nur freiwillig", "<b>Graphische Flächenberechnung</b> in Flächenberechnungsakten (Teilflächen je Intersektionsquadrat summiert)", "<b>1872</b>: Umrechnung ins metrische System (Hektar, auf 3 Dezimalstellen gerundet)"] },
    { math: R`1\ \text{Tagwerk} = 200 \times 200\ \text{Fuß} = 40.000\ \text{Quadratfuß} = 3.407{,}2709\ \text{m}^2` },
    { h3: "Die Rundungskette (Übung Aufgabe 13)" },
    { table: { head: ["Schritt", "Flst. 1992", "Flst. 1993"], rows: [
      ["Berechnet (Uraufnahme)", "0,0825 Tgw", "0,1923 Tgw"],
      ["Abgeglichen (3 Stellen)", "0,083 Tgw", "0,192 Tgw"],
      ["Kataster (2 Stellen)", "0,08 Tgw", "0,19 Tgw"],
      ["Umrechnung 1872 (ha, 3 Stellen)", "0,027 ha", "0,065 ha"],
      ["<b>Grundbuch</b>", "<b>270 m²</b>", "<b>650 m²</b>"]
    ]}},
    { h3: "Muss berichtigt werden?" },
    { math: R`df_2 = 2{,}0 \cdot \sqrt{F}` },
    { p: "$F$ = <b>neue</b> Fläche in m² (aus Grenzfeststellung bzw. Digitalisierung)." },
    { table: { head: ["", "Flst. 1992", "Flst. 1993"], rows: [
      ["Kataster neu", "293 m²", "720 m²"],
      ["Differenz zum Grundbuch", "23 m²", "70 m²"],
      [R`Fehlergrenze $2\sqrt{F}$`, "34 m²", "54 m²"],
      ["Ergebnis", "Diff ≤ Grenze → <b>keine</b> Berichtigung", "Diff > Grenze → <b>Berichtigung</b>"]
    ]}},
    { callout: "merke", body: "Liegt die Differenz innerhalb der Fehlergrenze, erklärt sie sich durch die alte Messung und die Rundungen. Liegt sie darüber, ist die Grundbuchfläche falsch und wird berichtigt." },
    { p: "Bei der <b>Grenzermittlung</b> sind die Flächenangaben aus der Urberechnung, alte Fußmaße aus Brouillons und Messverzeichnissen sowie örtliche Grenzeinrichtungen wichtige Ermittlungsgrundlagen." },
    { h3: "Schritt für Schritt" },
    { steps: { title: "Flurstück 1992", task: "Uraufnahme: 0,0825 Tagwerk. Heute ermittelte Fläche: 293 m². Muss das Grundbuch berichtigt werden?", steps: [
      { t: "Abgeglichen", b: "0,083 Tagwerk (3 Stellen)" },
      { t: "Kataster", b: "0,08 Tagwerk (2 Stellen)" },
      { t: "Umrechnung 1872", b: R`$0{,}08 \cdot 3.407{,}2709 = 272{,}6\ \text{m}^2 \rightarrow 0{,}027\ \text{ha}$` },
      { t: "Grundbuch", b: "270 m²" },
      { t: "Differenz", b: R`$293 - 270 = 23\ \text{m}^2$` },
      { t: "Fehlergrenze", b: R`$2{,}0 \cdot \sqrt{293} = 34\ \text{m}^2$` },
      { t: "Ergebnis", b: R`$23 \lt 34$ → <b>keine Berichtigung</b>.` }
    ]}},
    { steps: { title: "Flurstück 1993", task: "Uraufnahme: 0,1923 Tagwerk. Heute ermittelte Fläche: 720 m².", steps: [
      { t: "Rundungen", b: "0,192 → 0,19 Tagwerk" },
      { t: "Umrechnung 1872", b: R`$0{,}19 \cdot 3.407{,}2709 = 647{,}4\ \text{m}^2 \rightarrow 0{,}065\ \text{ha}$` },
      { t: "Grundbuch", b: "650 m²" },
      { t: "Differenz", b: R`$720 - 650 = 70\ \text{m}^2$` },
      { t: "Fehlergrenze", b: R`$2{,}0 \cdot \sqrt{720} = 54\ \text{m}^2$` },
      { t: "Ergebnis", b: R`$70 \gt 54$ → <b>Berichtigung nötig</b>.` }
    ]}},
    { h3: "Zwei Fehlergrenzen" },
    { table: { head: ["Formel", "Wofür?", "Beispiel 1.000 m²"], rows: [
      [R`$df_1 = 0{,}1\sqrt{F} + 2{,}0$`, "Fläche aus genauen Koordinaten", "5 m²"],
      [R`$df_2 = 2{,}0\sqrt{F}$`, "graphisch ermittelte Fläche (Urberechnung)", "rund 60 m²"]
    ]}},
    { callout: "info", title: "Abgleichen ist mehr als Runden", body: "Ein Kartenblatt 1:5000 besteht aus 16 <b>Intersektionsquadraten</b> zu je 100 Tagwerk. Die Flurstücksflächen in jedem Quadrat wurden so verändert, dass die Summe genau 100 Tagwerk ergab, proportional zur Fläche. In der Übung sieht das nur wie eine Rundung auf 3 Stellen aus." },
    { h3: "Flurkarten und alte Maße" },
    { table: { head: ["Bezeichnung", "Maßstab", "Einteilung"], rows: [
      ["NW 84-65", "1:5000", "Quadrant NW, Schicht 84, Reihe 65"],
      ["NW 84-65.d", "1:2500", "4 Blätter a bis d"],
      ["NW 84-65.11", "1:1000", "25 Blätter"]
    ]}},
    { p: "1 Fuß = 0,2918592 m, 1 Rute = 10 Fuß. Kartenblatt 1:5000: 8000 × 8000 Fuß = 2.334,87 m Seitenlänge = 46,7 cm auf der Karte = 1.600 Tagwerk. 1 Dezimal = 1/100 Tagwerk = 34,07 m²." },
    { h3: "Landesvermessung: die Grundlagen" },
    { list: ["<b>1801</b> Bureau de Cadastre: 114 Steuersysteme sollten durch eine gerechte Grundsteuer ersetzt werden. Vermessung „<b>vom Großen ins Kleine</b>“.", "<b>Soldner-System:</b> Nullpunkt Nordturm der Münchner Frauenkirche, Soldnersche Bildkugel, Maßstab durch 3 Grundlinien.", "<b>3 Grundlinien:</b> München–Aufkirchen (21,7 km), Nürnberg–Bruck (12,6 km), Speyer–Oggersheim (19,8 km).", "<b>Messtisch</b> mit Kippregel und Reichenbachscher Distanzmessung: Entfernung = 100 × Lattenabschnitt.", "<b>Senefelder:</b> Lithographie, Karten auf Solnhofener Steinplatten."] },
    { table: { head: ["Schritt der Uraufnahme", "Inhalt"], rows: [
      ["1 Landestriangulation", "einheitliches Dreiecksnetz"],
      ["2 Grundstücksvermessung", "Messtisch, 1:5000 oder 1:2500"],
      ["3 Bonitierung", "Ertragsfähigkeit der Mustergründe"],
      ["4 Klassifikation", "übrige Grundstücke einstufen: Fläche × Bonität = Grundsteuerverhältniszahl"],
      ["5 Liquidation", "Eigentümer prüfen und erkennen an"],
      ["6 Reklamation", "Beschwerden verbescheiden"]
    ]}},
    { p: "<b>Danach:</b> Grundsteuerkataster → 1934 Reichskataster (mit Bodenschätzung, ohne Steuerangaben) → Liegenschaftskataster → 1961 Gauß-Krüger → 1980/90 digital → 2012/15 ALKIS und ETRS89/UTM." },
    { callout: "info", title: "Rechen-Kochrezept", body: R`1) Tagwerk auf 3, dann auf 2 Stellen runden · 2) × 3.407,2709 → m² · 3) in ha auf 3 Stellen runden → Grundbuch-m² · 4) Differenz zur neuen Fläche · 5) $2\sqrt{F}$ vergleichen · 6) Antwortsatz schreiben.` },
    { callout: "info", title: "Flurkartenbezeichnungen", body: "NW 84-65 → 1:5000 · NW 84-65.11 → 1:1000 · NW 84-65d → 1:2500 (Übung Aufgabe 12)." },
    { callout: "trap", title: "Direkt mit 0,0825 Tgw rechnen", body: "Ins Grundbuch kam der <b>zweimal gerundete</b> Katasterwert (0,08 Tgw), umgerechnet und auf 3 ha-Stellen gerundet. Mit 0,0825 × 3.407 = 281 m² liegst du falsch." },
    { callout: "trap", title: "Fehlergrenze mit der alten Fläche", body: R`In $2\sqrt{F}$ setzt du die <b>neue</b> Fläche ein (293 bzw. 720 m²), so wie in der Musterlösung.` },
    { quiz: [
      { type: "mc", q: "Wie viele m² hat 1 bayerisches Tagwerk?", options: ["1.000 m²", "2.500 m²", "3.407,27 m²", "10.000 m²"], answer: 2, explain: "1 Tagwerk = 40.000 Quadratfuß = 3.407,2709 m²." },
      { type: "order", q: "Bringe die Kette von der Uraufnahme bis zur Grundbuchfläche in die richtige Reihenfolge:", steps: ["Graphisch berechnete Fläche in Tagwerk (z. B. 0,1318)", "Abgleichen auf 3 Stellen (0,132)", "Katasterwert auf 2 Stellen (0,13 Tgw)", "1872: Umrechnung in Hektar auf 3 Stellen (0,044 ha)", "Grundbuchfläche in m² (440 m²)"], explain: "Berechnet → abgeglichen → Kataster → Umrechnung → Grundbuch." },
      { type: "mc", q: R`Das Grundbuch sagt 440 m², nach einer Grenzfeststellung sind es 489 m². Muss berichtigt werden? ($df_2 = 2\sqrt{F}$)`, options: ["Nein, 49 m² liegen unter 44 m²", "Ja, 49 m² > 44 m² Fehlergrenze", "Nein, Grundbuchflächen werden nie berichtigt", "Ja, jede Differenz wird berichtigt"], answer: 1, explain: R`$2\sqrt{489} = 44{,}2$ m², Differenz 49 m² liegt darüber → Berichtigung.` },
      { type: "mc", q: "Gleiches Grundbuch (440 m²), neue Fläche aber 470 m². Berichtigung?", options: ["Ja", "Nein, 30 m² < 43 m²", "Nur wenn der Eigentümer zustimmt", "Nur bei Wald"], answer: 1, explain: R`$2\sqrt{470} = 43{,}4$ m², Differenz 30 m² liegt innerhalb → keine Berichtigung.` },
      { type: "mc", q: "Warum wurde in Bayern Anfang des 19. Jh. eine Uraufnahme durchgeführt?", options: ["Für den Postkutschenverkehr", "Für eine gerechte und einheitliche Grundbesteuerung", "Für die Flurbereinigung", "Für GNSS-Referenzstationen"], answer: 1, explain: "Ziel war die gerechte, einheitliche Grundsteuer (LIKA-Übung Aufgabe 3)." },
      { type: "gap", q: "Ein Flurstück steht mit 0,15 Tagwerk im Kataster. Welche Fläche in m² kam 1872 ins Grundbuch (Hektar auf 3 Stellen)?", answer: 510, unit: "m²", explain: R`$0{,}15 \cdot 3.407{,}2709 = 511{,}1\ \text{m}^2 \rightarrow 0{,}051\ \text{ha} = 510\ \text{m}^2$.`, tol: 0.5 },
      { type: "gap", q: "Neue Fläche 900 m². Wie groß ist die Fehlergrenze df₂?", answer: 60, unit: "m²", explain: R`$2 \cdot \sqrt{900} = 60\ \text{m}^2$.`, tol: 0.5 }
    ]}
  ]
});

C.push({
  id: "lm1-06-katastervermessung", title: "Katastervermessung: Wer, Akten, Abmarkung, freie Stationierung",
  intro: "Vier Fragen musst du hier sicher beantworten: <b>Wer</b> darf vermessen, welche <b>Unterlagen</b> brauchst du, wann wird <b>abgemarkt</b> und welche Regeln gelten für die <b>freie Stationierung</b>?",
  sources: ["Skript Liegenschaftskataster I: Kap. 4 und 8", "Übungsaufgaben Liegenschaftskataster 1b, 1c, 2, 7, 10, 11 mit Lösung"],
  blocks: [
    { h3: "Wer darf in Bayern Katastervermessungen durchführen?" },
    { list: ["<b>ADBV</b> – 51 Ämter für Digitalisierung, Breitband und Vermessung mit 22 Außenstellen (Regelfall)", "<b>Ämter für Ländliche Entwicklung</b> (Art. 12 (6) VermKatG)", "<b>Städtisches Vermessungsamt München</b> (Art. 12 (7) VermKatG)", "<b>Sachverständige für Vermessung im Bauwesen</b> – Stichwort <b>GÜVO</b> (Gebäudeeinmessung, Art. 8 (9) VermKatG)"] },
    { callout: "merke", body: "<b>Öffentlich bestellte Vermessungsingenieure (ÖbVI) gibt es in Bayern nicht!</b> Grundsatz der Subsidiarität: Die Verwaltung macht nur die hoheitlichen Aufgaben." },
    { p: "Aufbau der Vermessungsverwaltung: Bayer. Staatsministerium der Finanzen und für Heimat (Abt. VII) → Landesamt für Digitalisierung, Breitband und Vermessung (<b>LDBV</b>) → 51 <b>ADBV</b> (Führung des Liegenschaftskatasters, Fortführungsmessungen)." },
    { h3: "Arten der Katastervermessung" },
    { list: ["<b>Zerlegung</b> („Teilung“): neue Grenze nach Wunsch der Beteiligten (§ 19 BauGB beachten)", "<b>Grenzfeststellung</b>: Grenzwiederherstellung oder Grenzermittlung", "<b>Katasterneuvermessung</b> (Art. 8 (7) VermKatG): alle Grenzen eines Gebiets, 120 €/Flurstück, mindestens 3.000 €", "<b>Gebäudeeinmessung</b>: Pflicht ab 13 m² (geschlossene Gebäude), 5 m² (Anbau), 35 m² (sonstige)"] },
    { h3: "Grenzwiederherstellung vs. Grenzermittlung" },
    { table: { head: ["", "Grenzwiederherstellung", "Grenzermittlung"], rows: [
      ["Kataster", "technisch (±3 cm, kontrolliert) <b>und</b> rechtlich (anerkannt) einwandfrei", "technisch und/oder rechtlich <b>nicht</b> einwandfrei (graphisch, widersprüchlich)"],
      ["Grundlage", "Zahlennachweis (Risse, Koordinaten), Einpassung ins Kleinpunktfeld", "Kartenmaße, Brouillons, Urberechnung, örtliche Grenzeinrichtungen, Auffassung der Beteiligten"],
      ["Abmarkung", "auch <b>gegen den Willen</b> der Beteiligten", "nur mit <b>Grenzfeststellungsvertrag</b> (Einigung)"],
      ["Keine Einigung?", "–", "keine Abmarkung, „strittige Grenze“, Zivilrechtsweg"]
    ]}},
    { p: "Der Grenzfeststellungsvertrag ist <b>formfrei</b> und privatrechtlich und wird im <b>Abmarkungsprotokoll</b> beurkundet. Die Abmarkung vollzieht die Einigung öffentlich-rechtlich (Abmarkungsgesetz AbmG). Steine setzen die <b>Feldgeschworenen</b>." },
    { h3: "Akten: Messungsvorbereitung" },
    { list: ["Frühere Risse (Fortführungsrisse)", "Katasterfestpunkt-Übersicht", "Kartenauszüge", "Koordinatenbereitstellung für das Messungsobjekt", "ggf. alte Karten (Brouillons, Deckeldrucke, Messverzeichnisse) und alte Abmarkungsprotokolle (Grenzermittlung)", "Vordruck des Abmarkungsprotokolls"] },
    { p: "<b>Geladen werden</b>: Antragsteller, Eigentümer, angrenzende Eigentümer, Feldgeschworene, evtl. Erwerber. <b>Dokumentiert</b> wird im <b>Riss</b> (Passpunkte, Maße, Nutzungs- und Abmarkungsarten, Grenzeinrichtungen) und im <b>Rechenprotokoll</b>." },
    { h3: "Freie Stationierung – die Regeln" },
    { list: ["Überbestimmte <b>2D-Helmert-Transformation</b> lokal → Landessystem, Prinzip der Nachbarschaft", "<b>Mind. 5 identische Punkte</b>, gleichmäßig um das Messgebiet verteilt, keine Extrapolation, keine Cluster", "Lineare Abweichung der identischen Punkte <b>≤ 4 cm</b>, Maßstabsabweichung <b>≤ 10 cm/hm</b>", "Kontrolle: Doppelaufnahme oder vollständige Spannmaßkontrolle nach der Abmarkung, Abweichung <b>≤ 3 cm</b>, dazu eine Kontrollrichtung"] },
    { p: "<b>GNSS</b> im Kataster: Kontrollpunkte (max. 3 cm), zwei Messungen im Abstand von <b>≥ 2 h</b> (neue Satellitenkonstellation), SAPOS." },
    { callout: "def", title: "Technisch und rechtlich einwandfrei", body: "<b>Technisch:</b> Genauigkeit ±3 cm und <b>kontrolliert</b>. <b>Rechtlich:</b> von den Beteiligten <b>anerkannt</b>. Nur wenn beides zutrifft, genügt eine Grenzwiederherstellung." },
    { recipe: { title: "Ablauf einer Grenzermittlung", steps: ["Unterlagen sammeln: Kartenmaße, Brouillons, alte Flächen, Protokolle.", "Örtlichkeit aufnehmen: Mauern, Zäune, Raine, Bewuchs.", "Beteiligte anhören.", "Vermessungsbeamte schlagen als Sachverständige den <b>wahrscheinlichsten</b> Verlauf vor.", "Einigung → Grenzfeststellungsvertrag im Abmarkungsprotokoll → Abmarkung.", "Keine Einigung → keine Abmarkung, „strittige Grenze“, Zivilgericht."] } },
    { recipe: { title: "Neuen Katasterfestpunkt mit GNSS anlegen", steps: ["SAPOS nutzen (virtuelle Referenzstation).", "Kontrollpunkte messen, lineare Abweichung höchstens 3 cm.", "Falls nötig transformieren.", "Zweite Messung nach mindestens 2 Stunden, damit die Satellitenkonstellation eine andere ist."] } },
    { table: { head: ["Messverfahren", "Stichwort"], rows: [
      ["Orthogonalaufnahme", "rechtwinklig auf eine Linie, in der Praxis kaum noch"],
      ["Einbindeverfahren", "Schnitt von Linien"],
      ["Polarverfahren", "freie Stationierung, Standard"],
      ["GNSS", "SAPOS, 2 Messungen"]
    ]}},
    { callout: "info", title: "Zwei Schranken auseinanderhalten", body: "<b>3 cm:</b> Kontrolle der identischen Punkte, Doppelaufnahme, GNSS-Kontrollpunkte. <b>4 cm:</b> lineare Restabweichung der identischen Punkte in der Transformation. <b>10 cm/hm:</b> Maßstabsabweichung." },
    { callout: "info", title: "Antwort-Muster „Wer darf?“", body: "Immer 3 Benennungen + Paragraph: ALE (Art. 12 (6)), Städt. Vermessungsamt München (Art. 12 (7)), Sachverständige GÜVO (Art. 8 (9) VermKatG). Und den Satz „keine ÖbVI in Bayern“ dazuschreiben." },
    { callout: "info", title: "Für den Kaufvertrag", body: "Wer eine Teilfläche kaufen will, beantragt eine <b>Zerlegung</b>, nicht Grenzermittlung oder Verschmelzung (LIKA-Übung 1d)." },
    { callout: "trap", title: "ÖbVI nennen", body: "In Bayern gibt es keine ÖbVI. Wer das als „Wer darf?“-Antwort schreibt, verliert den Punkt." },
    { callout: "trap", title: "Bei Grenzermittlung ohne Einigung abmarken", body: "Ohne Grenzfeststellungsvertrag wird <b>nicht</b> abgemarkt. Bereits gesetzte Steine werden wieder entfernt." },
    { callout: "trap", title: "3 identische Punkte reichen", body: "Laut Vorlesung sind es <b>mindestens 5</b>, gleichmäßig verteilt." },
    { quiz: [
      { type: "mc", q: "Wer darf in Bayern NICHT Katastervermessungen durchführen?", options: ["Ämter für Ländliche Entwicklung", "Städtisches Vermessungsamt München", "Öffentlich bestellte Vermessungsingenieure (ÖbVI)", "ADBV"], answer: 2, explain: "ÖbVI gibt es in Bayern nicht. Erlaubt sind ADBV, ALE, Vermessungsamt München und (für Gebäude) Sachverständige nach GÜVO." },
      { type: "mc", q: "Bei einer Grenzermittlung einigen sich die Nachbarn nicht. Was passiert?", options: ["Der Vermessungsbeamte entscheidet und lässt abmarken", "Keine Abmarkung, die Grenze wird „strittig“, Verweis auf den Zivilrechtsweg", "Es wird trotzdem nach Koordinaten abgemarkt", "Das ALE entscheidet"], answer: 1, explain: "Ohne Grenzfeststellungsvertrag gibt es keine Abmarkung. Bereits gesetzte Grenzzeichen werden ggf. entfernt." },
      { type: "mc", q: "Wann darf auch GEGEN den Willen der Beteiligten abgemarkt werden?", options: ["Bei der Grenzermittlung", "Bei der Grenzwiederherstellung (Kataster technisch und rechtlich einwandfrei)", "Nie", "Bei der Gebäudeeinmessung"], answer: 1, explain: "Ist die Grenze im Kataster einwandfrei nachgewiesen, kann sie nicht bestritten werden." },
      { type: "mc", q: "Wie viele identische Punkte braucht eine freie Stationierung im Kataster mindestens?", options: ["2", "3", "5", "10"], answer: 2, explain: "Mind. 5 identische Punkte, gleichmäßig verteilt, keine Extrapolation, keine Cluster." },
      { type: "mc", q: "Welche Unterlage gehört NICHT zur Messungsvorbereitung?", options: ["Frühere Risse", "Katasterfestpunkt-Übersicht", "Vordruck des Abmarkungsprotokolls", "Der Bebauungsplan in Aufstellung"], answer: 3, explain: "Die Messungsunterlagen sind Risse, KFP-Übersicht, Kartenauszüge, Koordinaten, alte Karten/Protokolle und der Protokollvordruck." },
      { type: "bug", q: "Ein Protokoll zur freien Stationierung, aber eine Regel ist verletzt. Welche?", lines: ["7 identische Punkte rund um das Messgebiet", "Lineare Abweichungen max. 2,8 cm", "Maßstabsabweichung 6 cm/hm", "Neupunkte liegen 300 m außerhalb der Passpunkte", "Kontrolle durch Spannmaße, Abweichung 1,5 cm"], answer: 3, explain: "Keine Extrapolation! Die Neupunkte müssen innerhalb des von den identischen Punkten umschlossenen Gebiets liegen." },
      { type: "mc", q: "Ab welcher Größe besteht für ein geschlossenes Gebäude Einmessungspflicht?", options: ["5 m²", "13 m²", "35 m²", "50 m²"], answer: 1, explain: "13 m² für geschlossene Gebäude, 5 m² für Anbauten, 35 m² für sonstige Gebäude." },
      { type: "mc", q: "Wann ist eine Grenze TECHNISCH einwandfrei nachgewiesen?", options: ["±3 cm genau und kontrolliert", "Wenn beide Nachbarn zustimmen", "Wenn sie in der Flurkarte steht", "Wenn sie vor 1900 vermessen wurde"], answer: 0, explain: "Technisch: ±3 cm und kontrolliert. Rechtlich: anerkannt." },
      { type: "gap", q: "Wie viele Stunden müssen mindestens zwischen zwei GNSS-Messungen eines neuen Katasterfestpunkts liegen?", answer: 2, unit: "h", explain: "Danach ist die Satellitenkonstellation deutlich verändert.", tol: 0 }
    ]}
  ]
});

C.push({
  id: "lm1-02-flurneuordnung", title: "Ländliche Entwicklung: Instrumente, Verwaltung und Teilnehmergemeinschaft",
  intro: "In der Flurneuordnung werden verstreute Flurstücke zu großen, gut erschlossenen Schlägen getauscht, ohne dass jemand Wert verliert. Du musst wissen, <b>wer</b> was macht und in welcher <b>Reihenfolge</b> das Verfahren läuft.",
  sources: ["Skript Ländliche Neuordnung I: Kap. 1 und 3", "Übungsaufgaben Ländliche Neuordnung 1 bis 5", "Arbeitsblatt Ablauf eines Flurbereinigungsverfahrens"],
  blocks: [
    { h3: "Legaldefinition § 1 FlurbG" },
    { p: "Zur Verbesserung der Produktions- und Arbeitsbedingungen in der Land- und Forstwirtschaft sowie zur Förderung der allgemeinen Landeskultur und der Landentwicklung kann ländlicher Grundbesitz neu geordnet werden." },
    { h3: "Instrumente der Ländlichen Entwicklung" },
    { list: ["<b>Flurneuordnung</b> (Regelverfahren): Erschließung + Zusammenlegung, Biotopvernetzung", "<b>Unternehmensverfahren</b>: Land für Großprojekte (Autobahn, Flughafen) bereitstellen, Enteignung vermeiden, Abzug nach § 88 FlurbG", "<b>Beschleunigte Zusammenlegung</b>: kaum Wegebau, möglichst über Vereinbarungen", "<b>Freiwilliger Landtausch</b> (Eigentum) / <b>Freiwilliger Nutzungstausch</b> (nur Pacht/Bewirtschaftung)", "<b>Dorferneuerung</b>: Ortsbild, Innenentwicklung, Nahversorgung"] },
    { h3: "Aufbau der Verwaltung (Bayern)" },
    { table: { head: ["Ebene", "Behörde"], rows: [
      ["Oberste Flurbereinigungsbehörde", "Bayer. Staatsministerium für Ernährung, Landwirtschaft, Forsten und Tourismus (StMELF)"],
      ["Obere Flurbereinigungsbehörde", "Ämter für Ländliche Entwicklung (ALE)"],
      ["Flurbereinigungsbehörde", "ALE + Teilnehmergemeinschaften (für übertragene Aufgaben)"]
    ]}},
    { p: "7 ALE: Unterfranken (Würzburg), <b>Oberfranken (Bamberg)</b>, Mittelfranken (Ansbach), Oberpfalz (Tirschenreuth), Niederbayern (Landau), Schwaben (Krumbach), Oberbayern (München). Der <b>Verband für Ländliche Entwicklung</b> (KdöR) ist der Zusammenschluss der TGen im Dienstbezirk." },
    { h3: "Beteiligte (§ 10 FlurbG)" },
    { p: "<b>Teilnehmer</b>: Eigentümer und Erbbauberechtigte, aktiv, wählen den Vorstand. <b>Nebenbeteiligte</b>: Gemeinden, Körperschaften, die Land erhalten, Wasser- und Bodenverbände, Inhaber von Rechten (Pacht, Nießbrauch, Leitungsrecht …). Ihre Rechte werden gewahrt, sie wirken aber nicht direkt mit." },
    { h3: "Teilnehmergemeinschaft (TG)" },
    { list: ["Alle Teilnehmer (§ 16), <b>Körperschaft des öffentlichen Rechts</b>", "Entsteht mit dem <b>Flurbereinigungsbeschluss</b> (§ 6), steht unter Aufsicht des ALE (§ 17)", "Organe: Teilnehmerversammlung (wählt) + Vorstand (führt Geschäfte). Vorsitz bestimmt das Amt.", "Eigene Aufgaben (§ 18 (1)): gemeinschaftliche Anlagen herstellen, unterhalten, Kosten verteilen", "Übertragene Aufgaben (§ 18 (2), Art. 2 AGFlurbG): Planung der Anlagen, <b>Wertermittlung</b>, <b>Neuverteilung</b>, Flurbereinigungsplan", "Erlischt mit der <b>Schlussfeststellung</b> (§ 149), besteht fort, wenn noch Aufgaben offen sind (§§ 151–153)"] },
    { h3: "Verfahrensablauf (Semesterfahrplan)" },
    { p: "Startphase/Anordnung → TG → Wege- und Gewässerplan (§ 41) → Wertermittlung → Neuverteilung (Wunschtermin § 57) → Vorläufige Besitzeinweisung (§ 65) → Flurbereinigungsplan (§ 58) → Ausführungsanordnung, Berichtigung der öffentlichen Bücher → Schlussfeststellung." },
    { callout: "merke", body: "<b>Vorläufige Besitzeinweisung</b>: Voraussetzung sind abgemarkte und vorgewiesene Grenzen sowie <b>festgestellte</b> (nicht unanfechtbare!) Wertermittlungsergebnisse. Widerspruchsfrist 1 Monat." },
    { callout: "def", title: "Landwirtschaftlicher Strukturwandel", body: "Immer weniger Betriebe. Die verbleibenden werden größer und pachten dazu. Alternative Einnahmequellen werden gesucht. Betriebsgebäude stehen leer." },
    { h3: "Ablauf im Detail (Arbeitsblatt)" },
    { p: "Das Arbeitsblatt gibt die Begriffe ungeordnet vor. So ordnest du sie nach der Vorlesung den Phasen zu:" },
    { table: { head: ["Phase", "Schritte"], rows: [
      ["1 Startphase", "Antrag → Bürgerbeteiligung (Arbeitskreise) → Projektbeschreibung → Aufklärung der Grundstückseigentümer (§ 5)"],
      ["2 Anordnung und TG", "Anordnung des Verfahrens → Teilnehmergemeinschaft → Vorstandswahlen"],
      ["3 Planung und Bau", "Wege- und Gewässerplan (§ 41) → Bau der gemeinschaftlichen und öffentlichen Anlagen"],
      ["4 Wertermittlung", "Erweiterter Vorstand → Mustergründe, Wertermittlungsrahmen → Wertermittlung der Einzelgrundstücke → Feststellung"],
      ["5 Neuverteilung", "Vermessung und Abmarkung der Gewanne → Flächen- und Wertberechnung → Wunschtermin (§ 57) → Neuverteilungsentwurf"],
      ["6 Besitz", "Überleitungsbestimmungen → vorläufige Besitzeinweisung (§ 65)"],
      ["7 Plan und Eigentum", "Flurbereinigungsplan (§ 58) → Anhörungstermin → Ausführungsanordnung (§ 61) → Berichtigung der öffentlichen Bücher"],
      ["8 Abschluss", "Kostenabwicklung → Schlussfeststellung (§ 149) → Beendigung der TG"]
    ]}},
    { callout: "info", title: "Reihenfolge nicht starr", body: "Das Arbeitsblatt liegt ohne Lösung vor. Einzelne Schritte überlappen in der Praxis, zum Beispiel laufen Bau und Wertermittlung parallel." },
    { h3: "Vorstand der TG" },
    { list: ["<b>Vorsitz:</b> Beamter oder Beamtin des ALE, vom Amt bestimmt.", "<b>Gewählte Mitglieder:</b> meist Teilnehmer, müssen es aber nicht sein. Dazu Örtlich Beauftragter, Wegebaumeister, Pflanzmeister.", "<b>Dorferneuerung:</b> zusätzlich ein Mitglied der Gemeinde.", "<b>Wertermittlung:</b> erweitert um landwirtschaftliche Sachverständige."] },
    { p: "<b>Stimmrecht:</b> Jeder Teilnehmer hat eine Stimme. Gemeinschaftliche Eigentümer (z. B. Eheleute) zählen als <b>ein</b> Teilnehmer. Wer während des Verfahrens ein Grundstück kauft, muss den bisherigen Stand gegen sich gelten lassen." },
    { h3: "Geschichte in Stichworten" },
    { list: ["<b>Kempter Vereinödungen (1550–1860):</b> Zusammenlegung auf Eigeninitiative, Verordnung von 1791 mit Antrag, 2/3-Mehrheit, Schätzung und Neuverteilung. Der Ablauf ähnelt dem heutigen Verfahren.", "<b>19. Jh.:</b> „Gesetz, die Flurbereinigung betreffend“ unter Ludwig II.", "<b>1922:</b> Bayerisches Flurbereinigungsgesetz. Später das FlurbG des Bundes.", "<b>Seit den 1970ern:</b> Naturschutz. <b>Seit den 1980ern:</b> Dorferneuerung. <b>Heute:</b> Integrierte Ländliche Entwicklung mehrerer Gemeinden."] },
    { callout: "info", title: "Merksatz TG", body: "„Entsteht mit dem Beschluss, stirbt mit der Schlussfeststellung, außer sie hat noch Schulden oder Anlagen.“" },
    { callout: "trap", title: "ALE ≠ ADBV", body: "Das <b>ALE</b> (Landwirtschaftsministerium) macht die Flurneuordnung. Das <b>ADBV</b> (Finanzministerium) führt das Liegenschaftskataster. Nicht verwechseln!" },
    { callout: "trap", title: "Pächter als Teilnehmer", body: "Pächter sind <b>Nebenbeteiligte</b>, nicht Teilnehmer." },
    { quiz: [
      { type: "mc", q: "Wer ist in Bayern die Obere Flurbereinigungsbehörde?", options: ["Landesamt für Digitalisierung, Breitband und Vermessung", "Amt für Ländliche Entwicklung", "Landratsamt", "Teilnehmergemeinschaft"], answer: 1, explain: "Obere Flurbereinigungsbehörde und Flurbereinigungsbehörde sind die ALE, oberste ist das StMELF." },
      { type: "mc", q: "Wann entsteht die Teilnehmergemeinschaft?", options: ["Mit dem Antrag der Gemeinde", "Mit dem Flurbereinigungsbeschluss (§ 6 FlurbG)", "Mit der vorläufigen Besitzeinweisung", "Mit der Schlussfeststellung"], answer: 1, explain: "Die TG entsteht mit dem Flurbereinigungsbeschluss und erlischt mit der Schlussfeststellung." },
      { type: "mc", q: "Ein Pächter bewirtschaftet Flächen im Verfahrensgebiet. Welche Rolle hat er?", options: ["Teilnehmer", "Nebenbeteiligter", "Vorstand der TG", "Gar keine"], answer: 1, explain: "Inhaber von Rechten (Pacht, Nießbrauch …) sind Nebenbeteiligte nach § 10 Nr. 2 FlurbG." },
      { type: "order", q: "Bringe die Verfahrensphasen in die richtige Reihenfolge:", steps: ["Startphase, Anordnung des Verfahrens", "Teilnehmergemeinschaft bildet sich, Vorstandswahl", "Wege- und Gewässerplan (§ 41)", "Wertermittlung", "Neuverteilung", "Vorläufige Besitzeinweisung", "Flurbereinigungsplan, Schlussfeststellung"], explain: "Genau die Reihenfolge des Semesterfahrplans Ländliche Neuordnung." },
      { type: "mc", q: "Welche Aufgabe ist eine EIGENE Aufgabe der TG (§ 18 (1))?", options: ["Wertermittlung", "Neuverteilung", "Herstellung und Unterhaltung der gemeinschaftlichen Anlagen", "Aufstellung des Flurbereinigungsplans"], answer: 2, explain: "Wertermittlung, Neuverteilung und Plan sind übertragene Aufgaben (§ 18 (2) + Art. 2 AGFlurbG)." },
      { type: "mc", q: "Eine Eigentümerin hat gegen die Feststellung der Wertermittlung Widerspruch eingelegt, der noch läuft. Muss die vorläufige Besitzeinweisung aufgehoben werden?", options: ["Ja, die Ergebnisse müssen unanfechtbar sein", "Nein, sie müssen nur festgestellt sein", "Ja, immer bei jedem Widerspruch", "Nur wenn die Gemeinde zustimmt"], answer: 1, explain: "Übung Fall 2: festgestellt reicht, unanfechtbar ist nicht nötig." },
      { type: "mc", q: "Ein Ehepaar ist gemeinsam Eigentümer eines Flurstücks. Wie viele Stimmen hat es in der Teilnehmerversammlung?", options: ["Eine", "Zwei", "Eine je Hektar", "Keine"], answer: 0, explain: "Gemeinschaftliche Eigentümer gelten als ein Teilnehmer." }
    ]}
  ]
});

C.push({
  id: "lm1-12-startphase", title: "Startphase, Anordnung und Einschränkungen des Eigentums",
  intro: "Vor dem offiziellen Beginn wird geplant, informiert und geworben. Der Startschuss ist der Flurbereinigungsbeschluss. Ab dann darf ein Eigentümer nicht mehr alles mit seinem Grundstück machen.",
  sources: ["Skript Ländliche Neuordnung I, Kap. 2 Startphase und Anordnung", "Übungsaufgaben Ländliche Neuordnung 1 bis 3", "Besitzeinweisung, Fall 4"],
  blocks: [
    { h3: "Startphase" },
    { list: ["<b>Bürgermitwirkung:</b> Arbeitskreise, Flurwerkstatt, Schulen der Dorf- und Landentwicklung", "<b>Analyse</b> der Situation vor Ort", "<b>Fachbehörden</b> unterrichten und anhören, vorhandene Planungen einbeziehen", "<b>Gebiet</b> abgrenzen", "<b>Vorentwurf</b> der Maßnahmen (Wege, Wasser, Naturschutz)", "<b>Kosten</b>, Finanzierung, Flächenbedarf und Abzug schätzen", "<b>Werben</b>: Wer macht mit, wer ist dagegen?"] },
    { callout: "def", title: "Dialogplanung", body: "Kooperation von Planern und Bürgern, Standard in Bayern seit Mitte der 1990er. Fachleute treten zurück und bieten ihr Wissen an, <b>Ziele und Handlungsansätze werden gemeinsam entwickelt</b>." },
    { table: { head: ["Bürgerbeteiligung", "Kern"], rows: [
      ["Chancen", "Bürger als treibende Kraft, Akzeptanz, Identifikation mit dem Dorf"],
      ["Risiken", "lange Diskussionen und Frust, Streit, wenige Aktive werden überlastet, Bürgerwunsch widerspricht Fachrecht"]
    ]}},
    { h3: "Struktur- und Nutzungskartierung (SNK+)" },
    { p: "Standardisierte, flächendeckende Bestandsaufnahme aller <b>Nutzungen und Kleinstrukturen</b>. Kartiert wird nach der Bayerischen Biotopwertliste, geschützte Arten werden abgeschätzt. Grundlage für Maßnahmenplanung, Umweltprüfung und Artenschutz. Entwicklung: KSK (1977) → SNK (1992) → SNK+ (2013). Bewertungsstufen: <b>erhaltensnotwendig, erhaltungswürdig, ersetzbar</b>." },
    { h3: "Anordnung des Verfahrens" },
    { table: { head: ["Schritt", "§ FlurbG", "Inhalt"], rows: [
      ["Voraussetzungen", "4", "Obere Flurbereinigungsbehörde hält das Verfahren für <b>erforderlich</b> und das <b>Interesse der Beteiligten</b> für gegeben"],
      ["Aufklärung", "5 (1)", "voraussichtlich beteiligte Eigentümer <b>vor</b> der Anordnung eingehend informieren"],
      ["Beschluss", "4, 6", "Entscheidender Teil (Verfahrensart, Name und Sitz der TG, Gebiet), Hinweise, Begründung, Rechtsbehelfsbelehrung"],
      ["Folge", "16", "Die TG entsteht"]
    ]}},
    { callout: "info", title: "§ 4 oder § 6?", body: "Das Skript überschreibt den Beschluss mit § 4, die Musterlösung nennt für die Entstehung der TG § 6 (1). Beides gehört zusammen: <b>§ 4</b> ermächtigt zur Anordnung durch Beschluss, <b>§ 6</b> regelt Inhalt und Bekanntgabe des Beschlusses. Dass die TG mit dem Beschluss entsteht, steht in <b>§ 16</b>. Das FlurbG ist als Hilfsmittel zugelassen, also kurz nachschlagen." },
    { callout: "trap", title: "Antrag ist keine Voraussetzung", body: "Eigentümer oder Gemeinden können anregen, die Anordnung geht aber auch <b>von Amts wegen</b>. Entscheidend ist das <b>objektive</b> Interesse, eine Willenserklärung der Beteiligten ist nicht nötig." },
    { h3: "Zeitweise Einschränkung des Eigentums (§ 34 FlurbG)" },
    { p: "Von der Anordnung bis zur <b>Unanfechtbarkeit des Flurbereinigungsplans</b> brauchst du die <b>Zustimmung des ALE</b> für:" },
    { list: ["Änderung der Nutzungsart", "Errichtung oder Beseitigung von Bauwerken, Einfriedungen usw.", "Beseitigung von Bäumen, Sträuchern, Hecken"] },
    { p: "<b>Wer sich nicht daran hält:</b> Wiederherstellung oder Ersatzpflanzung auf eigene Kosten, Geldbuße bis 1.000 €." },
    { steps: { title: "Hühnerstall mit Zaun", task: "Eine Teilnehmerin will auf ihren neu zugeteilten Flächen einen Hühnerstall bauen. Nach der BayBO ist er nicht genehmigungspflichtig.", steps: [
      { t: "Zeitpunkt", b: "Vorläufig eingewiesen, der Plan ist noch nicht unanfechtbar → § 34 FlurbG gilt." },
      { t: "Zustimmung", b: "Bauwerk und Einfriedung brauchen die <b>Zustimmung des ALE</b>." },
      { t: "Mit Baugenehmigungspflicht?", b: "<b>Kein Unterschied.</b> Die BayBO ist für § 34 FlurbG unerheblich." }
    ]}},
    { quiz: [
      { type: "mc", q: "Was ist der offizielle Startschuss eines Flurbereinigungsverfahrens?", options: ["Der Flurbereinigungsbeschluss", "Der Antrag der Gemeinde", "Die Vorstandswahl", "Der Wunschtermin"], answer: 0, explain: "Mit dem Beschluss ist das Verfahren angeordnet und die TG entsteht." },
      { type: "mc", q: "Was ist vor der Anordnung zwingend nötig?", options: ["Aufklärung der voraussichtlich beteiligten Eigentümer", "Zustimmung aller Eigentümer", "Fertiger Wege- und Gewässerplan", "Abgeschlossene Wertermittlung"], answer: 0, explain: "§ 5 (1) FlurbG." },
      { type: "mc", q: "Ein Teilnehmer will während des Verfahrens eine Hecke roden. Was gilt?", options: ["Er braucht die Zustimmung des ALE", "Er darf, es ist sein Eigentum", "Er braucht die Zustimmung des ADBV", "Er darf, wenn der Pächter zustimmt"], answer: 0, explain: "§ 34 FlurbG, bis der Flurbereinigungsplan unanfechtbar ist." },
      { type: "order", q: "Ordne vom ersten Interesse bis zum Vorstand:", steps: ["Startphase mit Arbeitskreisen", "Aufklärung der Eigentümer (§ 5)", "Flurbereinigungsbeschluss", "Teilnehmergemeinschaft entsteht", "Vorstandswahl"], explain: "Aufgeklärt wird immer vor dem Beschluss." }
    ]}
  ]
});

C.push({
  id: "lm1-03-wertermittlung", title: "Bodenschätzung, Wertermittlung und Forderung",
  intro: "Getauscht wird nach <b>Wert</b>, nicht nach Fläche. Der Rechenweg: Wertzahlen aus der Karte lesen → <b>Wertverhältniszahl (WVZ)</b> → Einlage → minus Abzug = <b>Forderung</b>.",
  sources: ["Skript Ländliche Neuordnung I: Kap. 5 Wertermittlung, Kap. 6 Neuverteilung", "Übungsaufgaben Ländliche Neuordnung 6 und 7 mit Lösung"],
  blocks: [
    { h3: "Bodenschätzung vs. Wertermittlung" },
    { table: { head: ["", "Bodenschätzung (1934)", "Wertermittlung (§§ 27–33 FlurbG)"], rows: [
      ["Ziel", "gerechte Besteuerung, Beleihung, Planung", "Wertverhältnis Einlage ↔ Zuteilung, wertgleicher Tausch"],
      ["Gebiet", "ganz Deutschland (grobmaschig)", "Verfahrensgebiet (feinmaschig)"],
      ["Wer", "Sachverständige im Finanzamt", "Erweiterter Vorstand der TG"],
      ["Wertsystem", "Acker-/Grünlandschätzungsrahmen", "lokales Netz von Mustergründen"]
    ]}},
    { p: "Ackerland: Bodenzahl → Ackerzahl. Grünland: Grünlandgrundzahl → Grünlandzahl (Abschläge für Klima/Gelände, Basis 8 °C und 600 mm/Jahr)." },
    { p: "<b>Warum nicht direkt verwenden?</b> Die heutige Technik und Wirtschaft ist nicht berücksichtigt, die Wertverhältnisse leichter/schwerer Böden haben sich verschoben, die Wasserverhältnisse haben sich geändert (Dränung), und die Schätzung ist zu ungenau." },
    { h3: "Wer schätzt? Wie läuft es?" },
    { list: ["<b>Erweiterter Vorstand</b> der TG = gewählter Vorstand + 2–4 landwirtschaftliche Sachverständige (nominiert vom Bauernverband, stimmberechtigt)", "Ablauf: Mustergründe + Wertermittlungsrahmen → Grundsätze für Zu-/Abschläge → Einzelschätzung (Raster 20–30 m, Bohrstock) → Wertermittlungskarte", "Abschläge in Wertzahlen: Hang (H), Nässe (N, bis 4–6), Waldrand (W, je nach Lage des Waldes), Steine (S, bis 3), Leitungen (L), Masten. Zuschlag: Abbauland", "Verfahren: 2 Wochen Auslegung → Einwendungen → <b>Feststellung</b> (Vorstandsbeschluss) → Bekanntmachung → 1 Monat Widerspruch"] },
    { h3: "Rechnen: WVZ, Einlage, Forderung" },
    { math: R`\text{WVZ} = \frac{\text{Fläche [m}^2]}{10\ \text{m}^2} \times \text{Wertzahl}` },
    { math: R`\text{Forderung} = \text{Einlage} - \text{Abzug}_{\S 47} - \text{Abzug}_{\S 88}` },
    { p: "<b>Landabzug § 47</b>: Land für gemeinschaftliche und öffentliche Anlagen (neue Wege, Landschaftspflege, Wasserwirtschaft) minus Fläche der alten Wege, plus Neumessungsdifferenz und Rundung auf 0,1 %. Alle tragen ihn im Verhältnis des Werts ihrer alten Grundstücke. <b>§ 88</b> ist der Abzug für Unternehmen (z. B. Bundesstraße), dafür gibt es eine Entschädigung." },
    { h3: "Wertermittlungskarte lesen" },
    { p: "Gestrichelte Linien sind <b>Klassengrenzen</b>, die Zahlen <b>Wertzahlen</b>, teilweise mit Abschlägen. Beispiel: „20 − 1 St − 2 H“ heißt Bodenwert 20, minus 1 für Steine, minus 2 für Hang = <b>17</b>." },
    { steps: { title: "Einlage und Forderung (Eigentümer Müller)", task: "Grundstück 699 mit drei Klassen: 583 m² „23“, 1.342 m² „21 − 1 H“, 624 m² „20 − 1 St − 2 H“. Abzug nach § 47: 6,3 %.", steps: [
      { t: "Wertzahlen", b: "Klasse 1: <b>23</b><br>Klasse 2: 21 − 1 = <b>20</b><br>Klasse 3: 20 − 1 − 2 = <b>17</b>" },
      { t: "Formel", b: R`$\text{WVZ} = \dfrac{\text{Fläche}}{10\ \text{m}^2} \cdot \text{Wertzahl}$` },
      { t: "Einlage", b: R`$\dfrac{583 \cdot 23 + 1342 \cdot 20 + 624 \cdot 17}{10} = \dfrac{50.857}{10} = 5.085{,}7 \approx \mathbf{5.086\ WVZ}$` },
      { t: "Forderung", b: R`$5.086 \cdot (1 - 0{,}063) = 4.765{,}6 \approx \mathbf{4.766\ WVZ}$` }
    ]}},
    { steps: { title: "Beispiel aus dem Skript", task: "Flurstück 3.800 m²: 1.000 m² mit Wertzahl 17, 2.000 m² mit 11, 800 m² mit 9.", steps: [
      { t: "Teilwerte", b: R`$100 \cdot 17 = 1.700$<br>$200 \cdot 11 = 2.200$<br>$80 \cdot 9 = 720$` },
      { t: "Einlage", b: R`$1.700 + 2.200 + 720 = \mathbf{4.620\ WVZ}$` }
    ]}},
    { steps: { title: "Wertgleich tauschen", task: "Eine Fläche von 1 ha hat die Wertzahl 20. Wie viel Fläche entspricht dem mit Wertzahl 25 und mit 15?", steps: [
      { t: "Wert", b: R`$\dfrac{10.000}{10} \cdot 20 = 20.000\ \text{WVZ}$` },
      { t: "Wertzahl 25", b: R`$\dfrac{20.000}{25} \cdot 10 = 8.000\ \text{m}^2$ (−20 %)` },
      { t: "Wertzahl 15", b: R`$\dfrac{20.000}{15} \cdot 10 = 13.333\ \text{m}^2$ (+33 %)` }
    ]}},
    { h3: "Abschläge am Waldrand" },
    { table: { head: ["Wald liegt im …", "Abschlag vom Bodenwert"], rows: [
      ["Süden", "67 %"],
      ["Westen, Osten", "50 %"],
      ["Norden", "33 %"]
    ]}},
    { p: "Der Wald im Süden wirft den meisten Schatten. Der Abschlag gilt auf einem gleich breiten Streifen entlang des Waldrands." },
    { h3: "Sonderflächen" },
    { table: { head: ["Fläche", "Wert"], rows: [
      ["Wald (im Regelverfahren)", "Wertzahl 5, sonst Forstsachverständige"],
      ["Ödung, Raine, Ranken", "Wertzahl 1 bis 5"],
      ["Gräben, Bäche", "meist Mindestwert 1"],
      ["Bauland", "Verkehrswert nach § 194 BauGB"],
      ["Hopfengerüste, Reben", "nur bei tatsächlichem Tausch gesondert"]
    ]}},
    { callout: "info", title: "Wertbezogener Tausch", body: "Gleicher Wert ≠ gleiche Fläche: 1 ha mit Wertzahl 20 entspricht 0,8 ha mit WZ 25 (−20 %) oder 1,333 ha mit WZ 15 (+33 %)." },
    { callout: "trap", title: "Bodenschätzung = Wertermittlung", body: "Die Bodenschätzung macht das Finanzamt für Steuern, die Wertermittlung macht die TG für den Tausch. Das wird gerne als Vergleich gefragt." },
    { callout: "trap", title: "Abzug in m² statt in WVZ", body: "Die Forderung wird in <b>Wert</b> (WVZ) gerechnet, nicht in Fläche." },
    { quiz: [
      { type: "mc", q: "Ein Flurstück hat 1.200 m² mit Wertzahl 18 und 800 m² mit Wertzahl 12. Wie groß ist die Einlage?", options: ["3.000 WVZ", "3.120 WVZ", "31.200 WVZ", "2.000 WVZ"], answer: 1, explain: "(1.200/10)·18 + (800/10)·12 = 2.160 + 960 = <b>3.120 WVZ</b>." },
      { type: "mc", q: "Wie hoch ist die Forderung aus 3.120 WVZ bei 5 % Landabzug nach § 47?", options: ["3.276 WVZ", "2.964 WVZ", "3.115 WVZ", "2.808 WVZ"], answer: 1, explain: "3.120 × 0,95 = <b>2.964 WVZ</b>. Forderung = Einlage − Abzug." },
      { type: "mc", q: "Wer führt in Bayern die Wertermittlung im Flurbereinigungsverfahren durch?", options: ["Sachverständige des Finanzamts", "Das ADBV", "Der erweiterte Vorstand der TG", "Die Gemeinde"], answer: 2, explain: "Gewählter Vorstand + 2–4 landwirtschaftliche Sachverständige = erweiterter Vorstand." },
      { type: "mc", q: "Warum reicht die Bodenschätzung für die Flurbereinigung NICHT aus?", options: ["Sie ist nur für Wald gemacht", "Sie ist zu grob und veraltet (Technik, Wasserverhältnisse, Wertverhältnisse)", "Sie ist geheim", "Sie gibt Werte in Euro an"], answer: 1, explain: "Die vier Gründe von Folie 14: Entwicklung, Wertverhältnisse, Wasserverhältnisse, zu ungenau." },
      { type: "mc", q: "Was gehört NICHT zum Landabzug nach § 47 FlurbG?", options: ["Neue Wege", "Flächen für Landschaftspflege (Hecken)", "Land für eine Bundesstraße (Unternehmensverfahren)", "Neumessungsdifferenz"], answer: 2, explain: "Das Land für ein Unternehmen fällt unter den Abzug nach <b>§ 88</b> und wird entschädigt." },
      { type: "bug", q: "Finde den Fehler in der Forderungsberechnung:", lines: ["Einlage = Σ (Fläche_i / 10 m²) × Wertzahl_i", "Einlage = 5.086 WVZ", "Abzug § 47 = 6,3 %", "Forderung = Einlage + Abzug", "Forderung = 4.766 WVZ"], answer: 3, explain: "Der Abzug wird <b>abgezogen</b>: Forderung = Einlage − Abzug." },
      { type: "gap", q: "In der Karte steht „24 − 2 H − 1 N“. Mit welcher Wertzahl rechnest du?", answer: 21, unit: "", explain: "24 − 2 − 1 = 21.", tol: 0 },
      { type: "gap", q: "2.500 m² mit Wertzahl 16 und 1.500 m² mit Wertzahl 10. Einlage?", answer: ["5.500", 5500], unit: "WVZ", explain: R`$250 \cdot 16 + 150 \cdot 10 = 4.000 + 1.500 = 5.500$ WVZ.`, tol: 1 }
    ]}
  ]
});

C.push({
  id: "lm1-13-neuverteilung", title: "Neuverteilung und vorläufige Besitzeinweisung",
  intro: "Aus der Forderung wird echtes Land: erst Grundsätze und Wunschtermin, dann der Entwurf und zum Schluss die vorläufige Besitzeinweisung. Dazu gibt es vier Fälle aus der Übung.",
  sources: ["Skript Ländliche Neuordnung I, Kap. 6 Neuverteilung und Kap. 7 Vorläufige Besitzeinweisung", "Arbeitsblatt Besitzeinweisung mit Lösung (Fälle 1 bis 4)", "Übungsaufgabe Ländliche Neuordnung 7"],
  blocks: [
    { h3: "Abfindungsgrundsätze (§§ 44, 45 FlurbG)" },
    { table: { head: ["Grundsatz", "§", "Inhalt"], rows: [
      ["1 Wertgleichheit", "44 (1)", "Land von gleichem Wert. Unvermeidbare Mehr- oder Minderausweisung in Geld. Verzicht auf Land nur mit Zustimmung (§ 52)"],
      ["2 Abwägung", "44 (2)", "betriebswirtschaftliche Verhältnisse <b>aller</b> Teilnehmer gegeneinander abwägen. Kein Anspruch auf bestimmte Lage"],
      ["3 Entsprechung", "44 (4)", "Nutzungsart, Beschaffenheit, Bodengüte, Entfernung vom Hof sollen der Einlage entsprechen"],
      ["4 Gestaltung", "44 (3)", "möglichst große Grundstücke, durch Wege erschlossen"],
      ["5 Privilegierte Grundstücke", "45", "Hofflächen, Fischteiche, Gärtnereien, Sportanlagen, Friedhöfe: nur mit Zustimmung veränderbar"]
    ]}},
    { h3: "Landabzug" },
    { table: { head: ["", "§ 47 FlurbG", "§ 88 FlurbG"], rows: [
      ["Wofür?", "gemeinschaftliche und öffentliche Anlagen", "Unternehmen (Bundesstraße, Autobahn)"],
      ["Wer?", "alle Teilnehmer im Verhältnis des Werts ihrer alten Grundstücke", "alle Teilnehmer, gegen <b>Entschädigung</b>"]
    ]}},
    { p: "<b>Komponenten nach § 47:</b> neue Wege, Landschaftspflege (Hecken), Wasserwirtschaft (Rückhaltebecken, Renaturierung), öffentliche Anlagen, abzüglich der alten Wege und Flächen, zuzüglich Neumessungsdifferenz und Rundung auf 0,1 %." },
    { h3: "Ablauf der Neuverteilung" },
    { olist: ["Gewanne abmarken: Verfahrensrand, bestehende und geplante Anlagen", "Feste Zuteilungen festlegen", "Einlagewerte berechnen (Wertermittlung mit den Einlageflurstücken verschneiden)", "Abzug nach § 47 aufstellen", "Forderung je Besitzstand: Einlage − Abzug", "<b>Planwunschtermin (§ 57)</b>: alle Teilnehmer anhören, Alternativen sammeln, Niederschrift", "Neuverteilungsentwurf (TG, praktisch der Vorsitz)", "Prüfung durch das ALE", "Zwischenverhandlungen", "Entwurf verbessern", "Vorstand beschließt die endgültige Neuverteilung"] },
    { h3: "Vorläufige Besitzeinweisung (§ 65 FlurbG)" },
    { p: "<b>Zweck:</b> Bis zum Eigentumswechsel vergehen Jahre. Mit der Besitzeinweisung können die neuen Flächen schon bewirtschaftet werden, Wirtschaftserschwernisse enden früher und Teilnehmer lernen ihre Flächen kennen." },
    { table: { head: ["Voraussetzung", "Genauer"], rows: [
      ["Grenzen übertragen", "abgemarkt, verpflockt und <b>vorgewiesen</b>"],
      ["Nachweise für Fläche und Wert", "Wertermittlung <b>festgestellt</b>, Abzug berechnet, Gegenüberstellung Einlage und Abfindung liegt vor"],
      ["Überleitungsbestimmungen", "Termin nach der Ernte, Regeln für Bäume, Scheunen usw."]
    ]}},
    { olist: ["Vorstand beschließt Neuverteilung und Besitzeinweisung.", "ALE prüft und <b>ordnet an</b>.", "Öffentliche Bekanntmachung mit Karte.", "Widerspruch innerhalb <b>1 Monats</b> gegen Zeitpunkt, Absteckung, Überleitungsbestimmungen. Gegen die Wertgleichheit nur bei Existenzgefährdung oder unverhältnismäßigem Eingriff in die Betriebsstruktur."] },
    { callout: "trap", title: "Festgestellt ist nicht unanfechtbar", body: "Für die <b>Besitzeinweisung</b> reicht es, dass die Wertermittlung <b>festgestellt</b> ist. Für die <b>Ausführungsanordnung</b> muss der Flurbereinigungsplan dagegen <b>unanfechtbar</b> sein." },
    { h3: "Fälle aus der Übung" },
    { steps: { title: "Fall 1: Pflöcke entfernt", task: "Die Grenzen wurden abgemarkt, verpflockt und vorgewiesen. Danach entfernt ein Teilnehmer die Pflöcke, erst später kommt die Besitzeinweisung.", steps: [
      { t: "Rechtmäßig?", b: "<b>Ja</b>, Abmarkung, Verpflockung und Vorweisung haben stattgefunden." },
      { t: "Und wenn auch die Grenzsteine weg sind?", b: "Gleiche Situation, weiter rechtmäßig." },
      { t: "Was tun?", b: "<b>Grenzanzeige</b> beim Vorsitz der TG beantragen. Mehrkosten können dem Verursacher auferlegt werden (§ 107 (2) FlurbG)." }
    ]}},
    { steps: { title: "Fall 2: Wertermittlung noch angefochten", task: "Eine Eigentümerin sagt, ihr Widerspruch gegen die Wertermittlung sei noch offen.", steps: [
      { t: "Maßstab", b: "Die Ergebnisse müssen <b>festgestellt</b>, aber nicht unanfechtbar sein." },
      { t: "Ergebnis", b: "Die Besitzeinweisung wird <b>nicht aufgehoben</b>." }
    ]}},
    { steps: { title: "Fall 3: Wertgleichheit bestritten", task: "Ein Beteiligter rügt ein offensichtlich grobes Missverhältnis zwischen Einlage und Abfindung.", steps: [
      { t: "Stimmt der Vorwurf?", b: "Bei grobem Missverhältnis: Neuverteilung korrigieren und die Besitzeinweisung aufheben." },
      { t: "Form", b: "<b>Abhilfebescheid</b> auf den Widerspruch." },
      { t: "Alternative", b: "Besitzeinweisung nur für <b>Teile</b> des Gebiets erlassen." }
    ]}},
    { p: "Fall 4 (Hühnerstall, § 34 FlurbG) findest du im Kapitel zur Startphase." },
    { quiz: [
      { type: "mc", q: "Welcher Grundsatz verbietet es, den Hof eines Landwirts einfach zu verlegen?", options: ["Privilegierte Grundstücke (§ 45)", "Entsprechungsgebot (§ 44 (4))", "Landabzug (§ 47)", "Wertgleichheit (§ 44 (1))"], answer: 0, explain: "Hof- und Gebäudeflächen sind nur mit Zustimmung veränderbar." },
      { type: "mc", q: "Wer ordnet die vorläufige Besitzeinweisung an?", options: ["Das Amt für Ländliche Entwicklung", "Der Vorstand der TG", "Das Grundbuchamt", "Das ADBV"], answer: 0, explain: "Der Vorstand beschließt, das ALE prüft und ordnet an." },
      { type: "mc", q: "Was wechselt mit der vorläufigen Besitzeinweisung?", options: ["Besitz, Nutzung und Verwaltung", "Das Eigentum", "Die Grundpfandrechte", "Der Grundbucheintrag"], answer: 0, explain: "Das Eigentum wechselt erst mit der Ausführungsanordnung (§ 61)." },
      { type: "order", q: "Ordne die Neuverteilung:", steps: ["Einlagewerte berechnen", "Abzug nach § 47 aufstellen", "Forderung berechnen", "Wunschtermin (§ 57)", "Neuverteilungsentwurf", "Beschluss der endgültigen Neuverteilung"], explain: "Erst muss die Forderung feststehen, dann werden Wünsche besprochen." }
    ]}
  ]
});

C.push({
  id: "lm1-09-plan41-abschluss", title: "Plan nach § 41, Flurbereinigungsplan, Kosten und Abschluss",
  intro: "Zwei Pläne nicht verwechseln: Der <b>Plan nach § 41</b> legt früh fest, wo Wege, Gräben und Hecken hinkommen. Der <b>Flurbereinigungsplan</b> fasst am Ende alle Ergebnisse zusammen. Danach folgen Ausführungsanordnung und Schlussfeststellung.",
  sources: ["Skript Ländliche Neuordnung I: Kap. 4, 8 und 9", "Übungsaufgaben Ländliche Neuordnung 8 bis 10 mit Lösung"],
  blocks: [
    { h3: "Wege- und Gewässerplan mit landschaftspflegerischem Begleitplan (§ 41 FlurbG)" },
    { list: ["Plan über die <b>gemeinschaftlichen</b> (Wege, Gräben, Wasserrückhaltung, Bodenschutz, Landschaftspflege) und <b>öffentlichen</b> Anlagen (öffentlicher Verkehr, Ver- und Entsorgung, Erholung)", "Aufgestellt von der <b>TG</b> (übertragene Aufgabe, Art. 2 AGFlurbG), geprüft vom <b>ALE</b> als oberer Flurbereinigungsbehörde", "<b>Plangenehmigung</b> ohne Einwendungen · <b>Planfeststellung</b> bei Einwendungen (Abwägung, ggf. Auflagen)", "Inhalt: <b>Karte</b> + <b>Textteil</b> (Erläuterungsbericht, Anlagen- und Maßnahmenverzeichnis)"] },
    { p: "Wasserwirtschaft früher: entwässern (Gräben, Dränagen). Seit 1984, als der Naturschutz per Volksentscheid in die Bayerische Verfassung kam: Wasser in der Fläche halten, Renaturierung, Uferstreifen, Hochwasserschutz." },
    { h3: "Bodenschutz: Allgemeine Bodenabtragsgleichung" },
    { math: R`A = R \cdot K \cdot L \cdot S \cdot C \cdot P` },
    { table: { head: ["Faktor", "Bedeutung", "beeinflussbar?"], rows: [
      ["R", "Regen", "nein"],
      ["K", "Bodenerodierbarkeit", "kaum"],
      ["L", "Hanglänge", "über die Flurbereinigung (Schlaggestaltung)"],
      ["S", "Hangneigung", "nein"],
      ["C", "Bewirtschaftung, Fruchtfolge", "ja"],
      ["P", "Erosionsschutz (quer zum Hang)", "ja"]
    ]}},
    { p: "Ideal-Schlag: <b>≥ 10 ha</b>, Rechteck <b>4:1 bis 6:1</b>, keine spitzen Ecken, beidseitig erschlossen. Bodenneubildung ca. 0,1 mm/Jahr, deshalb ist Bodenabtrag irreversibel." },
    { h3: "Flurbereinigungsplan (§ 58 FlurbG)" },
    { p: "Fasst <b>alle Ergebnisse</b> zusammen und ist die Grundlage zur Berichtigung von Kataster und Grundbuch. Kartenteil: Bestandskarte (alt), Karte zum Plan § 41, Abfindungskarte (neu). Nachweise: Forderungsliste, Abfindungs- und Belastungsnachweise. Textteil: Wertermittlung, Vorstandsbeschlüsse, <b>Kostenverteilungsplan</b>, Widmungen." },
    { table: { head: ["Kosten", "Wer trägt?"], rows: [
      ["Verfahrenskosten (§ 104), z. B. Personal des ALE", "Freistaat Bayern"],
      ["Ausführungskosten (§ 105), z. B. Wegebau", "TG (mit Zuschüssen, Beiträgen der Teilnehmer, vorläufig €/ha alt, endgültig €/WVZ bzw. €/ha neu)"]
    ]}},
    { p: "Bekanntmachung, jeder Teilnehmer bekommt einen Auszug (Einlage ↔ Abfindung) und eine Ladung zum <b>Anhörungstermin</b>. Widerspruch schriftlich innerhalb <b>14 Tagen</b> nach dem Termin." },
    { h3: "Ausführungsanordnung (§ 61) & Schlussfeststellung (§ 149)" },
    { list: ["Voraussetzung: Flurbereinigungsplan ist <b>unanfechtbar</b>. Ausnahme: vorzeitige Ausführungsanordnung (§ 63)", "Am Stichtag tritt die Abfindung an die Stelle der Einlage (<b>Surrogation</b>). Grundbuch und Kataster werden unrichtig, das ALE ist so lange grundbuch- und katasterführende Behörde", "Danach berichtigen Grundbuchamt und ADBV ihre Bücher (das Kataster geht schnell, das Grundbuch dauert)", "<b>Schlussfeststellung</b> durch das ALE: alles berichtigt, gebaut, bezahlt. Die TG wird aufgelöst oder besteht weiter (oder die Gemeinde übernimmt), wenn noch Vermögen oder Schulden da sind"] },
    { table: { head: ["", "Plan nach § 41", "Flurbereinigungsplan"], rows: [
      ["Zeitpunkt", "vor der Neuverteilung", "nach der Neuverteilung"],
      ["Inhalt", "gemeinschaftliche und öffentliche Anlagen", "<b>alle</b> Ergebnisse des Verfahrens"],
      ["Gesetz", "§ 41 FlurbG", "§§ 56 bis 58 FlurbG"],
      ["Bestandteile", "Karte, Erläuterungsbericht, Anlagen- und Maßnahmenverzeichnis", "Karten, Textteil, Nachweise"]
    ]}},
    { h3: "Kosten und Beiträge (§§ 19, 104, 105 FlurbG)" },
    { table: { head: ["Frage", "Antwort"], rows: [
      ["Wer zahlt die Verfahrenskosten?", "Freistaat Bayern (§ 104)"],
      ["Wer zahlt die Ausführungskosten?", "TG (§ 105)"],
      ["Woher kommt das Geld?", "Zuschüsse, kostenpflichtige Dritte, Beiträge Dritter, Beiträge der Teilnehmer in Geld oder Sachleistung"],
      ["Vorläufiger Beitragsmaßstab", "€/ha der <b>alten</b> Fläche"],
      ["Endgültiger Beitragsmaßstab", "€/WVZ oder €/ha der <b>neuen</b> Fläche"],
      ["Warum zwei Maßstäbe? (§ 19 (1))", "Beiträge werden schon <b>vor</b> der Wertermittlung gebraucht. Da ist nur die Fläche bekannt, der Wert noch nicht."]
    ]}},
    { steps: { title: "Beiträge berechnen", task: "Eigenes Beispiel. Ausführungskosten nach Abzug der Zuschüsse: 84.000 €. Das Gebiet hat neu 1.200.000 WVZ, der Teilnehmer hat 4.766 WVZ.", steps: [
      { t: "Beitragssatz", b: "$84.000 : 1.200.000 = 0{,}07$ €/WVZ" },
      { t: "Beitrag", b: R`$4.766 \cdot 0{,}07 = 333{,}62$ €` }
    ]}},
    { h3: "Bodenschutz" },
    { p: "Bodenneubildung etwa 0,1 mm = 1,5 t je ha und Jahr. Mais kann bis zu 50 t/ha im Jahr verlieren, das entspricht rund <b>33 Jahren</b> Neubildung, bei Hopfen (200 t/ha) sind es rund 133 Jahre." },
    { table: { head: ["Ansatz", "Maßnahmen gegen Erosion"], rows: [
      ["technisch", "Niederdruckreifen, quer zum Hang arbeiten"],
      ["pflanzenbaulich", "Mulchsaat, Winterbegrünung, Zwischenfrucht"],
      ["flächengestalterisch (ALE)", "lange Hänge unterteilen, Hecken, Raine, Wegenetz, Rückhaltebecken"]
    ]}},
    { h3: "Ländlicher Wegebau" },
    { p: "<b>Wegekategorien (RLW 2016):</b> Verbindungswege, Feldwege (Hauptwirtschafts-, Wirtschafts- und Grünwege), Waldwege, sonstige ländliche Wege. Befestigung vom Grünweg über Schotter und Betonspur bis Asphalt. Grundsatz: <b>Ausbau vor Neubau</b>." },
    { callout: "info", title: "Plangenehmigung vs. Planfeststellung", body: "Gibt es Einwendungen? <b>Nein</b> → Plangenehmigung. <b>Ja</b> → Planfeststellung mit Abwägung. Beides macht das ALE." },
    { callout: "info", title: "Unterlagen der Teilnehmer", body: "Eigentümer-, Forderungs-, Abfindungs- und Belastungsnachweis sowie Kontoauszug." },
    { callout: "trap", title: "Eigentumswechsel mit Besitzeinweisung", body: "Die vorläufige Besitzeinweisung (§ 65) gibt nur den <b>Besitz</b>. Das <b>Eigentum</b> wechselt erst mit der Ausführungsanordnung (§ 61)." },
    { callout: "trap", title: "TG zahlt alles", body: "Die Verfahrenskosten trägt der Freistaat, nur die Ausführungskosten trägt die TG." },
    { quiz: [
      { type: "mc", q: "Gegen den Wege- und Gewässerplan wurden Einwendungen erhoben. Was erlässt das ALE?", options: ["Plangenehmigung", "Planfeststellungsbescheid", "Ausführungsanordnung", "Schlussfeststellung"], answer: 1, explain: "Bei Einwendungen gibt es eine Planfeststellung, ohne Einwendungen eine Plangenehmigung." },
      { type: "mc", q: "Wann geht das EIGENTUM an den neuen Grundstücken auf die Teilnehmer über?", options: ["Mit der vorläufigen Besitzeinweisung", "Mit dem Stichtag der Ausführungsanordnung", "Mit der Schlussfeststellung", "Mit der Wertermittlung"], answer: 1, explain: "Ausführungsanordnung (§ 61): Die Abfindung tritt an die Stelle der Einlage (Surrogation)." },
      { type: "mc", q: "Welche Faktoren der Bodenabtragsgleichung A = R·K·L·S·C·P kann der Landwirt direkt beeinflussen?", options: ["R und S", "C und P", "K und R", "Alle"], answer: 1, explain: "C (Bewirtschaftung) und P (Erosionsschutz) sind beeinflussbar. L nur über die Flurbereinigung." },
      { type: "mc", q: "Wer trägt die VERFAHRENSKOSTEN (§ 104 FlurbG)?", options: ["Die TG", "Der Freistaat Bayern", "Die Gemeinde", "Jeder Teilnehmer nach Fläche"], answer: 1, explain: "Verfahrenskosten trägt der Freistaat, Ausführungskosten (§ 105) die TG." },
      { type: "order", q: "Bringe den Verfahrensabschluss in die richtige Reihenfolge:", steps: ["Flurbereinigungsplan bekannt machen + Anhörungstermin", "Plan wird unanfechtbar", "Ausführungsanordnung (§ 61), neuer Rechtszustand", "Berichtigung von Grundbuch und Kataster", "Schlussfeststellung (§ 149)"], explain: "Plan → unanfechtbar → Ausführungsanordnung → Bücher berichtigen → Schlussfeststellung." },
      { type: "mc", q: "Wie lange haben Teilnehmer nach dem Anhörungstermin Zeit für einen Widerspruch gegen den Flurbereinigungsplan?", options: ["1 Woche", "14 Tage", "1 Monat", "3 Monate"], answer: 1, explain: "Schriftlich innerhalb 14 Tagen nach dem Anhörungstermin." },
      { type: "mc", q: "Warum gibt es einen vorläufigen Beitragsmaßstab nach alter Fläche?", options: ["Beiträge werden schon vor der Wertermittlung gebraucht", "Weil der Freistaat das Geld vorstreckt", "Weil die neue Fläche immer kleiner ist", "Damit Pächter mitzahlen"], answer: 0, explain: "Vor der Wertermittlung ist nur die Fläche bekannt (§ 19 (1) FlurbG)." }
    ]}
  ]
});

C.push({
  id: "lm1-14-klausurtraining", title: "Klausurtraining: gemischte Aufgaben mit Lösungen",
  intro: "Aufgaben im Stil der drei Übungsblätter mit neuen Zahlen. Rechne zuerst selbst auf Papier und decke dann Schritt für Schritt auf.",
  sources: ["Aufgabentypen nach den Übungsblättern Städtebauliche Planung, Liegenschaftskataster und Ländliche Neuordnung, Zahlen selbst gewählt und nachgerechnet"],
  blocks: [
    { table: { head: ["Teil", "Zugelassene Hilfsmittel laut Übungsblatt"], rows: [
      ["Städtebauliche Planung", "BauGB, BauNVO, PlanZV, Taschenrechner"],
      ["Ländliche Neuordnung", "FlurbG, AGFlurbG, Taschenrechner"]
    ]}},
    { h3: "Städtebauliche Planung" },
    { steps: { title: "Aufgabe 1: Ausgleichsbedarf und Bilanz", task: "Geltungsbereich 5,2 ha. WA 1: 1,6 ha, GRZ 0,4, Acker (gering). WA 2: 1,2 ha, GRZ 0,3, Grünland (mittel). WA 3: 0,4 ha, GRZ 0,4, Streuobstwiese (13 WP). Planungsfaktor 10 %. Ausgleichsfläche im Gebiet 1,5 ha, Aufwertung von 3 auf 10 WP.", steps: [
      { t: "WA 1", b: R`$16.000 \cdot 3 \cdot 0{,}4 = 19.200$` },
      { t: "WA 2", b: R`$12.000 \cdot 8 \cdot 0{,}3 = 28.800$` },
      { t: "WA 3 (BNT hoch, Faktor 1)", b: R`$4.000 \cdot 13 \cdot 1 = 52.000$` },
      { t: "Bedarf", b: R`$(19.200 + 28.800 + 52.000) \cdot 0{,}9 = \mathbf{90.000\ WP}$` },
      { t: "Umfang", b: R`$15.000 \cdot (10 - 3) = 105.000\ \text{WP}$` },
      { t: "Bilanz", b: R`$105.000 - 90.000 = \mathbf{+15.000\ WP}$ → Der Ausgleich im Gebiet reicht aus.` }
    ]}},
    { steps: { title: "Aufgabe 2: Zulässigkeit nach Schablone", task: "Schablone: WA, II, GRZ 0,4, GFZ 0,8, offene Bauweise, nur Einzelhäuser. Grundstück 480 m², Haus mit 180 m² Grundfläche und 2 Vollgeschossen, Garage und Zufahrt 80 m².", steps: [
      { t: "Grundfläche Haus", b: R`$480 \cdot 0{,}4 = 192\ \text{m}^2 \ge 180\ \text{m}^2$ → passt.` },
      { t: "Mit Nebenanlagen (§ 19 (4) BauNVO)", b: R`GRZ + 50 % = 0,6 (unter 0,8): $480 \cdot 0{,}6 = 288\ \text{m}^2 \ge 260\ \text{m}^2$ → passt.` },
      { t: "Geschossfläche", b: R`$480 \cdot 0{,}8 = 384\ \text{m}^2 \ge 360\ \text{m}^2$ → passt.` },
      { t: "Antwort", b: "2 Vollgeschosse und Einzelhaus sind erlaubt → <b>zulässig</b>." }
    ]}},
    { steps: { title: "Aufgabe 3: Außenbereich", task: "Ein Landwirt will 300 m außerhalb des Orts eine Maschinenhalle bauen. Der FNP zeigt Fläche für die Landwirtschaft.", steps: [
      { t: "Bereich", b: "Außenbereich → § 35 BauGB." },
      { t: "Privilegierung", b: "Halle <b>dient</b> dem landwirtschaftlichen Betrieb und nimmt nur einen untergeordneten Teil der Fläche ein → § 35 (1)." },
      { t: "Belange und Erschließung", b: "Öffentliche Belange dürfen nicht entgegenstehen, der FNP passt. Zufahrt muss gesichert sein." },
      { t: "Verfahren", b: "Bauantrag über die Gemeinde (Einvernehmen, § 36) an das Landratsamt → grundsätzlich <b>zulässig</b>." }
    ]}},
    { h3: "Liegenschaftskataster" },
    { steps: { title: "Aufgabe 4: Grundbuchfläche prüfen", task: "Uraufnahme: 0,2376 Tagwerk, abgeglichen 0,238. Heute ermittelt: 868 m².", steps: [
      { t: "Kataster", b: "0,24 Tagwerk" },
      { t: "1872", b: R`$0{,}24 \cdot 3.407{,}2709 = 817{,}7\ \text{m}^2 \rightarrow 0{,}082\ \text{ha}$` },
      { t: "Grundbuch", b: "820 m²" },
      { t: "Differenz", b: R`$868 - 820 = 48\ \text{m}^2$` },
      { t: "Fehlergrenze", b: R`$2 \cdot \sqrt{868} = 59\ \text{m}^2$` },
      { t: "Antwort", b: "48 m² liegen innerhalb der Fehlergrenze → <b>keine Berichtigung</b>." }
    ]}},
    { steps: { title: "Aufgabe 5: Grenze nicht auffindbar", task: "Frau K. will ihre Grenze anzeigen lassen. Seit der Uraufnahme gab es dort keine Vermessung. Der Nachbar ist mit dem Vorschlag nicht einverstanden.", steps: [
      { t: "Vermessungsart", b: "Graphisches Kataster, technisch nicht einwandfrei → <b>Grenzermittlung</b>." },
      { t: "Unterlagen", b: "Kartenmaße, Brouillons, Messverzeichnisse, Flächen der Urberechnung, örtliche Grenzeinrichtungen, Auffassung der Beteiligten." },
      { t: "Ohne Einigung", b: "Kein Grenzfeststellungsvertrag → <b>keine Abmarkung</b>, Vermerk „strittige Grenze“, Zivilgericht." }
    ]}},
    { steps: { title: "Aufgabe 6: Rechte eintragen", task: "Für ein Grundstück sollen gesichert werden: Wegerecht für den Hinterlieger, Baudarlehen der Bank, Wohnrecht auf Lebenszeit für die Mutter.", steps: [
      { t: "Wegerecht", b: "Grunddienstbarkeit, subjektiv dinglich → <b>Abt. II</b>." },
      { t: "Darlehen", b: "Grundschuld oder Hypothek → <b>Abt. III</b>." },
      { t: "Wohnrecht", b: "beschränkt persönliche Dienstbarkeit → <b>Abt. II</b>." }
    ]}},
    { h3: "Ländliche Neuordnung" },
    { steps: { title: "Aufgabe 7: Einlage, Forderung, Zuteilung", task: "Besitzstand: 4.200 m² „26 − 2 H“, 2.800 m² „19 − 1 N“, 1.500 m² „12“. Abzug § 47: 5,5 %. Die neue Fläche hat einheitlich Wertzahl 21.", steps: [
      { t: "Wertzahlen", b: "26 − 2 = <b>24</b><br>19 − 1 = <b>18</b><br><b>12</b>" },
      { t: "Einlage", b: R`$420 \cdot 24 + 280 \cdot 18 + 150 \cdot 12 = 10.080 + 5.040 + 1.800 = \mathbf{16.920\ WVZ}$` },
      { t: "Forderung", b: R`$16.920 \cdot 0{,}945 = 15.989{,}4 \approx \mathbf{15.989\ WVZ}$` },
      { t: "Neue Fläche", b: R`$\dfrac{15.989}{21} \cdot 10 = 7.614\ \text{m}^2$` },
      { t: "Einordnen", b: "Vorher 8.500 m². Die Fläche ist kleiner, der Wert nach Abzug gleich. Das ist wertgleich im Sinne von § 44 FlurbG." }
    ]}},
    { steps: { title: "Aufgabe 8: Teilnehmer oder Nebenbeteiligte?", task: "Pächter, Eigentümerin, Erbbauberechtigter, Gemeinde als Wegebaulastträger, Bank mit Grundschuld.", steps: [
      { t: "Teilnehmer (§ 10 Nr. 1)", b: "Eigentümerin, Erbbauberechtigter." },
      { t: "Nebenbeteiligte (§ 10 Nr. 2)", b: "Pächter, Gemeinde, Bank (Inhaber von Rechten)." },
      { t: "Zusatz", b: "Ist die Gemeinde selbst Grundstückseigentümerin im Gebiet, ist sie insoweit auch Teilnehmerin." }
    ]}},
    { h3: "Zum Ausformulieren" },
    { html: "<details><summary><b>Was unterscheidet Bodenschätzung und Wertermittlung?</b></summary><p>Die Bodenschätzung (seit 1934) bewertet deutschlandweit die Ertragsfähigkeit für Steuer und Beleihung, durch Sachverständige im Finanzamt. Die Wertermittlung (§§ 27 bis 33 FlurbG) bewertet nur das Verfahrensgebiet feinmaschig nach örtlichen Mustergründen, durch den erweiterten Vorstand der TG. Sie liefert den Tauschwert für die wertgleiche Abfindung.</p></details>\n<details><summary><b>Was ist ein Ökokonto und was bringt es der Gemeinde?</b></summary><p>Ausgleichsmaßnahmen werden schon vor dem B-Plan umgesetzt und später einem Eingriff zugeordnet (§ 135a (2) BauGB). Vorteile: größere, wirksamere Flächen, „Verzinsung“ von rund 3 % pro Jahr, kein Zeitdruck beim Flächenerwerb.</p></details>\n<details><summary><b>Wie entsteht die TG, wie endet sie?</b></summary><p>Sie entsteht mit dem Flurbereinigungsbeschluss als Körperschaft des öffentlichen Rechts unter Aufsicht des ALE. Sie erlischt mit der Schlussfeststellung (§ 149 (4)), besteht aber fort, wenn Eigentum, Unterhaltungspflichten oder Darlehen bleiben (§ 151).</p></details>\n<details><summary><b>Nenne fünf Regeln der freien Stationierung im Kataster.</b></summary><p>Mindestens 5 identische Punkte, gleichmäßig um das Messgebiet verteilt, keine Extrapolation, keine Cluster, lineare Abweichung höchstens 4 cm, Maßstabsabweichung höchstens 10 cm/hm, Prinzip der Nachbarschaft, Kontrolle mit 3-cm-Schranke.</p></details>" },
    { quiz: [
      { type: "bug", q: "In dieser Ausgleichsrechnung steckt ein Fehler. In welcher Zeile?", lines: ["Eingriffsfläche: 1,2 ha = 12.000 m²", "Bestand: Wiese mit 12 WP, also BNT hoch", "Beeinträchtigungsfaktor = GRZ = 0,4", "Bedarf = 12.000 · 12 · 0,4 = 57.600 WP"], answer: 2, explain: "Bei BNT hoch ist der Faktor 1. Richtig wären 12.000 · 12 · 1 = 144.000 WP. Zeile 4 rechnet nur mit dem falschen Faktor weiter." },
      { type: "mc", q: "Wer berichtigt nach der Ausführungsanordnung das Grundbuch?", options: ["Das Grundbuchamt auf Ersuchen des ALE", "Die TG", "Der Notar", "Das ADBV"], answer: 0, explain: "Das ALE fordert Grundbuchamt und ADBV zur Berichtigung auf." },
      { type: "gap", q: "Einlage 8.400 WVZ, Abzug 4,5 %. Forderung?", answer: ["8.022", 8022], unit: "WVZ", explain: R`$8.400 \cdot 0{,}955 = 8.022$ WVZ.`, tol: 1 }
    ]}
  ]
});

CONTENT.lm1.cheatsheet = {
  lead: "Drei Teile auf einen Blick: Städtebauliche Planung (SBP), Liegenschaftskataster (LIKA), Ländliche Neuordnung (LN).",
  sections: [
    { title: "1 · SBP: Eingriffsregelung", blocks: [
      { table: { head: ["BNT", "WP", "Faktor"], rows: [
        ["gering (1–5)", "3", "GRZ"],
        ["mittel (6–10)", "8", "GRZ"],
        ["hoch (11–15)", "tatsächlich 11–15", "<b>1</b>"]
      ]}},
      { math: R`\text{Bedarf} = A \cdot \text{WP} \cdot \text{Faktor} \cdot (1-\text{PF})` },
      { math: R`\text{Umfang} = A \cdot (\text{WP}_{\text{Ziel}} - \text{WP}_{\text{heute}})` },
      { recipe: { title: "Schema", steps: ["Eingriffsfläche: nur neu bebaute Fläche, ohne Bestand, Ausgleich, Hecken", "je Teilfläche WP und Faktor", "Bedarf summieren, PF bis 20 % nur bei Vermeidungsmaßnahmen", "Umfang, ggf. Timelag und Entsiegelung", "Bilanz = Umfang − Bedarf. Negativ → Ökokonto oder externe Flächen"] } },
      { list: ["Timelag: 26–49 J. −1 WP, 50–79 J. −2 WP, ab 80 J. −3 WP", "Entsiegelung: × 1,5 (Schotter), × 3 (Asphalt)", "Vereinfacht nur: WR/WA, GRZ ≤ 0,3, ≤ 2 ha, kein Hang/Aue, BNT gering", "Modelle: A Grundstück, B Geltungsbereich, C andere Fläche, D Ökokonto", "Ökokonto § 135a (2) BauGB: ca. 3 %/Jahr Verzinsung", "§ 1a BauGB, §§ 12 ff. BNatSchG"] }
    ]},
    { title: "2 · SBP: B-Plan und Maß", blocks: [
      { table: { head: ["", "FNP", "B-Plan"], rows: [
        ["Typ", "vorbereitend", "verbindlich"],
        ["Recht", "Gemeindebeschluss", "Satzung"],
        ["Umfang", "ganze Gemeinde", "Teilgebiet"],
        ["Inhalt", "Darstellungen, § 5 offen", "Festsetzungen, § 9 abschließend"]
      ]}},
      { math: R`\text{GRZ} = \frac{\text{Grundfläche}}{\text{Grundstück}} \quad \text{GFZ} = \frac{\sum \text{Vollgeschosse}}{\text{Grundstück}}` },
      { list: ["Nebenanlagen: GRZ + 50 %, höchstens 0,8 (§ 19 (4) BauNVO)", "Schablone: Art | Geschosse, GRZ | GFZ, Wandhöhe | Firsthöhe, Bauweise | Hausform", "Höhen brauchen einen <b>Bezugspunkt</b> über NN", "Baugrenze: nicht überschreiten. Baulinie: daran bauen", "offen: Grenzabstand, max. 50 m", "Qualifiziert (§ 30 (1)): Art, Maß, überbaubare Fläche, Verkehrsflächen", "Einfach (§ 30 (3)): Rest nach §§ 34/35", "Veränderungssperre § 14: 2 + 1 Jahre"] },
      { table: { head: ["§ 17 BauNVO", "GRZ", "GFZ"], rows: [
        ["WR, WA", "0,4", "1,2"],
        ["MI, MD, MDW", "0,6", "1,2"],
        ["MU", "0,8", "3,0"],
        ["MK", "1,0", "3,0"],
        ["GE, GI, SO", "0,8", "2,4"]
      ]}}
    ]},
    { title: "3 · SBP: Zulässigkeit", blocks: [
      { table: { head: ["Lage", "§"], rows: [
        ["B-Plan", "30"],
        ["Ausnahme / Befreiung", "31 (1) / (2)"],
        ["Plan in Aufstellung", "33"],
        ["Innenbereich: einfügen nach Art, Maß, Bauweise, überbaubarer Fläche", "34"],
        ["Außenbereich: privilegiert / sonstige / teilprivilegiert", "35 (1)/(2)/(4)"],
        ["Einvernehmen, nach 2 Mon. erteilt", "36"]
      ]}},
      { list: ["Immer dabei: <b>Erschließung gesichert</b>", "Landwirtschaft: eigene Futtergrundlage + Gewinnabsicht + „dienen“", "VEP § 12: Vorhaben- und Erschließungsplan + vorhabenbezogener B-Plan + Durchführungsvertrag", "Frist versäumt → Satzung entschädigungslos aufheben", "BayBO: 57 verfahrensfrei, 58 Freistellung (1 Mon.), 59 vereinfacht, 60 Sonderbau", "Vorbescheid 3 J., Baugenehmigung 4 J., je + 2", "§ 13 BauNVO: im WR/WA nur einzelne Büroräume"] }
    ]},
    { title: "4 · SBP: Raumplanung", blocks: [
      { list: ["Bund (Leitbilder) → LEP (Freistaat) → Regionalplan (Regionaler Planungsverband, 18) → FNP → B-Plan (Gemeinde)", "<b>Ziele</b> beachten, <b>Grundsätze</b> berücksichtigen", "Landesplanung: Wirtschaftsministerium → Bezirksregierung → Landratsamt", "Planungshoheit: Art. 28 II GG"] },
      { p: "<b>Aufstellung:</b> Beschluss → Vorentwurf + Umweltbericht → frühzeitige Beteiligung → Abwägung → Billigung → Auslegung 1 Monat → Behandlung → Feststellung (FNP) / Satzung (B-Plan) → ggf. Genehmigung (fiktiv nach 3 Mon.) → Bekanntmachung" },
      { list: ["§ 13: kein Umweltbericht, keine frühzeitige Beteiligung", "§ 13a: Innenentwicklung, unter 20.000 m² keine Eingriffsregelung", "Agrarland unter 10 % → Bauerwartung 25–50 % → Rohbau 50–80 % → baureif 100 %"] }
    ]},
    { title: "5 · LIKA: Recht und Grundbuch", blocks: [
      { p: "<b>Verwaltungsakt:</b> Behörde, hoheitlich (öffentliches Recht), Regelung, Einzelfall, Außenwirkung. Widerspruch 1 Monat." },
      { table: { head: ["Teil", "Inhalt"], rows: [
        ["Bestandsverz.", "Flurstück, Lage, Größe"],
        ["Abt. I", "Eigentümer, Erwerbsgrund"],
        ["Abt. II", "Dienstbarkeit, Nießbrauch, Vorkaufsrecht, Reallast, Erbbaurecht"],
        ["Abt. III", "Hypothek (akzessorisch), Grundschuld, Rentenschuld"]
      ]}},
      { list: ["Grunddienstbarkeit = dinglich. Beschr. pers. Dienstbarkeit, Nießbrauch = persönlich. Vorkaufsrecht, Reallast = beides", "Rötung ist keine Löschung", "Kataster: Zerlegung / Verschmelzung. Grundbuch: Teilung / Vereinigung", "1 Grundstück kann mehrere Flurstücke haben, nie umgekehrt", "Eigentum = rechtlich, Besitz = tatsächlich"] }
    ]},
    { title: "6 · LIKA: Katastervermessung", blocks: [
      { p: "<b>Wer?</b> ADBV, ALE (Art. 12 (6)), Städt. Vermessungsamt München (Art. 12 (7)), Sachverständige GÜVO für Gebäude (Art. 8 (9) VermKatG). <b>Keine ÖbVI in Bayern.</b>" },
      { table: { head: ["", "Wiederherstellung", "Ermittlung"], rows: [
        ["Kataster", "technisch (±3 cm, kontrolliert) und rechtlich (anerkannt) einwandfrei", "nicht einwandfrei"],
        ["Abmarkung", "auch gegen den Willen", "nur mit Grenzfeststellungsvertrag"],
        ["Uneinig", "–", "strittig → Zivilgericht"]
      ]}},
      { p: "<b>Unterlagen:</b> Risse, KFP-Übersicht, Kartenauszüge, Koordinaten, ggf. Brouillons und alte Protokolle, Vordruck Abmarkungsprotokoll. <b>Laden:</b> Antragsteller, Eigentümer, Nachbarn, Feldgeschworene, Erwerber." },
      { p: "<b>Freie Stationierung:</b> mind. 5 identische Punkte, gleichmäßig verteilt, keine Extrapolation, keine Cluster, ≤ 4 cm linear, ≤ 10 cm/hm, Kontrolle 3 cm, Nachbarschaft." },
      { p: "<b>GNSS:</b> SAPOS, Kontrollpunkte ≤ 3 cm, 2 Messungen mit mind. 2 h Abstand." },
      { p: "<b>Gebäude ab:</b> 13 m² geschlossen, 5 m² Anbau, 35 m² sonstige. <b>Neuvermessung:</b> 120 €/Flst., mind. 3.000 €." }
    ]},
    { title: "7 · LIKA: Urberechnung, ALKIS, UTM", blocks: [
      { math: R`1\ \text{Tagwerk} = 3.407{,}2709\ \text{m}^2 \qquad df_2 = 2{,}0\sqrt{F_{\text{neu}}}` },
      { recipe: { title: "Grundbuch prüfen", steps: ["Tagwerk auf 3, dann 2 Stellen", "× 3.407,2709 → ha auf 3 Stellen → m² im Grundbuch", "Differenz zur neuen Fläche", R`$\gt df_2$ → Berichtigung, sonst nicht`] } },
      { list: ["0,08 Tgw → 270 m². 293 neu: 23 ≤ 34 → nein", "0,19 Tgw → 650 m². 720 neu: 70 > 54 → ja", "NW 84-65 = 1:5000, .d = 1:2500, .11 = 1:1000", "Uraufnahme: gerechte Grundsteuer. Nullpunkt Frauenkirche, Soldner"] },
      { p: "<b>Inhalte ALKIS:</b> Flurstücke, Gebäude, Grenz- und Vermessungspunkte, Gemarkungen, Nutzung, Lage, Eigentümer, Buchungsdaten, Bodenschätzung, Jagdkataster, öffentl.-rechtl. Festlegungen" },
      { p: "<b>UTM:</b> N = Abstand Äquator, E = 500.000 m + Abstand Mittelmeridian (9°). E unter 500.000 → westlich." },
      { p: "<b>Aufbau:</b> Finanzministerium → LDBV → 51 ADBV. AdV = Länderarbeitsgemeinschaft." }
    ]},
    { title: "8 · LN: Verfahren und TG", blocks: [
      { olist: ["Startphase, Aufklärung (§ 5)", "Beschluss (§§ 4, 6) → TG entsteht (§ 16)", "Wege- und Gewässerplan (§ 41)", "Wertermittlung (§§ 27–33)", "Neuverteilung, Wunschtermin (§ 57)", "Vorl. Besitzeinweisung (§ 65)", "Flurbereinigungsplan (§ 58)", "Ausführungsanordnung (§ 61)", "Schlussfeststellung (§ 149)"] },
      { list: ["Verwaltung: StMELF (oberste) → ALE (obere) → ALE + TG. 7 ALE", "Teilnehmer: Eigentümer, Erbbauberechtigte. Pächter, Gemeinde = Nebenbeteiligte (§ 10)", "TG: KdöR, Aufsicht ALE. Eigene Aufgaben § 18 (1): Anlagen, Unterhalt, Kosten. Übertragen § 18 (2): Planung, Wertermittlung, Neuverteilung, Plan", "Fortbestand § 151: Eigentum, Unterhalt, Darlehen", "Eigentum eingeschränkt: § 34, Zustimmung ALE bis Plan unanfechtbar", "Instrumente: Flurneuordnung, Dorferneuerung, Unternehmensverfahren (§ 88), beschl. Zusammenlegung, freiw. Landtausch"] }
    ]},
    { title: "9 · LN: Wert, Forderung, Abschluss", blocks: [
      { math: R`\text{WVZ} = \frac{\text{Fläche}}{10\ \text{m}^2} \cdot \text{Wertzahl} \qquad \text{Ford.} = \text{Einlage} - \text{Abzug}` },
      { p: "„20 − 1 St − 2 H“ → Wertzahl <b>17</b>. Müller: (583 · 23 + 1342 · 20 + 624 · 17) / 10 = <b>5.086 WVZ</b>, − 6,3 % = <b>4.766 WVZ</b>" },
      { table: { head: ["", "Bodenschätzung", "Wertermittlung"], rows: [
        ["Zweck", "Steuer, Beleihung", "wertgleicher Tausch"],
        ["Wer", "Finanzamt", "erweiterter Vorstand"],
        ["Netz", "Deutschland, grob", "Gebiet, fein (20–30 m)"]
      ]}},
      { list: ["Abfindung §§ 44, 45: Wertgleichheit, Abwägung, Entsprechung, Gestaltung, Privilegierte", "Abzug § 47: Wege, Landschaftspflege, Wasser, Neumessungsdifferenz", "Auslegung 2 Wochen → Feststellung → Widerspruch 1 Monat", "§ 65: Wertermittlung <b>festgestellt</b>, Grenzen vorgewiesen. § 61: Plan <b>unanfechtbar</b>", "§ 65 = Besitz, § 61 = Eigentum (Surrogation)", "Plan § 41: ohne Einwendung Genehmigung, mit Einwendung Feststellung. Karte, Erläuterungsbericht, Verzeichnis", "Verfahrenskosten § 104 Freistaat, Ausführungskosten § 105 TG", "Beitrag § 19: vorläufig €/ha alt, endgültig €/WVZ oder €/ha neu", "Anhörungstermin → Widerspruch 14 Tage"] },
      { math: R`A = R \cdot K \cdot L \cdot S \cdot C \cdot P \quad (C, P\ \text{beeinflussbar})` }
    ]}
  ]
};
})();
