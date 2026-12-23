/* Mathematik II – Interaktives Lernskript + Klausur-Cheatsheet
   Teil 1 Fehlerlehre und Statistik (Kapitel 1 bis 11), Teil 2 Integralrechnung (12 bis 16), Reihen (17, 18), Lineare Algebra (19 bis 21), letzte Klausur mit Lösung (22).
   Die IDs ma2-… dürfen sich nicht ändern (Lesefortschritt).
   Quellen: Skripte, Übungen, Aufgabenblätter, Klausuren 2022 bis 2024 (Teil Fehlerlehre). Alle Zahlen sind nachgerechnet. */
window.CONTENT = window.CONTENT || {};
(function(){
const R = String.raw;
CONTENT.ma2 = {
  title: "Mathematik II",
  lead: "Fehlerlehre und Statistik (Kapitel 1 bis 11) mit allen Aufgabentypen aus den Klausuren 2022 bis 2024, danach Integralrechnung (12 bis 16), Reihen (17, 18) und Lineare Algebra (19 bis 21). Kapitel 22 löst die letzte Klausur komplett, beide Teile.",
  sources: [
    "Skript Fehlerlehre und Statistik (V 4.13), Übungen 01 bis 11, Leistungschecks 01 bis 05",
    "Skript Integration, Aufgabenblätter Integralrechnung 1 bis 3 mit Lösungen",
    "Aufgabenblätter Lineare Algebra 1 bis 6 und Reihen 4 bis 6",
    "Klausuren 2022, 2023 und 2024 (Teil Fehlerlehre und Statistik)",
    "Letzte Klausur, Aufgabenstellungen beider Teile (handschriftliche Abschrift)"
  ],
  chapters: []
};
const C = CONTENT.ma2.chapters;

C.push({
  id: "ma2-f1-fehlerarten", title: "Fehlerarten, Bias und Genauigkeit",
  intro: "Die Begriffe für Aufgabe 1. In jeder Altklausur stehen dort sechs Aussagen zum Ankreuzen, und sie wiederholen sich. Wer <b>Mittelwert</b>, <b>Erwartungswert</b> und <b>wahren Wert</b> sauber trennt, löst die Hälfte davon sofort.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 1.1, 1.4, 1.5", "Klausuren 2022 bis 2024, Aufgabe 1", "Leistungscheck 01"],
  blocks: [
    { h3: "Drei Fehlerarten" },
    { table: { head: ["Art", "Merkmal", "Beispiel", "Was hilft?"], rows: [
      ["<b>grob</b>", "große Abweichung durch Irrtum oder Unachtsamkeit", "Zahlendreher im Feldbuch, falscher Punkt angezielt", "Kontrollmessung, Proben, Messung verwerfen"],
      ["<b>systematisch</b>", "wirkt bei jeder Wiederholung gleich", "Additionskonstante des Distanzmessers vergessen, Temperatur nicht berücksichtigt", "Kalibrieren, Korrektion anbringen, Messanordnung ändern"],
      ["<b>zufällig</b>", "unvermeidbar, wechselt Vorzeichen und Betrag", "Ableseungenauigkeit an der Messbandteilung", "Wiederholen und mitteln"]
    ]}},
    { callout: "trap", title: "Wiederholen hilft nicht gegen systematische Fehler", body: "Der Mittelwert verkleinert nur den zufälligen Anteil. Ein Bias steckt in jeder Messung gleich und bleibt im Mittel voll erhalten. Die Aussage kam 2022 und 2023 fast wortgleich." },
    { h3: "Mittelwert, Erwartungswert, wahrer Wert" },
    { table: { head: ["Begriff", "Zeichen", "Bedeutung"], rows: [
      ["Mittelwert", R`$\hat L$`, "Schätzwert aus n Messungen, ändert sich mit jeder neuen Messreihe"],
      ["Erwartungswert", R`$\mu = E(L)$`, "Mittelwert von unendlich vielen Messungen, praktisch unbekannt"],
      ["Wahrer Wert", R`$\tilde L$`, "tatsächlicher Wert der Größe, praktisch unbekannt"]
    ]}},
    { math: R`\delta = \mu-\tilde L \qquad \varepsilon_i = L_i-\mu \qquad v_i = \hat L-L_i` },
    { list: [R`<b>Bias</b> $\delta$: systematische Abweichung. Ohne systematische und grobe Fehler ist $\mu=\tilde L$.`, R`<b>Messabweichung</b> $\varepsilon$: Messwert minus Erwartungswert, bleibt unbekannt. Ist ein wahrer Wert bekannt und kein Bias vorhanden, gilt $\varepsilon_i = L_i-\tilde L$.`, "<b>Verbesserung</b> $v$: Mittelwert minus Messwert, also berechenbar. Achte auf die umgekehrte Reihenfolge."] },
    { h3: "Varianz und Standardabweichung" },
    { table: { head: ["", "theoretisch", "empirisch"], rows: [
      ["Zeichen", R`$\sigma$`, "$s$"],
      ["Grundlage", R`Messabweichungen $\varepsilon$, unendlich viele Messungen`, "Verbesserungen $v$, n Messungen"],
      ["Formel", R`$\sigma^2 = E(\varepsilon^2)$`, R`$s^2 = \dfrac{\sum v^2}{n-1}$`]
    ]}},
    { p: "Die Varianz ist damit der Mittelwert der quadrierten Messabweichungen. Die Standardabweichung ist ihre Wurzel und hat dieselbe Einheit wie die Messung." },
    { h3: "Präzision, Richtigkeit, Genauigkeit" },
    { figure: "<svg viewBox=\"0 0 480 178\" role=\"img\" aria-label=\"Drei Zielscheiben: präzise und richtig, präzise aber nicht richtig, richtig aber nicht präzise\" style=\"width:100%;max-width:480px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><circle cx=\"75\" cy=\"75\" r=\"55\"/><circle cx=\"75\" cy=\"75\" r=\"35\"/><circle cx=\"75\" cy=\"75\" r=\"15\"/><path d=\"M70 75h10M75 70v10\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"69\" cy=\"70\" r=\"3.2\"/><circle cx=\"80\" cy=\"67\" r=\"3.2\"/><circle cx=\"83\" cy=\"79\" r=\"3.2\"/><circle cx=\"71\" cy=\"83\" r=\"3.2\"/><circle cx=\"65\" cy=\"77\" r=\"3.2\"/><circle cx=\"76\" cy=\"74\" r=\"3.2\"/></g><text x=\"75\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">präzise</text><text x=\"75\" y=\"167\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">und richtig</text><circle cx=\"240\" cy=\"75\" r=\"55\"/><circle cx=\"240\" cy=\"75\" r=\"35\"/><circle cx=\"240\" cy=\"75\" r=\"15\"/><path d=\"M235 75h10M240 70v10\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"264\" cy=\"47\" r=\"3.2\"/><circle cx=\"274\" cy=\"43\" r=\"3.2\"/><circle cx=\"276\" cy=\"54\" r=\"3.2\"/><circle cx=\"267\" cy=\"57\" r=\"3.2\"/><circle cx=\"271\" cy=\"50\" r=\"3.2\"/><circle cx=\"262\" cy=\"53\" r=\"3.2\"/></g><text x=\"240\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">präzise,</text><text x=\"240\" y=\"167\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">nicht richtig (Bias)</text><circle cx=\"405\" cy=\"75\" r=\"55\"/><circle cx=\"405\" cy=\"75\" r=\"35\"/><circle cx=\"405\" cy=\"75\" r=\"15\"/><path d=\"M400 75h10M405 70v10\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"367\" cy=\"61\" r=\"3.2\"/><circle cx=\"435\" cy=\"45\" r=\"3.2\"/><circle cx=\"441\" cy=\"93\" r=\"3.2\"/><circle cx=\"383\" cy=\"111\" r=\"3.2\"/><circle cx=\"399\" cy=\"35\" r=\"3.2\"/><circle cx=\"407\" cy=\"105\" r=\"3.2\"/></g><text x=\"405\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">richtig,</text><text x=\"405\" y=\"167\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">nicht präzise</text></svg>", caption: "Präzision beschreibt die Streuung, Richtigkeit die Lage zum wahren Wert. Genau ist nur, was beides erfüllt." },
    { math: R`\text{MSE} = \sigma^2+\delta^2` },
    { p: "Der mittlere quadratische Fehler (MSE) fasst beide Anteile zusammen. Ohne Bias ist er gleich der Varianz, dann darf man die Standardabweichung als Genauigkeit angeben." },
    { h3: "Vertrauensbereich" },
    { p: R`Bei normalverteilten Messungen liegt der Erwartungswert mit folgender Wahrscheinlichkeit im Bereich $L\pm k\,\sigma$:` },
    { table: { head: ["k", "Bereich", "Wahrscheinlichkeit"], rows: [
      ["1", R`$\pm1\sigma$`, "68,3 %"],
      ["2", R`$\pm2\sigma$`, "95,5 %"],
      ["3", R`$\pm3\sigma$`, "99,7 %"]
    ]}},
    { callout: "merke", title: "Nie „immer“ und nie „sicher“", body: R`Fast ein Drittel der Fälle liegt außerhalb von $\pm1\sigma$. Aussagen wie „kann nur innerhalb von $L\pm\sigma$ liegen“ sind deshalb falsch. Dasselbe gilt für die Fehlerellipse.` },
    { quiz: [
      { type: "mc", q: "Der Distanzmesser hat eine nicht berücksichtigte Additionskonstante von 0,5 cm. Welche Fehlerart ist das?", options: ["zufällig", "grob", "systematisch", "gar keine"], answer: 2, explain: "Der Fehler wirkt bei jeder Strecke mit gleichem Betrag und Vorzeichen." },
      { type: "mc", q: "Zahlendreher bei der Feldbuchführung?", options: ["zufällig", "grob", "systematisch"], answer: 1, explain: "Ein Irrtum ist immer ein grober Fehler." },
      { type: "mc", q: "Bei der elektronischen Streckenmessung wird der Temperatureinfluss nicht berücksichtigt. Fehlerart?", options: ["zufällig", "grob", "systematisch"], answer: 2, explain: "Die Temperatur verfälscht alle Strecken der Messreihe in dieselbe Richtung." },
      { type: "mc", q: "Richtig oder falsch? Der Einfluss systematischer Fehler kann durch Wiederholungsmessungen reduziert werden.", options: ["richtig", "falsch"], answer: 1, explain: "Nur zufällige Fehler mitteln sich heraus." },
      { type: "mc", q: "Richtig oder falsch? Der Erwartungswert kann als Mittelwert von unendlich vielen Messwerten interpretiert werden.", options: ["richtig", "falsch"], answer: 0, explain: "Genau so ist er definiert." },
      { type: "mc", q: "Was unterscheidet Verbesserung und Messabweichung?", options: [R`$v$ bezieht sich auf den Mittelwert, $\varepsilon$ auf den Erwartungswert`, R`$v$ gilt nur für Winkel, $\varepsilon$ nur für Strecken`, "Nichts, beides sind Namen für denselben Wert", "$v$ ist immer positiv"], answer: 0, explain: R`$v=\hat L-L$ ist berechenbar, $\varepsilon=L-\mu$ in der Regel nicht.` },
      { type: "gap", q: "Wie viel Prozent der Fälle liegen bei Normalverteilung innerhalb von ±2σ?", answer: 95.5, unit: "%", explain: "k = 1, 2, 3 ergibt 68,3 / 95,5 / 99,7 %.", tol: 0.6 }
    ]}
  ]
});

C.push({
  id: "ma2-f2-mittelwert", title: "Mittelwert und Standardabweichung (gleichgenau)",
  intro: "Aufgabe 2 aus dem Jahr 2024: aus fünf Messungen die Standardabweichung des Mittels berechnen und die nötige Anzahl der Sätze bestimmen. Reine Rechenroutine, wenn man <b>Einzelmessung</b> und <b>Mittelwert</b> nicht verwechselt.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 1.2", "Übung 01", "Klausur 2024, Aufgabe 2"],
  blocks: [
    { h3: "Formeln" },
    { math: R`\hat L = \frac{\sum L_i}{n} \qquad s_L = \sqrt{\frac{\sum v_i^2}{n-1}} \qquad s_{\hat L} = \frac{s_L}{\sqrt n}` },
    { list: ["$s_L$: Standardabweichung <b>einer Einzelmessung</b>", R`$s_{\hat L}$: Standardabweichung <b>des Mittelwerts</b>`, R`Probe: $\sum v_i = 0$ (bis auf Rundung)`] },
    { callout: "merke", title: "Gesetz der Wurzel n", body: R`Vierfache Messung halbiert die Standardabweichung, neunfache drittelt sie. Die Genauigkeit steigt mit $\sqrt n$, nicht mit $n$.` },
    { steps: { title: "Klausur 2024, Aufgabe 2a", task: "Eine Strecke wurde fünfmal gemessen: 162,480 / 162,491 / 162,493 / 162,508 / 162,526 m. Gesucht ist die Standardabweichung des Mittelwerts.", steps: [
      { t: "Mittelwert", b: R`$\hat E = 162{,}4996\,\text{m}$` },
      { t: "Verbesserungen in mm", b: R`$v = +19{,}6;\ +8{,}6;\ +6{,}6;\ -8{,}4;\ -26{,}4$. Probe: Summe $=0$ ✓` },
      { t: "Quadratsumme", b: R`$\sum v^2 = 1269{,}2\,\text{mm}^2$` },
      { t: "Einzelmessung", b: R`$s_E = \sqrt{\frac{1269{,}2}{4}} = 17{,}8\,\text{mm}$` },
      { t: "Mittelwert", b: R`$s_{\hat E} = \frac{17{,}8}{\sqrt5} = 8{,}0\,\text{mm}$` }
    ]}},
    { callout: "info", title: "Mit dem Taschenrechner", body: "Im Statistikmodus liefert die Taste für die <b>Stichprobe</b> (meist s oder σ mit Index n−1) direkt die Standardabweichung der Einzelmessung. Danach noch durch √n teilen. Schreib Mittelwert und Quadratsumme trotzdem hin." },
    { h3: "Wie oft muss man messen?" },
    { math: R`n \ge \left(\frac{s_L}{s_{\text{soll}}}\right)^2 \quad\text{und immer aufrunden}` },
    { steps: { title: "Übung 01", task: "Fünf Messungen: 30,516 / 30,491 / 30,490 / 30,508 / 30,526 m. Wie oft muss man messen, damit das Mittel auf 5 mm genau wird?", steps: [
      { t: "Mittelwert", b: R`$\hat L = 30{,}5062\,\text{m}$` },
      { t: "Standardabweichung", b: R`$\sum v^2 = 984{,}8\,\text{mm}^2$, $s_L = 15{,}7\,\text{mm}$, $s_{\hat L} = 7{,}0\,\text{mm}$` },
      { t: "Anzahl", b: R`$n \ge \left(\frac{15{,}7}{5}\right)^2 = 9{,}8$, also <b>10 Messungen</b>` }
    ]}},
    { h3: "Winkel aus zwei Richtungen" },
    { p: R`Ein Winkel ist die Differenz zweier Richtungen. Beide Richtungen bringen ihren Fehler mit, daher der Faktor $\sqrt2$:` },
    { math: R`\sigma_w = \sqrt2\,\sigma_r \qquad\text{bei n Sätzen}\qquad \sigma_w = \frac{\sqrt2\,\sigma_r}{\sqrt n}` },
    { steps: { title: "Klausur 2024, Aufgabe 2b", task: R`Richtungsgenauigkeit eines Satzes $\sigma_r = 0{,}7$ mgon. Wie viele Sätze sind nötig, damit ein Winkel auf 0,5 mgon genau wird?`, steps: [
      { t: "Winkel aus einem Satz", b: R`$\sigma_w = \sqrt2\cdot0{,}7 = 0{,}99$ mgon` },
      { t: "Nach n auflösen", b: R`$n = \frac{2\cdot0{,}7^2}{0{,}5^2} = 3{,}92$` },
      { t: "Aufrunden", b: "<b>4 Sätze</b>" }
    ]}},
    { callout: "trap", title: "Faktor √2 vergessen", body: "Ohne ihn käme $n = 1{,}96$, also 2 Sätze heraus. Der Hinweis „Winkel aus der Differenz zweier Richtungen“ in der Aufgabe meint genau diesen Faktor." },
    { h3: "Vergleich mit bekannten Sollwerten" },
    { p: R`Auf einer Prüfstrecke kennt man die wahren Werte. Dann rechnet man mit $\varepsilon_i = L_i-\tilde L_i$ und teilt durch $n$, weil kein Mittelwert geschätzt wurde:` },
    { math: R`s_L = \sqrt{\frac{\sum\varepsilon_i^2}{n}}` },
    { steps: { title: "Übung 01, Komparator", task: "Abweichungen des Distanzmessers gegen sechs Sollstrecken in mm: −1,87 / +2,42 / +0,77 / +2,32 / +0,20 / −2,34.", steps: [
      { t: "Systematik prüfen", b: "Das Mittel der Abweichungen ist +0,25 mm, die Vorzeichen wechseln, und es gibt keinen klaren Gang mit der Strecke. Kein Hinweis auf einen systematischen Fehler." },
      { t: "Quadratsumme", b: R`$\sum\varepsilon^2 = 20{,}84\,\text{mm}^2$` },
      { t: "Ergebnis", b: R`$s_L = \sqrt{\frac{20{,}84}{6}} = 1{,}9\,\text{mm}$` }
    ]}},
    { callout: "trap", title: "n oder n − 1?", body: "$n-1$, wenn du den Mittelwert aus denselben Messungen berechnest. $n$, wenn der wahre Wert bekannt ist." },
    { quiz: [
      { type: "gap", q: "Einzelmessung 12 mm, neun Wiederholungen. Standardabweichung des Mittels?", answer: 4, unit: "mm", explain: R`$12/\sqrt9 = 4$` },
      { type: "gap", q: "Messreihe 5,02 / 5,04 / 5,06 m. Standardabweichung der Einzelmessung?", answer: 20, unit: "mm", explain: R`$v = 20, 0, -20$ mm, $\sum v^2 = 800$, $s = \sqrt{800/2} = 20$ mm` },
      { type: "gap", q: "Einzelmessung 8 mm, gefordert sind 3 mm im Mittel. Wie viele Messungen?", answer: 8, unit: "Messungen", explain: "$(8/3)^2 = 7{,}1$, aufrunden auf 8", tol: 0 },
      { type: "mc", q: "Richtig oder falsch? Wird eine Messung n-fach wiederholt, steigt die Genauigkeit des Mittelwerts um den Faktor n.", options: ["richtig", "falsch"], answer: 1, explain: R`Der Faktor ist $\sqrt n$.` },
      { type: "gap", q: "Richtungsgenauigkeit eines Satzes 0,5 mgon, drei Sätze. Wie genau ist der Winkel?", answer: 0.41, unit: "mgon", explain: R`$\sqrt2\cdot0{,}5/\sqrt3 = 0{,}41$ mgon`, tol: 0.01 },
      { type: "mc", q: "Wann teilst du durch n statt durch n − 1?", options: ["Wenn der wahre Wert bekannt ist", "Wenn n größer als 10 ist", "Bei Winkeln", "Nie"], answer: 0, explain: "Es wird kein Mittelwert aus den Daten geschätzt, also geht kein Freiheitsgrad verloren." }
    ]}
  ]
});

C.push({
  id: "ma2-f3-gewichte", title: "Gewichte und gewichtetes Mittel",
  intro: "Sobald Messungen unterschiedlich genau sind, zählt die genauere mehr. Das <b>Gewicht</b> regelt, wie viel. Die Rechnung läuft immer in derselben Tabelle ab und taucht bei Doppelmessungen und in der Ausgleichungsrechnung wieder auf.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 1.3", "Übung 02", "Leistungscheck 02"],
  blocks: [
    { h3: "Gewicht" },
    { math: R`p_i = \frac{\sigma_0^2}{\sigma_i^2}` },
    { list: ["Das Gewicht ist umgekehrt proportional zur <b>Varianz</b>, nicht zur Standardabweichung. Doppelt so ungenau heißt ein Viertel des Gewichts.", R`$\sigma_0$ heißt <b>Standardabweichung der Gewichtseinheit</b>: Eine Beobachtung mit $\sigma_i=\sigma_0$ hat das Gewicht 1.`, R`$\sigma_0$ ist frei wählbar. Mittelwert und Standardabweichung des Mittels hängen nicht davon ab.`] },
    { h3: "Formeln" },
    { math: R`\hat L = \frac{\sum p_iL_i}{\sum p_i} \qquad s_0 = \sqrt{\frac{\sum p_iv_i^2}{n-1}}` },
    { math: R`s_{\hat L} = \frac{s_0}{\sqrt{\sum p_i}} \qquad s_{L_i} = \frac{s_0}{\sqrt{p_i}}` },
    { p: R`Probe: $\sum p_iv_i = 0$. Mit allen Gewichten gleich 1 werden daraus die Formeln aus dem vorigen Kapitel.` },
    { callout: "info", title: "Konstante abspalten", body: R`Bei langen Zahlen rechnest du nur mit dem Rest: $L_i = L_0+l_i$ und $\hat L = L_0+\frac{\sum p_il_i}{\sum p_i}$. Das spart Tipparbeit und Rundungsfehler.` },
    { steps: { title: "Beispiel mit drei Messungen", task: R`$L$ = 415,730 / 415,715 / 415,752 m mit $\sigma$ = 10 / 20 / 15 mm. Gewählt wird $\sigma_0 = 10$ mm.`, steps: [
      { t: "Gewichte", b: R`$p = 1;\ \frac{100}{400}=0{,}25;\ \frac{100}{225}=0{,}4444$. Summe $1{,}6944$` },
      { t: "Mittel mit abgespaltenen 415 m", b: R`$\frac{1\cdot0{,}730+0{,}25\cdot0{,}715+0{,}4444\cdot0{,}752}{1{,}6944} = 0{,}7336$, also $\hat L = 415{,}7336\,\text{m}$` },
      { t: "Verbesserungen", b: R`$v = +3{,}6;\ +18{,}6;\ -18{,}4$ mm` },
      { t: "Gewichtseinheit", b: R`$\sum pv^2 = 249{,}9$, $s_0 = \sqrt{\frac{249{,}9}{2}} = 11{,}2\,\text{mm}$` },
      { t: "Mittelwert", b: R`$s_{\hat L} = \frac{11{,}2}{\sqrt{1{,}6944}} = 8{,}6\,\text{mm}$` }
    ]}},
    { h3: "Fünf Tachymeter, eine Strecke" },
    { p: R`Herstellerangabe $\sigma_S = A+B\cdot S$. Bei $S\approx1{,}0235$ km bringt 1 ppm genau 1,02 mm. Gewählt: $\sigma_0 = 10$ mm.` },
    { table: { head: ["Gerät", "Angabe", R`$\sigma$ in mm`, "L in m", "p", "v in mm", "$pv^2$"], rows: [
      ["A", "5 mm + 5 ppm", "10,12", "1023,481", "0,977", "+16,7", "274,1"],
      ["B", "3 mm + 5 ppm", "8,12", "1023,503", "1,518", "−5,3", "41,8"],
      ["C", "10 mm", "10,00", "1023,472", "1,000", "+25,7", "663,1"],
      ["D", "2 mm + 2 ppm", "4,05", "1023,501", "6,106", "−3,3", "64,5"],
      ["E", "2 mm + 5 ppm", "7,12", "1023,505", "1,974", "−7,3", "103,7"],
      ["Summe", "", "", "", "11,574", "", "1147,2"]
    ]}},
    { steps: { title: "Übung 02 auswerten", task: "Mittelwert und Genauigkeit, einmal gleich gewichtet, einmal mit Herstellerangaben.", steps: [
      { t: "Gleichgewichtig", b: R`$\hat L = 1023{,}4924\,\text{m}$, $s_L = 14{,}9\,\text{mm}$, $s_{\hat L} = 6{,}7\,\text{mm}$` },
      { t: "Gewichtet", b: R`$\hat L = 1023+\frac{5{,}761}{11{,}574} = 1023{,}4978\,\text{m}$` },
      { t: "Gewichtseinheit", b: R`$s_0 = \sqrt{\frac{1147{,}2}{4}} = 16{,}9\,\text{mm}$` },
      { t: "Gewichtetes Mittel", b: R`$s_{\hat L} = \frac{16{,}9}{\sqrt{11{,}574}} = 5{,}0\,\text{mm}$` },
      { t: "Einzelmessungen a posteriori", b: R`$s_i = \frac{s_0}{\sqrt{p_i}}$: A 17,1 / B 13,8 / C 16,9 / D 6,9 / E 12,1 mm` }
    ]}},
    { callout: "merke", title: "a priori und a posteriori", body: R`<b>A priori</b> ist die Annahme vor der Messung (Herstellerangabe, $\sigma_0$). <b>A posteriori</b> ist das Ergebnis aus den Verbesserungen ($s_0$). Hier ist $s_0$ mit 16,9 mm größer als die angesetzten 10 mm: Die Messungen streuen stärker, als die Hersteller versprechen.` },
    { callout: "trap", title: "Mit σ statt σ² gewichtet", body: R`Bei $\sigma_0=10$ und $\sigma=20$ ist $p = 0{,}25$ und nicht $0{,}5$.` },
    { quiz: [
      { type: "gap", q: R`$\sigma_0 = 6$ mm, $\sigma_i = 3$ mm. Welches Gewicht hat die Beobachtung?`, answer: 4, explain: "$36/9 = 4$" },
      { type: "mc", q: "Richtig oder falsch? Das Gewicht einer Beobachtung ist umgekehrt proportional zu deren Varianz.", options: ["richtig", "falsch"], answer: 0, explain: R`$p = \sigma_0^2/\sigma^2$` },
      { type: "gap", q: "Zwei Strecken: 20,010 m (p = 3) und 20,030 m (p = 1). Gewichtetes Mittel?", answer: 20.015, unit: "m", explain: R`$20+\frac{3\cdot0{,}010+1\cdot0{,}030}{4} = 20{,}015$`, tol: 0.0004 },
      { type: "gap", q: R`$s_0 = 8$ mm, $\sum p = 16$. Standardabweichung des Mittels?`, answer: 2, unit: "mm", explain: R`$8/\sqrt{16} = 2$` },
      { type: "mc", q: R`Du verdoppelst $\sigma_0$. Was ändert sich am gewichteten Mittel?`, options: ["Nichts", "Es verdoppelt sich", "Es wird genauer", "Es viertelt sich"], answer: 0, explain: "Alle Gewichte ändern sich um denselben Faktor, der sich im Bruch kürzt." }
    ]}
  ]
});

C.push({
  id: "ma2-f4-matrizen", title: "Matrizenrechnung",
  intro: "Teil b von Aufgabe 1. Die Inversion einer 2×2-Matrix samt Probe kam 2022 und 2024 mit <b>denselben Zahlen</b>, 2023 ging es um Dimensionen. Dazu die Regeln, die du für die Varianzfortpflanzung brauchst.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 3.1 und 3.2", "Übung 06", "Klausuren 2022 bis 2024, Aufgabe 1", "Leistungscheck 04"],
  blocks: [
    { h3: "Arten von Matrizen" },
    { table: { head: ["Name", "Merkmal"], rows: [
      ["quadratisch", "gleich viele Zeilen und Spalten"],
      ["symmetrisch", "$A = A^T$, Spiegelung an der Hauptdiagonale"],
      ["Diagonalmatrix", "nur auf der Hauptdiagonale Werte, sonst 0"],
      ["Einheitsmatrix E", "Diagonalmatrix mit lauter Einsen, wirkt wie die Zahl 1"],
      ["singulär", "Determinante gleich 0, keine Inverse"],
      ["Vektor", "Matrix mit einer Spalte (oder einer Zeile)"]
    ]}},
    { h3: "Rechenregeln" },
    { list: ["Addition nur bei gleicher Dimension, elementweise: $A+B = B+A$", R`Multiplikation: $A\cdot B \ne B\cdot A$ im Allgemeinen`, R`Transponieren: Zeilen werden Spalten. $(A\,B)^T = B^TA^T$`, R`Inverse: $A\cdot A^{-1} = A^{-1}\cdot A = E$, nur für quadratische Matrizen mit $\det A\ne0$. $(A\,B)^{-1} = B^{-1}A^{-1}$`, "Spur: Summe der Diagonalelemente"] },
    { callout: "def", title: "Dimension beim Produkt", body: R`$A_{(m,n)}\cdot B_{(n,p)} = C_{(m,p)}$. Die inneren Zahlen müssen gleich sein, die äußeren ergeben das Ergebnis. Klausur 2023: $(4,6)\cdot(6,2)$ ergibt <b>4 Zeilen und 2 Spalten</b>.` },
    { p: "Jedes Element von C ist „Zeile von A mal Spalte von B“. Im <b>Falk-Schema</b> schreibt man B rechts oberhalb von A, dann kreuzen sich Zeile und Spalte genau am Ergebnisfeld." },
    { steps: { title: "Übung 06: Transponiert mal Matrix", task: R`$C = A^T\cdot B$ mit $A = \begin{bmatrix}3&12&7\\-8&9&0\\11&-6&15\\2&9&1\end{bmatrix}$, $B = \begin{bmatrix}0&7\\-1&6\\19&12\\-8&12\end{bmatrix}$`, steps: [
      { t: "Dimension", b: "$A^T$ ist (3,4), $B$ ist (4,2), also ist $C$ (3,2)." },
      { t: "Erstes Element", b: R`$3\cdot0+(-8)(-1)+11\cdot19+2(-8) = 201$` },
      { t: "Ergebnis", b: R`$C = \begin{bmatrix}201&129\\-195&174\\277&241\end{bmatrix}$` }
    ]}},
    { steps: { title: "Nicht vertauschbar", task: R`$A = \begin{bmatrix}17&5\\2&6\end{bmatrix}$, $B = \begin{bmatrix}-4&9\\-2&8\end{bmatrix}$`, steps: [
      { t: "A mal B", b: R`$\begin{bmatrix}-78&193\\-20&66\end{bmatrix}$` },
      { t: "B mal A", b: R`$\begin{bmatrix}-50&34\\-18&38\end{bmatrix}$, also $AB\ne BA$` }
    ]}},
    { h3: "Determinante und Inverse 2×2" },
    { math: R`A = \begin{bmatrix}a&b\\c&d\end{bmatrix} \qquad \det A = ad-bc \qquad A^{-1} = \frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}` },
    { steps: { title: "Klausur 2022 und 2024, Aufgabe 1b", task: R`Invertiere $M = \begin{bmatrix}2&2\\9&8\end{bmatrix}$ und prüfe durchgreifend.`, steps: [
      { t: "Determinante", b: R`$\det M = 2\cdot8-2\cdot9 = -2$` },
      { t: "Tauschen und Vorzeichen", b: R`$\begin{bmatrix}8&-2\\-9&2\end{bmatrix}$: Hauptdiagonale tauschen, Nebendiagonale Vorzeichen wechseln` },
      { t: "Durch die Determinante teilen", b: R`$M^{-1} = \begin{bmatrix}-4&1\\4{,}5&-1\end{bmatrix}$` },
      { t: "Prüfung in Worten", b: "„Das Produkt aus Matrix und Inverser muss die Einheitsmatrix ergeben.“" },
      { t: "Prüfung rechnen", b: R`$\begin{bmatrix}2&2\\9&8\end{bmatrix}\begin{bmatrix}-4&1\\4{,}5&-1\end{bmatrix} = \begin{bmatrix}-8+9&2-2\\-36+36&9-8\end{bmatrix} = \begin{bmatrix}1&0\\0&1\end{bmatrix}$ ✓` }
    ]}},
    { h3: "Inverse 3×3" },
    { p: "Vorgehen: Determinante berechnen, zu jedem Element die Unterdeterminante mit Schachbrett-Vorzeichen bilden, das Ergebnis <b>transponieren</b> und durch die Determinante teilen." },
    { steps: { title: "Beispiel aus dem Skript", task: R`$A = \begin{bmatrix}3&7&0\\1&2&4\\9&0&-6\end{bmatrix}$`, steps: [
      { t: "Determinante, Entwicklung nach Zeile 1", b: R`$3\,(2\cdot(-6)-4\cdot0)-7\,(1\cdot(-6)-4\cdot9)+0 = -36+294 = 258$` },
      { t: "Inverse", b: R`$A^{-1} = \frac1{258}\begin{bmatrix}-12&42&28\\42&-18&-12\\-18&63&-1\end{bmatrix}$` },
      { t: "Probe erste Zeile mal erste Spalte", b: R`$\frac{3(-12)+7\cdot42+0}{258} = \frac{258}{258} = 1$ ✓` }
    ]}},
    { callout: "info", title: "Druckfehler im Skript", body: R`Dort steht einmal „det(A) = 1/258“. Richtig ist $\det A = 258$. Der Faktor vor der Matrix ist der Kehrwert.` },
    { h3: "Gleichungssystem in Matrizenform" },
    { math: R`A\,x = b \quad\Rightarrow\quad x = A^{-1}b \qquad (\det A\ne0)` },
    { steps: { title: "Übung 06, Aufgabe 3", task: R`$2x+13y-5z = 61$, $\ -4x-11y+13z = -65$, $\ 10x+2y+8z = 20$`, steps: [
      { t: "Matrizenform", b: R`$\begin{bmatrix}2&13&-5\\-4&-11&13\\10&2&8\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix} = \begin{bmatrix}61\\-65\\20\end{bmatrix}$` },
      { t: "Lösbar?", b: R`$\det A = 1368\ne0$, also eindeutig lösbar` },
      { t: "Lösung", b: R`$x = 2,\ y = 4,\ z = -1$` },
      { t: "Probe", b: R`$2\cdot2+13\cdot4-5\cdot(-1) = 61$ ✓` }
    ]}},
    { callout: "info", title: "Excel", body: "<code>MTRANS</code>, <code>MMULT</code>, <code>MDET</code> und <code>MINV</code>. Praktisch zum Kontrollieren der Übungen, in der Klausur zählt der Rechenweg." },
    { quiz: [
      { type: "gap", q: R`$\det\begin{bmatrix}5&3\\4&6\end{bmatrix}$ = ?`, answer: 18, explain: R`$5\cdot6-3\cdot4 = 18$` },
      { type: "mc", q: R`$M = \begin{bmatrix}3&1\\5&2\end{bmatrix}$. Welche Matrix ist $M^{-1}$?`, options: [R`$\begin{bmatrix}2&-1\\-5&3\end{bmatrix}$`, R`$\begin{bmatrix}-3&1\\5&-2\end{bmatrix}$`, R`$\begin{bmatrix}2&1\\5&3\end{bmatrix}$`, R`$\begin{bmatrix}3&5\\1&2\end{bmatrix}$`], answer: 0, explain: R`$\det M = 1$. Hauptdiagonale tauschen, Nebendiagonale mit Minus.` },
      { type: "mc", q: R`A hat 3 Zeilen und 5 Spalten, B hat 5 Zeilen und 4 Spalten. Dimension von $A\cdot B$?`, options: ["3 Zeilen, 4 Spalten", "5 Zeilen, 5 Spalten", "4 Zeilen, 3 Spalten", "nicht möglich"], answer: 0, explain: "Innen 5 und 5 passt, außen bleiben 3 und 4." },
      { type: "mc", q: R`Richtig oder falsch? Bei der Multiplikation von Matrizen gilt immer $A\cdot B = B\cdot A$.`, options: ["richtig", "falsch"], answer: 1, explain: "Nur in Sonderfällen, zum Beispiel mit der Einheitsmatrix." },
      { type: "mc", q: "Richtig oder falsch? Nur quadratische Matrizen können invertiert werden.", options: ["richtig", "falsch"], answer: 0, explain: "Zusätzlich muss die Determinante ungleich 0 sein." },
      { type: "mc", q: "Wie prüft man eine Inversion durchgreifend?", options: [R`$M\cdot M^{-1} = E$ nachrechnen`, "Die Determinante ein zweites Mal ausrechnen", "Alle Elemente der Inversen aufsummieren", "$M+M^{-1} = 0$ nachrechnen"], answer: 0, explain: "Diese Probe erfasst jedes einzelne Element." }
    ]}
  ]
});

C.push({
  id: "ma2-f5-vfg-linear", title: "Varianzfortpflanzung: lineare Funktionen",
  intro: "Das <b>Varianzfortpflanzungsgesetz</b> (VFG) sagt, wie genau eine berechnete Größe ist, wenn man die Genauigkeit der Messungen kennt. Es ist das wichtigste Werkzeug des Fachs. Hier zuerst der einfache Fall mit festen Faktoren.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 2.1", "Leistungscheck 03"],
  blocks: [
    { h3: "Das Gesetz" },
    { math: R`x = a_0+a_1L_1+a_2L_2+\dots \quad\Rightarrow\quad \sigma_x^2 = a_1^2\sigma_1^2+a_2^2\sigma_2^2+\dots` },
    { p: "Voraussetzung: Die Beobachtungen sind <b>unabhängig</b> voneinander (unkorreliert). Konstanten wie $a_0$ haben keinen Fehler und fallen weg." },
    { callout: "merke", title: "Auch bei einer Differenz wird addiert", body: R`Die Faktoren werden quadriert, das Minus verschwindet. Für $x = L_1-L_2$ gilt $\sigma_x^2 = \sigma_1^2+\sigma_2^2$. Durch Subtrahieren wird nichts genauer.` },
    { h3: "Standardfälle" },
    { table: { head: ["Größe", "Funktion", "Standardabweichung"], rows: [
      ["Summe oder Differenz", R`$x = L_1\pm L_2$`, R`$\sqrt{\sigma_1^2+\sigma_2^2}$`],
      ["Summe von n gleichgenauen Messungen", R`$x = \sum L_i$`, R`$\sigma\sqrt n$`],
      ["Mittelwert", R`$x = \frac1n\sum L_i$`, R`$\frac{\sigma}{\sqrt n}$`],
      ["Vielfaches", R`$x = a\,L$`, R`$|a|\,\sigma$`],
      ["Winkel aus Richtungen", "$w = r_2-r_1$", R`$\sqrt2\,\sigma_r$`],
      ["Nivellement der Länge L in km", R`$H = \sum\Delta h$`, R`$\sigma_{1\text{km}}\sqrt L$`]
    ]}},
    { steps: { title: "Umfang eines Rechtecks", task: R`$U = 2a+2b$ mit $\sigma_a = 3$ cm und $\sigma_b = 2$ cm.`, steps: [
      { t: "Faktoren", b: "$a_1 = 2$, $a_2 = 2$" },
      { t: "Einsetzen", b: R`$\sigma_U^2 = 2^2\cdot3^2+2^2\cdot2^2 = 36+16 = 52\,\text{cm}^2$` },
      { t: "Wurzel", b: R`$\sigma_U = 7{,}2\,\text{cm}$` }
    ]}},
    { callout: "trap", title: "Einmal messen und verdoppeln ist nicht zweimal messen", body: R`$x = 2L$ hat $\sigma_x = 2\sigma$. Zwei getrennt gemessene Strecken $x = L_1+L_2$ haben $\sigma_x = \sqrt2\,\sigma$. Im ersten Fall geht derselbe Fehler doppelt ein.` },
    { steps: { title: "Nivellementsstrecke", task: R`$\sigma_{1\text{km}} = 1{,}0$ mm, Weg 2,5 km.`, steps: [
      { t: "Einsetzen", b: R`$\sigma_H = 1{,}0\cdot\sqrt{2{,}5} = 1{,}6\,\text{mm}$` }
    ]}},
    { quiz: [
      { type: "gap", q: "Zwei unabhängige Strecken mit 3 mm und 4 mm Standardabweichung werden addiert. Wie genau ist die Summe?", answer: 5, unit: "mm", explain: R`$\sqrt{9+16} = 5$` },
      { type: "gap", q: "Dieselben Strecken werden voneinander abgezogen. Wie genau ist die Differenz?", answer: 5, unit: "mm", explain: "Das Vorzeichen spielt keine Rolle, weil quadriert wird." },
      { type: "gap", q: R`Nivellement über 4 km mit $\sigma_{1\text{km}} = 0{,}8$ mm. Wie genau ist der Höhenunterschied?`, answer: 1.6, unit: "mm", explain: R`$0{,}8\cdot\sqrt4 = 1{,}6$` },
      { type: "gap", q: "Eine Strecke wird in 9 Bandlagen gemessen, jede auf 2 mm genau. Wie genau ist die Gesamtstrecke?", answer: 6, unit: "mm", explain: R`$2\cdot\sqrt9 = 6$` },
      { type: "mc", q: "Richtig oder falsch? Sind zwei Beobachtungen voneinander unabhängig, so ist deren Kovarianz gleich Null.", options: ["richtig", "falsch"], answer: 0, explain: "Genau deshalb fallen die gemischten Glieder im VFG weg." },
      { type: "gap", q: R`$x = 3L$ mit $\sigma_L = 2$ mm. Wie groß ist $\sigma_x$?`, answer: 6, unit: "mm", explain: R`$|3|\cdot2 = 6$` }
    ]}
  ]
});

C.push({
  id: "ma2-f6-vfg-nichtlinear", title: "Varianzfortpflanzung: nichtlineare Funktionen",
  intro: "<b>Aufgabe 3 jeder Altklausur, rund die Hälfte der Punkte.</b> Immer gleich aufgebaut: Funktion aufstellen, partiell ableiten, Zahlen einsetzen, Beiträge quadrieren und addieren. Hier die Technik an den Übungen, die drei Klausuraufgaben folgen in Kapitel 10.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 2.2", "Übungen 03, 04, 05 und 07"],
  blocks: [
    { h3: "Das Gesetz" },
    { math: R`x = f(L_1,L_2,\dots) \qquad \sigma_x^2 = \left(\frac{\partial f}{\partial L_1}\right)^2\sigma_1^2+\left(\frac{\partial f}{\partial L_2}\right)^2\sigma_2^2+\dots` },
    { p: "Die partielle Ableitung sagt, wie stark das Ergebnis reagiert, wenn sich nur diese eine Messung ändert. Alle anderen Größen behandelst du beim Ableiten wie Konstanten." },
    { recipe: { title: "Kochrezept für Aufgabe 3", steps: ["Funktion hinschreiben und Messgrößen markieren", "Nach jeder Messgröße partiell ableiten", "Zahlenwerte einsetzen, Winkel im Modus <b>gon</b>", R`Winkelgenauigkeiten in <b>Bogenmaß</b> umrechnen: $\cdot\frac{\pi}{200}$`, "Beiträge Ableitung mal σ einzeln ausrechnen, in einer Einheit", "Quadrieren, addieren, Wurzel, sinnvoll runden"] } },
    { callout: "trap", title: "Winkelgenauigkeit nicht in Bogenmaß umgerechnet", body: R`Die Regel „Ableitung von sin ist cos“ gilt nur im Bogenmaß. Deshalb: $\sigma_{\text{rad}} = \sigma_{\text{gon}}\cdot\frac{\pi}{200}$. Beispiel: $2\,\text{mgon} = 0{,}002\cdot\frac{\pi}{200} = 3{,}1416\cdot10^{-5}$. Die Winkel in sin und cos selbst bleiben in gon.` },
    { h3: "Einstieg: Pythagoras" },
    { math: R`s = \sqrt{a^2+b^2} \qquad \frac{\partial s}{\partial a} = \frac as \qquad \frac{\partial s}{\partial b} = \frac bs` },
    { steps: { title: "Übung 03: Pythagorasprobe", task: R`$a = 10{,}00$ m, $b = 5{,}00$ m, $\sigma_a = \sigma_b = 2$ cm.`, steps: [
      { t: "Strecke", b: R`$s = \sqrt{125} = 11{,}180\,\text{m}$` },
      { t: "Ableitungen", b: R`$\frac as = 0{,}894$ und $\frac bs = 0{,}447$. Ein Fehler von 1 dm in a ändert s um etwa 8,9 cm, in b nur um 4,5 cm.` },
      { t: "VFG", b: R`$\sigma_s = 2\cdot\sqrt{0{,}894^2+0{,}447^2} = 2{,}0\,\text{cm}$` },
      { t: "Gleich lange Katheten", b: R`Für $a = b$ ist die Ableitung $\frac1{\sqrt2} = 0{,}707$: Rund 71 % der Abweichung kommen in s an.` },
      { t: "Mindestens 50 %", b: R`$\frac bs\ge0{,}5$ bedeutet $s\le2b$, also $\frac ab\le\sqrt3 = 1{,}73$.` }
    ]}},
    { callout: "merke", title: "Was die Probe wert ist", body: "Je kleiner eine Kathete im Verhältnis zur anderen ist, desto weniger merkt die Strebe von einem Fehler darin. Die Pythagorasprobe deckt grobe Fehler nur bei ausgewogenen Dreiecken gut auf." },
    { h3: "Mit Winkel: trigonometrische Höhe" },
    { steps: { title: "Übung 04", task: R`$\Delta h = S\cos z+i-t$ mit $S = 150{,}164\,\text{m}\pm1\,\text{cm}$, $z = 87{,}3214\,\text{gon}\pm3\,\text{mgon}$, $i = 1{,}54\,\text{m}\pm1\,\text{cm}$, $t = 1{,}83\,\text{m}\pm1\,\text{cm}$`, steps: [
      { t: "Wert", b: R`$\Delta h = 29{,}419\,\text{m}$` },
      { t: "Ableitungen", b: R`$\frac{\partial\Delta h}{\partial S} = \cos z = 0{,}1978$, $\ \frac{\partial\Delta h}{\partial z} = -S\sin z = -147{,}196\,\text{m}$, $\ \frac{\partial\Delta h}{\partial i} = 1$, $\ \frac{\partial\Delta h}{\partial t} = -1$` },
      { t: "Winkel ins Bogenmaß", b: R`$\sigma_z = 0{,}003\cdot\frac{\pi}{200} = 4{,}7124\cdot10^{-5}$` },
      { t: "Beiträge in mm", b: "Strecke $1{,}98$, Zenitwinkel $6{,}94$, Kippachshöhe $10$, Zielhöhe $10$" },
      { t: "Summe der Quadrate", b: R`$3{,}9+48{,}1+100+100 = 252{,}0\,\text{mm}^2$` },
      { t: "Ergebnis", b: R`$\sigma_{\Delta h} = 15{,}9\,\text{mm}$` }
    ]}},
    { p: "Die Tabelle der Beiträge zeigt sofort, wo sich Mühe lohnt: Geräte- und Reflektorhöhe dominieren, eine genauere Streckenmessung würde fast nichts bringen." },
    { h3: "Sinussatz" },
    { steps: { title: "Übung 05", task: R`$e = S\,\frac{\sin\beta}{\sin(\alpha+\beta)}$ mit $S = 80{,}341$ m, $\alpha = 30{,}4251$ gon, $\beta = 62{,}4477$ gon, $\sigma_S = 5$ mm, Richtungsgenauigkeit $\sigma_r = 3$ mgon.`, steps: [
      { t: "Winkelgenauigkeit", b: R`Winkel aus zwei Richtungen: $\sigma_w = \sqrt2\cdot3 = 4{,}24$ mgon $= 6{,}664\cdot10^{-5}$` },
      { t: "Wert", b: R`$e = 67{,}185\,\text{m}$` },
      { t: "Ableitung nach S", b: R`$\frac{\partial e}{\partial S} = \frac{\sin\beta}{\sin(\alpha+\beta)} = 0{,}8362$` },
      { t: "Ableitung nach α", b: R`$\frac{\partial e}{\partial\alpha} = -S\,\frac{\sin\beta\cos(\alpha+\beta)}{\sin^2(\alpha+\beta)} = -7{,}553\,\text{m}$` },
      { t: "Ableitung nach β (Quotientenregel)", b: R`$\frac{\partial e}{\partial\beta} = S\,\frac{\sin\alpha}{\sin^2(\alpha+\beta)} = 37{,}418\,\text{m}$` },
      { t: "Beiträge", b: R`$4{,}18$, $-0{,}50$ und $2{,}49$ mm, zusammen $\sigma_e = 4{,}9\,\text{mm}$` }
    ]}},
    { callout: "info", title: "Vereinfachung in der Quotientenregel", body: R`Im Zähler entsteht $\cos\beta\sin(\alpha+\beta)-\sin\beta\cos(\alpha+\beta)$. Das ist nach dem Additionstheorem $\sin((\alpha+\beta)-\beta) = \sin\alpha$. Wer es nicht sieht, setzt einfach die lange Form ein.` },
    { h3: "Numerisch ableiten" },
    { p: "Zweiter Weg, wenn die Ableitung kompliziert wird, und perfekte Kontrolle: Messgröße ein kleines Stück ändern und schauen, wie sich das Ergebnis ändert." },
    { math: R`\frac{\partial f}{\partial L}\approx\frac{f(L+\Delta L)-f(L)}{\Delta L}` },
    { steps: { title: "Kontrolle zu Übung 05", task: R`$\Delta\beta = 0{,}01$ gon, alles andere bleibt gleich.`, steps: [
      { t: "Neu rechnen", b: R`$e(\beta+0{,}01) = 67{,}1909\,\text{m}$, Änderung $+0{,}00588\,\text{m}$` },
      { t: "Durch die Änderung teilen", b: R`$\frac{0{,}00588}{0{,}01} = 0{,}588\,\text{m/gon}$` },
      { t: "Beitrag direkt in gon", b: R`$0{,}588\cdot0{,}00424 = 2{,}49\,\text{mm}$ ✓` }
    ]}},
    { callout: "merke", title: "Vorteil in der Klausur", body: "Beim numerischen Weg brauchst du kein Bogenmaß: Ableitung in m/gon mal Genauigkeit in gon. Wichtig ist, genug Nachkommastellen mitzunehmen." },
    { h3: "Dreiecksfläche" },
    { steps: { title: "Übung 07", task: R`$F = \frac{c^2\sin\alpha\sin\beta}{2\sin(\alpha+\beta)}$ mit $c = 90{,}53\,\text{m}\pm1\,\text{cm}$, $\alpha = 85{,}231$ gon, $\beta = 72{,}164$ gon, je $\pm5$ mgon.`, steps: [
      { t: "Fläche", b: R`$F = 5823{,}56\,\text{m}^2$` },
      { t: "Ableitung nach c", b: R`$\frac{2F}{c} = 128{,}65\,\text{m}$` },
      { t: "Ableitung nach α und β", b: R`$\frac{c^2\sin^2\beta}{2\sin^2(\alpha+\beta)} = 8737{,}9\,\text{m}^2$ und $\frac{c^2\sin^2\alpha}{2\sin^2(\alpha+\beta)} = 10084{,}2\,\text{m}^2$` },
      { t: "Beiträge", b: R`$1{,}29$, $0{,}69$ und $0{,}79\,\text{m}^2$ mit $\sigma_\alpha = 7{,}854\cdot10^{-5}$` },
      { t: "Ergebnis", b: R`$\sigma_F = 1{,}7\,\text{m}^2$` }
    ]}},
    { quiz: [
      { type: "gap", q: R`$z = \sqrt{x^2+y^2}$, $x = 30$, $y = 40$. Wie groß ist $\partial z/\partial x$?`, answer: 0.6, explain: "$x/z = 30/50 = 0{,}6$" },
      { type: "gap", q: "Rechne 4 mgon ins Bogenmaß um. Angabe in 10⁻⁵ rad.", answer: 6.283, unit: "· 10⁻⁵", explain: R`$0{,}004\cdot\pi/200 = 6{,}283\cdot10^{-5}$` },
      { type: "mc", q: R`$y = s\sin t$. Wie lautet $\partial y/\partial t$?`, options: [R`$s\cos t$`, R`$\sin t$`, R`$-s\cos t$`, R`$\cos t$`], answer: 0, explain: "s ist beim Ableiten nach t eine Konstante und bleibt stehen." },
      { type: "gap", q: R`Fläche $A = a\cdot b$ mit $a = 40$ m, $b = 30$ m, $\sigma_a = \sigma_b = 2$ cm. Wie groß ist $\sigma_A$?`, answer: 1, unit: "m²", explain: R`$\sqrt{(30\cdot0{,}02)^2+(40\cdot0{,}02)^2} = \sqrt{0{,}36+0{,}64} = 1$` },
      { type: "order", q: "Bring das Vorgehen beim nichtlinearen VFG in die richtige Reihenfolge.", steps: ["Funktion aufstellen", "Partielle Ableitungen bilden", "Zahlenwerte einsetzen", "Mit den Standardabweichungen multiplizieren", "Beiträge quadrieren und addieren", "Wurzel ziehen"], explain: "Vor dem Multiplizieren die Winkelgenauigkeit in Bogenmaß umrechnen." },
      { type: "mc", q: "Der Beitrag einer Messung ist viel kleiner als die anderen. Was folgt?", options: ["Diese Messung genauer zu machen, bringt kaum etwas", "Die Messung war fehlerhaft", "Das VFG gilt nicht", "Man darf nicht quadrieren"], answer: 0, explain: "Durch das Quadrieren wird der Abstand sogar noch größer." }
    ]}
  ]
});

C.push({
  id: "ma2-f7-vfg-matrizen", title: "Varianzfortpflanzung in Matrizenform",
  intro: "Dasselbe Gesetz, nur für mehrere Ergebnisse gleichzeitig. Der Gewinn: Man erhält auch die <b>Kovarianzen</b> zwischen den Ergebnissen, und die braucht man für die Fehlerellipse. Die Begriffe zur Varianz-Kovarianz-Matrix sind Ankreuzfragen.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 3.3", "Übungen 08 und 10", "Leistungscheck 05", "Klausuren 2022 und 2024, Aufgabe 1"],
  blocks: [
    { h3: "Varianz-Kovarianz-Matrix der Beobachtungen" },
    { math: R`\Sigma_{LL} = \begin{bmatrix}\sigma_1^2&\sigma_{12}\\\sigma_{12}&\sigma_2^2\end{bmatrix}` },
    { table: { head: ["Beobachtungen sind", "dann ist die Matrix"], rows: [
      ["unabhängig", "eine <b>Diagonalmatrix</b> mit den Varianzen"],
      ["unabhängig und gleichgenau", R`$\sigma^2\cdot E$, also ein Vielfaches der Einheitsmatrix`],
      [R`unabhängig, gleichgenau und $\sigma = 1$`, "die Einheitsmatrix"],
      ["korreliert", "auch außerhalb der Diagonale besetzt, aber immer symmetrisch"]
    ]}},
    { callout: "trap", title: "Diagonalmatrix ist nicht Einheitsmatrix", body: "„Unabhängig, also Einheitsmatrix“ (2022) und „gleichgenau, also Einheitsmatrix“ (2024) sind beide falsch." },
    { h3: "Das Gesetz" },
    { math: R`\Sigma_{XX} = F\cdot\Sigma_{LL}\cdot F^T` },
    { p: R`In $F$ stehen die partiellen Ableitungen: <b>eine Zeile je Ergebnis, eine Spalte je Beobachtung</b>. Auf der Diagonale von $\Sigma_{XX}$ stehen die Varianzen der Ergebnisse, daneben ihre Kovarianzen.` },
    { steps: { title: "Rechteck: Fläche und Umfang gleichzeitig", task: R`$a = 100$ m, $b = 30$ m, $\sigma_a = 5$ cm, $\sigma_b = 2$ cm. $A = a\,b$, $U = 2a+2b$.`, steps: [
      { t: "F aufstellen", b: R`$F = \begin{bmatrix}b&a\\2&2\end{bmatrix} = \begin{bmatrix}30&100\\2&2\end{bmatrix}$` },
      { t: "Beobachtungen", b: R`$\Sigma_{LL} = \begin{bmatrix}0{,}0025&0\\0&0{,}0004\end{bmatrix}$` },
      { t: "Multiplizieren", b: R`$\Sigma_{XX} = \begin{bmatrix}6{,}25&0{,}23\\0{,}23&0{,}0116\end{bmatrix}$` },
      { t: "Ablesen", b: R`$\sigma_A = \sqrt{6{,}25} = 2{,}5\,\text{m}^2$ und $\sigma_U = \sqrt{0{,}0116} = 0{,}11\,\text{m}$` },
      { t: "Kovarianz", b: "0,23 ist ungleich 0: Fläche und Umfang sind korreliert, weil beide aus denselben Messungen stammen." }
    ]}},
    { h3: "Korrelation" },
    { math: R`\rho_{ab} = \frac{\sigma_{ab}}{\sigma_a\,\sigma_b} \qquad -1\le\rho\le1` },
    { steps: { title: "Übung 10: Mittel und Differenz", task: R`$x = \frac12(a+b)$, $y = a-b$, $\sigma_a = \sigma_b = 1$, Korrelation $\rho$.`, steps: [
      { t: "F und Σ", b: R`$F = \begin{bmatrix}0{,}5&0{,}5\\1&-1\end{bmatrix}$, $\ \Sigma = \begin{bmatrix}1&\rho\\\rho&1\end{bmatrix}$` },
      { t: "Mittelwert", b: R`$\sigma_x^2 = \frac{1+\rho}{2}$` },
      { t: "Differenz", b: R`$\sigma_y^2 = 2\,(1-\rho)$` },
      { t: "Deutung", b: R`$\rho = 0$: $0{,}71$ und $1{,}41$, die bekannten Werte. $\rho = 1$: $1$ und $0$. Bei voller Korrelation bringt Mitteln nichts mehr, dafür fällt der gemeinsame Fehler in der Differenz heraus.` }
    ]}},
    { p: "Daher misst man systematisch belastete Größen gern als Differenz, zum Beispiel beim Nivellieren mit gleichen Zielweiten." },
    { h3: "Zwei Koordinaten aus drei Messungen" },
    { steps: { title: "Übung 08: Vorwärtseinschneiden", task: R`B ist Ursprung, A liegt auf der x-Achse. $b = 500{,}431\,\text{m}\pm1\,\text{cm}$, $\alpha = 30{,}4879$ gon bei A, $\beta = 50{,}4756$ gon bei B, $\sigma_r = 2$ mgon.`, steps: [
      { t: "Funktionen", b: R`$x = \frac{b\sin\alpha\cos\beta}{\sin(\alpha+\beta)} = 169{,}352\,\text{m}$, $\ y = \frac{b\sin\alpha\sin\beta}{\sin(\alpha+\beta)} = 171{,}902\,\text{m}$` },
      { t: "Winkelgenauigkeit", b: R`$\sigma_w = \sqrt2\cdot2 = 2{,}83$ mgon $= 4{,}443\cdot10^{-5}$` },
      { t: "F (Spalten b, α, β)", b: R`$F = \begin{bmatrix}0{,}3384&273{,}96&-224{,}11\\0{,}3435&278{,}09&116{,}36\end{bmatrix}$` },
      { t: "Ergebnis", b: R`$\sigma_x = 1{,}6\,\text{cm}$, $\ \sigma_y = 1{,}4\,\text{cm}$` },
      { t: "Zusatzfrage: höchstens 5 cm", b: R`Maßgebend ist x: $\sigma_w\le\sqrt{\frac{0{,}05^2-0{,}00338^2}{273{,}96^2+224{,}11^2}}$, also höchstens $8{,}97$ mgon.` }
    ]}},
    { quiz: [
      { type: "mc", q: "Alle Beobachtungen sind voneinander unabhängig. Wie sieht ihre Varianz-Kovarianz-Matrix aus?", options: ["Diagonalmatrix", "Einheitsmatrix", "Nullmatrix", "voll besetzt"], answer: 0, explain: "Alle Kovarianzen sind 0, auf der Diagonale stehen die Varianzen." },
      { type: "mc", q: "Richtig oder falsch? Sind alle Beobachtungen gleichgenau, ergibt sich als Varianz-Kovarianz-Matrix eine Einheitsmatrix.", options: ["richtig", "falsch"], answer: 1, explain: R`Auf der Diagonale steht $\sigma^2$, nicht 1. Außerdem folgt aus „gleichgenau“ noch keine Unabhängigkeit.` },
      { type: "mc", q: "4 Beobachtungen, 2 Unbekannte. Welche Dimension hat F?", options: ["2 Zeilen, 4 Spalten", "4 Zeilen, 2 Spalten", "4 Zeilen, 4 Spalten", "2 Zeilen, 2 Spalten"], answer: 0, explain: "Eine Zeile je Ergebnis, eine Spalte je Beobachtung." },
      { type: "gap", q: R`$\sigma_{ab} = 6$, $\sigma_a = 3$, $\sigma_b = 4$. Korrelationskoeffizient?`, answer: 0.5, explain: R`$6/(3\cdot4) = 0{,}5$` },
      { type: "gap", q: R`In $\Sigma_{XX}$ steht für x der Wert 49 mm². Wie groß ist $\sigma_x$?`, answer: 7, unit: "mm", explain: "Auf der Diagonale stehen Varianzen, also noch die Wurzel ziehen." }
    ]}
  ]
});

C.push({
  id: "ma2-f8-doppelmessungen", title: "Doppelmessungen und Doppelnivellement",
  intro: "Aufgabe 2 aus dem Jahr 2023. Aus den Differenzen von Hin- und Rückmessung bekommt man die Genauigkeit, ohne den wahren Wert zu kennen. Der teuerste Fehler ist die Verwechslung von <b>Einfach-</b> und <b>Doppelmessung</b>.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 4", "Übung 09", "Klausur 2023, Aufgabe 2"],
  blocks: [
    { h3: "Gleichgenaue Paare" },
    { math: R`d_i = L_i''-L_i' \qquad s_L = \sqrt{\frac{\sum d^2}{2n}} \qquad s_{\hat L} = \frac{s_L}{\sqrt2} = \frac12\sqrt{\frac{\sum d^2}{n}}` },
    { p: "$n$ ist die Anzahl der <b>Paare</b>. Die 2 im Nenner kommt daher, dass eine Differenz zwei Messfehler enthält." },
    { h3: "Verschiedene Gewichte" },
    { math: R`s_0 = \sqrt{\frac{\sum p_id_i^2}{2n}} \qquad\qquad s_{\hat L_i} = \frac{s_0}{\sqrt{2\,p_i}}` },
    { table: { head: ["Messung", R`$\sigma_i$`, "Gewicht", "$s_0$ gilt für"], rows: [
      ["Nivellement", R`$\sigma_{1\text{km}}\sqrt L$`, R`$p = \frac1{L\,[\text{km}]}$`, "1 km, einfach gemessen"],
      ["Strecke mit ppm-Anteil", R`$B\cdot S$`, R`$p = \frac{1}{S^2}$`, "eine Strecke der gewählten Einheitslänge, einfach gemessen"]
    ]}},
    { callout: "trap", title: "Einfach oder doppelt?", body: R`$s_0$ gilt für den einfachen Weg. Fragt die Aufgabe nach dem mittleren Kilometerfehler des <b>Doppelnivellements</b>, musst du noch durch $\sqrt2$ teilen. Genau das war 2023 verlangt.` },
    { h3: "Klausur 2023, Aufgabe 2" },
    { table: { head: ["Strecke", "L in km", "d in mm", "$p = 1/L$", R`$p\,d^2$`], rows: [
      ["HP1 bis HP2", "1,7", "1,3", "0,588", "0,994"],
      ["HP2 bis HP3", "3,5", "−2,9", "0,286", "2,403"],
      ["HP3 bis HP4", "0,8", "1,2", "1,250", "1,800"],
      ["HP4 bis HP5", "2,3", "1,8", "0,435", "1,409"],
      ["HP5 bis HP6", "3,0", "−2,0", "0,333", "1,333"],
      ["HP6 bis HP7", "0,6", "0,3", "1,667", "0,150"],
      ["Summe", "", "", "", "8,089"]
    ]}},
    { steps: { title: "Mittlerer Kilometerfehler", task: "Sechs Strecken, gesucht ist die Standardabweichung für 1 km Doppelnivellement in mm mit zwei Nachkommastellen.", steps: [
      { t: "Gewichte", b: R`$p_i = \frac1{L_i}$, siehe Tabelle` },
      { t: "Quadratsumme", b: R`$\sum p\,d^2 = 8{,}089$` },
      { t: "Einfaches Nivellement", b: R`$s_0 = \sqrt{\frac{8{,}089}{2\cdot6}} = 0{,}82\,\text{mm}$` },
      { t: "Doppelnivellement", b: R`$s_{1\text{km}} = \frac{0{,}821}{\sqrt2} = 0{,}58\,\text{mm}$` }
    ]}},
    { h3: "Streckenmessung mit ppm-Anteil" },
    { steps: { title: "Übung 09: Polygonseiten", task: R`Fünf Seiten, hin und zurück gemessen, $\sigma_i = B\cdot S_i$. Differenzen: −13, +9, −12, −4, +10 mm bei rund 513, 215, 721, 430 und 339 m.`, steps: [
      { t: "Gewichte", b: R`Einheitslänge 100 m: $p_i = \left(\frac{100}{S_i}\right)^2 = 0{,}038;\ 0{,}215;\ 0{,}019;\ 0{,}054;\ 0{,}087$` },
      { t: "Gewichtseinheit", b: R`$\sum pd^2 = 36{,}18$, $s_0 = \sqrt{\frac{36{,}18}{10}} = 1{,}90\,\text{mm}$ je 100 m, das sind 19 ppm` },
      { t: "Mittel der Seite 2-3", b: R`$\frac{1{,}90\cdot2{,}155}{\sqrt2} = 2{,}9\,\text{mm}$` },
      { t: "500 m, einmal gemessen", b: R`$1{,}90\cdot5 = 9{,}5\,\text{mm}$` }
    ]}},
    { callout: "info", title: "Vergleich mit der Herstellerangabe", body: "Angegeben waren 10 ppm, die Doppelmessungen ergeben rund 19 ppm. Das Gerät misst in der Praxis also etwa halb so genau wie angegeben. Solche Sätze zur Deutung sind schnell geschrieben." },
    { callout: "merke", title: "Was Doppelmessungen nicht zeigen", body: "Systematische Fehler, die hin und zurück gleich wirken, fallen in der Differenz heraus und bleiben unentdeckt." },
    { quiz: [
      { type: "gap", q: R`Vier Paare, $\sum d^2 = 32\,\text{mm}^2$. Standardabweichung der Einzelmessung?`, answer: 2, unit: "mm", explain: R`$\sqrt{32/8} = 2$` },
      { type: "gap", q: "Wie genau ist dann das Mittel eines Paares?", answer: 1.41, unit: "mm", explain: R`$2/\sqrt2 = 1{,}41$`, tol: 0.02 },
      { type: "gap", q: "Welches Gewicht hat eine 2,5 km lange Nivellementsstrecke, wenn 1 km das Gewicht 1 hat?", answer: 0.4, explain: "$p = 1/L = 0{,}4$" },
      { type: "gap", q: R`Fünf Nivellementsstrecken, $\sum pd^2 = 14{,}4\,\text{mm}^2$. Kilometerfehler für das Doppelnivellement?`, answer: 0.85, unit: "mm", explain: R`$s_0 = \sqrt{14{,}4/10} = 1{,}2$, geteilt durch $\sqrt2$: $0{,}85$`, tol: 0.01 },
      { type: "mc", q: R`Was bedeutet n in $\sqrt{\sum d^2/(2n)}$?`, options: ["Anzahl der Paare", "Anzahl aller Einzelmessungen", "Anzahl der Paare minus 1", "Länge in km"], answer: 0, explain: "Die 2 im Nenner berücksichtigt bereits, dass jedes Paar aus zwei Messungen besteht." }
    ]}
  ]
});

C.push({
  id: "ma2-f9-fehlerellipsen", title: "Kofaktormatrix, Punktfehler und Fehlerellipse",
  intro: "Aufgabe 2 aus dem Jahr 2022, 12 Punkte. Die Rechnung passt auf eine halbe Seite. Punkte kosten nur zwei Stellen: die richtigen <b>Elemente aus der Matrix</b> zu nehmen und den <b>Quadranten</b> beim Winkel zu beachten.",
  sources: ["Skript Fehlerlehre und Statistik (V 4.13), Kap. 5", "Übung 11", "Klausur 2022, Aufgabe 2"],
  blocks: [
    { h3: "Kofaktormatrix" },
    { math: R`\Sigma_{XX} = \sigma_0^2\cdot Q_{XX} \qquad \sigma_x = \sigma_0\sqrt{q_{xx}} \qquad \sigma_y = \sigma_0\sqrt{q_{yy}}` },
    { p: R`$Q$ beschreibt die Geometrie des Netzes, $\sigma_0$ die Messgenauigkeit. Punktfehler nach Helmert:` },
    { math: R`\sigma_P = \sqrt{\sigma_x^2+\sigma_y^2} = \sigma_0\sqrt{q_{xx}+q_{yy}}` },
    { h3: "Fehlerellipse nach Helmert" },
    { math: R`w = \sqrt{(q_{xx}-q_{yy})^2+4\,q_{xy}^2}` },
    { math: R`A = \sigma_0\sqrt{\tfrac12(q_{xx}+q_{yy}+w)} \qquad B = \sigma_0\sqrt{\tfrac12(q_{xx}+q_{yy}-w)}` },
    { math: R`\tan2\theta = \frac{Z}{N} = \frac{2\,q_{xy}}{q_{xx}-q_{yy}}` },
    { p: R`$\theta$ ist der Richtungswinkel der <b>großen</b> Halbachse, gezählt von der x-Achse im Uhrzeigersinn.` },
    { table: { head: ["Quadrant für 2θ", "Z", "N", R`$2\theta$`], rows: [
      ["I", "+", "+", "$t_R$"],
      ["II", "+", "−", "$t_R+200$ gon"],
      ["III", "−", "−", "$t_R+200$ gon"],
      ["IV", "−", "+", "$t_R+400$ gon"]
    ]}},
    { p: R`$t_R$ ist der Wert, den der Taschenrechner für $\arctan(Z/N)$ liefert. Erst den Quadranten für $2\theta$ klären, <b>danach halbieren</b>.` },
    { steps: { title: "Klausur 2022, Aufgabe 2: Punkt 330", task: R`$X^T = [y_{310}\ y_{320}\ y_{330}\ x_{310}\ x_{320}\ x_{330}]$, $\sigma_0 = 2{,}0$ mm. Gesucht: A, B (auf 0,1 mm) und θ.`, steps: [
      { t: "Elemente suchen", b: R`$y_{330}$ steht an Stelle 3, $x_{330}$ an Stelle 6. Also $q_{yy} = Q_{3,3} = 22{,}2405$, $\ q_{xx} = Q_{6,6} = 101{,}3672$, $\ q_{xy} = Q_{3,6} = -13{,}5540$` },
      { t: "Hilfsgröße", b: R`$w = \sqrt{79{,}1267^2+4\cdot13{,}5540^2} = 83{,}6414$` },
      { t: "Halbachsen", b: R`$A = 2\sqrt{\frac{123{,}6077+83{,}6414}{2}} = 20{,}4\,\text{mm}$, $\ B = 2\sqrt{\frac{123{,}6077-83{,}6414}{2}} = 8{,}9\,\text{mm}$` },
      { t: "Winkel vorbereiten", b: "$Z = -27{,}108$, $N = +79{,}127$: vierter Quadrant. $t_R = -21{,}012$ gon" },
      { t: "Quadrant, dann halbieren", b: R`$2\theta = 400-21{,}012 = 378{,}988$ gon, also $\theta = 189{,}494$ gon` },
      { t: "Probe", b: R`$A^2+B^2 = \sigma_P^2$: $414{,}5+79{,}9 = 494{,}4 = 4\cdot123{,}608$ ✓` }
    ]}},
    { figure: "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Fehlerellipse von Punkt 330 im Koordinatensystem x nach oben und y nach rechts, große Halbachse A, kleine Halbachse B und Richtungswinkel Theta\" style=\"width:100%;max-width:420px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M210 285V18M205 27l5-10 5 10M60 150H372M363 145l10 5-10 5\" stroke-width=\"1.1\"/><g transform=\"rotate(-9.45 210 150)\"><ellipse cx=\"210\" cy=\"150\" rx=\"44.7\" ry=\"101.8\"/><path d=\"M210 150V251.8M210 150H254.7\" stroke-dasharray=\"5 4\"/></g><path d=\"M210 95A55 55 0 1 1 219 204.2\" stroke-width=\"1.2\"/><path d=\"M226.5 208.5L218.5 204.2L225.2 198\"/><text x=\"224\" y=\"26\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">x</text><text x=\"384\" y=\"155\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">y</text><text x=\"210\" y=\"300\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\"></text><text x=\"207\" y=\"215\" text-anchor=\"end\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"238\" y=\"138\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"278\" y=\"132\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">θ</text><text x=\"300\" y=\"245\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">θ = 189,5 gon</text></svg>", caption: "Fehlerellipse des Punktes 330, Halbachsen maßstäblich zueinander. Die große Halbachse liegt fast in x-Richtung, weil q für x viel größer ist als für y." },
    { callout: "trap", title: "y und x vertauscht", body: "Lies zuerst die Sortierung des Unbekanntenvektors. Hier stehen erst alle y, dann alle x. Vertauschst du $q_{xx}$ und $q_{yy}$, stimmen A und B trotzdem, aber θ ist falsch. Der Fehler fällt also nicht auf." },
    { callout: "info", title: "Kontrolle für θ", body: "Ist $q_{xx}>q_{yy}$, liegt die große Halbachse näher an der x-Achse, θ also nahe 0 oder 200 gon. Ist $q_{yy}>q_{xx}$, liegt θ näher an 100 gon." },
    { h3: "Zwei Punkte und die Strecke dazwischen" },
    { p: R`Übung 11: $x^T = [x_1\ x_2\ y_1\ y_2]$, $\sigma_0 = 1{,}66$ mm und` },
    { math: R`Q = \begin{bmatrix}16{,}3568&2{,}8181&1{,}9739&-1{,}4874\\2{,}8181&23{,}6478&-2{,}6830&3{,}0603\\1{,}9739&-2{,}6830&10{,}2152&3{,}6583\\-1{,}4874&3{,}0603&3{,}6583&9{,}0286\end{bmatrix}` },
    { table: { head: ["Punkt", "$q_{xx}$", "$q_{yy}$", "$q_{xy}$", "A", "B", "θ"], rows: [
      ["1", "16,3568", "10,2152", "1,9739", "6,8 mm", "5,2 mm", "18,18 gon"],
      ["2", "23,6478", "9,0286", "3,0603", "8,2 mm", "4,8 mm", "12,62 gon"]
    ]}},
    { steps: { title: "Genauigkeit der Strecke", task: "Punkt 1: $y = 236{,}870$, $x = 589{,}162$. Punkt 2: $y = 423{,}984$, $x = 688{,}459$.", steps: [
      { t: "Strecke", b: R`$S = \sqrt{99{,}297^2+187{,}114^2} = 211{,}829\,\text{m}$` },
      { t: "Ableitungen in der Reihenfolge des Vektors", b: R`$F = \left[-\frac{\Delta x}S\ \ \frac{\Delta x}S\ \ -\frac{\Delta y}S\ \ \frac{\Delta y}S\right] = [-0{,}4688\ \ 0{,}4688\ \ -0{,}8833\ \ 0{,}8833]$` },
      { t: "Kofaktor", b: R`$q_{SS} = F\,Q\,F^T = 24{,}48$` },
      { t: "Ergebnis", b: R`$\sigma_S = 1{,}66\cdot\sqrt{24{,}48} = 8{,}2\,\text{mm}$` }
    ]}},
    { callout: "merke", title: "Die ganze Matrix verwenden", body: "Für abgeleitete Größen zwischen zwei Punkten zählen auch die Kovarianzen <b>zwischen</b> den Punkten. Nur mit den Diagonalelementen zu rechnen, liefert ein falsches Ergebnis." },
    { quiz: [
      { type: "gap", q: R`$q_{xx} = 9$, $q_{yy} = 16$, $\sigma_0 = 2$ mm. Punktfehler nach Helmert?`, answer: 10, unit: "mm", explain: R`$2\sqrt{25} = 10$` },
      { type: "gap", q: R`$q_{xx} = 5$, $q_{yy} = 5$, $q_{xy} = 4$, $\sigma_0 = 1$ mm. Große Halbachse A?`, answer: 3, unit: "mm", explain: R`$w = 8$, $A = \sqrt{(10+8)/2} = 3$` },
      { type: "gap", q: "Und die kleine Halbachse B?", answer: 1, unit: "mm", explain: R`$B = \sqrt{(10-8)/2} = 1$` },
      { type: "gap", q: "$Z = +6$, $N = -6$. Wie groß ist θ?", answer: 75, unit: "gon", explain: R`Zweiter Quadrant: $t_R = -50$, $2\theta = 150$, $\theta = 75$ gon` },
      { type: "mc", q: "Richtig oder falsch? Die Fehlerellipse ist durch A und B vollständig beschrieben.", options: ["richtig", "falsch"], answer: 1, explain: "Es fehlt der Richtungswinkel θ der großen Halbachse." },
      { type: "mc", q: "Richtig oder falsch? Die wahre Punktlage liegt immer innerhalb der Fehlerellipse.", options: ["richtig", "falsch"], answer: 1, explain: "Sie liegt nur mit einer bestimmten Wahrscheinlichkeit darin." },
      { type: "mc", q: R`$X^T = [y_1\ y_2\ x_1\ x_2]$. Welches Element ist $q_{xy}$ für Punkt 2?`, options: ["Zeile 2, Spalte 4", "Zeile 1, Spalte 2", "Zeile 3, Spalte 4", "Zeile 2, Spalte 3"], answer: 0, explain: "y₂ steht an Stelle 2, x₂ an Stelle 4." }
    ]}
  ]
});

C.push({
  id: "ma2-f10-altklausuren", title: "Klausuraufgaben 2022 bis 2024",
  intro: "Alle Ankreuzfragen und die drei großen VFG-Aufgaben mit vollständigem Rechenweg. Es gibt keine offizielle Musterlösung, die Ergebnisse sind nachgerechnet und zusätzlich numerisch geprüft. <b>Rechne erst selbst</b>, dann decke auf.",
  sources: ["Klausuren Mathematik II, Teil Fehlerlehre und Statistik: 18.07.2022, 11.07.2023, 23.07.2024"],
  blocks: [
    { h3: "Aufbau der Prüfung" },
    { table: { head: ["", "2022", "2023", "2024"], rows: [
      ["Aufgabe 1", "14 P. Ankreuzen, Inverse 2×2", "14 P. Ankreuzen, Fehlerarten, Dimension", "14 P. Ankreuzen, Inverse 2×2"],
      ["Aufgabe 2", "12 P. Fehlerellipse", "11 P. Doppelnivellement", "12 P. Mittelwert, Anzahl Sätze"],
      ["Aufgabe 3", "24 P. VFG Winkel aus drei Seiten", "25 P. VFG Polygonzug", "24 P. VFG Strecke über einen See"]
    ]}},
    { p: "Der Teil bringt 50 Punkte und zählt 50 % der Modulprüfung. Erlaubt waren das <b>Skript Fehlerlehre und Statistik</b> und der Taschenrechner, zuletzt zusätzlich Übungen mit Lösungen und eine selbst geschriebene Zusammenfassung. Die letzte Klausur steht komplett gelöst in Kapitel 22. Markiere im Skript vorher die Formeln für VFG, Doppelmessung und Fehlerellipse." },
    { h3: "Aufgabe 3 (2024): Strecke über einen See" },
    { figure: "<svg viewBox=\"0 0 360 250\" role=\"img\" aria-label=\"Rechtwinkliges Hilfsdreieck mit den Katheten s1 und s2, dem rechten Winkel Gamma und der gesuchten Strecke s, die durch einen See führt\" style=\"width:100%;max-width:360px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M60 25V215H212z\"/><path d=\"M60 190a25 25 0 0 1 25 25\"/><ellipse cx=\"146\" cy=\"122\" rx=\"48\" ry=\"32\" stroke-dasharray=\"4 4\"/><g fill=\"currentColor\"><circle cx=\"60\" cy=\"25\" r=\"3\"/><circle cx=\"60\" cy=\"215\" r=\"3\"/><circle cx=\"212\" cy=\"215\" r=\"3\"/></g><text x=\"48\" y=\"125\" text-anchor=\"end\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">s₁</text><text x=\"136\" y=\"236\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">s₂</text><text x=\"116\" y=\"72\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">s</text><text x=\"72\" y=\"208\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">γ</text><text x=\"164\" y=\"120\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">See</text></svg>", caption: "Rechtwinkliges Hilfsdreieck: gemessen werden die beiden Katheten, der rechte Winkel wird mit dem Winkelprisma abgesteckt." },
    { steps: { title: "VFG mit rechtem Winkel", task: R`$s_1 = 65{,}56\,\text{m}\pm0{,}05\,\text{m}$, $s_2 = 52{,}17\,\text{m}\pm0{,}04\,\text{m}$, $\gamma = 100\,\text{gon}\pm0{,}05\,\text{gon}$. Gesucht: $\sigma_s$.`, steps: [
      { t: "Richtige Funktion", b: R`Der Winkel hat einen Fehler, also Kosinussatz und nicht Pythagoras: $s = \sqrt{s_1^2+s_2^2-2s_1s_2\cos\gamma}$` },
      { t: "Strecke", b: R`$\cos100\,\text{gon} = 0$, damit $s = 83{,}784\,\text{m}$` },
      { t: "Ableitung nach s₁", b: R`$\frac{s_1-s_2\cos\gamma}{s} = \frac{65{,}56}{83{,}784} = 0{,}7825$` },
      { t: "Ableitung nach s₂", b: R`$\frac{s_2-s_1\cos\gamma}{s} = 0{,}6227$` },
      { t: "Ableitung nach γ", b: R`$\frac{s_1s_2\sin\gamma}{s} = 40{,}822\,\text{m}$` },
      { t: "Beiträge", b: R`$0{,}7825\cdot50 = 39{,}1\,\text{mm}$, $\ 0{,}6227\cdot40 = 24{,}9\,\text{mm}$, $\ 40{,}822\cdot0{,}05\cdot\frac{\pi}{200} = 32{,}1\,\text{mm}$` },
      { t: "Ergebnis", b: R`$\sigma_s = \sqrt{39{,}1^2+24{,}9^2+32{,}1^2} = 56{,}4\,\text{mm} = 5{,}6\,\text{cm}$` }
    ]}},
    { callout: "trap", title: "Pythagoras abgeleitet", body: R`Wer mit $s = \sqrt{s_1^2+s_2^2}$ beginnt, verliert den ganzen Winkelanteil und erhält nur 4,6 cm. Der rechte Winkel vereinfacht erst das <b>Einsetzen</b>, nicht die Funktion.` },
    { h3: "Aufgabe 3 (2023): Polygonzug" },
    { figure: "<svg viewBox=\"0 0 440 230\" role=\"img\" aria-label=\"Polygonzug vom Punkt 1 über Punkt 2 nach Punkt 3 mit Fernziel F, Brechungswinkeln Beta 1 und Beta 2 und den Strecken s1 und s2\" style=\"width:100%;max-width:440px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M40 110L170 190\" stroke-dasharray=\"6 5\"/><path d=\"M170 190L235 85L385 45\"/><path d=\"M144.4 174.3A30 30 0 0 1 185.8 164.5\"/><path d=\"M221.8 106.3A25 25 0 1 1 259.2 78.6\"/><g fill=\"currentColor\"><circle cx=\"40\" cy=\"110\" r=\"3.5\"/><circle cx=\"170\" cy=\"190\" r=\"3.5\"/><circle cx=\"235\" cy=\"85\" r=\"3.5\"/><circle cx=\"385\" cy=\"45\" r=\"3.5\"/></g><text x=\"28\" y=\"100\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">F</text><text x=\"178\" y=\"212\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"250\" y=\"106\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"400\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"160\" y=\"152\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">β₁</text><text x=\"222\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">β₂</text><text x=\"216\" y=\"148\" text-anchor=\"start\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">s₁</text><text x=\"318\" y=\"82\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">s₂</text></svg>", caption: "Einseitig angeschlossener Polygonzug. Ein Fehler in β₁ verdreht den ganzen Zug, ein Fehler in β₂ nur die zweite Strecke." },
    { steps: { title: "VFG für eine Koordinatendifferenz", task: R`$\Delta x_{1,3} = s_1\cos(t_F+\beta_1-200)+s_2\cos(t_F+\beta_1+\beta_2)$ mit $t_F = 160{,}4971$ gon (fehlerfrei), $s_1 = 213{,}942$ m, $\beta_1 = 70{,}1262$ gon, $s_2 = 310{,}957$ m, $\beta_2 = 230{,}7168$ gon, $\sigma_s = 1$ cm, $\sigma_\beta = 2$ mgon.`, steps: [
      { t: "Richtungswinkel", b: R`$t_{12} = 30{,}6233$ gon, $\ t_{23} = 61{,}3401$ gon (volle 400 gon abgezogen)` },
      { t: "Ableitungen nach den Strecken", b: R`$\cos t_{12} = 0{,}8865$, $\ \cos t_{23} = 0{,}5706$` },
      { t: "Ableitung nach β₁ (steckt in beiden Gliedern)", b: R`$-s_1\sin t_{12}-s_2\sin t_{23} = -354{,}350\,\text{m}$` },
      { t: "Ableitung nach β₂", b: R`$-s_2\sin t_{23} = -255{,}361\,\text{m}$` },
      { t: "Winkel ins Bogenmaß", b: R`$\sigma_\beta = 0{,}002\cdot\frac{\pi}{200} = 3{,}1416\cdot10^{-5}$` },
      { t: "Beiträge in mm", b: R`$8{,}87;\ 5{,}71;\ -11{,}13;\ -8{,}02$` },
      { t: "Ergebnis", b: R`$\sigma = \sqrt{78{,}6+32{,}6+123{,}9+64{,}4} = 17{,}3\,\text{mm} = 1{,}7\,\text{cm}$` }
    ]}},
    { callout: "trap", title: "β₁ nur einmal abgeleitet", body: R`$\beta_1$ steht in <b>beiden</b> Kosinusgliedern. Vor dem Ableiten jede Messgröße in der Formel markieren und zählen.` },
    { h3: "Aufgabe 3 (2022): Winkel aus drei Seiten" },
    { steps: { title: "VFG für den Kosinussatz", task: R`$\gamma = \arccos u$ mit $u = \frac{a^2+b^2-c^2}{2ab}$, $a = 60{,}741$ m, $b = 40{,}598$ m, $c = 53{,}619$ m, je $\sigma = 3$ cm.`, steps: [
      { t: "Winkel", b: R`$u = 0{,}499332$, $\ \gamma = 66{,}716$ gon` },
      { t: "Äußere Ableitung", b: R`$\frac{d\gamma}{du} = -\frac1{\sqrt{1-u^2}} = -1{,}15419$` },
      { t: "Innere Ableitungen", b: R`$\frac{\partial u}{\partial a} = \frac1b-\frac{u}{a} = 0{,}016411$, $\ \frac{\partial u}{\partial b} = \frac1a-\frac ub = 0{,}004164$, $\ \frac{\partial u}{\partial c} = -\frac{c}{ab} = -0{,}021744$` },
      { t: "Kettenregel", b: R`$\frac{\partial\gamma}{\partial a} = -0{,}018941$, $\ \frac{\partial\gamma}{\partial b} = -0{,}004806$, $\ \frac{\partial\gamma}{\partial c} = 0{,}025096$ in rad/m` },
      { t: "Mal 0,03 m", b: R`Wurzel aus der Quadratsumme: $0{,}031807$. Damit $\sigma_\gamma = 0{,}03\cdot0{,}031807$ $= 9{,}542\cdot10^{-4}\,\text{rad}$` },
      { t: "In gon", b: R`$\sigma_\gamma = 9{,}542\cdot10^{-4}\cdot\frac{200}{\pi} = 0{,}061\,\text{gon} = 61\,\text{mgon}$` }
    ]}},
    { callout: "info", title: "Zwei schnelle Kontrollen", body: R`<b>1.</b> Ein Dreieck gleichmäßig zu vergrößern ändert keinen Winkel. Also muss $a\frac{\partial\gamma}{\partial a}+b\frac{\partial\gamma}{\partial b}+c\frac{\partial\gamma}{\partial c} = 0$ sein. Hier: $-1{,}150-0{,}195+1{,}346\approx0$ ✓ <b>2.</b> $c$ um 1 cm vergrößern und γ neu rechnen.` },
    { callout: "trap", title: "Diesmal in die andere Richtung umrechnen", body: R`Hier sind die Messungen Strecken und das <b>Ergebnis</b> ist ein Winkel. Das Ergebnis kommt in Bogenmaß heraus und muss mit $\frac{200}\pi$ in gon umgerechnet werden.` },
    { h3: "Ankreuzfragen aus drei Jahren" },
    { quiz: [
      { type: "mc", q: "Richtig oder falsch? (2022) Die Varianz ist der Mittelwert der quadrierten Messabweichungen (ε²).", options: ["richtig", "falsch"], answer: 0, explain: R`$\sigma^2 = E(\varepsilon^2)$` },
      { type: "mc", q: "Richtig oder falsch? (2022) Wenn weder systematische noch grobe Fehler vorhanden sind, sind Erwartungswert und wahrer Wert identisch.", options: ["richtig", "falsch"], answer: 0, explain: "Der Bias ist dann 0. Dieselbe Aussage kam 2024 wieder." },
      { type: "mc", q: R`Richtig oder falsch? (2022) Ist $\sigma_L$ bekannt, so kann der Erwartungswert nur innerhalb der Grenzen $L\pm\sigma_L$ liegen.`, options: ["richtig", "falsch"], answer: 1, explain: "Das trifft nur in 68,3 % der Fälle zu." },
      { type: "mc", q: "Richtig oder falsch? (2022) Sind alle Beobachtungen voneinander unabhängig, ergibt sich die Varianz-Kovarianz-Matrix immer als Einheitsmatrix.", options: ["richtig", "falsch"], answer: 1, explain: "Es ist eine Diagonalmatrix mit den Varianzen." },
      { type: "mc", q: "Richtig oder falsch? (2023) Bei der Addition von Matrizen kann die Reihenfolge vertauscht werden.", options: ["richtig", "falsch"], answer: 0, explain: "$A+B = B+A$. Bei der Multiplikation gilt das nicht." },
      { type: "mc", q: "Richtig oder falsch? (2023) Sind Erwartungswert und wahrer Wert einer Messgröße nicht identisch, liegt ein systematischer Fehler (Bias) vor.", options: ["richtig", "falsch"], answer: 0, explain: R`$\delta = \mu-\tilde L\ne0$` },
      { type: "mc", q: "Richtig oder falsch? (2023) Der Einfluss systematischer Fehler kann durch Wiederholungsmessungen signifikant reduziert werden.", options: ["richtig", "falsch"], answer: 1, explain: "Wiederholen hilft nur gegen zufällige Fehler." },
      { type: "mc", q: "Richtig oder falsch? (2024) Nur bei voneinander unabhängigen Beobachtungen ist die Varianz-Kovarianz-Matrix der Beobachtungen eine Diagonalmatrix.", options: ["richtig", "falsch"], answer: 0, explain: "Sobald eine Korrelation besteht, steht außerhalb der Diagonale ein Wert ungleich 0." },
      { type: "mc", q: "(2024) Welche Angabe fehlt, wenn nur A und B der Fehlerellipse bekannt sind?", options: ["Richtungswinkel θ der großen Halbachse", "der Maßstab der Zeichnung", "die Anzahl der Beobachtungen", "keine"], answer: 0, explain: "Erst θ legt die Lage der Ellipse fest." }
    ]}
  ]
});

C.push({
  id: "ma2-f11-training", title: "Klausurtraining Fehlerlehre",
  intro: "Eine komplette Probeklausur mit neuen Zahlen im Stil der letzten drei Jahre: 50 Punkte, <b>45 Minuten</b>. Leg Skript und Taschenrechner bereit, stell den Rechner auf gon und deck die Lösungen erst danach auf.",
  sources: ["Eigene Aufgaben nach dem Muster der Klausuren 2022 bis 2024"],
  blocks: [
    { h3: "Aufgabe 1: Fragen (14 Punkte)" },
    { steps: { title: "Matrix invertieren und prüfen", task: R`$M = \begin{bmatrix}4&6\\3&5\end{bmatrix}$`, steps: [
      { t: "Determinante", b: R`$4\cdot5-6\cdot3 = 2$` },
      { t: "Inverse", b: R`$M^{-1} = \frac12\begin{bmatrix}5&-6\\-3&4\end{bmatrix} = \begin{bmatrix}2{,}5&-3\\-1{,}5&2\end{bmatrix}$` },
      { t: "Probe", b: R`$\begin{bmatrix}10-9&-12+12\\7{,}5-7{,}5&-9+10\end{bmatrix} = E$ ✓` }
    ]}},
    { quiz: [
      { type: "mc", q: "Richtig oder falsch? Verdoppelt man die Anzahl der Messungen, halbiert sich die Standardabweichung des Mittels.", options: ["richtig", "falsch"], answer: 1, explain: R`Sie sinkt nur auf das $\frac1{\sqrt2}$-Fache. Für die Hälfte braucht man viermal so viele Messungen.` },
      { type: "mc", q: "Richtig oder falsch? Eine sehr präzise Messreihe kann trotzdem falsch sein.", options: ["richtig", "falsch"], answer: 0, explain: "Kleine Streuung schließt einen Bias nicht aus." },
      { type: "mc", q: "Richtig oder falsch? Die Varianz-Kovarianz-Matrix ist immer symmetrisch.", options: ["richtig", "falsch"], answer: 0, explain: R`$\sigma_{12} = \sigma_{21}$` },
      { type: "mc", q: "Richtig oder falsch? Eine Beobachtung mit doppelter Standardabweichung hat das halbe Gewicht.", options: ["richtig", "falsch"], answer: 1, explain: "Sie hat ein Viertel des Gewichts." },
      { type: "mc", q: "Richtig oder falsch? Jede quadratische Matrix hat eine Inverse.", options: ["richtig", "falsch"], answer: 1, explain: "Nur wenn die Determinante ungleich 0 ist." },
      { type: "mc", q: "Der Tachymeter wurde versehentlich auf den Nachbarpunkt gerichtet. Fehlerart?", options: ["zufällig", "grob", "systematisch"], answer: 1, explain: "Irrtum, also grober Fehler." }
    ]},
    { h3: "Aufgabe 2: Drei kurze Rechnungen (12 Punkte)" },
    { steps: { title: "a) Wiederholungsmessung", task: "84,312 / 84,305 / 84,318 / 84,309 / 84,321 m. Standardabweichung des Mittelwerts?", steps: [
      { t: "Mittel", b: R`$84{,}3130\,\text{m}$` },
      { t: "Verbesserungen", b: R`$+1;\ +8;\ -5;\ +4;\ -8$ mm, $\ \sum v^2 = 170$` },
      { t: "Ergebnis", b: R`$s_L = \sqrt{\frac{170}4} = 6{,}5\,\text{mm}$, $\ s_{\hat L} = \frac{6{,}5}{\sqrt5} = 2{,}9\,\text{mm}$` }
    ]}},
    { steps: { title: "b) Anzahl der Sätze", task: R`$\sigma_r = 0{,}6$ mgon je Satz, der Winkel soll auf 0,4 mgon genau werden.`, steps: [
      { t: "Ansatz", b: R`$n = \frac{2\cdot0{,}6^2}{0{,}4^2} = 4{,}5$` },
      { t: "Ergebnis", b: "aufrunden: 5 Sätze" }
    ]}},
    { steps: { title: "c) Doppelnivellement", task: "L = 1,2 / 2,4 / 0,9 / 1,8 / 2,7 km und d = −1,6 / 2,1 / 0,8 / −1,9 / 2,5 mm. Mittlerer Kilometerfehler für einfaches und doppeltes Nivellement?", steps: [
      { t: "Quadratsumme", b: "$2{,}133+1{,}838+0{,}711+2{,}006+2{,}315 = 9{,}002$" },
      { t: "Einfach", b: R`$s_0 = \sqrt{\frac{9{,}002}{10}} = 0{,}95\,\text{mm}$` },
      { t: "Doppelt", b: R`$\frac{0{,}949}{\sqrt2} = 0{,}67\,\text{mm}$` }
    ]}},
    { steps: { title: "d) Zusatz: Fehlerellipse", task: R`$q_{xx} = 6{,}8$, $q_{yy} = 14{,}2$, $q_{xy} = 3{,}1$, $\sigma_0 = 1{,}5$ mm`, steps: [
      { t: "Hilfsgröße", b: R`$w = \sqrt{7{,}4^2+4\cdot3{,}1^2} = 9{,}654$` },
      { t: "Halbachsen", b: R`$A = 1{,}5\sqrt{\frac{21+9{,}654}2} = 5{,}9\,\text{mm}$, $\ B = 1{,}5\sqrt{\frac{21-9{,}654}2} = 3{,}6\,\text{mm}$` },
      { t: "Winkel", b: R`$Z = +6{,}2$, $N = -7{,}4$: zweiter Quadrant. $2\theta = -44{,}397+200 = 155{,}603$, $\ \theta = 77{,}80$ gon` },
      { t: "Kontrolle", b: "$q_{yy}>q_{xx}$, also liegt θ näher an 100 gon ✓" }
    ]}},
    { h3: "Aufgabe 3: Varianzfortpflanzung (24 Punkte)" },
    { steps: { title: "Unzugängliche Strecke", task: R`Von einem Standpunkt aus: $a = 48{,}25\,\text{m}\pm2\,\text{cm}$, $b = 63{,}40\,\text{m}\pm3\,\text{cm}$, $\gamma = 72{,}5000\,\text{gon}\pm10\,\text{mgon}$. Gesucht: c und $\sigma_c$.`, steps: [
      { t: "Funktion", b: R`$c = \sqrt{a^2+b^2-2ab\cos\gamma} = 61{,}532\,\text{m}$` },
      { t: "Ableitung nach a", b: R`$\frac{a-b\cos\gamma}c = 0{,}3528$` },
      { t: "Ableitung nach b", b: R`$\frac{b-a\cos\gamma}c = 0{,}7021$` },
      { t: "Ableitung nach γ", b: R`$\frac{ab\sin\gamma}c = 45{,}148\,\text{m}$` },
      { t: "Bogenmaß", b: R`$\sigma_\gamma = 0{,}010\cdot\frac\pi{200} = 1{,}5708\cdot10^{-4}$` },
      { t: "Beiträge", b: "$7{,}06$, $21{,}06$ und $7{,}09$ mm" },
      { t: "Ergebnis", b: R`$\sigma_c = 23{,}3\,\text{mm} = 2{,}3\,\text{cm}$. Die Strecke b bestimmt das Ergebnis.` }
    ]}},
    { steps: { title: "Polarpunkt", task: R`$x = s\cos t$, $y = s\sin t$ mit $s = 125{,}430\,\text{m}\pm5\,\text{mm}$, $t = 64{,}2150\,\text{gon}\pm2\,\text{mgon}$`, steps: [
      { t: "Koordinaten", b: R`$x = 66{,}851\,\text{m}$, $\ y = 106{,}130\,\text{m}$` },
      { t: "Matrix F (Spalten s, t)", b: R`$F = \begin{bmatrix}\cos t&-s\sin t\\\sin t&s\cos t\end{bmatrix} = \begin{bmatrix}0{,}5330&-106{,}130\\0{,}8461&66{,}851\end{bmatrix}$` },
      { t: "x-Komponente", b: R`Beiträge $0{,}5330\cdot5 = 2{,}66$ und $106{,}130\cdot0{,}031416 = 3{,}33$, also $\sigma_x = \sqrt{2{,}66^2+3{,}33^2} = 4{,}3\,\text{mm}$` },
      { t: "y-Komponente", b: R`Beiträge $0{,}8461\cdot5 = 4{,}23$ und $66{,}851\cdot0{,}031416 = 2{,}10$, also $\sigma_y = \sqrt{4{,}23^2+2{,}10^2} = 4{,}7\,\text{mm}$` }
    ]}},
    { callout: "info", title: "0,031416 kommt woher?", body: R`$2\,\text{mgon} = 3{,}1416\cdot10^{-5}$ rad. Mal Meter ergibt Meter, mal 1000 ergibt Millimeter: $0{,}031416\,\text{mm}$ je Meter.` },
    { callout: "merke", title: "Zeitplan", body: "Aufgabe 1 in 8 Minuten, Aufgabe 2 in 12 Minuten, Aufgabe 3 in 20 Minuten. Die letzten 5 Minuten für Einheiten, Quadranten und die numerische Kontrolle einer Ableitung." }
  ]
});

C.push({
  id: "ma2-i1-grundlagen", title: "Integral: Bedeutung, Hauptsatz, Grundintegrale",
  intro: "Zweiter Prüfungsteil, ebenfalls 50 %. Für ihn liegt <b>keine Altklausur</b> vor, deshalb folgt das Skript den Aufgabenblättern. Hier die Basis: Stammfunktion finden, Grenzen einsetzen, Vorzeichen richtig deuten.",
  sources: ["Skript Integration (Mathematik kompakt), Grundbegriffe", "1. Aufgabenblatt zur Integralrechnung"],
  blocks: [
    { h3: "Was das bestimmte Integral misst" },
    { math: R`\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{i=1}^n f(\xi_i)\,\Delta x_i` },
    { p: "Die Fläche wird in schmale Rechtecke zerlegt (<b>Riemann-Summe</b>). Liegen die Rechtecke unter dem Graphen, heißt die Summe Untersumme, sonst Obersumme. Nähern sich beide demselben Wert, ist die Funktion integrierbar. Bei <b>stetigen</b> Funktionen ist das immer so." },
    { figure: "<svg viewBox=\"0 0 440 190\" role=\"img\" aria-label=\"Sinuskurve von 0 bis 2 Pi: Fläche über der x-Achse zählt positiv, Fläche darunter negativ\" style=\"width:100%;max-width:440px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M40 95L40.0 95.0L45.8 88.7L51.5 82.5L57.3 76.5L63.0 70.6L68.8 65.0L74.6 59.7L80.3 54.9L86.1 50.4L91.8 46.5L97.6 43.0L103.4 40.2L109.1 37.9L114.9 36.3L120.6 35.3L126.4 35.0L132.2 35.3L137.9 36.3L143.7 37.9L149.4 40.2L155.2 43.0L161.0 46.5L166.7 50.4L172.5 54.9L178.2 59.7L184.0 65.0L189.7 70.6L195.5 76.5L201.3 82.5L207.0 88.7L212.8 95.0L218.5 101.3L224.3 107.5L230.1 113.5L235.8 119.4L241.6 125.0L247.3 130.3L253.1 135.1L258.9 139.6L264.6 143.5L270.4 147.0L276.1 149.8L281.9 152.1L287.7 153.7L293.4 154.7L299.2 155.0L304.9 154.7L310.7 153.7L316.5 152.1L322.2 149.8L328.0 147.0L333.7 143.5L339.5 139.6L345.3 135.1L351.0 130.3L356.8 125.0L362.5 119.4L368.3 113.5L374.1 107.5L379.8 101.3L385.6 95.0z\" fill=\"currentColor\" fill-opacity=\".1\" stroke=\"none\"/><path d=\"M23.5 112.7L29.8 106.0L36.1 99.2L42.5 92.3L48.8 85.4L55.1 78.7L61.5 72.2L67.8 66.0L74.1 60.1L80.4 54.8L86.8 49.9L93.1 45.7L99.4 42.1L105.7 39.2L112.0 37.0L118.4 35.6L124.7 35.0L131.0 35.2L137.3 36.2L143.7 37.9L150.0 40.4L156.3 43.7L162.7 47.6L169.0 52.1L175.3 57.2L181.6 62.8L187.9 68.8L194.3 75.2L200.6 81.8L206.9 88.6L213.3 95.5L219.6 102.4L225.9 109.2L232.2 115.8L238.5 122.1L244.9 128.1L251.2 133.6L257.5 138.6L263.9 143.0L270.2 146.8L276.5 150.0L282.8 152.4L289.1 154.0L295.5 154.9L301.8 154.9L308.1 154.2L314.4 152.7L320.8 150.4L327.1 147.4L333.4 143.7L339.8 139.4L346.1 134.5L352.4 129.0L358.7 123.1L365.0 116.9L371.4 110.3L377.7 103.6L384.0 96.7L390.4 89.8L396.7 83.0L403.0 76.3\"/><path d=\"M15 95H425M418 90l8 5-8 5M40 175V15M35 23l5-9 5 9\" stroke-width=\"1.1\"/><text x=\"126\" y=\"75\" text-anchor=\"middle\" font-size=\"20\" fill=\"currentColor\" stroke=\"none\">+</text><text x=\"299\" y=\"127\" text-anchor=\"middle\" font-size=\"20\" fill=\"currentColor\" stroke=\"none\">−</text><text x=\"226\" y=\"88\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">π</text><text x=\"400\" y=\"113\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">2π</text><text x=\"428\" y=\"112\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">x</text><text x=\"54\" y=\"24\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">y</text></svg>", caption: "Flächen unter der x-Achse zählen negativ. Über eine volle Periode ist das Integral von sin x deshalb 0, der Flächeninhalt aber 4." },
    { callout: "trap", title: "Integral ist nicht gleich Flächeninhalt", body: R`Für den <b>Flächeninhalt</b> zuerst Nullstellen bestimmen, abschnittsweise integrieren und die Beträge addieren. Beispiel: $\int_0^3(x^2-4)\,dx = -3$, der Flächeninhalt ist aber $\frac{16}3+\frac73 = \frac{23}3$.` },
    { h3: "Rechenregeln" },
    { list: [R`Grenzen tauschen: $\int_b^a f\,dx = -\int_a^b f\,dx$`, R`gleiche Grenzen: $\int_a^a f\,dx = 0$`, R`aufteilen: $\int_a^b f\,dx = \int_a^c f\,dx+\int_c^b f\,dx$`, R`linear: $\int(\alpha f+g)\,dx = \alpha\int f\,dx+\int g\,dx$`, R`Ein Produkt darf man <b>nicht</b> einzeln integrieren: $\int f\cdot g\,dx\ne\int f\,dx\cdot\int g\,dx$`] },
    { h3: "Stammfunktion und Hauptsatz" },
    { p: "$F$ heißt Stammfunktion von $f$, wenn $F' = f$ gilt. Zwei Stammfunktionen unterscheiden sich nur um eine Konstante." },
    { math: R`\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b)-F(a)` },
    { table: { head: ["Schreibweise", "Name", "Ergebnis"], rows: [
      [R`$\int\cos x\,dx$`, "unbestimmtes Integral", R`alle Stammfunktionen: $\sin x+C$`],
      [R`$\int_0^x\cos t\,dt$`, "Integralfunktion", R`eine bestimmte Stammfunktion: $\sin x$`],
      [R`$\int_0^{\pi/2}\cos x\,dx$`, "bestimmtes Integral", "eine Zahl: 1"]
    ]}},
    { h3: "Grundintegrale" },
    { table: { head: ["f(x)", "F(x)", "f(x)", "F(x)"], rows: [
      [R`$x^\alpha,\ \alpha\ne-1$`, R`$\frac{x^{\alpha+1}}{\alpha+1}$`, R`$\frac1x$`, R`$\ln|x|$`],
      ["$e^x$", "$e^x$", "$a^x$", R`$\frac{a^x}{\ln a}$`],
      [R`$\sin x$`, R`$-\cos x$`, R`$\cos x$`, R`$\sin x$`],
      [R`$\frac1{\cos^2x}$`, R`$\tan x$`, R`$\tan x$`, R`$-\ln|\cos x|$`],
      [R`$\frac1{1+x^2}$`, R`$\arctan x$`, R`$\frac1{\sqrt{1-x^2}}$`, R`$\arcsin x$`],
      [R`$\frac1{\sqrt{1+x^2}}$`, R`$\operatorname{arsinh}x$`, R`$\frac1{1-x^2}$`, R`$\operatorname{artanh}x$ für $|x|\lt1$`]
    ]}},
    { p: R`Mit $\operatorname{arsinh}x = \ln\left(x+\sqrt{x^2+1}\right)$ und $\operatorname{artanh}x = \frac12\ln\frac{1+x}{1-x}$. Wurzeln und Brüche vorher als Potenz schreiben: $\sqrt[3]x = x^{1/3}$, $\frac1{x^2} = x^{-2}$.` },
    { callout: "merke", title: "Lineare Innenfunktion", body: R`$\int f(ax+b)\,dx = \frac1aF(ax+b)+C$. Beispiele: $\int e^{3x}dx = \frac13e^{3x}+C$ und $\int\cos2x\,dx = \frac12\sin2x+C$.` },
    { steps: { title: "Aufgabenblatt 1, a) und b)", task: R`$\int_{-2}^1(x^2-x+1)\,dx$ und $\int_1^{-2}(x-1-x^2)\,dx$`, steps: [
      { t: "Stammfunktion", b: R`$F(x) = \frac{x^3}3-\frac{x^2}2+x$` },
      { t: "Obere Grenze", b: R`$F(1) = \frac13-\frac12+1 = \frac56$` },
      { t: "Untere Grenze", b: R`$F(-2) = -\frac83-2-2 = -\frac{20}3$. Alle drei Glieder sind negativ.` },
      { t: "Differenz", b: R`$\frac56+\frac{20}3 = \frac{45}6 = 7{,}5$` },
      { t: "Teil b ohne neue Rechnung", b: "Der Integrand ist $-(x^2-x+1)$, und die Grenzen sind vertauscht. Zweimal Minus ergibt wieder $7{,}5$." }
    ]}},
    { callout: "trap", title: "Vorzeichen an der unteren Grenze", body: R`Negative Grenzen immer in Klammern einsetzen: $-\frac{(-2)^2}2 = -2$, nicht $+2$. Kontrolle: $x^2-x+1$ ist überall positiv, also kann das Integral von links nach rechts nicht negativ sein.` },
    { h3: "Weitere Ergebnisse von Blatt 1" },
    { table: { head: ["Integral", "Stammfunktion", "Wert"], rows: [
      [R`$\int_0^1(\sqrt[3]x-x^3)\,dx$`, R`$\frac34x^{4/3}-\frac{x^4}4$`, R`$\frac12$`],
      [R`$\int_1^2\frac1x\,dx$`, R`$\ln|x|$`, R`$\ln2\approx0{,}693$`],
      [R`$\int_{1/e}^{e^2}\frac1x\,dx$`, R`$\ln|x|$`, "$2-(-1) = 3$"],
      [R`$\int_{-\pi/2}^{\pi/2}\cos x\,dx$`, R`$\sin x$`, "$2$"],
      [R`$\int_0^{\pi/3}\tan x\,dx$`, R`$-\ln|\cos x|$`, R`$\ln2$`],
      [R`$\int_{-\pi/6}^{\pi/3}\frac1{\cos^2x}\,dx$`, R`$\tan x$`, R`$\sqrt3+\frac1{\sqrt3} = \frac4{\sqrt3}$`]
    ]}},
    { callout: "info", title: "Rechner auf RAD", body: "In der Integralrechnung sind alle Winkel im Bogenmaß. Nach dem Fehlerlehre-Teil steht der Rechner noch auf gon: umstellen." },
    { quiz: [
      { type: "gap", q: R`$\int_0^2 3x^2\,dx$ = ?`, answer: 8, explain: "$[x^3]_0^2 = 8$" },
      { type: "gap", q: R`$\int_1^4\frac1{\sqrt x}\,dx$ = ?`, answer: 2, explain: R`$[2\sqrt x]_1^4 = 4-2 = 2$` },
      { type: "gap", q: R`$\int_0^3(x^2-4)\,dx$ = ?`, answer: -3, explain: R`$[\frac{x^3}3-4x]_0^3 = 9-12 = -3$` },
      { type: "mc", q: R`Welche Funktion ist Stammfunktion von $\sin(2x)$?`, options: [R`$-\frac12\cos(2x)$`, R`$\frac12\cos(2x)$`, R`$-2\cos(2x)$`, R`$2\cos(2x)$`], answer: 0, explain: "Probe durch Ableiten: Die innere Ableitung 2 hebt sich mit ½ auf." },
      { type: "mc", q: R`$\int_5^2f(x)\,dx = 4$. Wie groß ist $\int_2^5f(x)\,dx$?`, options: ["−4", "4", "0", "nicht bestimmbar"], answer: 0, explain: "Grenzen tauschen ändert das Vorzeichen." },
      { type: "mc", q: "Richtig oder falsch? Jede stetige Funktion auf [a, b] ist dort integrierbar.", options: ["richtig", "falsch"], answer: 0, explain: "Endlich viele endliche Sprünge sind sogar auch erlaubt." }
    ]}
  ]
});

C.push({
  id: "ma2-i2-partiell", title: "Partielle Integration",
  intro: "Das Werkzeug für <b>Produkte</b>. Es ist die umgestellte Produktregel. Die eigentliche Entscheidung lautet: Welcher Faktor wird abgeleitet, welcher integriert?",
  sources: ["Skript Integration (Mathematik kompakt), Integrationstechniken", "2. Aufgabenblatt zur Integralrechnung, Aufgabe 1"],
  blocks: [
    { math: R`\int u'(x)\,v(x)\,dx = u(x)\,v(x)-\int u(x)\,v'(x)\,dx` },
    { p: R`Bei bestimmten Integralen: $\int_a^bu'v\,dx = [u\,v]_a^b-\int_a^bu\,v'\,dx$.` },
    { callout: "merke", title: "Wer wird v?", body: "$v$ wird abgeleitet und soll dabei einfacher werden. Reihenfolge: <b>Logarithmus, Arkusfunktion, Potenz</b> $x^n$, dann erst sin, cos, $e^x$. Was weiter hinten steht, wird $u'$." },
    { steps: { title: "Grundmuster", task: R`$\int x\,e^x\,dx$`, steps: [
      { t: "Wahl", b: "$v = x$, $u' = e^x$, also $v' = 1$, $u = e^x$" },
      { t: "Einsetzen", b: R`$x\,e^x-\int e^x\,dx = (x-1)\,e^x+C$` },
      { t: "Probe", b: R`Ableiten: $e^x+(x-1)e^x = x\,e^x$ ✓` }
    ]}},
    { p: R`Umgekehrt gewählt entstünde $\int\frac{x^2}2e^x\,dx$. Das ist richtig, aber schwerer als vorher. Dann die Wahl tauschen.` },
    { h3: "Drei typische Tricks" },
    { table: { head: ["Muster", "Trick", "Beispiel"], rows: [
      ["ln oder Arkusfunktion allein", "mit 1 multiplizieren: $u' = 1$", R`$\int\ln x\,dx = x\ln x-x+C$`],
      ["$x^n$ mal $e^x$, sin, cos", "n-mal anwenden", R`$\int x^2e^x\,dx = (x^2-2x+2)\,e^x+C$`],
      [R`$e^{ax}$ mal sin/cos, $\sin^2x$`, "zweimal anwenden, das Ausgangsintegral erscheint wieder, dann auflösen", R`$\int\sin^2x\,dx = \frac12(x-\sin x\cos x)+C$`]
    ]}},
    { steps: { title: "Zweimal partiell", task: R`$\int_0^2x^2e^x\,dx$`, steps: [
      { t: "Erste Runde", b: R`$x^2e^x-2\int x\,e^x\,dx$` },
      { t: "Zweite Runde", b: R`$x^2e^x-2(x-1)e^x = (x^2-2x+2)\,e^x$` },
      { t: "Grenzen", b: R`$2e^2-2\approx12{,}78$. Bei 0 bleibt $2\cdot e^0 = 2$ stehen.` }
    ]}},
    { steps: { title: "Das Integral kommt zurück", task: R`$I = \int\sin x\,e^{-x}\,dx$`, steps: [
      { t: "Erste Runde", b: R`$u' = \sin x$, $v = e^{-x}$: $I = -\cos x\,e^{-x}-\int\cos x\,e^{-x}\,dx$` },
      { t: "Zweite Runde", b: R`$\int\cos x\,e^{-x}\,dx = \sin x\,e^{-x}+I$` },
      { t: "Zusammen", b: R`$I = -\cos x\,e^{-x}-\sin x\,e^{-x}-I$` },
      { t: "Nach I auflösen", b: R`$I = -\frac12(\sin x+\cos x)\,e^{-x}+C$` }
    ]}},
    { steps: { title: "Logarithmus mit Rest", task: R`$\int_0^1\ln(1+x^2)\,dx$`, steps: [
      { t: "Mit 1 multiplizieren", b: R`$x\ln(1+x^2)-\int\frac{2x^2}{1+x^2}\,dx$` },
      { t: "Bruch zerlegen", b: R`$\frac{2x^2}{1+x^2} = 2-\frac2{1+x^2}$` },
      { t: "Stammfunktion", b: R`$x\ln(1+x^2)-2x+2\arctan x$` },
      { t: "Grenzen", b: R`$\ln2-2+\frac\pi2\approx0{,}264$` }
    ]}},
    { h3: "Weitere Ergebnisse von Blatt 2" },
    { table: { head: ["Integral", "Ergebnis"], rows: [
      [R`$\int x\cos x\,dx$`, R`$x\sin x+\cos x+C$`],
      [R`$\int x^2\sin x\,dx$`, R`$2x\sin x+(2-x^2)\cos x+C$`],
      [R`$\int x^a\ln x\,dx$, $a\ne-1$`, R`$\frac{x^{a+1}}{a+1}\left(\ln x-\frac1{a+1}\right)+C$`],
      [R`$\int_0^1x^3e^{x^2}\,dx$`, R`$\left[\frac12(x^2-1)e^{x^2}\right]_0^1 = \frac12$`],
      [R`$\int_1^e(\ln x)^2\,dx$`, R`$\left[x\left((\ln x)^2-2\ln x+2\right)\right]_1^e = e-2$`],
      [R`$\int_0^1x\sqrt{1+x}\,dx$`, R`$\frac4{15}(\sqrt2+1)\approx0{,}644$`]
    ]}},
    { callout: "trap", title: "Zweites Minus vergessen", body: R`Bei der zweiten Runde steht das ganze Ergebnis hinter einem Minus. Klammern setzen: $-2\left(xe^x-e^x\right) = -2xe^x+2e^x$.` },
    { quiz: [
      { type: "mc", q: R`$\int x\ln x\,dx$: Was wird $v$?`, options: [R`$\ln x$`, "$x$", R`$x\ln x$`, "1"], answer: 0, explain: R`$v' = \frac1x$ ist einfacher, und eine Stammfunktion von $\ln x$ müsste man erst suchen.` },
      { type: "gap", q: R`$\int_0^1x\,e^x\,dx$ = ?`, answer: 1, explain: "$[(x-1)e^x]_0^1 = 0-(-1) = 1$" },
      { type: "gap", q: R`$\int_1^e\ln x\,dx$ = ?`, answer: 1, explain: R`$[x\ln x-x]_1^e = 0-(-1) = 1$` },
      { type: "gap", q: R`$\int_0^{\pi/2}x\cos x\,dx$ = ? (3 Nachkommastellen)`, answer: 0.571, explain: R`$[x\sin x+\cos x]_0^{\pi/2} = \frac\pi2-1$`, tol: 0.002 },
      { type: "mc", q: "Welche Regel steckt hinter der partiellen Integration?", options: ["Produktregel", "Kettenregel", "Quotientenregel", "Regel von l'Hospital"], answer: 0, explain: "$(uv)' = u'v+uv'$ integrieren und umstellen." }
    ]}
  ]
});

C.push({
  id: "ma2-i3-substitution", title: "Substitution",
  intro: "Das Gegenstück zur Kettenregel. Man erkennt sie daran, dass eine Innenfunktion <b>und ihre Ableitung</b> im Integranden stehen. Dazu der wichtige Sonderfall Zähler gleich Ableitung des Nenners.",
  sources: ["Skript Integration (Mathematik kompakt), Integrationstechniken", "2. Aufgabenblatt zur Integralrechnung, Aufgabe 2"],
  blocks: [
    { math: R`\int f(g(x))\cdot g'(x)\,dx = \int f(t)\,dt\quad\text{mit } t = g(x)` },
    { recipe: { title: "Vorgehen", steps: ["Innenfunktion $t = g(x)$ wählen", R`$\frac{dt}{dx} = g'(x)$ bilden und nach $dx$ auflösen`, "Alles ersetzen, es darf <b>kein x</b> übrig bleiben", "In t integrieren", "Zurück in x einsetzen, oder bei bestimmten Integralen die Grenzen mit umrechnen"] } },
    { steps: { title: "Standardfall", task: R`$\int_{-\sqrt3}^{2\sqrt2}x\sqrt{1+x^2}\,dx$`, steps: [
      { t: "Substitution", b: R`$t = 1+x^2$, $\ dt = 2x\,dx$, also $x\,dx = \frac12dt$` },
      { t: "In t", b: R`$\frac12\int\sqrt t\,dt = \frac13t^{3/2}$` },
      { t: "Grenzen umrechnen", b: R`$x = -\sqrt3$ ergibt $t = 4$, $x = 2\sqrt2$ ergibt $t = 9$` },
      { t: "Ergebnis", b: R`$\frac13\left(27-8\right) = \frac{19}3$` }
    ]}},
    { callout: "trap", title: "Alte Grenzen, neue Variable", body: "Entweder die Grenzen umrechnen und in t bleiben, oder zurücksubstituieren und die alten Grenzen nehmen. Beides mischen ist der häufigste Fehler." },
    { h3: "Logarithmische Integration" },
    { math: R`\int\frac{f'(x)}{f(x)}\,dx = \ln|f(x)|+C` },
    { list: [R`$\int\frac{6t}{t^2+3}\,dt = 3\ln(t^2+3)+C$`, R`$\int\tan x\,dx = -\int\frac{-\sin x}{\cos x}\,dx = -\ln|\cos x|+C$`, R`$\int\frac1{x\ln x}\,dx = \ln|\ln x|+C$`] },
    { p: R`Ebenso schnell erkennbar: $\int f(x)\,f'(x)\,dx = \frac12f(x)^2+C$, zum Beispiel $\int\frac{\ln x}x\,dx = \frac12(\ln x)^2+C$. Mit Quadrat: $\int\frac{(\ln t)^2}t\,dt = \frac13(\ln t)^3+C$.` },
    { h3: "Wurzeln wegsubstituieren" },
    { steps: { title: "Wurzel im Exponenten", task: R`$\int_1^4e^{\sqrt x}\,dx$`, steps: [
      { t: "Substitution", b: R`$t = \sqrt x$, also $x = t^2$ und $dx = 2t\,dt$` },
      { t: "In t", b: R`$2\int t\,e^t\,dt = 2(t-1)e^t$ (partiell)` },
      { t: "Grenzen", b: R`t von 1 bis 2: $2e^2-0\approx14{,}78$` }
    ]}},
    { steps: { title: "Wurzel im Nenner", task: R`$\int_2^4\frac1{\sqrt x-1}\,dx$`, steps: [
      { t: "Substitution", b: R`$t = \sqrt x-1$, $x = (t+1)^2$, $dx = 2(t+1)\,dt$` },
      { t: "In t", b: R`$2\int\frac{t+1}t\,dt = 2\,(t+\ln|t|)$` },
      { t: "Zurück", b: R`$\left[2(\sqrt x-1)+2\ln(\sqrt x-1)\right]_2^4$` },
      { t: "Ergebnis", b: R`$4-2\sqrt2+2\ln(\sqrt2+1)\approx2{,}934$` }
    ]}},
    { h3: "Trigonometrische Substitution" },
    { steps: { title: "Kreisfläche", task: R`$\int\sqrt{1-x^2}\,dx$ für $|x|\le1$`, steps: [
      { t: "Substitution", b: R`$x = \sin t$, $dx = \cos t\,dt$, $\sqrt{1-\sin^2t} = \cos t$` },
      { t: "In t", b: R`$\int\cos^2t\,dt = \frac12(t+\sin t\cos t)$` },
      { t: "Zurück", b: R`$\frac12\left(\arcsin x+x\sqrt{1-x^2}\right)+C$` },
      { t: "Deutung", b: R`Von 0 bis 1 ergibt sich $\frac\pi4$: genau ein Viertel des Einheitskreises.` }
    ]}},
    { h3: "Weitere Ergebnisse von Blatt 2" },
    { table: { head: ["Integral", "Substitution", "Ergebnis"], rows: [
      [R`$\int_{-\pi}^\pi\cos\frac x3\,dx$`, R`$t = \frac x3$`, R`$\left[3\sin\frac x3\right] = 3\sqrt3$`],
      [R`$\int_0^2\frac{x-1}{\sqrt{x^2-2x+2}}\,dx$`, "$t = x^2-2x+2$", R`$\left[\sqrt{x^2-2x+2}\right] = 0$`]
    ]}},
    { p: "Dass das zweite Integral 0 ist, sieht man auch ohne Rechnung: Der Integrand ist punktsymmetrisch zur Stelle $x = 1$, und die Grenzen liegen gleich weit davon entfernt." },
    { callout: "info", title: "Partialbruchzerlegung", body: "Bei Brüchen aus Polynomen, die nicht direkt passen: Nenner faktorisieren und in Einzelbrüche zerlegen, dann logarithmisch integrieren. Ein Beispiel steht im Training. Das Skript nennt das Verfahren nur im Ausblick." },
    { quiz: [
      { type: "gap", q: R`$\int_0^12x\,e^{x^2}\,dx$ = ? (3 Nachkommastellen)`, answer: 1.718, explain: "$[e^{x^2}]_0^1 = e-1$", tol: 0.002 },
      { type: "mc", q: R`$\int\frac{2x+3}{x^2+3x+1}\,dx$ = ?`, options: [R`$\ln|x^2+3x+1|+C$`, R`$\frac1{x^2+3x+1}+C$`, R`$(x^2+3x)\ln x+C$`, R`$\arctan(x^2+3x)+C$`], answer: 0, explain: "Der Zähler ist genau die Ableitung des Nenners." },
      { type: "mc", q: "Du setzt $t = 1+x^2$ im Integral von 0 bis 2. Welche Grenzen gelten für t?", options: ["1 bis 5", "0 bis 2", "0 bis 4", "1 bis 3"], answer: 0, explain: "$1+0 = 1$ und $1+4 = 5$" },
      { type: "gap", q: R`$\int_0^{\pi/2}\sin^3x\cos x\,dx$ = ?`, answer: 0.25, explain: R`$t = \sin x$: $\int_0^1t^3dt = \frac14$` },
      { type: "mc", q: R`Welche Technik passt zu $\int x\cos(x^2)\,dx$?`, options: ["Substitution", "partielle Integration", "Partialbruchzerlegung", "keine"], answer: 0, explain: R`Innenfunktion $x^2$, Ableitung bis auf den Faktor 2 vorhanden: $\frac12\sin(x^2)+C$` }
    ]}
  ]
});

C.push({
  id: "ma2-i4-uneigentlich", title: "Uneigentliche Integrale",
  intro: "Unendlich lange Flächen mit endlichem Inhalt. Bewertet wird vor allem die saubere Schreibweise: kritische Grenze durch eine Variable ersetzen, integrieren, <b>dann</b> den Grenzwert bilden.",
  sources: ["Skript Integration (Mathematik kompakt), Uneigentliche Integrale", "3. Aufgabenblatt zur Integralrechnung"],
  blocks: [
    { h3: "Zwei Fälle" },
    { table: { head: ["Fall", "Beispiel", "Ansatz"], rows: [
      ["unendliches Intervall", R`$\int_1^\infty\frac1{x^2}\,dx$`, R`$\lim_{b\to\infty}\int_1^b\frac1{x^2}\,dx$`],
      ["unbeschränkter Integrand", R`$\int_0^1\frac1{\sqrt x}\,dx$`, R`$\lim_{a\to0+}\int_a^1\frac1{\sqrt x}\,dx$`]
    ]}},
    { p: "Existiert der Grenzwert als Zahl, <b>konvergiert</b> das Integral. Sonst <b>divergiert</b> es." },
    { figure: "<svg viewBox=\"0 0 440 200\" role=\"img\" aria-label=\"Graph von 1 durch x Quadrat ab x gleich 1: die unendlich lange Fläche hat den endlichen Inhalt 1\" style=\"width:100%;max-width:440px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M110 165L110.0 40.0L115.3 58.2L120.6 72.6L125.9 84.4L131.2 94.0L136.5 102.0L141.8 108.7L147.2 114.4L152.5 119.3L157.8 123.5L163.1 127.1L168.4 130.3L173.7 133.1L179.0 135.6L184.3 137.8L189.6 139.8L194.9 141.5L200.2 143.1L205.5 144.5L210.9 145.8L216.2 147.0L221.5 148.0L226.8 149.0L232.1 149.9L237.4 150.7L242.7 151.5L248.0 152.2L253.3 152.8L258.6 153.4L263.9 154.0L269.3 154.5L274.6 155.0L279.9 155.4L285.2 155.8L290.5 156.2L295.8 156.6L301.1 156.9L306.4 157.3L311.7 157.6L317.0 157.9L322.3 158.1L327.6 158.4L332.9 158.6L338.3 158.9L343.6 159.1L348.9 159.3L354.2 159.5L359.5 159.7L364.8 159.8L370.1 160.0L375.4 160.2L380.7 160.3L386.0 160.5L391.3 160.6L396.7 160.7L402.0 160.9L407.3 161.0L412.6 161.1L417.9 161.2L423.2 161.3L428.5 161.4L428.5 165z\" fill=\"currentColor\" fill-opacity=\".1\" stroke=\"none\"/><path d=\"M105.5 20.5L110.8 43.1L116.2 60.9L121.6 75.0L127.0 86.4L132.4 95.8L137.8 103.6L143.1 110.2L148.5 115.7L153.9 120.5L159.3 124.6L164.7 128.1L170.1 131.2L175.4 134.0L180.8 136.4L186.2 138.5L191.6 140.4L197.0 142.1L202.4 143.7L207.7 145.1L213.1 146.3L218.5 147.5L223.9 148.5L229.3 149.4L234.7 150.3L240.1 151.1L245.4 151.9L250.8 152.5L256.2 153.2L261.6 153.7L267.0 154.3L272.4 154.8L277.7 155.3L283.1 155.7L288.5 156.1L293.9 156.5L299.3 156.8L304.7 157.2L310.0 157.5L315.4 157.8L320.8 158.1L326.2 158.3L331.6 158.6L337.0 158.8L342.4 159.0L347.7 159.2L353.1 159.4L358.5 159.6L363.9 159.8L369.3 160.0L374.7 160.1L380.0 160.3L385.4 160.4L390.8 160.6L396.2 160.7L401.6 160.8L407.0 161.0L412.3 161.1L417.7 161.2L423.1 161.3L428.5 161.4\"/><path d=\"M110 165V40\" stroke-dasharray=\"5 4\"/><path d=\"M20 165H430M423 160l8 5-8 5M45 185V15M40 23l5-9 5 9\" stroke-width=\"1.1\"/><text x=\"110\" y=\"184\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"428\" y=\"184\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">x</text><text x=\"190\" y=\"112\" text-anchor=\"start\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">Fläche = 1</text><text x=\"190\" y=\"90\" text-anchor=\"start\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">y = 1/x²</text></svg>", caption: "Die Fläche reicht unendlich weit nach rechts und hat trotzdem den Inhalt 1." },
    { steps: { title: "Unendliche Grenze", task: R`$\int_1^\infty\frac1{x^2}\,dx$`, steps: [
      { t: "Endlich rechnen", b: R`$\int_1^bx^{-2}\,dx = \left[-\frac1x\right]_1^b = 1-\frac1b$` },
      { t: "Grenzwert", b: R`$\lim_{b\to\infty}\left(1-\frac1b\right) = 1$, das Integral konvergiert` }
    ]}},
    { h3: "Der Vergleichsmaßstab" },
    { math: R`\int_1^\infty\frac1{x^\alpha}\,dx\ \text{ konvergiert für }\alpha>1 \qquad \int_0^1\frac1{x^\alpha}\,dx\ \text{ konvergiert für }\alpha\lt1` },
    { table: { head: ["Integrand", "von 0 bis 1", "von 1 bis ∞"], rows: [
      [R`$\frac1{\sqrt x}$`, "2", "divergent"],
      [R`$\frac1x$`, "divergent", "divergent"],
      [R`$\frac1{x\sqrt x}$`, "divergent", "2"],
      [R`$\frac{\ln x}{x^2}$`, R`divergent (gegen $-\infty$)`, "1"]
    ]}},
    { callout: "merke", title: "1/x ist der Grenzfall", body: R`$\frac1x$ divergiert in <b>beiden</b> Richtungen, weil $\ln x$ bei 0 und bei $\infty$ über alle Grenzen wächst.` },
    { steps: { title: "Mit Arkustangens", task: R`$\int_0^\infty\frac1{5+3x^2}\,dx$`, steps: [
      { t: "Auf Grundform bringen", b: R`$\frac1{5+3x^2} = \frac15\cdot\frac1{1+\left(\sqrt{\frac35}\,x\right)^2}$` },
      { t: "Stammfunktion", b: R`$\frac1{\sqrt{15}}\arctan\left(\sqrt{\tfrac35}\,x\right)$` },
      { t: "Grenzwert", b: R`$\frac1{\sqrt{15}}\cdot\frac\pi2\approx0{,}406$, denn $\arctan b\to\frac\pi2$` }
    ]}},
    { steps: { title: "Mit l'Hospital", task: R`$\int_0^1\ln x\,dx$`, steps: [
      { t: "Endlich rechnen", b: R`$\left[x\ln x-x\right]_a^1 = -1-a\ln a+a$` },
      { t: "Kritischer Term", b: R`$\lim_{a\to0+}a\ln a = \lim\frac{\ln a}{1/a} = \lim\frac{1/a}{-1/a^2} = \lim(-a) = 0$` },
      { t: "Ergebnis", b: "$-1$" }
    ]}},
    { h3: "Weitere Ergebnisse von Blatt 3" },
    { table: { head: ["Integral", "Stammfunktion", "Wert"], rows: [
      [R`$\int_0^1\frac1{\sqrt{1-x^2}}\,dx$`, R`$\arcsin x$`, R`$\frac\pi2$`],
      [R`$\int_0^1\frac x{\sqrt{1-x^2}}\,dx$`, R`$-\sqrt{1-x^2}$`, "1"],
      [R`$\int_0^\infty x\,e^{-x^2}\,dx$`, R`$-\frac12e^{-x^2}$`, R`$\frac12$`],
      [R`$\int_1^\infty\frac{\ln x}x\,dx$`, R`$\frac12(\ln x)^2$`, "divergent"],
      [R`$\int_e^\infty\frac1{x\ln x}\,dx$`, R`$\ln(\ln x)$`, "divergent"],
      [R`$\int_0^{\pi/2}\tan x\,dx$`, R`$-\ln(\cos x)$`, "divergent"],
      [R`$\int_0^{\pi^2/4}\frac{\cos\sqrt x}{\sqrt x}\,dx$`, R`$2\sin\sqrt x$`, "2"]
    ]}},
    { callout: "trap", title: "Polstelle mitten im Intervall", body: R`$\int_{-1}^1\frac1{x^2}\,dx$ ist <b>nicht</b> $\left[-\frac1x\right]_{-1}^1 = -2$. Bei $x = 0$ liegt ein Pol, dort muss man aufteilen. Beide Teile divergieren. Immer zuerst prüfen, ob der Integrand im ganzen Intervall definiert ist.` },
    { callout: "info", title: "Brücke zur Fehlerlehre", body: R`Auch die Normalverteilung führt auf uneigentliche Integrale: $\frac1{\sqrt{2\pi}}\int_{-\infty}^\infty e^{-t^2/2}\,dt = 1$. Eine elementare Stammfunktion gibt es nicht, deshalb stehen die 68,3 %, 95,5 % und 99,7 % in Tabellen.` },
    { quiz: [
      { type: "gap", q: R`$\int_1^\infty\frac1{x^3}\,dx$ = ?`, answer: 0.5, explain: R`$\left[-\frac1{2x^2}\right]_1^\infty = \frac12$` },
      { type: "gap", q: R`$\int_0^\infty e^{-2x}\,dx$ = ?`, answer: 0.5, explain: R`$\left[-\frac12e^{-2x}\right]_0^\infty = \frac12$` },
      { type: "mc", q: "Welches Integral konvergiert?", options: [R`$\int_1^\infty x^{-3/2}\,dx$`, R`$\int_1^\infty\frac1x\,dx$`, R`$\int_1^\infty x^{-1/2}\,dx$`, R`$\int_0^1x^{-2}\,dx$`], answer: 0, explain: R`Auf $[1,\infty)$ muss der Exponent größer als 1 sein.` },
      { type: "gap", q: R`$\int_0^4\frac1{\sqrt x}\,dx$ = ?`, answer: 4, explain: R`$\left[2\sqrt x\right]_0^4 = 4$` },
      { type: "mc", q: R`Richtig oder falsch? Wenn $f(x)\to0$ für $x\to\infty$, dann konvergiert $\int_1^\infty f(x)\,dx$.`, options: ["richtig", "falsch"], answer: 1, explain: R`Gegenbeispiel $\frac1x$. Der Integrand muss schnell genug gegen 0 gehen.` }
    ]}
  ]
});

C.push({
  id: "ma2-i5-training", title: "Training Integralrechnung",
  intro: "Gemischte Aufgaben ohne Hinweis auf die Technik, denn das Erkennen ist die halbe Arbeit. Plane rund <b>45 Minuten</b> ein. Zu diesem Teil gibt es keine Altklausur, die Aufgaben orientieren sich an den drei Übungsblättern.",
  sources: ["Eigene Aufgaben nach dem Muster der Aufgabenblätter 1 bis 3"],
  blocks: [
    { h3: "Welche Technik?" },
    { table: { head: ["Du siehst", "Du nimmst"], rows: [
      ["Summe von Potenzen, sin, cos, eˣ", "gliedweise Grundintegrale"],
      ["Bruch, Zähler ist Ableitung des Nenners", R`logarithmisch: $\ln|f|$`],
      ["Innenfunktion und ihre Ableitung", "Substitution"],
      ["Produkt verschiedener Funktionstypen", "partielle Integration"],
      ["ln oder Arkusfunktion allein", "partiell mit Faktor 1"],
      ["Bruch aus Polynomen, Nenner zerlegbar", "Partialbruchzerlegung"],
      ["Grenze ∞ oder Pol am Rand", "Grenzwert, uneigentliches Integral"]
    ]}},
    { h3: "Aufgaben" },
    { steps: { title: "1. Grundintegral", task: R`$\int_0^1\left(3x^2-4x+e^{2x}\right)dx$`, steps: [
      { t: "Stammfunktion", b: R`$x^3-2x^2+\frac12e^{2x}$` },
      { t: "Grenzen", b: R`$\left(1-2+\frac{e^2}2\right)-\frac12 = \frac{e^2-3}2\approx2{,}195$` }
    ]}},
    { steps: { title: "2. Produkt", task: R`$\int_0^{\pi/2}x\sin(2x)\,dx$`, steps: [
      { t: "Partiell", b: R`$v = x$, $u' = \sin2x$, $u = -\frac12\cos2x$` },
      { t: "Stammfunktion", b: R`$-\frac x2\cos2x+\frac14\sin2x$` },
      { t: "Grenzen", b: R`$-\frac\pi4\cdot(-1)+0-0 = \frac\pi4\approx0{,}785$` }
    ]}},
    { steps: { title: "3. Bruch", task: R`$\int_0^2\frac x{x^2+4}\,dx$`, steps: [
      { t: "Zähler ergänzen", b: R`$\frac12\int\frac{2x}{x^2+4}\,dx = \frac12\ln(x^2+4)$` },
      { t: "Grenzen", b: R`$\frac12(\ln8-\ln4) = \frac12\ln2\approx0{,}347$` }
    ]}},
    { steps: { title: "4. Zweimal partiell", task: R`$\int_0^1x^2e^{-x}\,dx$`, steps: [
      { t: "Stammfunktion", b: R`$-(x^2+2x+2)\,e^{-x}$` },
      { t: "Grenzen", b: R`$-\frac5e+2\approx0{,}161$` }
    ]}},
    { steps: { title: "5. Fläche zwischen zwei Kurven", task: "$f(x) = x+2$ und $g(x) = x^2$", steps: [
      { t: "Schnittpunkte", b: "$x^2-x-2 = 0$, also $x = -1$ und $x = 2$" },
      { t: "Oben minus unten", b: R`$\int_{-1}^2(x+2-x^2)\,dx = \left[\frac{x^2}2+2x-\frac{x^3}3\right]_{-1}^2$` },
      { t: "Ergebnis", b: R`$\frac{10}3-\left(-\frac76\right) = 4{,}5$` }
    ]}},
    { steps: { title: "6. Flächeninhalt mit Vorzeichenwechsel", task: "$f(x) = x^3-x$ und die x-Achse zwischen −1 und 1", steps: [
      { t: "Nullstellen", b: R`$-1,\ 0,\ 1$` },
      { t: "Abschnitte", b: R`$\int_{-1}^0 = +\frac14$, $\ \int_0^1 = -\frac14$` },
      { t: "Beträge addieren", b: R`Flächeninhalt $\frac12$. Das Integral über das ganze Intervall wäre 0.` }
    ]}},
    { steps: { title: "7. Partialbruch", task: R`$\int_0^1\frac{5-4x}{2x^2+5x+3}\,dx$`, steps: [
      { t: "Nenner zerlegen", b: "$(2x+3)(x+1)$" },
      { t: "Ansatz", b: R`$\frac{5-4x}{(2x+3)(x+1)} = \frac A{2x+3}+\frac B{x+1}$` },
      { t: "Nullstellen einsetzen", b: R`$x = -1$: $B = \frac91 = 9$. $\ x = -\frac32$: $A = \frac{11}{-1/2} = -22$` },
      { t: "Integrieren", b: R`$\left[-11\ln(2x+3)+9\ln(x+1)\right]_0^1$` },
      { t: "Ergebnis", b: R`$9\ln2-11\ln\frac53\approx0{,}619$` }
    ]}},
    { steps: { title: "8. Uneigentlich", task: R`$\int_0^\infty x\,e^{-3x}\,dx$`, steps: [
      { t: "Stammfunktion (partiell)", b: R`$-\frac x3e^{-3x}-\frac19e^{-3x}$` },
      { t: "Grenzwert", b: R`$b\,e^{-3b}\to0$ und $e^{-3b}\to0$ für $b\to\infty$` },
      { t: "Ergebnis", b: R`$0-\left(-\frac19\right) = \frac19$` }
    ]}},
    { quiz: [
      { type: "mc", q: R`Technik für $\int x^2\ln x\,dx$?`, options: ["partiell", "Substitution", "logarithmisch", "Partialbruch"], answer: 0, explain: R`Produkt verschiedener Typen, $v = \ln x$.` },
      { type: "mc", q: R`Technik für $\int\frac{e^x}{1+e^x}\,dx$?`, options: ["logarithmisch", "partiell", "Partialbruch", "Arkustangens"], answer: 0, explain: R`Der Zähler ist die Ableitung des Nenners: $\ln(1+e^x)+C$` },
      { type: "gap", q: R`$\int_1^ex\ln x\,dx$ = ? (2 Nachkommastellen)`, answer: 2.1, explain: R`$\left[\frac{x^2}2\ln x-\frac{x^2}4\right]_1^e = \frac{e^2+1}4\approx2{,}10$`, tol: 0.01 },
      { type: "gap", q: "Fläche zwischen $y = 4-x^2$ und der x-Achse? (2 Nachkommastellen)", answer: 10.67, explain: R`$\int_{-2}^2(4-x^2)\,dx = \frac{32}3$`, tol: 0.02 }
    ]},
    { callout: "merke", title: "Probe durch Ableiten", body: "Jede Stammfunktion lässt sich in einer Minute prüfen: ableiten und mit dem Integranden vergleichen. Das ist die sicherste Kontrolle in diesem Prüfungsteil." }
  ]
});

C.push({
  id: "ma2-r1-reihen", title: "Reihen und Konvergenz",
  intro: "Eine Reihe ist eine unendliche Summe. Die Frage lautet immer: Kommt eine Zahl heraus oder nicht?",
  sources: ["4. Aufgabenblatt zu Reihen"],
  blocks: [
    { callout: "info", title: "Kam in der letzten Klausur dran", body: "Vier Reihen auf Konvergenz prüfen, 12 von 60 Punkten. Die Lösung steht im Kapitel „Letzte Klausur komplett“." },
    { h3: "Zwei Reihen, die man kennen muss" },
    { math: R`\sum_{n=0}^\infty q^n = \frac1{1-q}\ \text{ für }|q|\lt1 \qquad\qquad \sum_{n=1}^\infty\frac1{n^\alpha}\ \text{ konvergiert genau für }\alpha>1` },
    { p: R`Die <b>harmonische Reihe</b> $\sum\frac1n$ divergiert, obwohl ihre Glieder gegen 0 gehen.` },
    { h3: "Kriterien" },
    { table: { head: ["Kriterium", "Aussage", "Gut für"], rows: [
      ["notwendig", R`$a_n\not\to0$ ⇒ divergent. Umgekehrt folgt nichts!`, "immer zuerst"],
      ["Quotient", R`$\lim\left|\frac{a_{n+1}}{a_n}\right| = q$: $q\lt1$ konvergent, $q>1$ divergent, $q = 1$ keine Aussage`, "$n!$, $a^n$"],
      ["Wurzel", R`$\lim\sqrt[n]{|a_n|} = q$, Auswertung wie oben`, R`$(\dots)^n$`],
      ["Vergleich", R`$|a_n|\le b_n$ und $\sum b_n$ konvergent ⇒ konvergent`, "Brüche aus Polynomen"],
      ["Leibniz", "Vorzeichen wechselt, $|a_n|$ fällt monoton gegen 0 ⇒ konvergent", "$(-1)^n$"],
      ["Integral", R`$\sum f(n)$ und $\int_1^\infty f\,dx$ verhalten sich gleich (f positiv, fallend)`, R`$\frac1{n\ln n}$`]
    ]}},
    { callout: "def", title: "Absolut konvergent", body: R`$\sum|a_n|$ konvergiert. Daraus folgt die normale Konvergenz, aber nicht umgekehrt: $\sum\frac{(-1)^{n-1}}n = \ln2$ konvergiert, aber nicht absolut.` },
    { h3: "Beispiele von Blatt 4" },
    { table: { head: ["Reihe", "Kriterium", "Ergebnis"], rows: [
      [R`$\sum\frac{n^3}{2^n}$`, R`Quotient: $q = \frac12$`, "konvergent (Summe 26)"],
      [R`$\sum\frac{2^n}{n^3}$`, "Quotient: $q = 2$", "divergent"],
      [R`$\sum_{n=0}^\infty\frac{3^n}{n!}$`, R`Quotient: $\frac3{n+1}\to0$`, "konvergent, Summe $e^3$"],
      [R`$\sum\frac{n!}{n^n}$`, R`Quotient: $\left(\frac n{n+1}\right)^n\to\frac1e$`, "konvergent"],
      [R`$\sum\frac{2n+1}{n^3+5n+4}$`, R`Vergleich: $\le\frac{3n}{n^3} = \frac3{n^2}$`, "konvergent"],
      [R`$\sum\left(\frac{(4n-1)(n-1)}{(3n-1)(2n-1)}\right)^n$`, R`Wurzel: $q = \frac46 = \frac23$`, "konvergent"]
    ]}},
    { steps: { title: "Quotientenkriterium", task: R`$\sum\frac{n^3}{2^n}$`, steps: [
      { t: "Quotient", b: R`$\frac{(n+1)^3}{2^{n+1}}\cdot\frac{2^n}{n^3} = \frac12\left(1+\frac1n\right)^3$` },
      { t: "Grenzwert", b: R`$q = \frac12\lt1$, also absolut konvergent` }
    ]}},
    { callout: "trap", title: "Glieder gegen 0 reichen nicht", body: "„Die Glieder gehen gegen 0, also konvergiert die Reihe“ ist falsch. Gegenbeispiel ist die harmonische Reihe." },
    { callout: "merke", title: "Brüche aus Polynomen", body: R`Grad des Nenners minus Grad des Zählers: Bei 0 gehen die Glieder nicht gegen 0. Bei 1 divergent durch Vergleich mit $\frac1n$ (Minorante). Ab 2 konvergent durch Vergleich mit $\frac1{n^2}$ (Majorante).` },
    { quiz: [
      { type: "gap", q: R`$\sum_{n=0}^\infty3\left(\frac25\right)^n$ = ?`, answer: 5, explain: R`$\frac3{1-2/5} = 5$` },
      { type: "mc", q: R`$\sum\frac{n+1}{2n}$: Was gilt?`, options: ["divergent, die Glieder gehen gegen ½", "konvergent gegen ½", "konvergent nach Leibniz", "konvergent nach dem Quotientenkriterium"], answer: 0, explain: "Das notwendige Kriterium ist verletzt." },
      { type: "mc", q: "Das Quotientenkriterium liefert $q = 1$. Was folgt?", options: ["keine Aussage", "Konvergenz", "Divergenz", "Die Summe ist 1"], answer: 0, explain: "Anderes Kriterium nehmen, zum Beispiel Vergleich oder Integral." },
      { type: "mc", q: R`$\sum\frac{(-1)^n}{\sqrt n}$ ist …`, options: ["konvergent, aber nicht absolut", "absolut konvergent", "divergent", "geometrisch"], answer: 0, explain: R`Leibniz greift. Die Beträge haben den Exponenten $\frac12\le1$ und divergieren.` }
    ]}
  ]
});

C.push({
  id: "ma2-r2-potenzreihen", title: "Potenzreihen",
  intro: "Potenzreihen sind Polynome mit unendlich vielen Gliedern. Gefragt sind der <b>Konvergenzradius</b> und die Entwicklung einer gebrochenen Funktion mithilfe der geometrischen Reihe.",
  sources: ["5. und 6. Aufgabenblatt zu Reihen"],
  blocks: [
    { callout: "info", title: "Nicht in der letzten Klausur", body: "Potenzreihen kamen zuletzt nicht vor, stehen aber auf den Aufgabenblättern. Lern zuerst die Konvergenz von Reihen." },
    { h3: "Konvergenzradius" },
    { math: R`P(x) = \sum_{n=0}^\infty a_n(x-x_0)^n \qquad r = \lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right| = \frac1{\lim\sqrt[n]{|a_n|}}` },
    { p: R`Für $|x-x_0|\lt r$ konvergiert die Reihe absolut, für $|x-x_0|>r$ divergiert sie. Die <b>Randpunkte</b> muss man einzeln prüfen.` },
    { callout: "trap", title: "Bruch verkehrt herum", body: R`Beim Radius steht $a_n$ oben, beim Quotientenkriterium $a_{n+1}$. Im Zweifel das Quotientenkriterium samt x aufschreiben und $\lt1$ setzen.` },
    { steps: { title: "Randpunkte untersuchen (Blatt 5)", task: R`$P(x) = \sum_{n=2}^\infty\frac{x^n}{n\ln n}$, Radius $r = 1$`, steps: [
      { t: "x = 1: Integralkriterium", b: R`$\int_2^b\frac{dx}{x\ln x} = \ln(\ln b)-\ln(\ln2)\to\infty$, also divergent` },
      { t: "x = −1: Leibniz", b: R`$\frac1{n\ln n}$ fällt monoton gegen 0, also konvergent` },
      { t: "Ergebnis", b: R`Konvergenz für $-1\le x\lt1$` }
    ]}},
    { p: R`Mit $\frac1{n^2\ln n}$ statt $\frac1{n\ln n}$ konvergiert die Reihe auch bei $x = 1$, denn ab $n = 3$ gilt $\frac1{n^2\ln n}\lt\frac1{n^2}$.` },
    { h3: "Mit der geometrischen Reihe entwickeln" },
    { math: R`\frac1{1-t} = \sum_{n=0}^\infty t^n,\quad|t|\lt1` },
    { steps: { title: "Blatt 6 b)", task: R`$f(x) = \frac4{5+3x}$ um $x_0 = 0$`, steps: [
      { t: "Form 1 minus t herstellen", b: R`$\frac45\cdot\frac1{1-\left(-\frac35x\right)}$` },
      { t: "Reihe", b: R`$\sum_{n=0}^\infty\frac45\left(-\frac35\right)^nx^n$` },
      { t: "Radius", b: R`$\left|\frac35x\right|\lt1$, also $r = \frac53$. Das ist der Abstand zur Polstelle $x = -\frac53$.` }
    ]}},
    { steps: { title: "Blatt 6 d)", task: R`$f(x) = \frac{5-4x}{2x^2+5x+3}$ um $x_0 = 0$`, steps: [
      { t: "Partialbrüche", b: R`$\frac9{x+1}-\frac{22}{2x+3}$ (Rechnung im Training Integralrechnung)` },
      { t: "Einzelreihen", b: R`$9\sum(-1)^nx^n$ und $-\frac{22}3\sum\left(-\frac23\right)^nx^n$` },
      { t: "Koeffizienten", b: R`$a_n = (-1)^n\left(9-\frac{22}3\left(\frac23\right)^n\right)$` },
      { t: "Radius", b: "Der kleinere gewinnt: $r = 1$ (Pol bei $x = -1$)" }
    ]}},
    { h3: "Bekannte Reihen" },
    { table: { head: ["Funktion", "Reihe", "gültig für"], rows: [
      ["$e^x$", R`$\sum\frac{x^n}{n!} = 1+x+\frac{x^2}2+\frac{x^3}6+\dots$`, "alle x"],
      [R`$\sin x$`, R`$x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots$`, "alle x"],
      [R`$\cos x$`, R`$1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$`, "alle x"],
      [R`$\ln(1+x)$`, R`$x-\frac{x^2}2+\frac{x^3}3-\dots$`, R`$-1\lt x\le1$`]
    ]}},
    { p: "Das Abschneiden nach dem linearen Glied ist genau die Linearisierung, die im Varianzfortpflanzungsgesetz steckt." },
    { quiz: [
      { type: "gap", q: R`Konvergenzradius von $\sum\frac{x^n}{3^n}$?`, answer: 3, explain: R`$\left|\frac{a_n}{a_{n+1}}\right| = \frac{3^{n+1}}{3^n} = 3$` },
      { type: "gap", q: R`$f(x) = \frac1{2-x}$ um 0 entwickelt. Koeffizient von $x^2$?`, answer: 0.125, explain: R`$\frac12\sum\left(\frac x2\right)^n$, also $\frac12\cdot\frac14 = \frac18$` },
      { type: "mc", q: "Welchen Radius hat die Reihe von $e^x$?", options: ["∞", "1", "e", "0"], answer: 0, explain: R`$\left|\frac{a_n}{a_{n+1}}\right| = n+1\to\infty$` },
      { type: "gap", q: R`Konvergenzradius der Entwicklung von $\frac1{1+4x}$ um 0?`, answer: 0.25, explain: R`$|4x|\lt1$` }
    ]}
  ]
});

C.push({
  id: "ma2-l1-geraden-ebenen", title: "Geraden und Ebenen",
  intro: "Analytische Geometrie mit einem roten Faden: Die <b>Hesse-Normalform</b> liefert Abstand, Lotfußpunkt und Spiegelpunkt mit einer einzigen Rechnung.",
  sources: ["1. und 2. Aufgabenblatt zur Linearen Algebra"],
  blocks: [
    { callout: "info", title: "Kam in der letzten Klausur dran", body: "Ebene durch drei Punkte (12 P.) und Schnittgerade zweier Ebenen (7 P.). Die Lösung steht im Kapitel „Letzte Klausur komplett“." },
    { h3: "Skalar- und Kreuzprodukt" },
    { math: R`\vec a\cdot\vec b = a_1b_1+a_2b_2+a_3b_3 = |\vec a||\vec b|\cos\varphi \qquad \vec a\times\vec b = \begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}` },
    { p: "Skalarprodukt 0 heißt senkrecht. Das Kreuzprodukt steht senkrecht auf beiden Vektoren, sein Betrag ist der Flächeninhalt des Parallelogramms." },
    { h3: "Formen" },
    { table: { head: ["Form", "Gerade in der Ebene", "Ebene im Raum"], rows: [
      ["Parameter", R`$\vec x = \vec a+t\,\vec r$`, R`$\vec x = \vec a+s\,\vec r_1+t\,\vec r_2$`],
      ["Koordinaten", "$ax+by = c$", "$ax+by+cz = d$"],
      ["Achsenabschnitt", R`$\frac x{x_0}+\frac y{y_0} = 1$`, R`$\frac x{x_0}+\frac y{y_0}+\frac z{z_0} = 1$`],
      ["Hesse", R`$\frac{ax+by-c}{\sqrt{a^2+b^2}} = 0$`, R`$\frac{ax+by+cz-d}{\sqrt{a^2+b^2+c^2}} = 0$`]
    ]}},
    { p: R`Die Koeffizienten der Koordinatenform sind der <b>Normalenvektor</b> $\vec n$.` },
    { callout: "merke", title: "Abstand, Lotfußpunkt, Spiegelpunkt", body: R`Punkt P in die linke Seite einsetzen: $k = \frac{\vec n\cdot\vec p-d}{|\vec n|^2}$. Dann gilt: Abstand $= |k|\cdot|\vec n|$, Lotfußpunkt $= \vec p-k\,\vec n$, Spiegelpunkt $= \vec p-2k\,\vec n$.` },
    { steps: { title: "Blatt 1, Aufgabe 1.1", task: "Gerade durch $A(2;6)$ und $B(7;3)$, Punkt $C(4;1)$.", steps: [
      { t: "Richtung und Normale", b: R`$\vec r = (5;-3)$, dazu senkrecht $\vec n = (3;5)$` },
      { t: "Koordinatenform", b: R`$3x+5y = 3\cdot2+5\cdot6 = 36$` },
      { t: "Achsenabschnitte", b: "$X(12;0)$ und $Y(0;7{,}2)$" },
      { t: "Abstand des Ursprungs", b: R`$\frac{36}{\sqrt{34}} = 6{,}174$` },
      { t: "Abstand von C", b: R`$3\cdot4+5\cdot1-36 = -19$, also $\frac{19}{\sqrt{34}} = 3{,}258$` },
      { t: "Lotfußpunkt von C", b: R`$k = -\frac{19}{34}$: $D = (4;1)+\frac{19}{34}(3;5) = (5{,}676;\ 3{,}794)$` },
      { t: "Spiegelpunkt", b: R`$(4;1)+\frac{38}{34}(3;5) = (7{,}353;\ 6{,}588)$` }
    ]}},
    { steps: { title: "Blatt 2, Aufgabe 2.1", task: "Ebene durch $A(3;-2;4)$, $B(7;6;-5)$, $C(5;-1;3)$. Gerade g durch O und $D(4;2;-1)$.", steps: [
      { t: "Richtungsvektoren", b: R`$\vec{AB} = (4;8;-9)$, $\ \vec{AC} = (2;1;-1)$` },
      { t: "Normalenvektor", b: R`$\vec{AB}\times\vec{AC} = (1;-14;-12)$` },
      { t: "Koordinatenform", b: "$x-14y-12z = 3+28-48 = -17$" },
      { t: "Abstand des Ursprungs", b: R`$\frac{17}{\sqrt{341}} = 0{,}921$` },
      { t: "Schnittpunkt mit g", b: R`$t(4-28+12) = -17$, $t = \frac{17}{12}$, $S = (5{,}667;\ 2{,}833;\ -1{,}417)$` },
      { t: "Schnittwinkel", b: R`$\sin\varphi = \frac{|\vec n\cdot\vec r|}{|\vec n||\vec r|} = \frac{12}{\sqrt{341}\sqrt{21}}$, $\ \varphi = 8{,}15^\circ$` }
    ]}},
    { callout: "trap", title: "Sinus oder Kosinus?", body: "Winkel zwischen Gerade und Ebene: <b>Sinus</b>, weil der Normalenvektor senkrecht auf der Ebene steht. Zwischen zwei Geraden oder zwei Ebenen: Kosinus." },
    { h3: "Schnittgerade zweier Ebenen" },
    { list: [R`Eine Variable frei wählen, zum Beispiel $z = t$, und das 2×2-System nach x und y lösen. Das Ergebnis direkt als $\vec x = \vec p+t\,\vec r$ schreiben.`, R`Schneller: Richtung $\vec r = \vec n_1\times\vec n_2$, dazu ein Punkt mit $z = 0$.`, R`Ist $\vec n_1\times\vec n_2 = \vec0$, sind die Ebenen parallel oder gleich.`] },
    { quiz: [
      { type: "gap", q: "Abstand des Punktes $(5;5)$ von der Geraden $3x+4y = 10$?", answer: 5, explain: R`$\frac{15+20-10}5 = 5$` },
      { type: "mc", q: "Normalenvektor der Ebene $2x-y+3z = 7$?", options: ["(2; −1; 3)", "(2; 1; 3)", "(7; 7; 7)", "(−1; 2; 0)"], answer: 0, explain: "Die Koeffizienten direkt ablesen." },
      { type: "gap", q: R`$(1;2;3)\cdot(4;-5;2)$ = ?`, answer: 0, explain: "4 − 10 + 6 = 0, die Vektoren stehen senkrecht.", tol: 0 },
      { type: "mc", q: "Womit findest du die Koordinatenform einer Ebene aus drei Punkten am schnellsten?", options: ["Kreuzprodukt zweier Richtungsvektoren", "Skalarprodukt der drei Ortsvektoren", "Summe der drei Ortsvektoren", "Mittelpunkt der drei Punkte"], answer: 0, explain: "Es liefert den Normalenvektor. d folgt durch Einsetzen eines Punktes." }
    ]}
  ]
});

C.push({
  id: "ma2-l2-lgs", title: "Lineare Unabhängigkeit, Gauß und Determinanten",
  intro: "Drei Fragen, eine Rechnung: Sind Vektoren unabhängig, ist eine Matrix invertierbar, ist ein Gleichungssystem eindeutig lösbar? Bei quadratischen Matrizen beantwortet das alles die <b>Determinante</b>.",
  sources: ["3. bis 5. Aufgabenblatt zur Linearen Algebra"],
  blocks: [
    { callout: "info", title: "Kam in der letzten Klausur dran", body: "Lineare Hülle und Abhängigkeit (10 P.), Determinante 3×3 (4 P.). Dazu im Teil Fehlerlehre die Frage, wann eine Matrix invertierbar ist." },
    { h3: "Gleichwertige Aussagen für eine n×n-Matrix" },
    { list: [R`$\det A\ne0$`, "$A$ ist invertierbar", R`Die Spalten sind linear unabhängig und bilden eine Basis des $\mathbb R^n$`, R`$A\,x = b$ hat für jedes $b$ genau eine Lösung`, R`$A\,x = 0$ hat nur die Lösung $x = 0$`] },
    { callout: "def", title: "Linear unabhängig", body: R`$\lambda_1\vec v_1+\dots+\lambda_k\vec v_k = \vec0$ geht nur mit lauter Nullen. Sonst lässt sich ein Vektor aus den anderen bauen. Eine <b>Basis</b> ist linear unabhängig und spannt den ganzen Raum auf.` },
    { h3: "Determinante 3×3 (Sarrus)" },
    { math: R`\det A = a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}` },
    { list: [R`$\det(A\,B) = \det A\cdot\det B$, damit auch $\det(AB) = \det(BA)$`, R`$\det(A^T) = \det A$ und $\det(A^{-1}) = \frac1{\det A}$`, R`$\det(A+B)\ne\det A+\det B$ im Allgemeinen`, "Zwei Zeilen tauschen: Vorzeichen wechselt"] },
    { steps: { title: "Blatt 5, Aufgabe 5.1", task: R`$A = \begin{bmatrix}-7&2\\5&-4\end{bmatrix}$, $B = \begin{bmatrix}1&-6\\3&8\end{bmatrix}$`, steps: [
      { t: "Produkte", b: R`$AB = \begin{bmatrix}-1&58\\-7&-62\end{bmatrix}$, $\ BA = \begin{bmatrix}-37&26\\19&-26\end{bmatrix}$` },
      { t: "Determinanten", b: R`$\det A = 18$, $\det B = 26$, $\det(AB) = \det(BA) = 468 = 18\cdot26$` }
    ]}},
    { callout: "info", title: "Produkt gleich Null", body: R`Blatt 4 zeigt: $\begin{bmatrix}6&-3\\-2&1\end{bmatrix}\begin{bmatrix}2&-1\\4&-2\end{bmatrix} = 0$, obwohl keiner der Faktoren Null ist. Aus $AB = 0$ darf man bei Matrizen nicht schließen, dass ein Faktor 0 ist.` },
    { h3: "Gauß-Verfahren" },
    { steps: { title: "Eindeutig lösbar", task: R`$x+2y+z = 8$, $\ 2x-y+3z = 9$, $\ 3x+y-z = 2$`, steps: [
      { t: "x eliminieren", b: R`II − 2·I: $-5y+z = -7$. $\ $ III − 3·I: $-5y-4z = -22$` },
      { t: "y eliminieren", b: "III − II: $-5z = -15$, also $z = 3$" },
      { t: "Rückwärts einsetzen", b: R`$y = 2$, $\ x = 1$` },
      { t: "Probe in I", b: "$1+4+3 = 8$ ✓" }
    ]}},
    { table: { head: ["Letzte Zeile nach Gauß", "Bedeutung"], rows: [
      [R`$c\cdot z = d$ mit $c\ne0$`, "genau eine Lösung"],
      ["$0 = 0$", "unendlich viele Lösungen, eine Variable frei wählen"],
      [R`$0 = d$ mit $d\ne0$`, "keine Lösung"]
    ]}},
    { p: "Die Lösungsmenge eines Systems ist eine spezielle Lösung plus alle Lösungen des homogenen Systems (rechte Seite 0)." },
    { steps: { title: "Linear abhängig?", task: R`$\vec u = (1;0;2)$, $\vec v = (2;1;1)$, $\vec w = (4;1;5)$`, steps: [
      { t: "Determinante der Spaltenmatrix", b: R`$\det\begin{bmatrix}1&2&4\\0&1&1\\2&1&5\end{bmatrix} = 5+4+0-8-1-0 = 0$` },
      { t: "Folgerung", b: R`Linear abhängig, keine Basis. Tatsächlich ist $\vec w = 2\vec u+\vec v$.` }
    ]}},
    { h3: "Lineare Hülle" },
    { p: R`Die <b>lineare Hülle</b> $[\vec u,\vec v,\vec w]$ enthält alle Kombinationen $\alpha\vec u+\beta\vec v+\gamma\vec w$. $\vec b$ gehört dazu, wenn dieses System lösbar ist. Bei $\det\ne0$ ist die Hülle der ganze Raum. Bei $\det = 0$ mit Gauß prüfen: $0 = 0$ heißt ja, $0 = d$ heißt nein.` },
    { quiz: [
      { type: "gap", q: R`$\det\begin{bmatrix}1&2&0\\0&3&1\\2&0&1\end{bmatrix}$ = ?`, answer: 7, explain: R`$1\cdot3\cdot1+2\cdot1\cdot2+0-0-0-0 = 7$` },
      { type: "gap", q: R`$\det A = 4$, $\det B = -3$. $\det(A\,B)$ = ?`, answer: -12, explain: "Determinanten multiplizieren sich." },
      { type: "mc", q: "Nach Gauß steht in der letzten Zeile 0 = 5. Was gilt?", options: ["keine Lösung", "unendlich viele Lösungen", "genau eine Lösung", "z = 5"], answer: 0, explain: "Ein Widerspruch." },
      { type: "mc", q: "Wie viele Vektoren hat eine Basis des dreidimensionalen Raums?", options: ["genau 3", "mindestens 3", "höchstens 3", "beliebig viele"], answer: 0, explain: "Jede Basis eines Vektorraums hat gleich viele Vektoren: die Dimension." }
    ]}
  ]
});

C.push({
  id: "ma2-l3-abbildungen", title: "Lineare Abbildungen und Eigenwerte",
  intro: "Jede Matrix beschreibt eine Abbildung. <b>Eigenvektoren</b> sind die Richtungen, die dabei erhalten bleiben. Das kennst du schon: Die Halbachsen der Fehlerellipse sind genau die Eigenrichtungen der Kovarianzmatrix.",
  sources: ["6. Aufgabenblatt zur Linearen Algebra"],
  blocks: [
    { callout: "info", title: "Nicht in der letzten Klausur", body: "Abbildungen und Eigenwerte kamen zuletzt nicht vor, stehen aber auf den Aufgabenblättern. Lern zuerst Ebenen, Gauß und Determinanten." },
    { h3: "Lineare Abbildung" },
    { p: R`$\varphi$ ist linear, wenn $\varphi(u+v) = \varphi(u)+\varphi(v)$ und $\varphi(\lambda u) = \lambda\varphi(u)$ gilt. In den <b>Spalten</b> der Abbildungsmatrix stehen die Bilder der Einheitsvektoren.` },
    { list: [R`<b>Kern</b>: alle Vektoren, die auf $\vec0$ abgebildet werden`, "<b>Bild</b>: alle Vektoren, die als Ergebnis vorkommen, aufgespannt von den Spalten", R`Dimensionsformel: $\dim\text{Kern}+\dim\text{Bild} = $ Dimension des Ausgangsraums`] },
    { steps: { title: "Blatt 6, Aufgabe 6.2", task: R`$\varphi(1;1) = (5;3;1)$ und $\varphi(1;-1) = (2;1;-3)$. Gesucht: Matrix A und $\varphi(3;-5)$.`, steps: [
      { t: "Einheitsvektoren darstellen", b: R`$e_1 = \frac12[(1;1)+(1;-1)]$, $\ e_2 = \frac12[(1;1)-(1;-1)]$` },
      { t: "Bilder", b: R`$\varphi(e_1) = (3{,}5;\ 2;\ -1)$, $\ \varphi(e_2) = (1{,}5;\ 1;\ 2)$` },
      { t: "Matrix", b: R`$A = \begin{bmatrix}3{,}5&1{,}5\\2&1\\-1&2\end{bmatrix}$` },
      { t: "Bildvektor", b: R`$A\,(3;-5)^T = (3;\ 1;\ -13)^T$` },
      { t: "Kern und Bild", b: R`Die Spalten sind linear unabhängig: Kern $= \{\vec0\}$, Bild ist eine Ebene durch den Ursprung.` }
    ]}},
    { h3: "Eigenwerte und Eigenvektoren" },
    { math: R`A\,x = \lambda\,x,\ x\ne0 \qquad\Leftrightarrow\qquad \det(A-\lambda E) = 0` },
    { p: R`Für 2×2-Matrizen: $\lambda^2-\text{Spur}(A)\,\lambda+\det A = 0$.` },
    { steps: { title: "Blatt 6, Aufgabe 6.5 A", task: R`$A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$`, steps: [
      { t: "Charakteristisches Polynom", b: R`$(2-\lambda)^2-1 = \lambda^2-4\lambda+3$` },
      { t: "Eigenwerte", b: R`$\lambda_1 = 1$, $\ \lambda_2 = 3$` },
      { t: "Eigenvektor zu 1", b: "$(A-E)x = 0$: $x+y = 0$, also $(1;-1)$ und alle Vielfachen" },
      { t: "Eigenvektor zu 3", b: "$(A-3E)x = 0$: $-x+y = 0$, also $(1;1)$" },
      { t: "Probe", b: R`$A\,(1;1)^T = (3;3)^T = 3\,(1;1)^T$ ✓` }
    ]}},
    { table: { head: ["Matrix", "Eigenwerte", "Eigenraum"], rows: [
      [R`$\begin{bmatrix}2&1\\0&2\end{bmatrix}$`, R`$\lambda = 2$ (doppelt)`, "nur eine Richtung: (1; 0)"],
      [R`$\begin{bmatrix}2&0\\0&2\end{bmatrix}$`, R`$\lambda = 2$ (doppelt)`, "die ganze Ebene"],
      [R`$\begin{bmatrix}2&1\\-1&2\end{bmatrix}$`, R`$(2-\lambda)^2 = -1$: keine reellen`, "keiner im Reellen (Drehstreckung)"]
    ]}},
    { callout: "merke", title: "Verbindung zur Fehlerellipse", body: R`Die Eigenwerte von $\begin{bmatrix}q_{xx}&q_{xy}\\q_{xy}&q_{yy}\end{bmatrix}$ sind $\frac12(q_{xx}+q_{yy}\pm w)$. Damit ist $A = \sigma_0\sqrt{\lambda_1}$ und $B = \sigma_0\sqrt{\lambda_2}$. Die Formeln aus Kapitel 9 sind also eine Eigenwertaufgabe.` },
    { quiz: [
      { type: "gap", q: R`Größter Eigenwert von $\begin{bmatrix}4&1\\2&3\end{bmatrix}$?`, answer: 5, explain: R`$\lambda^2-7\lambda+10 = 0$, also 2 und 5` },
      { type: "mc", q: "Was steht in der ersten Spalte der Abbildungsmatrix?", options: ["das Bild des ersten Einheitsvektors", "der erste Eigenvektor", "der Kern der Abbildung", "die Eigenwerte"], answer: 0, explain: R`$A\,e_1$ ist genau die erste Spalte.` },
      { type: "gap", q: R`Summe der Eigenwerte von $\begin{bmatrix}6&2\\2&3\end{bmatrix}$?`, answer: 9, explain: "Die Summe der Eigenwerte ist die Spur: 6 + 3." },
      { type: "mc", q: "Richtig oder falsch? Der Nullvektor ist ein Eigenvektor zu jedem Eigenwert.", options: ["richtig", "falsch"], answer: 1, explain: "Eigenvektoren sind nach Definition vom Nullvektor verschieden." }
    ]}
  ]
});

C.push({
  id: "ma2-k1-klausur-komplett", title: "Letzte Klausur komplett mit Musterlösung",
  intro: "Beide Prüfungsteile mit vollständigem Rechenweg: zuerst Fehlerlehre und Statistik, dann Analysis und Lineare Algebra. Es gibt keine offizielle Lösung, alle Ergebnisse sind nachgerechnet. <b>Rechne erst selbst</b>, dann decke auf.",
  sources: ["Aufgabenstellungen der letzten Klausur Mathematik II (handschriftliche Abschrift, beide Teile)"],
  blocks: [
    { h3: "Aufbau und Punkte" },
    { table: { head: ["Aufgabe", "Thema", "Punkte", "Kapitel"], rows: [
      ["Fehlerlehre 1", "Ankreuzen, Matrix invertieren", "16", "1, 3, 4"],
      ["Fehlerlehre 2", "Gewichtetes Mittel, Nivellement", "10", "3"],
      ["Fehlerlehre 3", "VFG, trigonometrische Höhe", "24", "6"],
      ["Analysis/LinAlg 1", "Ebene durch drei Punkte", "12", "19"],
      ["Analysis/LinAlg 2", "Schnittgerade zweier Ebenen", "7", "19"],
      ["Analysis/LinAlg 3", "Lineare Hülle, Abhängigkeit", "10", "20"],
      ["Analysis/LinAlg 4", "Determinante 3×3", "4", "20"],
      ["Analysis/LinAlg 5", "Drei Integrale", "15", "12 bis 14"],
      ["Analysis/LinAlg 6", "Konvergenz von vier Reihen", "12", "17"]
    ]}},
    { callout: "merke", title: "Wo die Punkte liegen", body: "Im zweiten Teil gibt es 60 Punkte, höchstens 50 werden gewertet. <b>Lineare Algebra bringt 33 davon</b>, Integrale 15 und Reihen 12. Du darfst also 10 Punkte liegen lassen. Fang mit den Aufgaben an, die du sicher kannst." },
    { table: { head: ["Teil", "Erlaubte Hilfsmittel"], rows: [
      ["Fehlerlehre", "Skript, Übungen mit Lösungen, Taschenrechner, selbst geschriebene Zusammenfassung"],
      ["Analysis/LinAlg", "Skript, Formelsammlung, Taschenrechner, Übungen mit Lösungen"]
    ]}},
    { h3: "Fehlerlehre, Aufgabe 1: Fragen (16 P.)" },
    { p: "Teil a: Aussagen auf Richtigkeit prüfen." },
    { table: { head: ["Aussage", "Lösung", "Begründung"], rows: [
      ["Ohne systematische Fehler sind Erwartungswert und wahrer Wert gleich.", "<b>richtig</b>", "Der Unterschied zwischen beiden ist genau der systematische Anteil (Bias)."],
      ["Präzision und Genauigkeit bedeuten dasselbe.", "<b>falsch</b>", "Präzision ist nur die Streuung. Genauigkeit enthält auch die systematische Abweichung."],
      ["Das Gewicht ist umgekehrt proportional zur Standardabweichung.", "<b>falsch</b>", R`Zur <b>Varianz</b>: $p = \frac{\sigma_0^2}{\sigma^2}$`],
      [R`Bei Matrizen gilt immer $A\,B = B\,A$.`, "<b>falsch</b>", "Die Reihenfolge zählt. Oft passt die Dimension umgekehrt nicht einmal."],
      ["Ein Zahlendreher ist ein systematischer Fehler.", "<b>falsch</b>", "Er ist ein grober Fehler."],
      ["Die Varianz-Kovarianz-Matrix ist immer symmetrisch.", "<b>richtig</b>", R`$\sigma_{xy} = \sigma_{yx}$`]
    ]}},
    { steps: { title: "Teil b: Wann ist B invertierbar?", task: R`$B = \begin{bmatrix}4&2&b_{13}\\5&3&1\\6&4&8\end{bmatrix}$. Voraussetzung nennen und den Wert $b_{13}$ finden, für den es keine Inverse gibt.`, steps: [
      { t: "Voraussetzung (b1)", b: R`B ist quadratisch und $\det B\ne0$ (die Matrix ist regulär).` },
      { t: "Determinante nach der ersten Zeile entwickeln", b: R`$\det B = 4\,(3\cdot8-1\cdot4)-2\,(5\cdot8-1\cdot6)+b_{13}\,(5\cdot4-3\cdot6)$` },
      { t: "Zusammenfassen", b: R`$\det B = 80-68+2\,b_{13} = 12+2\,b_{13}$` },
      { t: "Null setzen", b: R`$12+2\,b_{13} = 0$, also $b_{13} = -6$` },
      { t: "Antwort (b2)", b: "Für $b_{13} = -6$ ist die Matrix singulär und nicht invertierbar." },
      { t: "Probe", b: R`Zeile 1 + Zeile 3 $= (10;\ 6;\ 2) = 2\cdot$ Zeile 2. Die Zeilen sind abhängig ✓` }
    ]}},
    { h3: "Fehlerlehre, Aufgabe 2: Fünf Nivellements (10 P.)" },
    { p: R`Fünf Gruppen messen denselben Höhenunterschied mit gleichem Gerät, aber verschieden langen Wegen. Gegeben ist $\sigma_{\Delta H} = \sigma_{1\,\text{km}}\cdot\sqrt{L_{[\text{km}]}}$.` },
    { steps: { title: "Teil a und b", task: "Verfahren wählen und das gewichtete Mittel aller Gruppen berechnen.", steps: [
      { t: "Verfahren (a)", b: "Mittelbildung bei <b>ungleichgenauen</b> Beobachtungen, denn längere Wege sind ungenauer." },
      { t: "Gewichte", b: R`Mit $\sigma_0 = \sigma_{1\,\text{km}}$ kürzt sich die unbekannte Standardabweichung: $p_i = \frac{\sigma_{1\,\text{km}}^2}{\sigma_{1\,\text{km}}^2\cdot L_i} = \frac1{L_i}$` },
      { t: "Konstante abspalten", b: R`$\Delta H_i = 12{,}45\,\text{m}+l_i$, damit rechnest du nur mit Millimetern.` },
      { t: "Summen aus der Tabelle unten", b: R`$\sum p = 4{,}6549$ und $\sum p\,l = 35{,}784$` },
      { t: "Mittel (b)", b: R`$\hat L = 12{,}45\,\text{m}+\frac{35{,}784}{4{,}6549}\,\text{mm} = 12{,}45\,\text{m}+7{,}69\,\text{mm} = 12{,}4577\,\text{m}$` }
    ]}},
    { table: { head: ["Nr.", "ΔH in m", "L in km", "p = 1/L", "l in mm", "p · l"], rows: [
      ["1", "12,4578", "1,2", "0,8333", "7,8", "6,500"],
      ["2", "12,4560", "2,5", "0,4000", "6,0", "2,400"],
      ["3", "12,4584", "0,4", "2,5000", "8,4", "21,000"],
      ["4", "12,4553", "3,0", "0,3333", "5,3", "1,767"],
      ["5", "12,4570", "1,7", "0,5882", "7,0", "4,118"],
      ["Summe", "", "", "4,6549", "", "35,784"]
    ]}},
    { steps: { title: "Weiterrechnen: Standardabweichungen", task: "Der Aufgabentitel nennt auch Standardabweichungen. In der Abschrift wird nur das Mittel verlangt, das hier ist der nächste logische Schritt.", steps: [
      { t: "Verbesserungen", b: R`$v_i = \hat L-\Delta H_i$: $\ -0{,}11;\ +1{,}69;\ -0{,}71;\ +2{,}39;\ +0{,}69$ mm. Probe $\sum pv = 0$ ✓` },
      { t: "Gewichtseinheit", b: R`$\sum pv^2 = 4{,}597$, $\ s_0 = \sqrt{\frac{4{,}597}{5-1}} = 1{,}07\,\text{mm}$. Das ist die Standardabweichung für 1 km.` },
      { t: "Gewichtetes Mittel", b: R`$s_{\hat L} = \frac{1{,}07}{\sqrt{4{,}6549}} = 0{,}50\,\text{mm}$` }
    ]}},
    { callout: "trap", title: "Einfach gemittelt", body: "Das einfache Mittel ist 12,4569 m und liegt 0,8 mm daneben. Die kürzeste Strecke (0,4 km) trägt über die Hälfte des Gesamtgewichts." },
    { h3: "Fehlerlehre, Aufgabe 3: Turmhöhe (24 P.)" },
    { figure: "<svg viewBox=\"0 0 360 240\" role=\"img\" aria-label=\"Punkt A und B auf gleicher Höhe, Zielpunkt T rechts oben, Zenitwinkel zA und zB von der Senkrechten zur Ziellinie\" style=\"width:100%;max-width:360px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M20 190H340\" stroke-dasharray=\"6 5\"/><path d=\"M60 190V70M180 190V70\" stroke-dasharray=\"3 4\"/><path d=\"M60 190L280 50L180 190\"/><path d=\"M60 145A45 45 0 0 1 98 165.8\"/><path d=\"M180 150A40 40 0 0 1 203.2 157.4\"/><path d=\"M280 50H345\" stroke-dasharray=\"6 5\"/><g fill=\"currentColor\"><circle cx=\"60\" cy=\"190\" r=\"3.5\"/><circle cx=\"180\" cy=\"190\" r=\"3.5\"/><circle cx=\"280\" cy=\"50\" r=\"3.5\"/></g><text x=\"60\" y=\"212\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"180\" y=\"212\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"280\" y=\"38\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">T</text><text x=\"120\" y=\"212\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">E</text><text x=\"84\" y=\"138\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">z<tspan dy=\"4\" font-size=\"11\">A</tspan></text><text x=\"200\" y=\"143\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">z<tspan dy=\"4\" font-size=\"11\">B</tspan></text><text x=\"322\" y=\"42\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">H<tspan dy=\"4\" font-size=\"11\">T</tspan></text><text x=\"322\" y=\"212\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">H</text></svg>", caption: "Beide Zenitwinkel werden von der Senkrechten aus gemessen. A und B liegen auf der Höhe H." },
    { steps: { title: "VFG mit vier Messwerten", task: R`$H_T = H+\frac{E}{\tan z_A-\tan z_B}$ mit $E = 30{,}541$ m, $z_A = 71{,}7843$ gon, $z_B = 61{,}5690$ gon, $H = 101{,}234$ m. $\sigma_E = \sigma_H = 1$ cm, $\sigma_z = 3$ mgon. Gesucht: $\sigma_{H_T}$.`, steps: [
      { t: "Hilfswerte (Rechner auf gon)", b: R`$\tan z_A = 2{,}10655$, $\ \tan z_B = 1{,}45024$, $\ N = \tan z_A-\tan z_B = 0{,}65631$` },
      { t: "Höhe von T", b: R`$H_T = 101{,}234+\frac{30{,}541}{0{,}65631} = 101{,}234+46{,}534 = 147{,}768\,\text{m}$` },
      { t: "Ableitung nach H", b: R`$\frac{\partial H_T}{\partial H} = 1$` },
      { t: "Ableitung nach E", b: R`$\frac{\partial H_T}{\partial E} = \frac1N = 1{,}5237$` },
      { t: "Ableitung nach dem Winkel in A (Kettenregel)", b: R`$\frac{\partial H_T}{\partial z_A} = -\frac{E}{N^2}\cdot\frac1{\cos^2z_A} = -\frac{70{,}902}{0{,}18391} = -385{,}53\,\text{m}$` },
      { t: "Ableitung nach dem Winkel in B", b: R`$\frac{\partial H_T}{\partial z_B} = +\frac{E}{N^2}\cdot\frac1{\cos^2z_B} = \frac{70{,}902}{0{,}32225} = +220{,}02\,\text{m}$` },
      { t: "Winkelfehler ins Bogenmaß", b: R`$\sigma_z = 0{,}003\cdot\frac{\pi}{200} = 4{,}7124\cdot10^{-5}$` },
      { t: "Varianzfortpflanzung", b: R`$\sigma_{H_T}^2 = \sigma_H^2+\left(\frac{\partial H_T}{\partial E}\right)^2\sigma_E^2+\left(\frac{\partial H_T}{\partial z_A}\right)^2\sigma_z^2+\left(\frac{\partial H_T}{\partial z_B}\right)^2\sigma_z^2$` },
      { t: "Beiträge in mm", b: R`$10{,}0;\ \ 15{,}2;\ \ 18{,}2;\ \ 10{,}4$` },
      { t: "Ergebnis", b: R`$\sigma_{H_T} = \sqrt{100{,}0+232{,}2+330{,}1+107{,}5} = \sqrt{769{,}7} = 27{,}7\,\text{mm} \approx 2{,}8\,\text{cm}$` }
    ]}},
    { callout: "trap", title: "Drei Stellen, an denen Punkte verloren gehen", body: R`$\sigma_H$ vergessen (dann 25,9 mm). $\sigma_z$ nicht ins Bogenmaß umgerechnet. Das Minus vor $\tan z_B$ übersehen: Die Ableitung nach $z_B$ ist deshalb <b>positiv</b>. Beim Quadrieren fällt das Vorzeichen zwar weg, im Rechenweg wird es aber bewertet.` },
    { h3: "Analysis/LinAlg, Aufgabe 1: Ebene durch drei Punkte (12 P.)" },
    { steps: { title: "Von drei Punkten zur Koordinatenform", task: "$A(1;-1;-3)$, $B(5;-4;2)$, $C(4;-2;-1)$", steps: [
      { t: "Vektoren (a)", b: R`$\vec u = \vec{AB} = \begin{pmatrix}5-1\\-4+1\\2+3\end{pmatrix} = \begin{pmatrix}4\\-3\\5\end{pmatrix}$, $\ \vec v = \vec{AC} = \begin{pmatrix}3\\-1\\2\end{pmatrix}$` },
      { t: "Parameterform (b)", b: R`$\varepsilon:\ \vec x = \begin{pmatrix}1\\-1\\-3\end{pmatrix}+s\begin{pmatrix}4\\-3\\5\end{pmatrix}+t\begin{pmatrix}3\\-1\\2\end{pmatrix}$ mit $s,t\in\mathbb R$` },
      { t: "Normalenvektor (c)", b: R`$\vec u\times\vec v = \begin{pmatrix}(-3)\cdot2-5\cdot(-1)\\5\cdot3-4\cdot2\\4\cdot(-1)-(-3)\cdot3\end{pmatrix} = \begin{pmatrix}-1\\7\\5\end{pmatrix}$` },
      { t: "Rechte Seite mit A", b: R`$-1\cdot1+7\cdot(-1)+5\cdot(-3) = -23$` },
      { t: "Koordinatenform", b: R`$-x+7y+5z = -23$, oder mit $-1$ multipliziert: $\ x-7y-5z = 23$` },
      { t: "Probe mit B und C", b: R`B: $5+28-10 = 23$ ✓ $\ $ C: $4+14+5 = 23$ ✓` }
    ]}},
    { callout: "merke", title: "Probe kostet 20 Sekunden", body: "Setz immer die beiden Punkte ein, die du für die rechte Seite <b>nicht</b> benutzt hast. Stimmt es, ist auch das Kreuzprodukt richtig." },
    { h3: "Analysis/LinAlg, Aufgabe 2: Schnittgerade (7 P.)" },
    { steps: { title: "Zwei Ebenen schneiden", task: R`$\varepsilon_1:\ 4x+3y-2z = 1$ und $\varepsilon_2:\ 5x+4y-3z = 2$`, steps: [
      { t: "Eine Variable frei wählen", b: R`Zwei Gleichungen, drei Unbekannte: $z = t$. $\ $ I: $4x+3y = 1+2t$, $\ $ II: $5x+4y = 2+3t$` },
      { t: "y eliminieren: 4·I − 3·II", b: "$16x-15x = 4+8t-6-9t$, also $x = -2-t$" },
      { t: "y ausrechnen: 4·II − 5·I", b: "$16y-15y = 8+12t-5-10t$, also $y = 3+2t$" },
      { t: "Parameterform", b: R`$g:\ \vec x = \begin{pmatrix}-2\\3\\0\end{pmatrix}+t\begin{pmatrix}-1\\2\\1\end{pmatrix}$` },
      { t: "Probe Stützpunkt", b: R`$4\cdot(-2)+3\cdot3 = 1$ ✓ $\ $ $5\cdot(-2)+4\cdot3 = 2$ ✓` },
      { t: "Probe Richtung", b: R`$-4+6-2 = 0$ ✓ $\ $ $-5+8-3 = 0$ ✓` }
    ]}},
    { p: R`<b>Zweiter Weg:</b> Die Richtung ist das Kreuzprodukt der beiden Normalenvektoren, $(4;3;-2)\times(5;4;-3) = (-1;2;1)$. Dann brauchst du nur noch einen Punkt, zum Beispiel mit $z = 0$. Jeder andere Stützpunkt auf der Geraden ist genauso richtig.` },
    { h3: "Analysis/LinAlg, Aufgabe 3: Lineare Hülle (10 P.)" },
    { callout: "def", title: "Lineare Hülle", body: R`$[\vec u,\vec v,\vec w]$ ist die Menge aller Vektoren $\alpha\vec u+\beta\vec v+\gamma\vec w$. $\vec b$ gehört dazu, wenn das Gleichungssystem $\alpha\vec u+\beta\vec v+\gamma\vec w = \vec b$ <b>mindestens eine</b> Lösung hat.` },
    { steps: { title: "Beide Teile mit einem Gauß", task: R`$\vec u = \begin{pmatrix}5\\-1\\2\end{pmatrix}$, $\vec v = \begin{pmatrix}-3\\7\\-6\end{pmatrix}$, $\vec w = \begin{pmatrix}2\\-6\\5\end{pmatrix}$, $\vec b = \begin{pmatrix}1\\-3\\1\end{pmatrix}$`, steps: [
      { t: "Gleichungen, die mit −α zuerst", b: R`I: $-\alpha+7\beta-6\gamma = -3$, $\ $ II: $5\alpha-3\beta+2\gamma = 1$, $\ $ III: $2\alpha-6\beta+5\gamma = 1$` },
      { t: "α eliminieren", b: R`II + 5·I: $32\beta-28\gamma = -14$. $\ $ III + 2·I: $8\beta-7\gamma = -5$` },
      { t: "β eliminieren", b: R`$4\cdot(8\beta-7\gamma) = 32\beta-28\gamma = -20$. Oben steht aber $-14$: $\ 0 = -6$` },
      { t: "Antwort a", b: "<b>Nein.</b> Das System hat keine Lösung, also gehört b nicht zur linearen Hülle." },
      { t: "Rechte Seite null setzen (b)", b: "Dann bleibt $0 = 0$ übrig. Eine Variable ist frei, es gibt Lösungen außer $(0;0;0)$." },
      { t: "Abhängigkeit angeben", b: R`$\gamma = 8$, $\beta = 7$, $\alpha = 1$: $\ \vec u+7\vec v+8\vec w = \vec0$. Probe Zeile 1: $5-21+16 = 0$ ✓` },
      { t: "Antwort b", b: "<b>Nein</b>, die drei Vektoren sind linear abhängig. Sie liegen in einer Ebene." }
    ]}},
    { p: R`<b>Schneller mit der Determinante:</b> $\det(\vec u,\vec v,\vec w) = 0$, also abhängig. Die Hülle ist dann nur eine Ebene mit $\vec n = \vec u\times\vec v = (-8;24;32)$, gekürzt $(-1;3;4)$. Wegen $\vec n\cdot\vec b = -1-9+4 = -6\ne0$ liegt $\vec b$ nicht darin.` },
    { callout: "merke", title: "Reihenfolge, die Zeit spart", body: R`Erst die Determinante. Ist sie <b>ungleich 0</b>, sind die Vektoren unabhängig und <b>jeder</b> Vektor des Raums gehört zur Hülle. Nur bei 0 musst du $\vec b$ extra prüfen.` },
    { callout: "info", title: "Lesehinweis zur Abschrift", body: R`Die mittlere Zahl von $\vec b$ ist auf dem Foto nicht ganz eindeutig (−3 oder −2). Die Antwort ist in beiden Fällen dieselbe: Mit −2 ergibt $\vec n\cdot\vec b = -3\ne0$.` },
    { h3: "Analysis/LinAlg, Aufgabe 4: Determinante (4 P.)" },
    { steps: { title: "Regel von Sarrus", task: R`$A = \begin{bmatrix}1&-2&1\\-5&1&-2\\2&-7&5\end{bmatrix}$`, steps: [
      { t: "Drei Diagonalen nach rechts unten", b: R`$1\cdot1\cdot5 = 5$, $\ (-2)\cdot(-2)\cdot2 = 8$, $\ 1\cdot(-5)\cdot(-7) = 35$. Summe $48$` },
      { t: "Drei Diagonalen nach links unten", b: R`$1\cdot1\cdot2 = 2$, $\ 1\cdot(-2)\cdot(-7) = 14$, $\ (-2)\cdot(-5)\cdot5 = 50$. Summe $66$` },
      { t: "Ergebnis", b: R`$\det A = 48-66 = -18$` }
    ]}},
    { h3: "Analysis/LinAlg, Aufgabe 5: Drei Integrale (15 P.)" },
    { steps: { title: "5a: Potenzregel (5 P.)", task: R`$\int_0^1\left(3\sqrt[4]{x}-2x^5\right)dx$`, steps: [
      { t: "Wurzel als Potenz", b: R`$\sqrt[4]x = x^{1/4}$` },
      { t: "Stammfunktion", b: R`$3\cdot\frac{x^{5/4}}{5/4}-2\cdot\frac{x^6}6 = \frac{12}5x^{5/4}-\frac13x^6$` },
      { t: "Grenzen", b: R`$\left(\frac{12}5-\frac13\right)-0 = \frac{36-5}{15} = \frac{31}{15}\approx2{,}067$` }
    ]}},
    { p: R`In der Abschrift reicht der Wurzelstrich optisch bis über $2x^5$. Gemeint sein kann nur $\sqrt[4]x$, denn $x-2x^5$ wäre bei $x = 1$ negativ und die Wurzel nicht definiert.` },
    { steps: { title: "5b: Substitution (6 P.)", task: R`$\int x^2\sqrt{1+x^3}\,dx$`, steps: [
      { t: "Innere Funktion", b: R`$t = 1+x^3$, $\ \frac{dt}{dx} = 3x^2$, also $x^2\,dx = \frac13dt$` },
      { t: "Einsetzen", b: R`$\frac13\int\sqrt t\,dt = \frac13\cdot\frac23\,t^{3/2}+C$` },
      { t: "Zurück", b: R`$\frac29\left(1+x^3\right)^{3/2}+C$` },
      { t: "Probe durch Ableiten", b: R`$\frac29\cdot\frac32\sqrt{1+x^3}\cdot3x^2 = x^2\sqrt{1+x^3}$ ✓` }
    ]}},
    { steps: { title: "5c: Partielle Integration (4 P.)", task: R`$\int x\ln x\,dx$`, steps: [
      { t: "Wahl", b: R`$v = \ln x$ wird abgeleitet: $v' = \frac1x$. $\ u' = x$ wird integriert: $u = \frac{x^2}2$` },
      { t: "Formel", b: R`$\frac{x^2}2\ln x-\int\frac{x^2}2\cdot\frac1x\,dx = \frac{x^2}2\ln x-\frac12\int x\,dx$` },
      { t: "Ergebnis", b: R`$\frac{x^2}2\ln x-\frac{x^2}4+C$` }
    ]}},
    { callout: "trap", title: "Die Konstante", body: "Bei 5b und 5c stehen keine Grenzen. Das <b>+ C</b> gehört zum Ergebnis." },
    { h3: "Analysis/LinAlg, Aufgabe 6: Vier Reihen (12 P.)" },
    { table: { head: ["Reihe", "Begründung", "Antwort"], rows: [
      [R`$\sum_{n=0}^\infty\left(\frac47\sqrt3\right)^n$`, R`Geometrisch mit $q = \frac47\sqrt3 = 0{,}9897\lt1$. Ohne Rechner: $q^2 = \frac{48}{49}\lt1$`, "<b>konvergent</b>"],
      [R`$\sum_{n=1}^\infty\frac{n-1}{2n}$`, R`$a_n\to\frac12\ne0$, das notwendige Kriterium ist verletzt.`, "<b>divergent</b>"],
      [R`$\sum_{n=1}^\infty\frac{n+1}{n^2}$`, R`$\frac{n+1}{n^2}>\frac n{n^2} = \frac1n$. Die harmonische Reihe ist eine divergente Minorante.`, "<b>divergent</b>"],
      [R`$\sum_{n=1}^\infty(-1)^n\frac{n+1}{n^2}$`, R`Leibniz: alternierend, $\frac{n+1}{n^2}$ fällt monoton gegen 0.`, "<b>konvergent</b>"]
    ]}},
    { steps: { title: "6d sauber begründen", task: R`$\sum(-1)^n\,\frac{n+1}{n^2}$: Leibniz verlangt drei Dinge.`, steps: [
      { t: "Vorzeichen wechselt", b: "Das macht der Faktor $(-1)^n$." },
      { t: "Nullfolge", b: R`$\frac{n+1}{n^2} = \frac1n+\frac1{n^2}\to0$` },
      { t: "Monoton fallend", b: R`$\frac1n$ und $\frac1{n^2}$ fallen beide, also auch ihre Summe.` },
      { t: "Schluss", b: "Konvergent nach Leibniz. Nach 6c aber <b>nicht absolut</b> konvergent." }
    ]}},
    { callout: "merke", title: "Welches Kriterium zuerst?", body: R`1. Gehen die Glieder gegen 0? Wenn nein: divergent, fertig. $\ $ 2. Steht $(\dots)^n$ da: geometrisch oder Wurzel. $\ $ 3. $(-1)^n$: Leibniz. $\ $ 4. Bruch aus Polynomen: Differenz der Grade. Bei 1 divergent (Vergleich mit $\frac1n$), ab 2 konvergent (Vergleich mit $\frac1{n^2}$).` },
    { h3: "Dieselbe Klausur mit anderen Zahlen" },
    { p: "Eigene Aufgaben nach demselben Muster. Rechne auf Papier und gib nur das Ergebnis ein." },
    { quiz: [
      { type: "gap", q: R`$\begin{bmatrix}2&1&c\\3&2&4\\1&1&5\end{bmatrix}$: Für welches $c$ gibt es keine Inverse?`, answer: -1, explain: R`$\det = 2\cdot6-1\cdot11+c\cdot1 = 1+c = 0$` },
      { type: "gap", q: "Zwei Nivellements: 8,214 m über 1,0 km und 8,220 m über 0,5 km. Gewichtetes Mittel?", answer: 8.218, unit: "m", explain: R`$p = 1$ und $2$: $\ 8{,}214+\frac{2\cdot6}{3}\,\text{mm} = 8{,}218\,\text{m}$`, tol: 0.0004 },
      { type: "mc", q: R`$H_T = H+\frac{E}{\tan z_A-\tan z_B}$. Welches Vorzeichen hat die Ableitung nach $z_B$?`, options: ["plus", "minus", "sie ist null", "das hängt von E ab"], answer: 0, explain: R`Der Nenner bekommt ein Minus aus der äußeren und eins vor $\tan z_B$. Zusammen plus.` },
      { type: "gap", q: "Ebene durch $A(2;1;0)$, $B(4;2;-1)$, $C(3;4;2)$ in der Form $x-y+z = d$. Wie groß ist $d$?", answer: 1, explain: R`$(2;1;-1)\times(1;3;2) = (5;-5;5)$, gekürzt $(1;-1;1)$. A einsetzen: $2-1+0 = 1$` },
      { type: "mc", q: "Richtung der Schnittgeraden von $2x+y-z = 3$ und $x+y+z = 4$?", options: ["(2; −3; 1)", "(3; 2; 0)", "(2; 1; −1)", "(1; 1; 1)"], answer: 0, explain: R`$(2;1;-1)\times(1;1;1) = (2;-3;1)$. Ein Stützpunkt ist $(-1;5;0)$.` },
      { type: "mc", q: R`$\vec u = (1;3;2)$, $\vec v = (2;1;5)$, $\vec w = (4;7;9)$. Was gilt?`, options: [R`abhängig, denn $\vec w = 2\vec u+\vec v$`, "unabhängig", "sie bilden eine Basis", R`$\det\ne0$`], answer: 0, explain: R`$2\cdot(1;3;2)+(2;1;5) = (4;7;9)$` },
      { type: "mc", q: R`Drei Vektoren im Raum haben $\det\ne0$. Gehört $\vec b = (7;1;-4)$ zu ihrer linearen Hülle?`, options: ["ja, jeder Vektor gehört dazu", "nein", R`nur wenn $\vec b = \vec0$ ist`, "das kann man nicht sagen"], answer: 0, explain: "Drei unabhängige Vektoren spannen den ganzen Raum auf." },
      { type: "gap", q: R`$\det\begin{bmatrix}2&1&3\\1&-1&0\\4&2&1\end{bmatrix}$ = ?`, answer: 15, explain: "$(-2+0+6)-(-12+0+1) = 4+11 = 15$" },
      { type: "gap", q: R`$\int_0^1\left(6\sqrt x-4x^3\right)dx$ = ?`, answer: 3, explain: R`$\left[4x^{3/2}-x^4\right]_0^1 = 4-1$` },
      { type: "mc", q: R`$\int x\sqrt{4+x^2}\,dx$ = ?`, options: [R`$\frac13(4+x^2)^{3/2}+C$`, R`$\frac23(4+x^2)^{3/2}+C$`, R`$\frac12x^2\sqrt{4+x^2}+C$`, R`$\frac29(4+x^2)^{3/2}+C$`], answer: 0, explain: R`$t = 4+x^2$, $x\,dx = \frac12dt$, also $\frac12\cdot\frac23t^{3/2}$` },
      { type: "mc", q: R`$\int x^2\ln x\,dx$ = ?`, options: [R`$\frac{x^3}3\ln x-\frac{x^3}9+C$`, R`$\frac{x^3}3\ln x-\frac{x^3}3+C$`, R`$2x\ln x+x+C$`, R`$\frac{x^3}3\cdot\frac1x+C$`], answer: 0, explain: R`$\frac{x^3}3\ln x-\int\frac{x^2}3dx$` },
      { type: "mc", q: R`$\sum_{n=1}^\infty\frac{n+2}{n^3}$ ist …`, options: [R`konvergent, Vergleich mit $\frac3{n^2}$`, R`divergent, Vergleich mit $\frac1n$`, "divergent, keine Nullfolge", "nur nach Leibniz konvergent"], answer: 0, explain: R`$n+2\le3n$, also $\frac{n+2}{n^3}\le\frac3{n^2}$` },
      { type: "mc", q: R`$\sum_{n=1}^\infty\frac{3n}{n+4}$ ist …`, options: ["divergent, die Glieder gehen gegen 3", "konvergent gegen 3", "konvergent nach Leibniz", "geometrisch"], answer: 0, explain: "Das notwendige Kriterium ist verletzt." },
      { type: "mc", q: R`$\sum_{n=0}^\infty\left(\frac35\sqrt3\right)^n$ ist …`, options: ["divergent", "konvergent", "konvergent, aber nicht absolut", "eine alternierende Reihe"], answer: 0, explain: R`$q^2 = \frac{27}{25}>1$, also $q>1$` }
    ]}
  ]
});

CONTENT.ma2.cheatsheet = {
  lead: "Mathematik II auf zwei Seiten. Rechner auf gon für Fehlerlehre (1 bis 8), auf RAD für Integrale (9 bis 11). Zuletzt erlaubt: Fehlerlehre mit Skript, Übungen und selbst geschriebener Zusammenfassung, Analysis mit Skript, Übungen und Formelsammlung.",
  sections: [
    { title: "1 · Begriffe zum Ankreuzen", blocks: [
      { list: [R`Bias $\delta = \mu-\tilde L$, Messabweichung $\varepsilon = L-\mu$, Verbesserung $v = \hat L-L$`, "grob: Irrtum. Systematisch: immer gleich. Zufällig: wechselt", "Wiederholen hilft <b>nur</b> gegen zufällige Fehler", R`$\sigma^2 = E(\varepsilon^2)$, $\text{MSE} = \sigma^2+\delta^2$`, R`$\pm1\sigma$: 68,3 %, $\pm2\sigma$: 95,5 %, $\pm3\sigma$: 99,7 %`, "unabhängig ⇒ Diagonalmatrix, <b>nicht</b> Einheitsmatrix"] }
    ]},
    { title: "2 · Mittelwert, gleichgenau", blocks: [
      { math: R`s_L = \sqrt{\tfrac{\sum v^2}{n-1}} \quad s_{\hat L} = \tfrac{s_L}{\sqrt n} \quad n\ge\left(\tfrac{s_L}{s_{\text{soll}}}\right)^2` },
      { list: [R`Anzahl immer <b>aufrunden</b>, Probe $\sum v = 0$`, R`Winkel aus n Sätzen: $\sigma_w = \sqrt2\,\sigma_r/\sqrt n$`, R`Wahrer Wert bekannt: $s = \sqrt{\sum\varepsilon^2/n}$`] }
    ]},
    { title: "3 · Gewichtetes Mittel", blocks: [
      { math: R`p_i = \tfrac{\sigma_0^2}{\sigma_i^2} \quad \hat L = \tfrac{\sum pL}{\sum p} \quad s_0 = \sqrt{\tfrac{\sum pv^2}{n-1}}` },
      { math: R`s_{\hat L} = \tfrac{s_0}{\sqrt{\sum p}} \quad s_{L_i} = \tfrac{s_0}{\sqrt{p_i}} \quad \sum pv = 0` },
      { list: [R`Nivellement mit $\sigma = \sigma_{1\,\text{km}}\sqrt L$: $\ p = \frac1L$ (L in km)`] }
    ]},
    { title: "4 · Matrizen", blocks: [
      { math: R`\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1} = \tfrac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}` },
      { list: [R`Prüfung: $M\cdot M^{-1} = E$`, R`$(m,n)\cdot(n,p) = (m,p)$, $AB\ne BA$, $A+B = B+A$`, R`$(AB)^T = B^TA^T$, $\ Ax = b\Rightarrow x = A^{-1}b$`, R`Klausur: $\begin{bmatrix}2&2\\9&8\end{bmatrix}^{-1} = \begin{bmatrix}-4&1\\4{,}5&-1\end{bmatrix}$`] }
    ]},
    { title: "5 · Varianzfortpflanzung (Aufgabe 3)", blocks: [
      { math: R`\sigma_x^2 = \sum\left(\tfrac{\partial f}{\partial L_i}\right)^2\sigma_i^2 \qquad \Sigma_{XX} = F\,\Sigma_{LL}F^T` },
      { recipe: { title: "Ablauf", steps: ["Funktion, Messgrößen markieren", "partiell ableiten, Zahlen einsetzen (gon)", R`Winkel-σ in rad: $\cdot\frac\pi{200}$, 1 mgon = $1{,}5708\cdot10^{-5}$`, "Beiträge in mm, quadrieren, addieren, Wurzel"] } },
      { list: [R`Ergebnis ist ein Winkel: am Ende $\cdot\frac{200}\pi$`, R`Summe/Differenz: $\sqrt{\sigma_1^2+\sigma_2^2}$, Nivellement: $\sigma_{1\text{km}}\sqrt L$`, R`Numerisch: $\frac{f(L+\Delta)-f(L)}\Delta$, in m/gon kein rad nötig`, "F: Zeile je Ergebnis, Spalte je Messung"] }
    ]},
    { title: "6 · Ableitungen für das VFG", blocks: [
      { table: { head: ["Funktion", "Ableitungen"], rows: [
        [R`$s = \sqrt{a^2+b^2}$`, R`$\frac as,\ \frac bs$`],
        [R`$c = \sqrt{a^2+b^2-2ab\cos\gamma}$`, R`$\frac{a-b\cos\gamma}c,\ \frac{b-a\cos\gamma}c,\ \frac{ab\sin\gamma}c$`],
        [R`$\gamma = \arccos u$, $u = \frac{a^2+b^2-c^2}{2ab}$`, R`$\frac{-1}{\sqrt{1-u^2}}\cdot\left\{\frac1b-\frac ua,\ \frac1a-\frac ub,\ \frac{-c}{ab}\right\}$`],
        [R`$x = s\cos t$, $y = s\sin t$`, R`$\cos t,\ -s\sin t$ und $\sin t,\ s\cos t$`],
        [R`$h = S\cos z+i-t$`, R`$\cos z,\ -S\sin z,\ 1,\ -1$`]
      ]}},
      { p: "Winkel, der in zwei Gliedern steht: beide ableiten. Rechter Winkel mit Fehler: Kosinussatz, nicht Pythagoras." }
    ]},
    { title: "7 · Doppelmessungen", blocks: [
      { math: R`s_L = \sqrt{\tfrac{\sum d^2}{2n}} \quad s_0 = \sqrt{\tfrac{\sum pd^2}{2n}} \quad \text{Mittel: }\tfrac{s_0}{\sqrt{2p}}` },
      { list: [R`Nivellement: $p = \frac1{L[\text{km}]}$, $s_0$ = 1 km <b>einfach</b>`, R`<b>Doppel</b>nivellement: zusätzlich $:\sqrt2$`, "n = Anzahl der Paare"] }
    ]},
    { title: "8 · Fehlerellipse", blocks: [
      { math: R`w = \sqrt{(q_{xx}-q_{yy})^2+4q_{xy}^2}` },
      { math: R`A,B = \sigma_0\sqrt{\tfrac12(q_{xx}+q_{yy}\pm w)} \quad \sigma_P = \sigma_0\sqrt{q_{xx}+q_{yy}}` },
      { math: R`\tan2\theta = \tfrac ZN = \tfrac{2q_{xy}}{q_{xx}-q_{yy}}` },
      { list: [R`$Z>0,N>0$: $t_R$. $\ N\lt0$: $t_R+200$. $\ Z\lt0,N>0$: $t_R+400$`, R`Erst Quadrant, <b>dann halbieren</b>. Probe: $A^2+B^2 = \sigma_P^2$`, "Sortierung des Vektors X beachten (y oder x zuerst?)", "$q_{xx}>q_{yy}$: θ nahe 0/200, sonst nahe 100 gon"] }
    ]},
    { title: "9 · Grundintegrale", blocks: [
      { table: { head: ["f", "F", "f", "F"], rows: [
        [R`$x^\alpha$`, R`$\frac{x^{\alpha+1}}{\alpha+1}$`, R`$\frac1x$`, R`$\ln|x|$`],
        ["$e^{ax}$", R`$\frac1ae^{ax}$`, R`$\ln x$`, R`$x\ln x-x$`],
        [R`$\sin x$`, R`$-\cos x$`, R`$\cos x$`, R`$\sin x$`],
        [R`$\tan x$`, R`$-\ln|\cos x|$`, R`$\frac1{\cos^2x}$`, R`$\tan x$`],
        [R`$\frac1{1+x^2}$`, R`$\arctan x$`, R`$\frac1{\sqrt{1-x^2}}$`, R`$\arcsin x$`],
        [R`$\sin^2x$`, R`$\frac{x-\sin x\cos x}2$`, R`$\cos^2x$`, R`$\frac{x+\sin x\cos x}2$`]
      ]}},
      { list: [R`$\int_a^bf\,dx = F(b)-F(a)$, Grenzen tauschen: Minus`, "Flächeninhalt: Nullstellen, Abschnitte, Beträge", "Zwischen Kurven: oben minus unten"] }
    ]},
    { title: "10 · Integrationstechniken", blocks: [
      { math: R`\int u'v\,dx = uv-\int uv'\,dx` },
      { list: ["v (ableiten): ln, Arkus, Potenz vor sin, cos, eˣ", "ln allein: $u' = 1$. Kommt I zurück: nach I auflösen"] },
      { math: R`\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt \quad \int\tfrac{f'}f\,dx = \ln|f|` },
      { list: ["Grenzen mit umrechnen <b>oder</b> zurücksubstituieren", R`$\sqrt x = t$: $dx = 2t\,dt$. $\ \sqrt{1-x^2}$: $x = \sin t$`, "Polynombruch: Nenner zerlegen, Partialbrüche, ln", "Probe: ableiten"] }
    ]},
    { title: "11 · Uneigentliche Integrale", blocks: [
      { list: [R`Kritische Grenze durch b ersetzen, integrieren, $\lim$ bilden`, R`$\int_1^\infty x^{-\alpha}dx$: konvergent für $\alpha>1$`, R`$\int_0^1x^{-\alpha}dx$: konvergent für $\alpha\lt1$. $\frac1x$: beide divergent`, R`$a\ln a\to0$ für $a\to0$, $\ b\,e^{-b}\to0$, $\ \arctan b\to\frac\pi2$`, "Pol im Intervall: aufteilen"] }
    ]},
    { title: "12 · Reihen", blocks: [
      { list: [R`$\sum q^n = \frac1{1-q}$ für $|q|\lt1$. $\sum\frac1{n^\alpha}$: konvergent für $\alpha>1$`, R`$a_n\not\to0$: divergent. Quotient/Wurzel: $q\lt1$ konvergent, $q = 1$ offen`, "Leibniz: alternierend, $|a_n|$ monoton gegen 0", "Polynombruch, Gradunterschied: 0 oder 1 divergent, ab 2 konvergent", R`Radius $r = \lim\left|\frac{a_n}{a_{n+1}}\right|$, Randpunkte einzeln prüfen`] }
    ]},
    { title: "13 · Lineare Algebra", blocks: [
      { list: [R`Ebene ABC: $\vec n = \vec{AB}\times\vec{AC}$, $d = \vec n\cdot\vec a$, Probe mit B und C`, R`Schnittgerade: $\vec r = \vec n_1\times\vec n_2$, Punkt mit $z = 0$`, R`$\vec b$ in der Hülle: $\alpha\vec u+\beta\vec v+\gamma\vec w = \vec b$ lösbar. $\det\ne0$: immer ja`, R`Abstand Punkt–Gerade/Ebene: $\frac{|\vec n\cdot\vec p-d|}{|\vec n|}$, Lotfußpunkt $\vec p-\frac{\vec n\cdot\vec p-d}{|\vec n|^2}\vec n$`, R`Gerade/Ebene: $\sin\varphi = \frac{|\vec n\cdot\vec r|}{|\vec n||\vec r|}$`, R`$\det A\ne0$: invertierbar, unabhängig, eindeutig lösbar`, "Gauß: $0 = 0$ unendlich viele, $0 = d$ keine Lösung", R`Eigenwerte 2×2: $\lambda^2-\text{Spur}\,\lambda+\det = 0$`] }
    ]},
    { title: "14 · Musterrechnung: Fehlerellipse (2022)", blocks: [
      { p: R`$q_{xx} = 101{,}3672$, $q_{yy} = 22{,}2405$, $q_{xy} = -13{,}5540$, $\sigma_0 = 2$ mm` },
      { list: [R`$w = 83{,}641$, $\ A = 20{,}4$ mm, $\ B = 8{,}9$ mm`, R`$Z = -27{,}1$, $N = +79{,}1$: $\ 2\theta = -21{,}012+400 = 378{,}988$`, R`$\theta = 189{,}494$ gon`] }
    ]},
    { title: "15 · Musterrechnung: VFG Strecke über den See (2024)", blocks: [
      { p: R`$s_1 = 65{,}56\pm0{,}05$ m, $s_2 = 52{,}17\pm0{,}04$ m, $\gamma = 100\pm0{,}05$ gon` },
      { table: { head: ["Messung", "Ableitung", "σ", "Beitrag"], rows: [
        ["$s_1$", R`$\frac{s_1}s = 0{,}7825$`, "50 mm", "39,1 mm"],
        ["$s_2$", R`$\frac{s_2}s = 0{,}6227$`, "40 mm", "24,9 mm"],
        [R`$\gamma$`, R`$\frac{s_1s_2}s = 40{,}822$ m`, R`$7{,}854\cdot10^{-4}$`, "32,1 mm"]
      ]}},
      { p: R`$s = 83{,}784$ m, $\ \sigma_s = \sqrt{39{,}1^2+24{,}9^2+32{,}1^2} = 56{,}4$ mm` }
    ]},
    { title: "16 · Musterrechnung: VFG Polygonzug (2023)", blocks: [
      { math: R`\Delta x = s_1\cos t_{12}+s_2\cos t_{23}` },
      { table: { head: ["Messung", "Ableitung", "Beitrag"], rows: [
        [R`$s_1,\ s_2$`, R`$\cos t_{12},\ \cos t_{23}$`, "8,9 und 5,7 mm"],
        [R`$\beta_1$`, R`$-s_1\sin t_{12}-s_2\sin t_{23}$`, "−11,1 mm"],
        [R`$\beta_2$`, R`$-s_2\sin t_{23}$`, "−8,0 mm"]
      ]}},
      { p: R`$\sigma = 17{,}3$ mm. $\beta_1$ dreht beide Strecken, deshalb zwei Glieder.` }
    ]},
    { title: "17 · Gelöste Integrale: partiell", blocks: [
      { table: { head: ["Integrand", "Stammfunktion"], rows: [
        [R`$x\,e^x$`, R`$(x-1)\,e^x$`],
        ["$x^2e^x$", R`$(x^2-2x+2)\,e^x$`],
        [R`$x\cos x$`, R`$x\sin x+\cos x$`],
        [R`$x\sin x$`, R`$-x\cos x+\sin x$`],
        [R`$x^a\ln x$`, R`$\frac{x^{a+1}}{a+1}\left(\ln x-\frac1{a+1}\right)$`],
        [R`$(\ln x)^2$`, R`$x\left((\ln x)^2-2\ln x+2\right)$`],
        [R`$\sin x\,e^{-x}$`, R`$-\frac12(\sin x+\cos x)\,e^{-x}$`]
      ]}}
    ]},
    { title: "18 · Gelöste Integrale: Substitution", blocks: [
      { table: { head: ["Integrand", "Stammfunktion"], rows: [
        [R`$x\sqrt{1+x^2}$`, R`$\frac13(1+x^2)^{3/2}$`],
        [R`$x\,e^{-x^2}$`, R`$-\frac12e^{-x^2}$`],
        [R`$\frac{\ln x}x$`, R`$\frac12(\ln x)^2$`],
        [R`$\frac1{x\ln x}$`, R`$\ln|\ln x|$`],
        [R`$e^{\sqrt x}$`, R`$2(\sqrt x-1)\,e^{\sqrt x}$`],
        [R`$\frac x{\sqrt{1-x^2}}$`, R`$-\sqrt{1-x^2}$`],
        [R`$\sqrt{1-x^2}$`, R`$\frac12\left(\arcsin x+x\sqrt{1-x^2}\right)$`]
      ]}}
    ]},
    { title: "19 · Musterrechnung: Aufgabe 2 (2023, 2024)", blocks: [
      { list: [R`Doppelnivellement: $\sum\frac{d^2}L = 8{,}089$, $n = 6$: $s_0 = \sqrt{\frac{8{,}089}{12}} = 0{,}82$, doppelt $0{,}58$ mm`, R`Fünf Strecken: $\sum v^2 = 1269{,}2$: $s = \sqrt{\frac{1269{,}2}4} = 17{,}8$, Mittel $\frac{17{,}8}{\sqrt5} = 8{,}0$ mm`, R`Sätze: $n = \frac{2\cdot0{,}7^2}{0{,}5^2} = 3{,}92$, also 4`] }
    ]},
    { title: "20 · Musterrechnung: letzte Klausur", blocks: [
      { list: [R`Turmhöhe: $H_T = H+\frac EN$, $N = \tan z_A-\tan z_B$. Ableitungen: $1$, $\frac1N$, $-\frac E{N^2\cos^2z_A}$, $+\frac E{N^2\cos^2z_B}$. Ergebnis $27{,}7$ mm`, R`Singulär: $\det B = 12+2b_{13} = 0$, $b_{13} = -6$`, "Ebene: $x-7y-5z = 23$. Gerade: $(-2;3;0)+t(-1;2;1)$", R`$\int x^2\sqrt{1+x^3}\,dx = \frac29(1+x^3)^{3/2}+C$`, R`$\sum\frac{n+1}{n^2}$ divergent, mit $(-1)^n$ konvergent (Leibniz)`] }
    ]},
    { title: "21 · Sätze, die Punkte bringen", blocks: [
      { list: ["„Der rechte Winkel ist fehlerbehaftet, deshalb der Kosinussatz.“", "„Matrix mal Inverse muss die Einheitsmatrix ergeben.“", "„Die Beobachtungen sind unabhängig, die Kovarianzen sind null.“", "„Z negativ, N positiv: vierter Quadrant.“", "„Der Grenzwert existiert, das Integral konvergiert.“", "„Der Zähler ist die Ableitung des Nenners.“"] }
    ]},
    { title: "22 · Letzte Kontrolle", blocks: [
      { list: ["Rechner: gon für Fehlerlehre, RAD für Integrale", "σ oder σ²? In Σ und Q stehen Varianzen", "Einzelmessung oder Mittel? Einfach oder doppelt?", "Einheiten vor dem Quadrieren angleichen", "Ergebnis plausibel: σ nicht kleiner als der größte Beitrag", "Antwortsatz mit geforderter Stellenzahl"] }
    ]}
  ]
};
})();
