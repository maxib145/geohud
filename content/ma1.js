/* Mathematik I – Interaktives Lernskript + Klausur-Cheatsheet
   Teil 1 Trigonometrie (Kapitel 1 bis 9), Teil 2 Analysis (Kapitel 10 bis 18), Reihenfolge wie in den Altklausuren.
   Die IDs ma1-t1 … ma1-t7 und ma1-a1 … ma1-a5 stammen aus den alten Missionen und dürfen sich nicht ändern (Lesefortschritt).
   Quellen: Skripte, Aufgaben- und Übungsblätter, Altklausuren mit Musterlösungen. */
window.CONTENT = window.CONTENT || {};
(function(){
const R = String.raw;
CONTENT.ma1 = {
  title: "Mathematik I",
  lead: "Trigonometrie (Kapitel 1 bis 9) und Analysis (10 bis 18). Die Klausurkapitel stehen in der Reihenfolge der Altklausuren, dazu Grundlagen und je ein Klausurtraining mit neuen Zahlen.",
  sources: [
    "Skripte Trigonometrie und Analysis, Kapitelfolien Analysis",
    "Aufgabenblätter Trigonometrie 1 bis 14, Übungsblätter Analysis 1 bis 6, eigene Spickzettel",
    "Altklausuren Trigonometrie und Analysis mit Musterlösungen"
  ],
  chapters: []
};
const C = CONTENT.ma1.chapters;

C.push({
  id: "ma1-g1-dreiecke", title: "Grundlagen: Ebene Dreiecke",
  intro: "Das Fundament für Aufgabe 1 und für viele Wahr/Falsch-Fragen. Du lernst, wie man an den gegebenen Stücken sofort das richtige Verfahren erkennt: rechtwinklig, <b>SSS</b>, <b>SWS</b>, <b>WSW</b> oder <b>SSW</b>.",
  sources: ["Skript Trigonometrie, Kap. 1 Ebene Trigonometrie", "Aufgabenblätter Trigonometrie 1 bis 4 und 13", "Trigonometrie-Spickzettel"],
  blocks: [
    { h3: "Bezeichnungen und Grundsätze" },
    { p: R`Seite $a$ liegt der Ecke A gegenüber, der Winkel $\alpha$ liegt bei A. Für b, β und c, γ genauso. Die Ecken laufen gegen den Uhrzeigersinn.` },
    { table: { head: ["Satz", "Aussage"], rows: [
      ["Winkelsumme", R`$\alpha+\beta+\gamma = 180^\circ$`],
      ["Dreiecksungleichung", "Jede Seite ist kürzer als die beiden anderen zusammen"],
      ["Seiten-Winkel-Beziehung", "Der längsten Seite liegt der größte Winkel gegenüber, der kürzesten der kleinste"],
      ["Folgerung", "Mindestens zwei Winkel sind spitz"]
    ]}},
    { h3: "Rechtwinklige Dreiecke" },
    { figure: "<svg viewBox=\"0 0 440 235\" role=\"img\" aria-label=\"Rechtwinkliges Dreieck mit rechtem Winkel bei C, Höhe h auf der Hypotenuse c und den Abschnitten q bei A und p bei B\" style=\"width:100%;max-width:440px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M50 185H390L150 30.1z\"/><path d=\"M150 30.1V185\" stroke-dasharray=\"5 4\"/><path d=\"M150 172h13v13M142.4 41.9L154.2 49.5L161.8 37.7\"/><text x=\"36\" y=\"191\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"404\" y=\"191\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"150\" y=\"20\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C</text><text x=\"88\" y=\"104\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">b</text><text x=\"284\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">a</text><text x=\"163\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">h</text><text x=\"100\" y=\"205\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">q</text><text x=\"270\" y=\"205\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">p</text><text x=\"220\" y=\"226\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">c = p + q</text></svg>", caption: "Rechter Winkel bei C. Die Höhe h teilt die Hypotenuse c in q (bei A) und p (bei B)." },
    { math: R`\sin\alpha = \frac{a}{c} \qquad \cos\alpha = \frac{b}{c} \qquad \tan\alpha = \frac{a}{b} \qquad \cot\alpha = \frac{b}{a}` },
    { table: { head: ["Satzgruppe des Pythagoras", "Formel"], rows: [
      ["Pythagoras", "$a^2+b^2 = c^2$"],
      ["Kathetensatz", R`$a^2 = c\,p$ und $b^2 = c\,q$`],
      ["Höhensatz", R`$h^2 = p\,q$`]
    ]}},
    { steps: { title: "Alle Stücke aus zwei Angaben", task: R`Rechtwinkliges Dreieck mit $\gamma=90^\circ$, $a=8$ und $b=6$. Gesucht sind c, p, q und h.`, steps: [
      { t: "Hypotenuse", b: R`$c = \sqrt{8^2+6^2} = 10$` },
      { t: "Abschnitte", b: R`$p = \frac{a^2}{c} = \frac{64}{10} = 6{,}4$ und $q = \frac{b^2}{c} = \frac{36}{10} = 3{,}6$` },
      { t: "Höhe", b: R`$h = \sqrt{p\,q} = \sqrt{6{,}4\cdot 3{,}6} = 4{,}8$` },
      { t: "Probe", b: "$p+q = 6{,}4+3{,}6 = 10 = c$ ✓" }
    ]}},
    { h3: "Allgemeine Dreiecke: Welcher Fall liegt vor?" },
    { math: R`\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} \qquad\qquad c^2 = a^2+b^2-2ab\cos\gamma` },
    { table: { head: ["Gegeben", "Erster Schritt", "Danach", "Eindeutig?"], rows: [
      ["<b>SSS</b> (drei Seiten)", "Kosinussatz nach dem Winkel umstellen", "zweiter Winkel mit Kosinussatz, Rest Winkelsumme", "ja, wenn die Dreiecksungleichung gilt"],
      ["<b>SWS</b> (Winkel zwischen den Seiten)", "Kosinussatz für die dritte Seite", "Kosinussatz oder Sinussatz, Winkelsumme", "ja"],
      ["<b>WSW / SWW</b> (zwei Winkel, eine Seite)", "Winkelsumme", "zweimal Sinussatz", "ja"],
      ["<b>SSW</b> (Winkel nicht dazwischen)", "Fallunterscheidung", "Sinussatz, Winkelsumme, Sinussatz", "0, 1 oder 2 Lösungen, siehe Kapitel 2"]
    ]}},
    { steps: { title: "SSS: drei Seiten", task: "$a=3$, $b=5$, $c=7$. Gesucht sind die Winkel.", steps: [
      { t: "Existenz", b: "$3+5 = 8 > 7$. Das Dreieck existiert." },
      { t: "Größter Winkel zuerst", b: R`$\cos\gamma = \frac{a^2+b^2-c^2}{2ab} = \frac{9+25-49}{30} = -0{,}5$, also $\gamma = 120^\circ$` },
      { t: "Zweiter Winkel", b: R`$\cos\alpha = \frac{b^2+c^2-a^2}{2bc} = \frac{65}{70} = 0{,}9286$, also $\alpha = 21{,}79^\circ$` },
      { t: "Winkelsumme", b: R`$\beta = 180^\circ-120^\circ-21{,}79^\circ = 38{,}21^\circ$` }
    ]}},
    { steps: { title: "SWS: Tunnel durch einen Berg", task: R`Von C aus sind $AC = 650\,\text{m}$, $BC = 512\,\text{m}$ und der Winkel $\gamma = 30{,}3^\circ$ gemessen. Wie lang wird der Tunnel AB, und welche Winkel hat er bei A und B?`, steps: [
      { t: "Kosinussatz", b: R`$c^2 = 650^2+512^2-2\cdot 650\cdot 512\cdot\cos 30{,}3^\circ \approx 109968$, also $c \approx 331{,}61\,\text{m}$` },
      { t: "Winkel bei A", b: R`$\cos\alpha = \frac{b^2+c^2-a^2}{2bc}$ mit $a=512$, $b=650$. Ergebnis: $\alpha = 51{,}17^\circ$` },
      { t: "Winkel bei B", b: R`$\beta = 180^\circ-30{,}3^\circ-51{,}17^\circ = 98{,}53^\circ$` }
    ]}},
    { callout: "info", title: "Warum hier nicht der Sinussatz für β?", body: R`β ist stumpf. $\sin^{-1}$ hätte 81,47° geliefert. Deshalb entweder den Kosinussatz nehmen oder mit dem Sinussatz nur den Winkel gegenüber der <b>kürzeren</b> Seite bestimmen, denn der ist sicher spitz.` },
    { steps: { title: "WSW: unzugängliche Entfernung", task: R`Standlinie $AB = 800\,\text{m}$, Winkel $\alpha = 84^\circ$ und $\beta = 66^\circ$. Wie weit ist es von A nach C?`, steps: [
      { t: "Winkelsumme", b: R`$\gamma = 180^\circ-84^\circ-66^\circ = 30^\circ$` },
      { t: "Sinussatz", b: R`$b = \frac{c\sin\beta}{\sin\gamma} = \frac{800\cdot\sin 66^\circ}{\sin 30^\circ} = 1461{,}67\,\text{m}$` }
    ]}},
    { steps: { title: "Turmhöhe mit zwei Höhenwinkeln", task: "Zwei Punkte liegen in einer Linie zum Turm 30 m auseinander. Vom näheren Punkt misst man 25°, vom entfernteren 18°.", steps: [
      { t: "Zwei Gleichungen", b: R`Mit x als Abstand des näheren Punktes: $x = \frac{h}{\tan 25^\circ}$ und $x+30 = \frac{h}{\tan 18^\circ}$` },
      { t: "Subtrahieren", b: R`$30 = h\left(\frac{1}{\tan 18^\circ}-\frac{1}{\tan 25^\circ}\right)$` },
      { t: "Auflösen", b: R`$h = \frac{30}{0{,}9332} = 32{,}15\,\text{m}$` }
    ]}},
    { h3: "Flächeninhalt" },
    { math: R`F = \tfrac12 ab\sin\gamma \qquad F = \sqrt{s(s-a)(s-b)(s-c)}\ \text{ mit }\ s = \tfrac{a+b+c}{2}` },
    { list: [R`Zwei Seiten und Zwischenwinkel: $a=4$, $c=9$, $\beta=67^\circ$ ergibt $F = \frac12\cdot 4\cdot 9\cdot\sin 67^\circ = 16{,}57$`, R`Drei Seiten (Heron): $3, 5, 7$ ergibt $s = 7{,}5$ und $F = \sqrt{7{,}5\cdot 4{,}5\cdot 2{,}5\cdot 0{,}5} = 6{,}50$`] },
    { p: "<b>Aus Koordinaten</b> (Ecken gegen den Uhrzeigersinn):" },
    { math: R`F = \tfrac12\left[(x_C-x_B)y_A+(x_A-x_C)y_B+(x_B-x_A)y_C\right]` },
    { p: R`Beispiel mit $A(1|2)$, $B(6|4)$, $C(3|5)$: $F = \frac12\left[(-3)\cdot 2+(-2)\cdot 4+5\cdot 5\right] = 5{,}5$.` },
    { callout: "trap", title: "Seite und Gegenwinkel verwechselt", body: "Im Sinussatz stehen immer Seite und <b>gegenüberliegender</b> Winkel zusammen. Im Kosinussatz steht links die Seite, deren Gegenwinkel rechts im cos steht." },
    { quiz: [
      { type: "mc", q: "Gegeben sind zwei Seiten und der eingeschlossene Winkel. Womit beginnst du?", options: ["Sinussatz", "Kosinussatz", "Winkelsumme", "Höhensatz"], answer: 1, explain: "SWS: Der Kosinussatz liefert die dritte Seite. Für den Sinussatz fehlt ein Paar aus Seite und Gegenwinkel." },
      { type: "gap", q: "Rechtwinkliges Dreieck, $a=8$, $b=6$. Wie lang ist die Höhe h auf der Hypotenuse?", answer: 4.8, unit: "", explain: R`$h = \frac{ab}{c} = \frac{48}{10} = 4{,}8$, genauso über den Höhensatz.`, tol: 0.01 },
      { type: "gap", q: R`$b=5$, $c=8$, $\alpha=90^\circ$. Wie groß ist die Fläche?`, answer: 20, unit: "", explain: R`$F=\frac12\cdot 5\cdot 8\cdot\sin 90^\circ = 20$`, tol: 0.01 },
      { type: "mc", q: "Gibt es ein Dreieck mit a = 2, b = 6, c = 3?", options: ["ja, genau eins", "ja, zwei", "nein"], answer: 2, explain: "2 + 3 = 5 ist nicht größer als 6. Die Dreiecksungleichung ist verletzt." },
      { type: "gap", q: "Zwei Orte A und B sind 2,2 km entfernt. Ein Schiff C wird in A unter 55° und in B unter 72° gesehen. Wie weit ist es von A entfernt (in km, 2 Nachkommastellen)?", answer: 2.62, unit: "km", explain: R`$\gamma = 53^\circ$, $b = \frac{2{,}2\cdot\sin 72^\circ}{\sin 53^\circ} = 2{,}62$`, tol: 0.01 }
    ]}
  ]
});

C.push({
  id: "ma1-t1-sinussatz", title: "Trigonometrie A1: Ebenes Dreieck SSW",
  intro: "Gegeben sind zwei Seiten und ein Winkel, der <b>nicht</b> zwischen ihnen liegt. Der Ablauf ist immer gleich: Eindeutigkeit prüfen, Sinussatz für den zweiten Winkel, Winkelsumme, Sinussatz für die letzte Seite.",
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgabe 1", "Skript Trigonometrie, Kap. 1", "Aufgabenblätter 2 und 3"],
  blocks: [
    { callout: "def", title: "SSW und SsW", body: "Liegt der gegebene Winkel der <b>längeren</b> der beiden Seiten gegenüber, ist das Dreieck eindeutig (Kongruenzsatz SsW). Liegt er der kürzeren gegenüber, gibt es keine, eine oder zwei Lösungen." },
    { h3: "Der Ablauf (4 Zeilen)" },
    { math: R`\sin\gamma = \frac{c \cdot \sin\beta}{b} \quad\Rightarrow\quad \alpha = 180^\circ - \beta - \gamma \quad\Rightarrow\quad a = \frac{b \cdot \sin\alpha}{\sin\beta}` },
    { h3: "Eindeutig oder nicht? (immer hinschreiben!)" },
    { table: { head: ["Fall", "Bedeutung", "Lösungen"], rows: [
      [R`$b \ge c$`, "β liegt der größeren bekannten Seite gegenüber", "<b>genau eine</b> (γ spitz)"],
      [R`$b \lt c$, $\sin\gamma \lt 1$`, "β liegt der kleineren Seite gegenüber", "<b>zwei</b>: γ₁ und γ₂ = 180° − γ₁"],
      [R`$b \lt c$, $\sin\gamma = 1$`, "", "eine (γ = 90°)"],
      [R`$\sin\gamma > 1$`, "", "<b>keine</b>"]
    ]}},
    { h3: "Musterlösung Klausur (b = 5, c = 4, β = 36°)" },
    { table: { head: ["Schritt", "Rechnung", "Ergebnis"], rows: [
      ["Fall", "b = 5 > c = 4", "eindeutig"],
      ["γ", R`$\sin\gamma = 4\cdot\sin 36^\circ/5 = 0{,}4702$`, "γ = 28,05°"],
      ["α", "180° − 36° − 28,05°", "α = 115,95°"],
      ["a", R`$5\cdot\sin 115{,}95^\circ/\sin 36^\circ$`, "a = 7,65"]
    ]}},
    { p: "<b>Version 2019</b> (b = 8, c = 6, β = 40°): γ = 28,82°, α = 111,18°, a = 11,61 m." },
    { callout: "merke", body: "Zwischenergebnisse auf <b>4</b>, Endergebnisse auf <b>2</b> Nachkommastellen runden (steht im Deckblatt). Taschenrechner im <b>DEG</b>-Modus!" },
    { callout: "merke", title: "Sonderfall: gegebener Winkel ab 90°", body: R`Ist $\beta \ge 90^\circ$, muss b die längste Seite sein. Für $b \le c$ gibt es dann <b>kein</b> Dreieck, auch wenn $\sin\gamma \lt 1$ herauskommt. Die Tabelle oben gilt für spitze β.` },
    { steps: { title: "Zwei Lösungen sauber aufschreiben", task: R`$b=4$, $c=6$, $\beta=30^\circ$`, steps: [
      { t: "Fall", b: R`$b \lt c$ und β spitz: Es kann zwei Lösungen geben.` },
      { t: "Sinussatz", b: R`$\sin\gamma = \frac{6\cdot\sin 30^\circ}{4} = 0{,}75$, also $\gamma_1 = 48{,}59^\circ$ und $\gamma_2 = 180^\circ-48{,}59^\circ = 131{,}41^\circ$` },
      { t: "Lösung 1", b: R`$\alpha_1 = 101{,}41^\circ$, $a_1 = \frac{4\cdot\sin 101{,}41^\circ}{\sin 30^\circ} = 7{,}84$` },
      { t: "Lösung 2", b: R`$\alpha_2 = 18{,}59^\circ$, $a_2 = \frac{4\cdot\sin 18{,}59^\circ}{\sin 30^\circ} = 2{,}55$` }
    ]}},
    { callout: "info", title: "Alternative für a: Kosinussatz", body: R`$b^2 = a^2 + c^2 - 2ac\cos\beta$ ist eine quadratische Gleichung in a und liefert die Mehrdeutigkeit automatisch, ist aber mehr Rechenarbeit.` },
    { callout: "trap", title: "Begründung vergessen", body: "Der Satz „b > c, also liegt β der größeren Seite gegenüber → eindeutig“ bringt Punkte. Ohne ihn fehlt ein Teil der Lösung." },
    { callout: "trap", title: "RAD-Modus", body: "sin(36) im Bogenmaß ergibt −0,99. Wer negative Sinuswerte bei Dreieckswinkeln bekommt, hat den falschen Modus." },
    { quiz: [
      { type: "mc", q: "Version 2019: b = 8 m, c = 6 m, β = 40°. Wie groß ist γ?", options: ["28,82°", "40,00°", "59,00°", "151,18°"], answer: 0, explain: R`$\sin\gamma = 6\cdot\sin 40^\circ/8 = 0{,}4821$ → γ = 28,82°. Eindeutig, weil b > c.` },
      { type: "mc", q: "Weiter mit b = 8, β = 40°, γ = 28,82°: Wie lang ist a?", options: ["6,00 m", "11,61 m", "9,47 m", "7,65 m"], answer: 1, explain: "α = 111,18°, a = 8 · sin 111,18° / sin 40° = 11,61 m." },
      { type: "mc", q: "b = 4, c = 6, β = 30°. Wie viele Dreiecke gibt es?", options: ["keins", "genau eins", "zwei", "unendlich viele"], answer: 2, explain: "b < c und sin γ = 0,75 < 1 → zwei Lösungen: γ₁ = 48,59° und γ₂ = 131,41°." },
      { type: "mc", q: "b = 3, c = 7, β = 40°. Wie viele Dreiecke gibt es?", options: ["keins (sin γ > 1)", "genau eins", "zwei", "unendlich viele"], answer: 0, explain: "sin γ = 7 · sin 40° / 3 = 1,50 > 1 → kein Dreieck." },
      { type: "order", q: "Bringe den Lösungsweg in die richtige Reihenfolge:", steps: ["Fallunterscheidung: b ≥ c → eindeutig", "Sinussatz: sin γ = c · sin β / b", "γ mit sin⁻¹ bestimmen", "α = 180° − β − γ", "a = b · sin α / sin β"], explain: "Fall → γ → α → a." },
      { type: "mc", q: "Gegeben β = 120°, b = 5, c = 6. Wie viele Dreiecke gibt es?", options: ["keins", "genau eins", "zwei"], answer: 0, explain: "β ist stumpf, also müsste b die längste Seite sein. b = 5 ist aber kürzer als c = 6." }
    ]}
  ]
});

C.push({
  id: "ma1-t2-gleichungen", title: "Trigonometrie A2: Trigonometrische Gleichungen",
  intro: R`Gesucht sind alle Winkel mit $0^\circ \lt \alpha \lt 180^\circ$. Entscheidend ist die <b>Anzahl der Lösungen</b>: Nur der Sinus hat in diesem Bereich zwei, Kosinus, Tangens und Kotangens haben eine.`,
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgabe 2", "Skript Trigonometrie, Umkehrfunktionen", "Aufgabenblatt 4"],
  blocks: [
    { table: { head: ["Gleichung", "Lösungen in (0°,180°)", "Formel"], rows: [
      [R`$\sin\alpha = k$, $0 \lt k \lt 1$`, "<b>zwei</b>", R`$\alpha_1 = \sin^{-1}k$, $\alpha_2 = 180^\circ - \alpha_1$`],
      [R`$\cos\alpha = k$`, "eine", R`$\alpha = \cos^{-1}k$ (direkt)`],
      [R`$\tan\alpha = k > 0$`, "eine", R`$\alpha = \tan^{-1}k$`],
      [R`$\tan\alpha = k \lt 0$`, "eine (zwischen 90° und 180°)", R`$\alpha = 180^\circ + \tan^{-1}k$`],
      [R`$\cot\alpha = k$`, "eine", R`$\alpha = 90^\circ - \tan^{-1}k$`]
    ]}},
    { h3: "Musterlösung Klausur" },
    { table: { head: ["", "Rechnung", "Lösung"], rows: [
      ["(a) sin α = 2/3", "sin⁻¹(2/3) = 41,81°", "α₁ = 41,81°, α₂ = 138,19°"],
      ["(b) tan α = −3/4", "180° − tan⁻¹(3/4) = 180° − 36,87°", "α = 143,13°"],
      ["(c) cot α = 4/5", "90° − tan⁻¹(4/5) = 90° − 38,66°", "α = 51,34°"]
    ]}},
    { callout: "merke", body: R`Warum $\cot\alpha = k \Rightarrow \alpha = 90^\circ - \tan^{-1}k$? Weil $\cot\alpha = \tan(90^\circ - \alpha)$. Das funktioniert auch für negative k, z. B. cot α = −4/5 → α = 90° + 38,66° = 128,66°.` },
    { h3: "Exakte Werte" },
    { table: { head: ["α", "0°", "30°", "45°", "60°", "90°"], rows: [
      ["sin", "0", R`$\frac12$`, R`$\frac{\sqrt2}{2}$`, R`$\frac{\sqrt3}{2}$`, "1"],
      ["cos", "1", R`$\frac{\sqrt3}{2}$`, R`$\frac{\sqrt2}{2}$`, R`$\frac12$`, "0"],
      ["tan", "0", R`$\frac{\sqrt3}{3}$`, "1", R`$\sqrt3$`, "nicht definiert"]
    ]}},
    { h3: "Winkel auf den ersten Quadranten zurückführen" },
    { table: { head: ["Winkel", "sin", "cos", "tan"], rows: [
      [R`$180^\circ-\alpha$`, R`$\sin\alpha$`, R`$-\cos\alpha$`, R`$-\tan\alpha$`],
      [R`$180^\circ+\alpha$`, R`$-\sin\alpha$`, R`$-\cos\alpha$`, R`$\tan\alpha$`],
      [R`$360^\circ-\alpha$`, R`$-\sin\alpha$`, R`$\cos\alpha$`, R`$-\tan\alpha$`],
      [R`$-\alpha$`, R`$-\sin\alpha$`, R`$\cos\alpha$`, R`$-\tan\alpha$`],
      [R`$90^\circ-\alpha$`, R`$\cos\alpha$`, R`$\sin\alpha$`, R`$\cot\alpha$`]
    ]}},
    { h3: "Wichtige Beziehungen" },
    { list: [R`Trigonometrischer Pythagoras: $\sin^2\alpha+\cos^2\alpha = 1$`, R`Doppelter Winkel: $\sin 2\alpha = 2\sin\alpha\cos\alpha$ und $\cos 2\alpha = \cos^2\alpha-\sin^2\alpha$`, R`Halber Winkel (für $0^\circ \le \alpha \le 90^\circ$): $\cos\alpha = \sqrt{\tfrac12(1+\cos 2\alpha)}$ und $\sin\alpha = \sqrt{\tfrac12(1-\cos 2\alpha)}$`, R`Additionstheoreme: $\sin(\alpha\pm\beta) = \sin\alpha\cos\beta\pm\cos\alpha\sin\beta$ und $\cos(\alpha\pm\beta) = \cos\alpha\cos\beta\mp\sin\alpha\sin\beta$`] },
    { p: R`Damit bekommt man auch „krumme“ Winkel exakt: $\cos 15^\circ = \sqrt{\tfrac12(1+\cos 30^\circ)} = \tfrac12\sqrt{2+\sqrt3} \approx 0{,}9659$.` },
    { callout: "info", title: "Begründung für die Anzahl", body: "Schreib einen Satz dazu: „sin ist auf (0°,180°) nicht monoton, daher zwei Lösungen“ bzw. „tan/cot ist auf (0°,180°) streng monoton, daher eine Lösung“. Das bringt in der Musterlösung die Punkte." },
    { callout: "trap", title: "Nur 41,81° angeben", body: "Bei sin(α) = 2/3 fehlt dann die zweite Lösung 138,19°, und damit die Hälfte der Punkte." },
    { callout: "trap", title: "tan⁻¹(−3/4) = −36,87° als Lösung", body: "−36,87° liegt nicht im Bereich. Die richtige Lösung ist +180° → 143,13°." },
    { quiz: [
      { type: "mc", q: R`Alle Lösungen von $\sin\alpha = 0{,}3$ mit 0° < α < 180°?`, options: ["17,46°", "17,46° und 162,54°", "17,46° und 197,46°", "72,54°"], answer: 1, explain: "α₂ = 180° − 17,46° = 162,54°." },
      { type: "mc", q: R`Lösung von $\cot\alpha = -4/5$ mit 0° < α < 180°?`, options: ["−38,66°", "51,34°", "128,66°", "141,34°"], answer: 2, explain: "α = 90° − tan⁻¹(−0,8) = 90° + 38,66° = 128,66°." },
      { type: "mc", q: R`Wie viele Lösungen hat $\cos\alpha = -1/2$ in (0°, 180°)?`, options: ["keine", "eine: 120°", "zwei: 120° und 240°", "zwei: 60° und 120°"], answer: 1, explain: "Kosinus ist auf (0°,180°) streng fallend → genau eine Lösung, α = 120°." },
      { type: "mc", q: R`$\tan\alpha = -3/4$: Welche Lösung?`, options: ["−36,87°", "36,87°", "143,13°", "126,87°"], answer: 2, explain: "Negativer Tangens nur zwischen 90° und 180°: 180° − 36,87° = 143,13°." },
      { type: "gap", q: R`$\tan\alpha = -2$ mit $0^\circ \lt \alpha \lt 180^\circ$. Wie groß ist α (2 Nachkommastellen)?`, answer: 116.57, unit: "°", explain: R`$180^\circ-\tan^{-1}(2) = 180^\circ-63{,}43^\circ = 116{,}57^\circ$`, tol: 0.01 },
      { type: "mc", q: R`Welcher Wert ist gleich $\sin 150^\circ$?`, options: [R`$\frac12$`, R`$-\frac12$`, R`$\frac{\sqrt3}{2}$`, R`$-\frac{\sqrt3}{2}$`], answer: 0, explain: R`$\sin 150^\circ = \sin(180^\circ-30^\circ) = \sin 30^\circ = \frac12$` }
    ]}
  ]
});

C.push({
  id: "ma1-t3-kugelkoordinaten", title: "Trigonometrie A3: Kugelkoordinaten",
  intro: R`Aus x, y, z werden Radius r, Länge λ und Breite φ. Für r und φ setzt man ein. Bei λ muss man auf den <b>Quadranten</b> achten, weil $\tan^{-1}$ nur Werte zwischen −90° und 90° liefert.`,
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgabe 3", "Skript Trigonometrie, Kap. 2.2", "Aufgabenblatt 5"],
  blocks: [
    { p: R`<b>Bereiche:</b> $-180^\circ \lt \lambda \le 180^\circ$ (Ost positiv, West negativ) und $-90^\circ \le \varphi \le 90^\circ$ (Nord positiv, Süd negativ).` },
    { math: R`r = \sqrt{x^2+y^2+z^2} \qquad s = \sqrt{x^2+y^2} \qquad \varphi = \sin^{-1}\!\left(\frac{z}{r}\right)` },
    { table: { head: ["Fall", "λ"], rows: [
      ["x > 0", R`$\tan^{-1}(y/x)$`],
      ["x = 0", R`$\mathrm{sgn}(y)\cdot 90^\circ$`],
      ["x < 0, y ≠ 0", R`$\tan^{-1}(y/x) + \mathrm{sgn}(y)\cdot 180^\circ$`],
      ["x < 0, y = 0", "180°"]
    ]}},
    { h3: "Musterlösung P(−3 | 2 | −6)" },
    { list: ["r = √(9 + 4 + 36) = √49 = <b>7</b>", "x < 0, y > 0 → λ = tan⁻¹(2/−3) + 180° = −33,69° + 180° = <b>146,31°</b>", "φ = sin⁻¹(−6/7) = <b>−59,00°</b>"] },
    { p: "<b>Version 2019</b> P(16 | 12 | −15): r = 25, λ = 36,87°, φ = −36,87°." },
    { h3: "Der Rückweg: aus Kugelkoordinaten werden x, y, z" },
    { math: R`x = r\cos\varphi\cos\lambda \qquad y = r\cos\varphi\sin\lambda \qquad z = r\sin\varphi` },
    { steps: { title: "Kugel → kartesisch", task: R`$r=3$, $\lambda=75^\circ$, $\varphi=-19^\circ$`, steps: [
      { t: "x", b: R`$3\cdot\cos(-19^\circ)\cdot\cos 75^\circ = 0{,}73$` },
      { t: "y", b: R`$3\cdot\cos(-19^\circ)\cdot\sin 75^\circ = 2{,}74$` },
      { t: "z", b: R`$3\cdot\sin(-19^\circ) = -0{,}98$` }
    ]}},
    { h3: "Polarkoordinaten in der Ebene" },
    { p: R`Derselbe Gedanke ohne z: $x = r\cos\lambda$, $y = r\sin\lambda$, $r = \sqrt{x^2+y^2}$. Die Quadrantenregel für λ ist dieselbe.` },
    { callout: "info", title: "Eine Formel ohne Fallunterscheidung", body: R`Mit $s = \sqrt{x^2+y^2}$ gilt für $y \neq 0$ immer $\lambda = \mathrm{sgn}(y)\cdot\cos^{-1}\!\left(\frac{x}{s}\right)$. Für P(−3 | 2 | −6): $\cos^{-1}(-3/\sqrt{13}) = 146{,}31^\circ$ ✓` },
    { callout: "info", title: "Plausibilitäts-Check", body: "x < 0, y > 0 heißt 2. Quadrant → λ muss zwischen 90° und 180° liegen. x < 0, y < 0 → zwischen −180° und −90°. Kurz eine Skizze machen." },
    { callout: "trap", title: "λ = −33,69° hinschreiben", body: "Das ist der Taschenrechnerwert, aber der Punkt liegt im 2. Quadranten. Es fehlt +180°." },
    { quiz: [
      { type: "mc", q: "P(4 | −3 | 12): Wie groß sind r, λ, φ?", options: ["r = 13, λ = −36,87°, φ = 67,38°", "r = 13, λ = 143,13°, φ = 67,38°", "r = 5, λ = −36,87°, φ = 22,62°", "r = 13, λ = 36,87°, φ = −67,38°"], answer: 0, explain: "x > 0 → λ = tan⁻¹(−3/4) = −36,87° ohne Korrektur. r = 13, φ = sin⁻¹(12/13) = 67,38°." },
      { type: "mc", q: "P(−4 | −4 | 2): Wie groß ist λ?", options: ["45°", "−45°", "135°", "−135°"], answer: 3, explain: "x < 0, y < 0 → tan⁻¹(1) − 180° = 45° − 180° = −135°." },
      { type: "mc", q: "P(−4 | −4 | 2): Wie groß ist φ? (r = 6)", options: ["19,47°", "−19,47°", "70,53°", "30,00°"], answer: 0, explain: "φ = sin⁻¹(2/6) = 19,47°." },
      { type: "mc", q: "P(−6 | 8 | 0): Wie groß ist λ?", options: ["−53,13°", "53,13°", "126,87°", "−126,87°"], answer: 2, explain: "tan⁻¹(8/−6) = −53,13°, + 180° (y > 0) = 126,87°." },
      { type: "gap", q: R`$r=10$, $\lambda=120^\circ$, $\varphi=30^\circ$. Wie groß ist x (2 Nachkommastellen)?`, answer: -4.33, unit: "", explain: R`$10\cdot\cos 30^\circ\cdot\cos 120^\circ = -4{,}33$`, tol: 0.01 }
    ]}
  ]
});

C.push({
  id: "ma1-t4-wahrfalsch", title: "Trigonometrie A4: Wahr oder falsch",
  intro: "Kurze Aussagen über Kreise auf der Kugel und Eulersche Dreiecke. Zwei Dinge tragen die ganze Aufgabe: der <b>Äquator als Sonderfall</b> und die <b>Eigenschaften E1 bis E8</b>.",
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgabe 4", "Skript Trigonometrie, Kap. 3.1 und 3.2", "Trigonometrie-Spickzettel"],
  blocks: [
    { callout: "def", title: "Eulersches Dreieck", body: "Dreieck auf der Kugel aus drei Großkreisbögen, bei dem alle Seiten und Winkel zwischen 0° und 180° liegen. Die Seiten misst man als Mittelpunktswinkel in Grad." },
    { h3: "Kreise auf der Kugel" },
    { list: ["<b>Großkreis</b>: Mittelpunkt = Kugelmittelpunkt (Äquator, alle Meridiane mit Gegenmeridian)", "<b>Kleinkreis</b>: alle anderen, z. B. jeder Breitenkreis <b>außer dem Äquator</b> (Radius R·cos φ)", "<b>Orthodrome</b> = kürzester Großkreisbogen zwischen A und B (kürzer als ein halber Großkreis)", "Orthodromen entlang eines Breitenkreises gibt es <b>nur auf dem Äquator</b>"] },
    { h3: "Eulersche Dreiecke: E1–E8 (Skript)" },
    { table: { head: ["", "Bedingung"], rows: [
      ["E1", "0° < a, b, c < 180°"],
      ["E2", "0° < α, β, γ < 180°"],
      ["E3", "0° < a + b + c < 360°"],
      ["E4", "<b>180° < α + β + γ < 540°</b>"],
      ["E5", "a < b + c, b < c + a, c < a + b"],
      ["E6", "<b>α + β < γ + 180°</b>, β + γ < α + 180°, γ + α < β + 180°"],
      ["E7", "größte Seite gegenüber größtem Winkel"],
      ["E8", "a + b ⋚ 180° ⇔ α + β ⋚ 180° (gleiche Beziehung)"]
    ]}},
    { p: R`<b>Rechtwinklig</b> (γ = 90°): $\cos c = \cos a \cos b$ (sphärischer Pythagoras). a und α sind gleichartig, b und β ebenso. Ein Eulersches Dreieck kann <b>bis zu drei rechte Winkel</b> haben (Kugeloktant, „halbes Zweieck“).` },
    { h3: "Musterlösung letzte Klausur" },
    { table: { head: ["Aussage", "Antwort", "Warum"], rows: [
      ["Ebenes rechtwinkliges Dreieck a=10, b=8, c=6", "wahr", "6² + 8² = 100 = 10²"],
      ["Orthodromen verlaufen nie entlang von Breitenkreisen", "falsch", "Äquator"],
      ["Eulersches Dreieck α=50°, β=90°, γ=130°", "wahr", "Summe 270° ✓, alle E6 ✓"],
      ["Eulersches Dreieck b=45°, c=135°, γ=90°", "falsch", "cos a = cos 135°/cos 45° = −1 → a = 180°, verletzt E1"]
    ]}},
    { table: { head: ["Aussage 2019", "Antwort", "Warum"], rows: [
      ["Alle Breitenkreise sind Kleinkreise", "<b>falsch</b>", "Der Äquator ist ein Großkreis"],
      ["Alle Orthodromen sind Bogenstücke von Großkreisen", "<b>wahr</b>", "Definition"],
      ["Alle Eulerschen Dreiecke haben höchstens einen rechten Winkel", "<b>falsch</b>", "Oktant: drei rechte Winkel"]
    ]}},
    { h3: "Weitere Fakten, die gefragt sein können" },
    { table: { head: ["Thema", "Fakt"], rows: [
      ["Antipoden", "Durch zwei gegenüberliegende Punkte gehen <b>unendlich viele</b> Großkreise, sonst genau einer"],
      ["Zwei Großkreise", "schneiden sich immer in zwei Antipoden. Parallele Großkreise gibt es nicht"],
      ["Sphärischer Exzess", R`$E = \alpha+\beta+\gamma-180^\circ$, immer positiv`],
      ["Fläche", R`$F = \frac{E}{180^\circ}\,\pi r^2$: Je größer das Dreieck, desto größer die Winkelsumme`],
      ["Drei Winkel gegeben (WWW)", "legt auf der Kugel das Dreieck fest. In der Ebene nur bis auf Ähnlichkeit"],
      ["Polardreieck", R`Seiten und Winkel ergänzen sich: $a' = 180^\circ-\alpha$, $\alpha' = 180^\circ-a$`],
      ["Satz von Legendre", "Kleine Kugeldreiecke darf man eben rechnen, wenn man jeden Winkel um $E/3$ verringert"],
      ["Thales", "Ein ebenes Dreieck ist genau dann rechtwinklig, wenn der Umkreismittelpunkt auf der Mitte der längsten Seite liegt"]
    ]}},
    { steps: { title: "Der Kugeloktant als Gegenbeispiel", task: "Dreieck aus Nordpol, (0° | 0°) und (90° O | 0°).", steps: [
      { t: "Seiten", b: "Alle drei Seiten sind Viertelkreise, also 90°." },
      { t: "Winkel", b: R`Alle drei Winkel sind 90°, also $E = 270^\circ-180^\circ = 90^\circ$.` },
      { t: "Fläche", b: R`$F = \frac{90^\circ}{180^\circ}\pi r^2 = \frac12\pi r^2$. Das ist genau ein Achtel von $4\pi r^2$ ✓` }
    ]}},
    { callout: "info", title: "Prüf-Reihenfolge bei Winkeln", body: R`1) Summe zwischen 180° und 540° (E4)? 2) Alle drei E6-Ungleichungen? Bei rechtwinkligen Dreiecken zusätzlich mit $\cos c = \cos a\cos b$ prüfen, ob ein Wert außerhalb (0°, 180°) herauskommt.` },
    { callout: "trap", title: "„Alle“ und „niemals“", body: "Solche Wörter sind fast immer ein Hinweis auf einen Sonderfall (Äquator, Oktant). Ein einziges Gegenbeispiel macht die Aussage falsch." },
    { callout: "trap", title: "Winkelsumme 180° wie in der Ebene", body: "Auf der Kugel ist die Winkelsumme <b>immer größer</b> als 180°." },
    { quiz: [
      { type: "mc", q: "„Alle Breitenkreise sind Kleinkreise.“", options: ["wahr", "falsch"], answer: 1, explain: "Der Äquator ist ein Breitenkreis und zugleich ein Großkreis." },
      { type: "mc", q: "„Alle Orthodromen sind Bogenstücke von Großkreisen.“", options: ["wahr", "falsch"], answer: 0, explain: "Die Orthodrome ist per Definition der kürzere Großkreisbogen." },
      { type: "mc", q: "„Alle Eulerschen Dreiecke haben höchstens einen rechten Winkel.“", options: ["wahr", "falsch"], answer: 1, explain: "Der Kugeloktant (z. B. Nordpol, 0°/0°, 0°/90°E) hat drei rechte Winkel." },
      { type: "mc", q: "„Es gibt Eulersche Dreiecke mit α = 50°, β = 90°, γ = 130°.“", options: ["wahr", "falsch"], answer: 0, explain: "Summe 270° liegt in (180°, 540°), und 140° < 310°, 220° < 230°, 180° < 270° erfüllen E6." },
      { type: "mc", q: "„Es gibt Eulersche Dreiecke mit α = 20°, β = 30°, γ = 40°.“", options: ["wahr", "falsch"], answer: 1, explain: "Winkelsumme 90° < 180° verletzt E4." },
      { type: "mc", q: "„Es gibt Eulersche Dreiecke mit α = 30°, β = 40°, γ = 170°.“", options: ["wahr", "falsch"], answer: 1, explain: "Summe 240° passt, aber E6: β + γ = 210° ist nicht < α + 180° = 210° → kein Dreieck." },
      { type: "mc", q: "„Es gibt Eulersche Dreiecke mit b = 45°, c = 135°, γ = 90°.“", options: ["wahr", "falsch"], answer: 1, explain: "cos a = cos 135°/cos 45° = −1 → a = 180°, verletzt E1." },
      { type: "mc", q: "„Durch zwei verschiedene Punkte der Kugel geht immer genau ein Großkreis.“", options: ["wahr", "falsch"], answer: 1, explain: "Bei Antipoden, zum Beispiel Nord- und Südpol, sind es unendlich viele." },
      { type: "mc", q: "„Zwei Eulersche Dreiecke mit denselben drei Winkeln haben auf derselben Kugel dieselben Seitenlängen.“", options: ["wahr", "falsch"], answer: 0, explain: "WWW ist auf der Kugel ein Kongruenzfall. Der Winkelkosinussatz liefert die Seiten." },
      { type: "mc", q: "„Es gibt Eulersche Dreiecke mit a = 100°, b = 130°, c = 140°.“", options: ["wahr", "falsch"], answer: 1, explain: "Die Summe 370° verletzt E3 (kleiner als 360°)." }
    ]}
  ]
});

C.push({
  id: "ma1-t5-orthodrome", title: "Trigonometrie A5: Orthodrome und Kurswinkel",
  intro: R`Flugstrecken zwischen echten Städten. Gerechnet wird im <b>Poldreieck</b> aus Nordpol, Start und Ziel: Der Seitenkosinussatz liefert die Entfernung, der Kotangenssatz den Kurswinkel. Entlang eines Breitenkreises gilt der kleinere Radius $R\cos\varphi$.`,
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgabe 5", "Skript Trigonometrie, Kap. 2.3", "Aufgabenblätter 6, 10, 11 und 12"],
  blocks: [
    { figure: "<svg viewBox=\"0 0 420 270\" role=\"img\" aria-label=\"Poldreieck: Nordpol N, Startpunkt A, Zielpunkt B, Seiten 90 Grad minus Breite, Winkel Delta Lambda am Pol und Kurswinkel Alpha bei A\" style=\"width:100%;max-width:420px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M210 34Q128 110 92 214\"/><path d=\"M210 34Q300 92 334 170\"/><path d=\"M92 214Q220 160 334 170\"/><path d=\"M188 56Q212 74 236 53\"/><path d=\"M106 178Q132 178 140 197\"/><g fill=\"currentColor\"><circle cx=\"210\" cy=\"34\" r=\"3\"/><circle cx=\"92\" cy=\"214\" r=\"3\"/><circle cx=\"334\" cy=\"170\" r=\"3\"/></g><text x=\"210\" y=\"22\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">N (Pol)</text><text x=\"80\" y=\"234\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">A</text><text x=\"350\" y=\"176\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">B</text><text x=\"212\" y=\"86\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Δλ</text><text x=\"143\" y=\"176\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">α</text><text x=\"112\" y=\"116\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">90° − φ<tspan font-size='11' dy='4'>A</tspan></text><text x=\"302\" y=\"92\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">90° − φ<tspan font-size='11' dy='4'>B</tspan></text><text x=\"232\" y=\"190\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">μ</text></svg>", caption: "Poldreieck: Die Seiten vom Pol aus sind 90° − φ, der Winkel am Pol ist Δλ. Der Kurswinkel α steht beim Start A." },
    { h3: "Kürzeste Strecke (Orthodrome)" },
    { math: R`\cos\mu = \sin\varphi_A\sin\varphi_B + \cos\varphi_A\cos\varphi_B\cos\Delta\lambda \qquad AB = \frac{\mu}{180^\circ}\cdot\pi\cdot R` },
    { h3: "Kurswinkel beim Start in A" },
    { math: R`\tan\alpha = \frac{\sin\Delta\lambda}{\cos\varphi_A\tan\varphi_B - \sin\varphi_A\cos\Delta\lambda}` },
    { p: "Kurswinkel = Richtung, gemessen von Norden im Uhrzeigersinn. Ist der Nenner negativ, liegt α zwischen 90° und 180° (Musterlösung: α = 90° − tan⁻¹(Nenner/Zähler), das deckt beide Fälle ab)." },
    { h3: "Entlang von Meridian und Breitenkreis" },
    { math: R`\text{Meridian: } s = \frac{\Delta\varphi}{180^\circ}\pi R \qquad \text{Breitenkreis: } s = \frac{\Delta\lambda}{180^\circ}\pi R\cos\varphi` },
    { h3: "Musterlösung letzte Klausur: Athen → Beirut" },
    { table: { head: ["", "Rechnung", "Ergebnis"], rows: [
      ["Δλ", "35,49° − 23,94°", "11,55°"],
      ["cos μ", "sin 37,94° sin 33,82° + cos 37,94° cos 33,82° cos 11,55°", "0,9841 → μ = 10,2154°"],
      ["Strecke", "10,2154/180 · π · 6378", "<b>1137,15 km</b>"],
      ["Kurswinkel", "Nenner = cos 37,94° tan 33,82° − sin 37,94° cos 11,55° < 0", "<b>110,29°</b>"]
    ]}},
    { h3: "Version 2019: Quito → Frankfurt (R = 6378 km)" },
    { table: { head: ["Teil", "Rechnung", "Ergebnis"], rows: [
      ["a i) Quito (0°) nach Norden bis 50°", "50/180 · π · 6378", "<b>5565,85 km</b>"],
      ["a ii) entlang 50° N, Δλ = 78,4° + 8,6° = 87°", "87/180 · π · 6378 · cos 50°", "<b>6225,13 km</b>"],
      ["b) Orthodrome", "μ = 88,07°", "<b>9803,94 km</b>"]
    ]}},
    { callout: "merke", body: "Westliche Länge ist <b>negativ</b>: Quito λ = −78,4°. Damit Δλ = 8,6° − (−78,4°) = 87°." },
    { h3: "Kurswinkel richtig einordnen" },
    { table: { head: ["Flug nach", "Δλ", "Nenner", "Kurswinkel"], rows: [
      ["Osten, eher Nord", "> 0", "> 0", R`$\tan^{-1}(\ldots)$, zwischen 0° und 90°`],
      ["Osten, eher Süd", "> 0", "&lt; 0", R`$\tan^{-1}(\ldots)+180^\circ$, zwischen 90° und 180°`],
      ["Westen", "&lt; 0", "egal", R`mit $|\Delta\lambda|$ rechnen, dann $360^\circ-\alpha$`]
    ]}},
    { steps: { title: "Flug nach Westen: München → Lissabon", task: R`München (48,35° N | 11,79° O), Lissabon (38,77° N | 9,13° W), $R = 6378\,\text{km}$`, steps: [
      { t: "Längenunterschied", b: R`$\Delta\lambda = -9{,}13^\circ-11{,}79^\circ = -20{,}92^\circ$` },
      { t: "Entfernung", b: R`$\cos\mu = \sin 48{,}35^\circ\sin 38{,}77^\circ+\cos 48{,}35^\circ\cos 38{,}77^\circ\cos 20{,}92^\circ = 0{,}9519$, also $\mu = 17{,}8434^\circ$` },
      { t: "In Kilometer", b: R`$AB = \frac{17{,}8434}{180}\cdot\pi\cdot 6378 = 1986{,}28\,\text{km}$` },
      { t: "Kurswinkel mit |Δλ|", b: R`Nenner: $\cos 48{,}35^\circ\tan 38{,}77^\circ-\sin 48{,}35^\circ\cos 20{,}92^\circ = -0{,}1642$. Er ist negativ, also $\alpha' = 114{,}70^\circ$.` },
      { t: "Westflug", b: R`$\alpha = 360^\circ-114{,}70^\circ = 245{,}30^\circ$` }
    ]}},
    { h3: "Zielpunkt aus Kurs und Strecke" },
    { p: R`Umgekehrte Aufgabe: Start A, Kurswinkel α und Strecke sind gegeben. Erst die Strecke in Grad umrechnen: $\mu = \frac{AB}{\pi R}\cdot 180^\circ$. Im Poldreieck liegt dann der Fall SWS vor.` },
    { math: R`\sin\varphi_B = \sin\varphi_A\cos\mu+\cos\varphi_A\sin\mu\cos\alpha \qquad \tan\Delta\lambda = \frac{\sin\alpha}{\cos\varphi_A\cot\mu-\sin\varphi_A\cos\alpha}` },
    { steps: { title: "Wo landet das Flugzeug?", task: "Start in Amsterdam (52,31° N | 4,76° O), Kurswinkel 39,76°, Strecke 1153 km.", steps: [
      { t: "Strecke in Grad", b: R`$\mu = \frac{1153}{\pi\cdot 6378}\cdot 180^\circ = 10{,}3578^\circ$` },
      { t: "Breite", b: R`$\sin\varphi_B = 0{,}8629$, also $\varphi_B = 59{,}65^\circ$ N` },
      { t: "Länge", b: R`$\Delta\lambda = 13{,}15^\circ$, also $\lambda_B = 4{,}76^\circ+13{,}15^\circ = 17{,}91^\circ$ O` },
      { t: "Deutung", b: "Das ist der Flughafen Stockholm-Arlanda." }
    ]}},
    { h3: "Scheitelpunkt und Äquator" },
    { p: "Der <b>Scheitelpunkt</b> S ist der nördlichste Punkt des Großkreises. Dort ist der Kurs genau 90°. Das Dreieck Pol–A–S ist also rechtwinklig, und die Nepersche Regel gilt:" },
    { math: R`\cos\varphi_S = \sin\alpha\cos\varphi_A \qquad \tan(\lambda_S-\lambda_A) = \frac{1}{\sin\varphi_A\tan\alpha}` },
    { p: R`Den Äquator schneidet der Großkreis 90° westlich und östlich von S. Der Kurswinkel ist dort beim Nordostflug $90^\circ-\varphi_S$.` },
    { steps: { title: "Aberdeen → Bergen und weiter", task: "Aberdeen (57,2° N | 2,2° W), Bergen (60,3° N | 5,2° O)", steps: [
      { t: "Entfernung", b: R`$\mu = 4{,}93^\circ$, das sind $548{,}73\,\text{km}$` },
      { t: "Kurswinkel", b: R`$\alpha = 47{,}96^\circ$` },
      { t: "Scheitelbreite", b: R`$\cos\varphi_S = \sin 47{,}96^\circ\cdot\cos 57{,}2^\circ$, also $\varphi_S = 66{,}28^\circ$ N` },
      { t: "Scheitellänge", b: R`$\lambda_S-\lambda_A = 47{,}01^\circ$, also $\lambda_S = 44{,}81^\circ$ O` },
      { t: "Äquator im Westen", b: R`$\lambda_T = 44{,}81^\circ-90^\circ = -45{,}19^\circ$, Kurs dort $90^\circ-66{,}28^\circ = 23{,}72^\circ$` }
    ]}},
    { callout: "info", title: "Kontrolle", body: "Umweg über Meridian + Breitenkreis (11.791 km) muss länger sein als die Orthodrome (9.804 km). Sonst stimmt etwas nicht." },
    { callout: "info", title: "Erdumfang als Gefühl", body: "1° Großkreisbogen ≈ 111,3 km (bei R = 6378 km). 10,2154° ≈ 1137 km passt." },
    { callout: "trap", title: "cos φ vergessen", body: "Auf dem 50. Breitenkreis ist der Radius nur R · cos 50°. Ohne cos kommst du auf 9.684 statt 6.225 km." },
    { callout: "trap", title: "Vorzeichen bei West", body: "78,4° W als +78,4° einzusetzen liefert Δλ = 69,8° statt 87°." },
    { quiz: [
      { type: "mc", q: "Quito liegt auf dem Äquator. Wie lang ist der Flug genau nach Norden bis zum 50. Breitengrad? (R = 6378 km)", options: ["5565,85 km", "4100,02 km", "6225,13 km", "3577,64 km"], answer: 0, explain: "Meridianbogen: 50/180 · π · 6378 = 5565,85 km." },
      { type: "mc", q: "Entlang des 50. Breitenkreises von 78,4° W nach 8,6° O. Wie lang ist die Strecke?", options: ["9684,58 km", "6225,13 km", "4991,73 km", "7413,00 km"], answer: 1, explain: "Δλ = 87°: 87/180 · π · 6378 · cos 50° = 6225,13 km." },
      { type: "mc", q: "Athen (37,94° N, 23,94° O) → Beirut (33,82° N, 35,49° O). Wie lang ist die Orthodrome?", options: ["1137,15 km", "1285,70 km", "10,22 km", "983,40 km"], answer: 0, explain: "μ = 10,2154° → 10,2154/180 · π · 6378 = 1137,15 km." },
      { type: "mc", q: "Unter welchem Kurswinkel startet das Flugzeug in Athen?", options: ["20,29°", "69,71°", "110,29°", "159,71°"], answer: 2, explain: "Der Nenner ist negativ → Kurs zwischen 90° und 180°: 110,29° (Ost-Südost)." },
      { type: "mc", q: "Zwei Punkte liegen auf dem Äquator bei λ = 0° und λ = 90°. Wie lang ist die Orthodrome?", options: ["0 km", "5009,25 km", "10018,50 km", "20037,00 km"], answer: 2, explain: "Auf dem Äquator ist die Orthodrome der Äquator selbst: 90/180 · π · 6378 = 10018,5 km." },
      { type: "gap", q: "Amsterdam (52,31° N | 4,76° O) → Budapest (47,44° N | 19,26° O), $R=6378$ km. Wie lang ist die Orthodrome in km (auf ganze km)?", answer: 1170, unit: "km", explain: R`$\mu = 10{,}5115^\circ$, also $\frac{10{,}5115}{180}\pi\cdot 6378 = 1170{,}11$ km`, tol: 1 },
      { type: "mc", q: "Welchen Kurswinkel hat ein Großkreis in seinem nördlichsten Punkt?", options: ["0°", "45°", "90°", "hängt von der Breite ab"], answer: 2, explain: "Im Scheitelpunkt läuft die Orthodrome genau nach Osten oder Westen, also senkrecht zum Meridian." }
    ]}
  ]
});

C.push({
  id: "ma1-t6-neper", title: "Trigonometrie A6: Rechtwinklige Kugeldreiecke (Neper)",
  intro: "Ein rechter Winkel und zwei weitere Stücke genügen. Aus dem <b>Neperschen Fünfeck</b> liest du jede Formel ab. Am Ende entscheidest du über „gleichartig“ und das Vorzeichen, ob der Winkel spitz oder stumpf ist.",
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgabe 6", "Skript Trigonometrie, Kap. 3.2", "Aufgabenblätter 7 und 8"],
  blocks: [
    { figure: "<svg viewBox=\"0 0 380 260\" role=\"img\" aria-label=\"Nepersches Fünfeck: c oben, im Uhrzeigersinn Beta, 90 Grad minus a, 90 Grad minus b, Alpha\" style=\"width:100%;max-width:380px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M190 35L280.4 100.6L245.8 206.9L134.2 206.9L99.6 100.6z\"/><g fill=\"currentColor\"><circle cx=\"190\" cy=\"35\" r=\"3.5\"/><circle cx=\"280.4\" cy=\"100.6\" r=\"3.5\"/><circle cx=\"245.8\" cy=\"206.9\" r=\"3.5\"/><circle cx=\"134.2\" cy=\"206.9\" r=\"3.5\"/><circle cx=\"99.6\" cy=\"100.6\" r=\"3.5\"/></g><text x=\"190\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">c</text><text x=\"294.4\" y=\"104.6\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">β</text><text x=\"255.8\" y=\"228.9\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">90° − a</text><text x=\"124.19999999999999\" y=\"228.9\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">90° − b</text><text x=\"85.6\" y=\"104.6\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">α</text></svg>", caption: "Nepersches Fünfeck für γ = 90°. Nachbarn: cot · cot, Gegenüber: sin · sin." },
    { h3: "Nepersches Fünfeck (γ = 90°)" },
    { p: "Reihenfolge im Kreis: a, γ, b, α, c, β. Die Nachbarn des rechten Winkels (a und b) durch ihre Komplemente ersetzen, γ streichen → Fünfeck: <b>90° − b, α, c, β, 90° − a</b>." },
    { callout: "merke", body: "<b>Nepersche Regel:</b> cos(Mitte) = Produkt der <b>cot</b> der beiden <b>Nachbarn</b> = Produkt der <b>sin</b> der beiden <b>Gegenüber</b>." },
    { p: "Gleichartig (beide < 90°, = 90° oder > 90°): <b>a und α</b> sowie <b>b und β</b>." },
    { h3: "Musterlösung Klausur: b = 65°, α = 115°, γ = 90°" },
    { list: [R`$\cos\beta = \cos 65^\circ\cdot\sin 115^\circ = 0{,}3830$ → β = <b>67,48°</b> (b spitz → β spitz ✓)`, R`$\tan c = \tan 65^\circ / \cos 115^\circ = -5{,}0743$ → tan c < 0 → c in (90°, 180°): c = 180° − 78,85° = <b>101,15°</b>`] },
    { h3: "Alle zehn Formeln für den rechten Winkel bei C" },
    { table: { head: ["Gegenüber (sin · sin)", "Nachbarn (cot · cot)"], rows: [
      [R`$\cos c = \cos a\cos b$`, R`$\cos c = \cot\alpha\cot\beta$`],
      [R`$\cos\alpha = \cos a\sin\beta$`, R`$\cos\alpha = \tan b\cot c$, also $\tan b = \tan c\cos\alpha$`],
      [R`$\cos\beta = \cos b\sin\alpha$`, R`$\cos\beta = \tan a\cot c$, also $\tan a = \tan c\cos\beta$`],
      [R`$\sin a = \sin c\sin\alpha$`, R`$\sin a = \tan b\cot\beta$, also $\tan b = \sin a\tan\beta$`],
      [R`$\sin b = \sin c\sin\beta$`, R`$\sin b = \tan a\cot\alpha$, also $\tan a = \sin b\tan\alpha$`]
    ]}},
    { steps: { title: "Zwei Katheten gegeben", task: R`$a=45^\circ$, $b=150^\circ$, $\gamma=90^\circ$`, steps: [
      { t: "Hypotenuse", b: R`$\cos c = \cos 45^\circ\cos 150^\circ = -0{,}6124$, also $c = 127{,}76^\circ$` },
      { t: "Winkel α", b: R`$\tan\alpha = \frac{\tan 45^\circ}{\sin 150^\circ} = 2$, also $\alpha = 63{,}43^\circ$ (a spitz, α spitz ✓)` },
      { t: "Winkel β", b: R`$\tan\beta = \frac{\tan 150^\circ}{\sin 45^\circ} = -0{,}8165$, also $\beta = 180^\circ-39{,}23^\circ = 140{,}77^\circ$ (b stumpf, β stumpf ✓)` }
    ]}},
    { steps: { title: "Hypotenuse und Winkel gegeben", task: R`$c=135^\circ$, $\alpha=60^\circ$, $\gamma=90^\circ$`, steps: [
      { t: "Kathete b", b: R`$\tan b = \tan 135^\circ\cos 60^\circ = -0{,}5$, also $b = 153{,}43^\circ$` },
      { t: "Winkel β", b: R`$\cot\beta = \cos c\tan\alpha = \cos 135^\circ\tan 60^\circ = -1{,}2247$, also $\beta = 140{,}77^\circ$` },
      { t: "Kathete a", b: R`$\sin a = \sin 135^\circ\sin 60^\circ = 0{,}6124$. Möglich wären 37,76° und 142,24°. α ist spitz, also $a = 37{,}76^\circ$.` }
    ]}},
    { h3: "Rechtseitige Dreiecke" },
    { p: R`Ist statt eines Winkels eine <b>Seite</b> gleich 90° (hier c), gilt die Nepersche Regel für das Fünfeck $90^\circ-\beta,\ a,\ 180^\circ-\gamma,\ b,\ 90^\circ-\alpha$.` },
    { math: R`\cos\gamma = -\cos\alpha\cos\beta \qquad \cos a = -\tan\beta\cot\gamma \qquad \cos b = -\tan\alpha\cot\gamma` },
    { p: R`Beispiel: $c=90^\circ$, $\alpha=60^\circ$, $\beta=120^\circ$ ergibt $\gamma = 75{,}52^\circ$, $a = 63{,}43^\circ$ und $b = 116{,}57^\circ$.` },
    { callout: "merke", title: "Fünfeck aufstellen in drei Schritten", body: "1) Sechs Stücke im Kreis: a, γ, b, α, c, β. 2) Das 90°-Stück streichen. 3) Bei rechtem <b>Winkel</b> die zwei Nachbarseiten durch 90° minus Seite ersetzen, bei rechter <b>Seite</b> die zwei Nachbarwinkel durch 90° minus Winkel und den Gegenwinkel durch 180° minus Winkel." },
    { callout: "info", title: "Warum nicht sin verwenden?", body: "Mit sin⁻¹ bekommst du immer einen Winkel < 90° und musst raten. cos⁻¹ und tan (mit Vorzeichen-Regel) sind in (0°, 180°) eindeutig. Darum steht in der Aufgabe „direkt aus den bekannten Elementen“." },
    { callout: "trap", title: "c = −78,85°", body: "tan⁻¹ liefert einen negativen Wert. Seiten liegen zwischen 0° und 180°, also +180°." },
    { callout: "trap", title: "Komplemente vergessen", body: "Im Fünfeck stehen 90° − a und 90° − b, nicht a und b. Daher z. B. cos(90° − a) = sin a." },
    { quiz: [
      { type: "mc", q: R`γ = 90°, b = 40°, α = 70°. Wie groß ist β? ($\cos\beta = \cos b\sin\alpha$)`, options: ["43,96°", "46,04°", "136,04°", "70,00°"], answer: 0, explain: "cos β = cos 40° · sin 70° = 0,7198 → β = 43,96°. b spitz → β spitz ✓." },
      { type: "mc", q: R`Gleiches Dreieck: Wie groß ist c? ($\tan c = \tan b/\cos\alpha$)`, options: ["22,18°", "67,82°", "112,18°", "157,82°"], answer: 1, explain: "tan c = tan 40°/cos 70° = 2,4533 > 0 → c = 67,82°." },
      { type: "mc", q: "Welche Elemente sind bei γ = 90° gleichartig?", options: ["a und b", "a und α sowie b und β", "α und β", "c und γ"], answer: 1, explain: "Aus E7/E8 folgt: a ~ α und b ~ β." },
      { type: "mc", q: "Nepersche Regel: Der Kosinus eines Elements ist gleich …", options: ["dem Produkt der Sinus der Nachbarn", "dem Produkt der Kotangens der Nachbarn bzw. der Sinus der Gegenüber", "der Summe der Kosinus der Gegenüber", "dem Tangens des Gegenüber"], answer: 1, explain: "cos(Mitte) = cot · cot (Nachbarn) = sin · sin (Gegenüber)." },
      { type: "gap", q: R`$\gamma=90^\circ$, $a=60^\circ$, $b=60^\circ$. Wie groß ist c (2 Nachkommastellen)?`, answer: 75.52, unit: "°", explain: R`$\cos c = 0{,}5\cdot 0{,}5 = 0{,}25$, also $c = 75{,}52^\circ$`, tol: 0.01 },
      { type: "mc", q: "γ = 90° und a = 110°. Was gilt für α?", options: ["α ist spitz", "α ist stumpf", "α = 90°", "keine Aussage möglich"], answer: 1, explain: "a und α sind gleichartig. a ist größer als 90°, also auch α." }
    ]}
  ]
});

C.push({
  id: "ma1-t7-kosinussaetze", title: "Trigonometrie A7: Allgemeine Kugeldreiecke",
  intro: "Ohne rechten Winkel helfen Seitenkosinussatz, Winkelkosinussatz und Kotangenssatz. Welcher passt, entscheidet der gegebene Fall: <b>SWS</b>, <b>WSW</b>, <b>SSS</b> oder <b>WWW</b>.",
  sources: ["Trigonometrie-Klausuren (2019 und jünger), Aufgaben 6 und 7", "Skript Trigonometrie, Kap. 3.3", "Aufgabenblätter 9 und 14"],
  blocks: [
    { table: { head: ["Gegeben", "Satz", "Gesucht"], rows: [
      ["SWS", "Seitenkosinussatz", "dritte Seite, dann Winkel mit Kotangenssatz"],
      ["WSW", "Winkelkosinussatz", "dritter Winkel, dann Seiten mit Kotangenssatz"],
      ["SSS", "Seitenkosinussatz umgestellt", "jeder Winkel einzeln"],
      ["WWW", "Winkelkosinussatz umgestellt", "jede Seite einzeln"]
    ]}},
    { h3: "Die drei Sätze" },
    { math: R`\textbf{Seitenkosinussatz: } \cos c = \cos a\cos b + \sin a\sin b\cos\gamma` },
    { math: R`\textbf{Winkelkosinussatz: } \cos\gamma = -\cos\alpha\cos\beta + \sin\alpha\sin\beta\cos c` },
    { math: R`\textbf{Kotangenssatz: } \cos c\cos\beta = \cot a\sin c - \cot\alpha\sin\beta` },
    { p: R`Der Kotangenssatz verbindet vier aufeinanderfolgende Elemente, hier α, c, β, a. Nach dem gesuchten cot umstellen, dann mit $x = 90^\circ - \tan^{-1}(\cot x)$ eindeutig lösen.` },
    { h3: "Musterlösung letzte Klausur: α = 72°, β = 128°, c = 100° (WSW)" },
    { list: [R`$\cos\gamma = -\cos 72^\circ\cos 128^\circ + \sin 72^\circ\sin 128^\circ\cos 100^\circ = 0{,}0601$ → γ = <b>86,55°</b>`, R`$\cot a = \frac{\cos 100^\circ\cos 128^\circ + \sin 128^\circ\cot 72^\circ}{\sin 100^\circ} = 0{,}3685$ → a = 90° − 20,23° = <b>69,77°</b>`] },
    { h3: "Version 2019: a = 60°, b = 120°, γ = 105° (SWS)" },
    { list: [R`$\cos c = \cos 60^\circ\cos 120^\circ + \sin 60^\circ\sin 120^\circ\cos 105^\circ$ → c = <b>116,37°</b>`, R`Kotangenssatz: $\cot\alpha = \frac{\cot a\sin b - \cos b\cos\gamma}{\sin\gamma}$ → α = <b>69,01°</b>`] },
    { h3: "SSS und WWW: Kosinussätze umstellen" },
    { math: R`\cos\alpha = \frac{\cos a-\cos b\cos c}{\sin b\sin c} \qquad\qquad \cos a = \frac{\cos\alpha+\cos\beta\cos\gamma}{\sin\beta\sin\gamma}` },
    { steps: { title: "SSS: drei Seiten", task: R`$a=60^\circ$, $b=105^\circ$, $c=150^\circ$`, steps: [
      { t: "Existenz", b: R`Summe $315^\circ \lt 360^\circ$ und $150^\circ \lt 60^\circ+105^\circ$ ✓` },
      { t: "α", b: R`$\cos\alpha = \frac{\cos 60^\circ-\cos 105^\circ\cos 150^\circ}{\sin 105^\circ\sin 150^\circ} = 0{,}5712$, also $\alpha = 55{,}17^\circ$` },
      { t: "β und γ", b: R`Genauso: $\beta = 66{,}28^\circ$ und $\gamma = 151{,}71^\circ$` }
    ]}},
    { steps: { title: "WWW mit Flächeninhalt", task: R`$\alpha=45^\circ$, $\beta=75^\circ$, $\gamma=105^\circ$ auf der Erdkugel mit $R=6378\,\text{km}$`, steps: [
      { t: "Seiten", b: R`$a = 46{,}68^\circ$, $b = 83{,}63^\circ$, $c = 96{,}37^\circ$` },
      { t: "Exzess", b: R`$E = 45^\circ+75^\circ+105^\circ-180^\circ = 45^\circ$` },
      { t: "Fläche", b: R`$F = \frac{45}{180}\cdot\pi\cdot 6378^2 \approx 31{,}95\ \text{Mio. km}^2$` }
    ]}},
    { h3: "Sinussatz auf der Kugel und seine Grenze" },
    { math: R`\frac{\sin a}{\sin\alpha} = \frac{\sin b}{\sin\beta} = \frac{\sin c}{\sin\gamma}` },
    { p: "Er liefert nur den Sinus, also zwei mögliche Winkel. Entscheiden kannst du mit E7: Der größeren Seite liegt der größere Winkel gegenüber." },
    { steps: { title: "SSW auf der Kugel", task: R`$a=55^\circ$, $b=140^\circ$, $\alpha=110^\circ$. Wie groß ist β?`, steps: [
      { t: "Sinussatz", b: R`$\sin\beta = \frac{\sin 140^\circ\sin 110^\circ}{\sin 55^\circ} = 0{,}7374$` },
      { t: "Zwei Kandidaten", b: R`$\beta_1 = 47{,}51^\circ$ oder $\beta_2 = 132{,}49^\circ$` },
      { t: "Auswahl mit E7", b: R`$b > a$ verlangt $\beta > \alpha = 110^\circ$. Es bleibt nur $\beta = 132{,}49^\circ$.` }
    ]}},
    { h3: "Alle Formen des Kotangenssatzes" },
    { list: [R`$\cot a\sin b = \cos b\cos\gamma+\sin\gamma\cot\alpha$`, R`$\cot b\sin a = \cos a\cos\gamma+\sin\gamma\cot\beta$`, R`$\cot a\sin c = \cos c\cos\beta+\sin\beta\cot\alpha$`, R`$\cot c\sin a = \cos a\cos\beta+\sin\beta\cot\gamma$`, R`$\cot b\sin c = \cos c\cos\alpha+\sin\alpha\cot\beta$`, R`$\cot c\sin b = \cos b\cos\alpha+\sin\alpha\cot\gamma$`] },
    { callout: "info", title: "Muster des Kotangenssatzes", body: R`Vier Stücke hintereinander im Dreieck, zum Beispiel a, γ, b, α. Die beiden <b>inneren</b> (γ und b) stehen als $\cos\cdot\cos$, die äußeren (a und α) als cot. Jedes cot steht mit dem sin des inneren Stücks <b>derselben Art</b>: Seite zu Seite, Winkel zu Winkel.` },
    { callout: "info", title: "Probe", body: R`α = 69,01° kannst du mit dem Seitenkosinussatz für a gegenprüfen: $\cos\alpha = (\cos a - \cos b\cos c)/(\sin b\sin c)$ ergibt denselben Wert.` },
    { callout: "trap", title: "Sinussatz für den zweiten Winkel", body: "sin⁻¹ liefert nur Werte < 90°. Bei 2019 hätte das zufällig gepasst, aber bei stumpfen Winkeln ist es falsch. „Direkt aus den bekannten Elementen“ heißt: Kotangenssatz oder Kosinussatz." },
    { callout: "trap", title: "Vorzeichen im Winkelkosinussatz", body: "Vorne steht ein <b>Minus</b>: −cos α cos β." },
    { quiz: [
      { type: "mc", q: "Gegeben a = 50°, b = 70°, γ = 80°. Welcher Satz liefert direkt c?", options: ["Winkelkosinussatz", "Seitenkosinussatz", "Nepersche Regel", "ebener Sinussatz"], answer: 1, explain: "SWS → Seitenkosinussatz." },
      { type: "mc", q: "Gegeben a = 50°, b = 70°, γ = 80°. Wie groß ist c?", options: ["50,00°", "69,83°", "80,00°", "110,17°"], answer: 1, explain: "cos c = cos 50° cos 70° + sin 50° sin 70° cos 80° = 0,3448 → c = 69,83°." },
      { type: "mc", q: "Gegeben α, β und die Seite c dazwischen. Welcher Satz liefert γ?", options: ["Seitenkosinussatz", "Winkelkosinussatz", "Kotangenssatz", "Satz des Pythagoras"], answer: 1, explain: "WSW → Winkelkosinussatz: cos γ = −cos α cos β + sin α sin β cos c." },
      { type: "bug", q: "Finde den Fehler in diesem Lösungsweg (letzte Klausur):", lines: ["cos γ = −cos 72° cos 128° + sin 72° sin 128° cos 100°", "cos γ = 0,0601 → γ = 86,55°", "cot a = (cos 100° cos 128° + sin 128° cot 72°) / sin 100°", "cot a = 0,3685", "a = tan⁻¹(0,3685) = 20,23°"], answer: 4, explain: "Aus cot a folgt a = 90° − tan⁻¹(cot a) = 90° − 20,23° = 69,77°." },
      { type: "mc", q: "Alle drei Winkel eines Eulerschen Dreiecks sind gegeben. Womit berechnest du eine Seite?", options: ["gar nicht, das Dreieck ist nicht bestimmt", "mit dem umgestellten Winkelkosinussatz", "mit dem ebenen Kosinussatz", "mit der Winkelsumme"], answer: 1, explain: "Auf der Kugel legen drei Winkel das Dreieck fest." },
      { type: "gap", q: R`$a=75^\circ$, $b=150^\circ$, $\gamma=120^\circ$. Wie groß ist c (2 Nachkommastellen)?`, answer: 117.75, unit: "°", explain: R`$\cos c = \cos 75^\circ\cos 150^\circ+\sin 75^\circ\sin 150^\circ\cos 120^\circ = -0{,}4656$`, tol: 0.01 }
    ]}
  ]
});

C.push({
  id: "ma1-t8-training", title: "Klausurtraining Trigonometrie",
  intro: "Sieben Aufgaben im Aufbau der Altklausuren, mit neuen Zahlen. Rechne zuerst alles auf Papier und klapp dann die Lösung auf. Zwischenergebnisse auf <b>4</b>, Endergebnisse auf <b>2</b> Nachkommastellen, der Rechenweg muss erkennbar sein.",
  sources: ["Aufbau nach Trigonometrie-Klausuren (2019 und jünger)", "Zahlenwerte neu gewählt und nachgerechnet"],
  blocks: [
    { callout: "merke", title: "Vor dem Start", body: "Taschenrechner auf DEG. Skizze zu jedem Dreieck. Bei jeder Umkehrfunktion kurz fragen: Kann der Winkel auch stumpf sein?" },
    { steps: { title: "Aufgabe 1: Ebenes Dreieck", task: R`$b=9$, $c=7$, $\beta=48^\circ$. Eindeutig bestimmt? Berechne γ, α und a.`, steps: [
      { t: "Eindeutigkeit", b: "$b > c$: β liegt der längeren Seite gegenüber, also genau eine Lösung." },
      { t: "γ", b: R`$\sin\gamma = \frac{7\cdot\sin 48^\circ}{9} = 0{,}5780$, also $\gamma = 35{,}31^\circ$` },
      { t: "α", b: R`$\alpha = 180^\circ-48^\circ-35{,}31^\circ = 96{,}69^\circ$` },
      { t: "a", b: R`$a = \frac{9\cdot\sin 96{,}69^\circ}{\sin 48^\circ} = 12{,}03$` }
    ]}},
    { steps: { title: "Aufgabe 2: Gleichungen", task: R`Alle Lösungen mit $0^\circ \lt \alpha \lt 180^\circ$: a) $\sin\alpha = \frac25$, b) $\tan\alpha = -\frac32$, c) $\cot\alpha = -\frac12$`, steps: [
      { t: "a)", b: R`$\alpha_1 = 23{,}58^\circ$ und $\alpha_2 = 180^\circ-23{,}58^\circ = 156{,}42^\circ$` },
      { t: "b)", b: R`$\alpha = 180^\circ-56{,}31^\circ = 123{,}69^\circ$` },
      { t: "c)", b: R`$\alpha = 90^\circ-\tan^{-1}(-0{,}5) = 90^\circ+26{,}57^\circ = 116{,}57^\circ$` }
    ]}},
    { steps: { title: "Aufgabe 3: Kugelkoordinaten", task: R`$P(-2\,|\,{-6}\,|\,9)$. Gesucht: r, λ, φ.`, steps: [
      { t: "r", b: R`$r = \sqrt{4+36+81} = 11$` },
      { t: "λ", b: R`$x \lt 0$, $y \lt 0$: $\lambda = \tan^{-1}(3)-180^\circ = 71{,}57^\circ-180^\circ = -108{,}43^\circ$` },
      { t: "φ", b: R`$\varphi = \sin^{-1}\!\left(\frac{9}{11}\right) = 54{,}90^\circ$` }
    ]}},
    { steps: { title: "Aufgabe 4: Wahr oder falsch", task: R`a) Jeder Meridian liegt auf einem Großkreis. b) Ein Eulersches Dreieck mit $\alpha=60^\circ$, $\beta=60^\circ$, $\gamma=60^\circ$ existiert. c) Es gibt Eulersche Dreiecke mit zwei rechten Winkeln. d) Der kürzeste Weg zwischen zwei Orten auf 50° N verläuft auf dem Breitenkreis.`, steps: [
      { t: "a)", b: "<b>Wahr.</b> Meridian und Gegenmeridian bilden einen Großkreis." },
      { t: "b)", b: "<b>Falsch.</b> Die Summe 180° ist nicht größer als 180° (E4)." },
      { t: "c)", b: "<b>Wahr.</b> Pol und zwei Punkte auf dem Äquator." },
      { t: "d)", b: "<b>Falsch.</b> Die Orthodrome verläuft auf der Nordhalbkugel nördlich vom Breitenkreis." }
    ]}},
    { steps: { title: "Aufgabe 5: Flugroute", task: R`München (48,35° N | 11,79° O), Lissabon (38,77° N | 9,13° W), $R=6378\,\text{km}$. a) Erst genau nach Süden bis 38,77° N, dann nach Westen entlang des Breitenkreises. b) Orthodrome.`, steps: [
      { t: "a) Meridian", b: R`$\frac{48{,}35-38{,}77}{180}\cdot\pi\cdot 6378 = 1066{,}42\,\text{km}$` },
      { t: "a) Breitenkreis", b: R`$\frac{20{,}92}{180}\cdot\pi\cdot 6378\cdot\cos 38{,}77^\circ = 1815{,}65\,\text{km}$` },
      { t: "b) Orthodrome", b: R`$\mu = 17{,}8434^\circ$, also $1986{,}28\,\text{km}$` },
      { t: "Kontrolle", b: R`Umweg $1066{,}42+1815{,}65 = 2882{,}07\,\text{km}$ ist länger ✓` }
    ]}},
    { steps: { title: "Aufgabe 6: Rechtwinkliges Kugeldreieck", task: R`$\gamma=90^\circ$, $b=125^\circ$, $\alpha=70^\circ$. Berechne β und c direkt aus den gegebenen Stücken.`, steps: [
      { t: "β", b: R`$\cos\beta = \cos 125^\circ\sin 70^\circ = -0{,}5390$, also $\beta = 122{,}61^\circ$ (b stumpf, β stumpf ✓)` },
      { t: "c", b: R`$\tan c = \frac{\tan 125^\circ}{\cos 70^\circ} = -4{,}1756$, also $c = 180^\circ-76{,}53^\circ = 103{,}47^\circ$` }
    ]}},
    { steps: { title: "Aufgabe 7: Allgemeines Kugeldreieck", task: R`$\alpha=64^\circ$, $\beta=110^\circ$, $c=85^\circ$. Berechne γ und a direkt aus den gegebenen Stücken.`, steps: [
      { t: "γ", b: R`WSW: $\cos\gamma = -\cos 64^\circ\cos 110^\circ+\sin 64^\circ\sin 110^\circ\cos 85^\circ = 0{,}2235$, also $\gamma = 77{,}08^\circ$` },
      { t: "a", b: R`$\cot a = \frac{\cos 85^\circ\cos 110^\circ+\sin 110^\circ\cot 64^\circ}{\sin 85^\circ} = 0{,}4301$, also $a = 90^\circ-23{,}27^\circ = 66{,}73^\circ$` }
    ]}},
    { quiz: [
      { type: "mc", q: "Du bekommst c = −76,53° aus dem Taschenrechner (tan c negativ). Was schreibst du hin?", options: ["76,53°", "103,47°", "−76,53°", "283,47°"], answer: 1, explain: "Seiten liegen zwischen 0° und 180°: 180° − 76,53° = 103,47°." },
      { type: "mc", q: "Welche Aufgabe verlangt eine Fallunterscheidung zur Anzahl der Lösungen?", options: ["SSS in der Ebene", "SWS in der Ebene", "SSW in der Ebene", "WSW in der Ebene"], answer: 2, explain: "Nur bei SSW kann es keine, eine oder zwei Lösungen geben." }
    ]}
  ]
});

C.push({
  id: "ma1-g2-funktionen", title: "Grundlagen: Funktionen und Polynome",
  intro: "Das Handwerkszeug für alle fünf Analysis-Aufgaben: Definitionsmenge, Symmetrie, Umkehrfunktion, Nullstellen von Polynomen, Exponentialfunktion und Logarithmus.",
  sources: ["Skript Analysis, Kap. Funktionen", "Übungsblätter 1 und 2 zu Funktionen", "Analysis-Spickzettel"],
  blocks: [
    { h3: "Funktion, Definitions- und Wertemenge" },
    { callout: "def", title: "Funktion", body: R`Vorschrift $f: D \to W$, die jedem $x \in D$ <b>genau ein</b> $y = f(x)$ zuordnet.` },
    { table: { head: ["Term", "Bedingung für D"], rows: [
      ["Bruch", "Nenner ≠ 0"],
      ["Gerade Wurzel", "Radikand ≥ 0"],
      ["Logarithmus", "Argument > 0"],
      ["Mehreres zugleich", "alle Bedingungen müssen gelten (Schnittmenge)"]
    ]}},
    { table: { head: ["Eigenschaft", "Bedeutung", "Nachweis"], rows: [
      ["injektiv", "verschiedene x haben verschiedene y", R`$f(x_1)=f(x_2) \Rightarrow x_1=x_2$ oder streng monoton`],
      ["surjektiv", "jeder Wert der Zielmenge wird angenommen", "$f(D) = W$"],
      ["bijektiv", "beides, also umkehrbar", "injektiv und surjektiv"],
      ["gerade", "$f(-x) = f(x)$", "achsensymmetrisch zur y-Achse"],
      ["ungerade", "$f(-x) = -f(x)$", "punktsymmetrisch zum Ursprung"]
    ]}},
    { steps: { title: "Umkehrfunktion bestimmen", task: R`$f(x) = \frac{x}{1+x}$ für $x > -1$`, steps: [
      { t: "Gleichung aufstellen", b: R`$y = \frac{x}{1+x}$, also $y+yx = x$` },
      { t: "Nach x auflösen", b: R`$x(1-y) = y$, also $x = \frac{y}{1-y}$` },
      { t: "Tauschen", b: R`$f^{-1}(x) = \frac{x}{1-x}$ für $x \lt 1$ (Wertemenge von f wird Definitionsmenge)` },
      { t: "Probe", b: R`$f(1) = \frac12$ und $f^{-1}\!\left(\frac12\right) = 1$ ✓` }
    ]}},
    { p: R`<b>Verkettung:</b> $(g\circ f)(x) = g(f(x))$, erst f, dann g. Im Allgemeinen ist $g\circ f \neq f\circ g$. Beispiel mit $f(x)=e^x$ und $g(x)=|x|$: $g(f(x)) = e^x$, aber $f(g(x)) = e^{|x|}$.` },
    { h3: "Graphen verschieben und strecken" },
    { table: { head: ["Änderung", "Wirkung auf den Graphen"], rows: [
      ["$f(x)+c$", "um c nach oben"],
      ["$f(x-c)$", "um c nach <b>rechts</b>"],
      [R`$a\,f(x)$`, "Streckung in y-Richtung mit Faktor a"],
      ["$f(bx)$", "in x-Richtung um Faktor 1/b gestaucht"],
      ["$-f(x)$ und $f(-x)$", "Spiegelung an der x-Achse bzw. y-Achse"]
    ]}},
    { h3: "Quadratische Funktionen" },
    { math: R`x_{1,2} = -\frac p2 \pm\sqrt{\left(\frac p2\right)^2-q} \qquad\qquad x_{1,2} = \frac{-b\pm\sqrt{b^2-4ac}}{2a}` },
    { steps: { title: "Scheitelform durch quadratische Ergänzung", task: "$f(x) = 5x^2+8x+2$", steps: [
      { t: "Ausklammern", b: R`$5\left(x^2+\tfrac85x\right)+2$` },
      { t: "Ergänzen", b: R`$5\left[\left(x+\tfrac45\right)^2-\tfrac{16}{25}\right]+2$` },
      { t: "Ergebnis", b: R`$5\left(x+\tfrac45\right)^2-\tfrac65$. Der Scheitel liegt bei $\left(-\tfrac45\,\middle|\,-\tfrac65\right)$.` }
    ]}},
    { h3: "Nullstellen höherer Polynome" },
    { list: ["x ausklammern, wenn kein konstanter Term vorkommt", "Substitution $u = x^2$ bei biquadratischen Gleichungen", "sonst eine Nullstelle raten (Teiler des konstanten Terms), dann Polynomdivision oder Horner-Schema"] },
    { steps: { title: "Raten und Horner-Schema", task: "$x^3-6x^2+11x-6 = 0$", steps: [
      { t: "Raten", b: "$x=1$: $1-6+11-6 = 0$ ✓" },
      { t: "Horner mit x = 1", b: "Koeffizienten 1, −6, 11, −6. Untere Zeile: 1, −5, 6, <b>0</b>." },
      { t: "Restpolynom", b: "$x^2-5x+6 = 0$ hat die Lösungen 2 und 3." },
      { t: "Ergebnis", b: "$(x-1)(x-2)(x-3)$, Nullstellen 1, 2, 3" }
    ]}},
    { steps: { title: "Mit Leitkoeffizient", task: "$3x^3-2x^2-11x+10 = 0$", steps: [
      { t: "Raten", b: "$x=1$: $3-2-11+10 = 0$ ✓" },
      { t: "Division", b: "$(3x^3-2x^2-11x+10):(x-1) = 3x^2+x-10$" },
      { t: "Formel", b: R`$x = \frac{-1\pm\sqrt{1+120}}{6} = \frac{-1\pm 11}{6}$, also $x=\frac53$ oder $x=-2$` }
    ]}},
    { h3: "Exponentialfunktion und Logarithmus" },
    { table: { head: ["Potenzgesetze", "Logarithmusgesetze"], rows: [
      [R`$a^x\cdot a^y = a^{x+y}$`, R`$\ln(xy) = \ln x+\ln y$`],
      [R`$\frac{a^x}{a^y} = a^{x-y}$`, R`$\ln\frac xy = \ln x-\ln y$`],
      ["$(a^x)^y = a^{xy}$", R`$\ln x^r = r\ln x$`],
      [R`$a^x = e^{x\ln a}$`, R`$\log_a x = \frac{\ln x}{\ln a}$`]
    ]}},
    { math: R`N(t) = N_0\,e^{-\lambda t} \qquad T_{1/2} = \frac{\ln 2}{\lambda}` },
    { steps: { title: "Halbwertszeit", task: "Halbwertszeit 8 Tage. Wann sind noch 10 % übrig?", steps: [
      { t: "Zerfallskonstante", b: R`$\lambda = \frac{\ln 2}{8} = 0{,}0866$ pro Tag` },
      { t: "Ansatz", b: R`$0{,}1 = e^{-\lambda t}$, also $t = \frac{\ln 10}{\lambda}$` },
      { t: "Ergebnis", b: R`$t = \frac{8\cdot\ln 10}{\ln 2} = 26{,}58$ Tage` }
    ]}},
    { h3: "Trigonometrische Gleichungen im Bogenmaß" },
    { p: R`Umrechnung: $x_{\text{rad}} = \frac{\pi}{180^\circ}\,x^\circ$. In der Analysis immer Bogenmaß, Taschenrechner auf <b>RAD</b>.` },
    { steps: { title: "Mit Additionstheorem vereinfachen", task: R`Nullstellen von $f(x) = 2(\sin x-\cos^3x)-\sin x\sin 2x$`, steps: [
      { t: "Doppelwinkel", b: R`$\sin x\sin 2x = 2\sin^2x\cos x$` },
      { t: "Pythagoras", b: R`$\cos^3x = \cos x(1-\sin^2x)$` },
      { t: "Zusammenfassen", b: R`$f(x) = 2\sin x-2\cos x+2\sin^2x\cos x-2\sin^2x\cos x = 2(\sin x-\cos x)$` },
      { t: "Lösen", b: R`$\tan x = 1$, also $x = \frac{\pi}{4}+k\pi$ mit $k\in\mathbb{Z}$` }
    ]}},
    { callout: "trap", title: "Durch x teilen", body: "Aus $x^2 = -4x$ wird beim Teilen durch x nur $x=-4$. Die Lösung $x=0$ ist verloren. Immer ausklammern: $x(x+4) = 0$." },
    { callout: "trap", title: "ln einer Summe", body: R`$\ln(x+y)$ lässt sich <b>nicht</b> aufteilen. Nur Produkte, Quotienten und Potenzen.` },
    { quiz: [
      { type: "mc", q: R`Definitionsmenge von $f(x) = \frac{\sqrt{x+2}}{x-1}$?`, options: [R`$[-2,\infty)\setminus\{1\}$`, R`$(-2,\infty)$`, R`$\mathbb{R}\setminus\{1\}$`, R`$(1,\infty)$`], answer: 0, explain: "Radikand: x ≥ −2. Nenner: x ≠ 1. Beides muss gelten." },
      { type: "mc", q: "Wie entsteht der Graph von $f(x-3)$ aus dem von f?", options: ["3 nach links", "3 nach rechts", "3 nach oben", "3 nach unten"], answer: 1, explain: "Der Wert $f(0)$ wird jetzt erst bei $x=3$ angenommen." },
      { type: "mc", q: "Welche Symmetrie hat $f(x) = x^3-x$?", options: ["gerade", "ungerade", "keine", "beides"], answer: 1, explain: "$f(-x) = -x^3+x = -f(x)$" },
      { type: "gap", q: "Welche dritte Nullstelle hat $x^3-6x^2+11x-6$ neben 1 und 2?", answer: 3, unit: "", explain: "$(x-1)(x-2)(x-3)$", tol: 0 },
      { type: "mc", q: "„Jede streng monotone Funktion ist injektiv.“", options: ["wahr", "falsch"], answer: 0, explain: "Verschiedene x liefern dann immer verschiedene y." },
      { type: "mc", q: R`Vereinfache $\ln\sqrt{x}$.`, options: [R`$\sqrt{\ln x}$`, R`$\frac12\ln x$`, R`$\ln x-2$`, R`$\frac{1}{\ln x}$`], answer: 1, explain: R`$\sqrt x = x^{1/2}$, der Exponent kommt nach vorn.` }
    ]}
  ]
});

C.push({
  id: "ma1-a1-ungleichung", title: "Analysis A1: Ungleichungen",
  intro: "Gesucht sind Definitionsmenge D und Lösungsmenge L einer Bruchungleichung. Der Nenner kann positiv oder negativ sein, deshalb zwei Fälle. Am Ende stehen auch Beträge und Wurzeln.",
  sources: ["Analysis-Klausur mit Musterlösung, Aufgabe 1", "Analysis-Spickzettel"],
  blocks: [
    { p: R`<b>Klausurbeispiel:</b> $\frac{2x+1}{4x+5} \ge \frac13$` },
    { callout: "def", title: "Die eine Regel", body: "Multipliziert oder dividiert man eine Ungleichung mit einer <b>negativen</b> Zahl, dreht sich das Zeichen um." },
    { h3: "Schema" },
    { list: [R`<b>D</b>: Nenner ≠ 0 → $4x + 5 \neq 0$ → $D = \mathbb{R}\setminus\{-\tfrac{5}{4}\}$`, R`<b>Fall 1</b>: Nenner > 0 (x > −5/4): Zeichen bleibt → $6x+3 \ge 4x+5$ → x ≥ 1 → $L_1 = [1, \infty)$`, R`<b>Fall 2</b>: Nenner < 0 (x < −5/4): Zeichen dreht → $6x+3 \le 4x+5$ → x ≤ 1, Schnitt mit x < −5/4 → $L_2 = (-\infty, -\tfrac{5}{4})$`, R`$L = L_1 \cup L_2 = (-\infty, -\tfrac{5}{4}) \cup [1, \infty)$`] },
    { callout: "merke", body: "Jedes Fall-Ergebnis mit der <b>Fallbedingung schneiden</b>. Das ist der Schritt, der am häufigsten fehlt." },
    { steps: { title: "Der kurze Weg über das Vorzeichen", task: R`$\frac{5x+2}{x+3} \lt 4$`, steps: [
      { t: "Alles auf eine Seite", b: R`$\frac{5x+2-4(x+3)}{x+3} = \frac{x-10}{x+3} \lt 0$` },
      { t: "Nullstellen", b: "Zähler: $x=10$, Nenner: $x=-3$" },
      { t: "Vorzeichen", b: R`$x \lt -3$: +, dazwischen: −, $x > 10$: +` },
      { t: "Ergebnis", b: "$L = (-3, 10)$" }
    ]}},
    { h3: "Betragsgleichungen und Betragsungleichungen" },
    { math: R`|T| \lt a \iff -a \lt T \lt a \qquad\qquad |T| > a \iff T > a \ \text{ oder }\ T \lt -a` },
    { steps: { title: "Betragsgleichung", task: "$|x+4| = 3-2x$", steps: [
      { t: "Fall 1", b: R`$x \ge -4$: $x+4 = 3-2x$, also $x = -\frac13$. Liegt im Fall ✓` },
      { t: "Fall 2", b: R`$x \lt -4$: $-x-4 = 3-2x$, also $x = 7$. Liegt <b>nicht</b> im Fall ✗` },
      { t: "Ergebnis", b: R`$L = \left\{-\tfrac13\right\}$` }
    ]}},
    { steps: { title: "Betragsungleichung", task: R`$|4-5x| \lt 3x+2$`, steps: [
      { t: "Aufspalten", b: R`$-(3x+2) \lt 4-5x \lt 3x+2$` },
      { t: "Rechte Seite", b: R`$4-5x \lt 3x+2$, also $x > \frac14$` },
      { t: "Linke Seite", b: R`$-3x-2 \lt 4-5x$, also $x \lt 3$` },
      { t: "Schnitt", b: R`$L = \left(\tfrac14, 3\right)$` }
    ]}},
    { h3: "Wurzelungleichungen" },
    { p: "Quadrieren ist nur erlaubt, wenn <b>beide Seiten ≥ 0</b> sind. Deshalb wird nach dem Vorzeichen der wurzelfreien Seite unterschieden." },
    { steps: { title: "Wurzelungleichung", task: R`$\sqrt{5x+4} > 3x+2$`, steps: [
      { t: "Definitionsmenge", b: R`$5x+4 \ge 0$, also $x \ge -\frac45$` },
      { t: "Fall 1: rechte Seite negativ", b: R`$x \lt -\frac23$: Die Wurzel ist ≥ 0 und damit immer größer. $L_1 = \left[-\tfrac45,-\tfrac23\right)$` },
      { t: "Fall 2: rechte Seite ≥ 0", b: R`$5x+4 > 9x^2+12x+4$, also $x(9x+7) \lt 0$, also $-\frac79 \lt x \lt 0$. Mit $x \ge -\frac23$: $L_2 = \left[-\tfrac23,0\right)$` },
      { t: "Vereinigung", b: R`$L = \left[-\tfrac45, 0\right)$` }
    ]}},
    { callout: "info", title: "Alternative: alles auf eine Seite", body: R`$\frac{2x+1}{4x+5} - \frac13 \ge 0 \Leftrightarrow \frac{2x-2}{3(4x+5)} \ge 0$. Dann Vorzeichentabelle mit den Stellen x = 1 und x = −5/4. Gleiches Ergebnis, weniger Fallstricke.` },
    { callout: "trap", title: "−5/4 mit eckiger Klammer", body: "−5/4 ist nicht in D, daher immer runde Klammer. x = 1 ist erlaubt (≥), daher [1, ∞)." },
    { callout: "trap", title: "Zeichen nicht umgedreht", body: "Wer in Fall 2 ≥ stehen lässt, bekommt x ≥ 1 und x < −5/4, also die leere Menge, und verliert die halbe Lösung." },
    { quiz: [
      { type: "mc", q: R`Definitionsmenge von $\frac{2x+1}{4x+5} \ge \frac13$?`, options: ["ℝ", R`ℝ \ {−5/4}`, R`ℝ \ {−1/2}`, "[−5/4, ∞)"], answer: 1, explain: "Nenner 4x + 5 = 0 bei x = −5/4." },
      { type: "mc", q: R`Lösungsmenge von $\frac{x+2}{x-1} \ge 2$?`, options: ["(1, 4]", "[1, 4]", "(−∞, 1) ∪ [4, ∞)", "(4, ∞)"], answer: 0, explain: "Fall x > 1: x + 2 ≥ 2x − 2 → x ≤ 4 → (1, 4]. Fall x < 1: x + 2 ≤ 2x − 2 → x ≥ 4, Widerspruch → ∅." },
      { type: "mc", q: R`Lösungsmenge von $\frac{3x-1}{x+2} \lt 1$?`, options: ["(−2, 3/2)", "(−∞, −2) ∪ (3/2, ∞)", "(3/2, ∞)", "[−2, 3/2]"], answer: 0, explain: "Fall x > −2: 3x − 1 < x + 2 → x < 3/2. Fall x < −2: 3x − 1 > x + 2 → x > 3/2, Widerspruch." },
      { type: "order", q: "Bringe den Lösungsweg in die richtige Reihenfolge:", steps: ["Definitionsmenge D bestimmen", "Fall 1: Nenner > 0, Zeichen bleibt", "Ergebnis mit Fallbedingung schneiden → L₁", "Fall 2: Nenner < 0, Zeichen dreht sich", "Ergebnis mit Fallbedingung schneiden → L₂", "L = L₁ ∪ L₂"], explain: "D → Fall 1 → Schnitt → Fall 2 → Schnitt → Vereinigung." },
      { type: "mc", q: R`Lösungsmenge von $|x-2| \lt 5$?`, options: ["(−3, 7)", "(−7, 3)", "(−∞, −3) ∪ (7, ∞)", "[−3, 7]"], answer: 0, explain: R`$-5 \lt x-2 \lt 5$, also $-3 \lt x \lt 7$.` },
      { type: "mc", q: R`Wann darf man $\sqrt{A} > B$ quadrieren?`, options: ["immer", "nur wenn B ≥ 0", "nur wenn B < 0", "nie"], answer: 1, explain: "Für B < 0 ist die Ungleichung schon erfüllt, sobald die Wurzel definiert ist." }
    ]}
  ]
});

C.push({
  id: "ma1-a2-grenzwerte", title: "Analysis A2: Grenzwerte",
  intro: R`Die größte Analysis-Aufgabe mit drei Typen: Folge für $n\to\infty$, Bruch mit 0/0 und Bruch mit Wurzel. Erste Regel bei jedem Grenzwert: <b>erst einsetzen</b>, dann entscheiden.`,
  sources: ["Analysis-Klausur mit Musterlösung, Aufgabe 2", "Übungsblätter 3 und 4 mit Lösungen"],
  blocks: [
    { h3: "(a) n → ∞: Grad vergleichen" },
    { table: { head: ["Grad Zähler vs. Nenner", "Grenzwert"], rows: [
      ["Zähler < Nenner", "0"],
      ["gleich", "Verhältnis der Leitkoeffizienten"],
      ["Zähler > Nenner", "existiert nicht (±∞)"]
    ]}},
    { p: R`Klausur: $\frac{4-5n^2}{(1+3n)^2} = \frac{-5n^2+4}{9n^2+6n+1}$ → gleicher Grad → <b>−5/9</b>. Begründung durch Ausklammern von n² hinschreiben.` },
    { h3: "(b) 0/0 → Polynomdivision" },
    { p: "x → −1: Zähler $x^3+2x^2+4x+3$ und Nenner $x^2-1$ sind beide 0. Also steckt in beiden der Faktor (x + 1):" },
    { math: R`\frac{(x+1)(x^2+x+3)}{(x+1)(x-1)} = \frac{x^2+x+3}{x-1} \xrightarrow{x\to-1} \frac{3}{-2} = -\frac32` },
    { h3: "(c) Wurzel: erst einsetzen!" },
    { p: R`Klausur: $\lim_{x\to2}\frac{\sqrt x - 2}{x-4}$. Einsetzen: Zähler √2 − 2 ≠ 0, Nenner −2 ≠ 0 → <b>keine</b> unbestimmte Form → direkt: $\frac{\sqrt2-2}{-2} = \frac{2-\sqrt2}{2} \approx 0{,}293$.` },
    { p: R`<b>Wahrscheinliche Variante x → 4</b> (dann 0/0): mit $\sqrt x + 2$ erweitern bzw. $x - 4 = (\sqrt x-2)(\sqrt x+2)$:` },
    { math: R`\frac{\sqrt x - 2}{(\sqrt x - 2)(\sqrt x+2)} = \frac{1}{\sqrt x + 2} \xrightarrow{x\to4} \frac14` },
    { h3: "Wurzeldifferenzen: mit der dritten binomischen Formel erweitern" },
    { math: R`\sqrt A-\sqrt B = \frac{A-B}{\sqrt A+\sqrt B}` },
    { steps: { title: "Folge mit Wurzeldifferenz", task: R`$a_n = \sqrt{n^2+3n+1}-\sqrt{n^2+2n}$`, steps: [
      { t: "Erweitern", b: R`$a_n = \frac{n^2+3n+1-(n^2+2n)}{\sqrt{n^2+3n+1}+\sqrt{n^2+2n}} = \frac{n+1}{\sqrt{n^2+3n+1}+\sqrt{n^2+2n}}$` },
      { t: "n ausklammern", b: R`$a_n = \frac{1+\frac1n}{\sqrt{1+\frac3n+\frac1{n^2}}+\sqrt{1+\frac2n}}$` },
      { t: "Grenzwert", b: R`$\frac{1}{1+1} = \frac12$` }
    ]}},
    { steps: { title: "Funktion mit Wurzel und 0/0", task: R`$\lim_{x\to 2}\frac{\sqrt{4x+1}-3}{x^2-5x+6}$`, steps: [
      { t: "Einsetzen", b: R`Zähler $\sqrt9-3 = 0$, Nenner $4-10+6 = 0$. Also 0/0.` },
      { t: "Erweitern", b: R`$\frac{4x+1-9}{(x-2)(x-3)(\sqrt{4x+1}+3)} = \frac{4(x-2)}{(x-2)(x-3)(\sqrt{4x+1}+3)}$` },
      { t: "Kürzen und einsetzen", b: R`$\frac{4}{(2-3)(3+3)} = -\frac23$` }
    ]}},
    { h3: "Einseitige Grenzwerte" },
    { p: "Der Grenzwert existiert nur, wenn links- und rechtsseitiger Grenzwert übereinstimmen." },
    { steps: { title: "Betrag im Zähler", task: R`$f(x) = \frac{x\,|x-3|}{x-3}$ bei $x_0 = 3$`, steps: [
      { t: "Von rechts", b: R`$|x-3| = x-3$, also $f(x) = x \to 3$` },
      { t: "Von links", b: R`$|x-3| = -(x-3)$, also $f(x) = -x \to -3$` },
      { t: "Ergebnis", b: R`$3 \neq -3$: Der Grenzwert existiert nicht.` }
    ]}},
    { h3: "Einschließen (Sandwich)" },
    { p: R`Gilt $g(x) \le f(x) \le k(x)$ und haben g und k denselben Grenzwert, dann hat ihn auch f. Beispiel: $\left|x\sin\frac1x\right| \le |x| \to 0$, also $\lim_{x\to0}x\sin\frac1x = 0$.` },
    { h3: "Wichtige Grenzwerte" },
    { math: R`\lim_{n\to\infty}\left(1+\frac1n\right)^n = e \qquad \lim_{x\to0}\frac{\sin x}{x} = 1 \qquad \lim_{x\to0}\frac{e^x-1}{x} = 1 \qquad \lim_{x\to\infty}\frac{x^k}{e^x} = 0` },
    { callout: "info", title: "Polynomdivision prüfen", body: "Ausmultiplizieren: (x + 1)(x² + x + 3) = x³ + 2x² + 4x + 3 ✓. Diese Probe kostet 20 Sekunden und gibt Sicherheit." },
    { callout: "info", title: "Antwortsatz", body: "„Der Grenzwert existiert und ist gleich …“ Die Aufgabe fragt ausdrücklich, ob er existiert." },
    { callout: "trap", title: "Bei x → 2 erweitern", body: "Viele erweitern automatisch mit √x + 2 und rechnen sich fest. Erst einsetzen: Wenn kein 0/0 rauskommt, bist du fertig." },
    { callout: "trap", title: "(1+3n)² = 1 + 9n²", body: "Binomische Formel: 1 + 6n + 9n². Für den Grenzwert zählt nur 9n², aber falsch ausmultipliziert gibt Punktabzug." },
    { quiz: [
      { type: "mc", q: R`$\lim_{n\to\infty}\frac{2n^3-n}{4n^3+5}$`, options: ["0", "1/2", "2", "existiert nicht"], answer: 1, explain: "Gleicher Grad → 2/4 = 1/2." },
      { type: "mc", q: R`$\lim_{n\to\infty}\frac{3n^2+1}{n^3-2}$`, options: ["0", "3", "∞", "−1/2"], answer: 0, explain: "Zählergrad 2 < Nennergrad 3 → 0." },
      { type: "mc", q: R`$\lim_{x\to2}\frac{x^2+x-6}{x^2-4}$`, options: ["0", "5/4", "1", "existiert nicht"], answer: 1, explain: "0/0 → (x − 2)(x + 3) / ((x − 2)(x + 2)) = (x + 3)/(x + 2) → 5/4." },
      { type: "mc", q: R`$\lim_{x\to9}\frac{\sqrt x - 3}{x-9}$`, options: ["0", "1/6", "1/3", "existiert nicht"], answer: 1, explain: "0/0 → 1/(√x + 3) → 1/6." },
      { type: "mc", q: R`$\lim_{x\to4}\frac{\sqrt x - 3}{x-9}$ (Achtung!)`, options: ["1/6", "1/5", "0", "existiert nicht"], answer: 1, explain: "Kein 0/0! Direkt einsetzen: (2 − 3)/(4 − 9) = 1/5." },
      { type: "mc", q: R`$\lim_{x\to-1}\frac{x^3+2x^2+4x+3}{x^2-1}$`, options: ["0", "3/2", "−3/2", "existiert nicht"], answer: 2, explain: "Kürzen mit (x + 1) → (x² + x + 3)/(x − 1) → 3/(−2)." },
      { type: "gap", q: R`$\lim_{n\to\infty}\left(\sqrt{16n^4+3n^2+5}-4n^2\right)$ als Dezimalzahl?`, answer: 0.375, unit: "", explain: R`Erweitern: $\frac{3n^2+5}{\sqrt{16n^4+3n^2+5}+4n^2} \to \frac{3}{4+4} = \frac38$`, tol: 0.001 },
      { type: "mc", q: R`$\lim_{x\to1}\frac{1-x}{1-\sqrt x}$`, options: ["0", "1", "2", "existiert nicht"], answer: 2, explain: R`$1-x = (1-\sqrt x)(1+\sqrt x)$, also bleibt $1+\sqrt x \to 2$.` }
    ]}
  ]
});

C.push({
  id: "ma1-g3-stetigkeit", title: "Folgen, Stetigkeit und Differenzierbarkeit",
  intro: "Die Begriffe hinter den Rechnungen: Wann konvergiert eine Folge, wann ist eine zusammengesetzte Funktion stetig, wann hat sie einen Knick? Sie werden in Begründungen und Wahr/Falsch-Aussagen gebraucht.",
  sources: ["Skript Analysis, Kap. Folgen, Stetigkeit und Differentialrechnung", "Übungsblätter 3 und 4 mit Lösungen", "Analysis-Spickzettel"],
  blocks: [
    { h3: "Konvergenz von Folgen" },
    { callout: "def", title: "Grenzwert einer Folge", body: R`$(a_n)$ konvergiert gegen a, wenn es zu jedem $\varepsilon > 0$ ein $n_0$ gibt, sodass $|a_n-a| \lt \varepsilon$ für alle $n \ge n_0$ gilt.` },
    { steps: { title: "n₀ zu gegebenem ε bestimmen", task: R`$a_n = \frac{2n}{n+1}$ mit $a=2$ und $\varepsilon = 0{,}01$`, steps: [
      { t: "Abstand", b: R`$\left|\frac{2n}{n+1}-2\right| = \frac{2}{n+1}$` },
      { t: "Ungleichung", b: R`$\frac{2}{n+1} \lt 0{,}01$, also $n+1 > 200$, also $n > 199$` },
      { t: "Ergebnis", b: "$n_0 = 200$" }
    ]}},
    { list: ["<b>Beschränkt</b>: Alle Glieder liegen zwischen zwei festen Zahlen", R`<b>Monoton</b>: $a_{n+1} \ge a_n$ (steigend) oder $a_{n+1} \le a_n$ (fallend) für alle n`, "<b>Monotoniekriterium:</b> monoton <b>und</b> beschränkt ⇒ konvergent", "Konvergent ⇒ beschränkt. Umgekehrt nicht: $(-1)^n$ ist beschränkt, aber divergent"] },
    { steps: { title: "Rekursive Folge (Heron-Verfahren)", task: R`$a_{n+1} = \frac12\left(a_n+\frac{2}{a_n}\right)$ mit $a_0 = 1$`, steps: [
      { t: "Erste Glieder", b: "$a_1 = 1{,}5$, $a_2 = 1{,}4167$, $a_3 = 1{,}4142$" },
      { t: "Existenz", b: R`Ab $a_1$ ist die Folge monoton fallend und durch $\sqrt2$ nach unten beschränkt, also konvergent.` },
      { t: "Grenzwert", b: R`Beide Seiten gegen a: $a = \frac12\left(a+\frac2a\right)$, also $a^2 = 2$ und $a = \sqrt2$ (positiv, weil alle Glieder positiv sind).` }
    ]}},
    { h3: "Stetigkeit" },
    { callout: "def", title: "Stetig in x₀", body: R`$\lim_{x\to x_0}f(x) = f(x_0)$. Der Grenzwert muss existieren <b>und</b> gleich dem Funktionswert sein.` },
    { table: { head: ["Art der Stelle", "Beispiel", "Folge"], rows: [
      ["Sprung", R`$\mathrm{sgn}(x)$ bei 0`, "nicht stetig ergänzbar"],
      ["Loch", R`$\frac{x^2-1}{x-1}$ bei 1`, "stetig ergänzbar mit $f(1) = 2$"],
      ["Pol", R`$\frac1x$ bei 0`, "nicht stetig ergänzbar"],
      ["Oszillation", R`$\sin\frac1x$ bei 0`, "nicht stetig ergänzbar"]
    ]}},
    { p: "Polynome, Wurzeln, e-Funktion, ln, sin und cos sind auf ihrer ganzen Definitionsmenge stetig. Summen, Produkte, Quotienten (Nenner ≠ 0) und Verkettungen stetiger Funktionen auch." },
    { h3: "Differenzierbarkeit" },
    { math: R`f'(x_0) = \lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}` },
    { callout: "merke", title: "Reihenfolge", body: "Differenzierbar ⇒ stetig. Umgekehrt nicht: $|x|$ ist bei 0 stetig, hat dort aber einen Knick." },
    { steps: { title: "Nahtstelle untersuchen", task: R`$f(x) = x^2-7x+10$ für $x \le 1$ und $f(x) = \frac{4}{2-x}$ für $1 \lt x \lt 2$`, steps: [
      { t: "Stetigkeit", b: R`Links: $1-7+10 = 4$. Rechts: $\frac{4}{2-1} = 4$. Gleich, also stetig.` },
      { t: "Ableitung links", b: "$2x-7$, bei 1: $-5$" },
      { t: "Ableitung rechts", b: R`$\frac{4}{(2-x)^2}$, bei 1: $4$` },
      { t: "Ergebnis", b: R`$-5 \neq 4$: stetig, aber <b>nicht differenzierbar</b> in $x_0=1$ (Knick).` }
    ]}},
    { steps: { title: "Parameter passend wählen", task: R`$f(x) = x^2+a$ für $x \le 2$ und $f(x) = 3x-1$ für $x > 2$. Für welches a ist f stetig?`, steps: [
      { t: "Gleichsetzen", b: "$4+a = 5$, also $a = 1$" },
      { t: "Differenzierbar?", b: R`Links $2\cdot 2 = 4$, rechts $3$. Auch mit $a=1$ bleibt ein Knick.` }
    ]}},
    { callout: "trap", title: "Ableitungen vergleichen ohne Stetigkeit", body: "Erst die Stetigkeit prüfen. Bei einem Sprung ist die Funktion nicht differenzierbar, auch wenn beide Ableitungsterme denselben Wert liefern." },
    { quiz: [
      { type: "mc", q: "„Jede beschränkte Folge konvergiert.“", options: ["wahr", "falsch"], answer: 1, explain: "Gegenbeispiel: $a_n = (-1)^n$" },
      { type: "mc", q: "„Jede konvergente Folge ist beschränkt.“", options: ["wahr", "falsch"], answer: 0, explain: "Ab einem Index liegen alle Glieder nahe am Grenzwert, davor sind es nur endlich viele." },
      { type: "mc", q: "„Jede stetige Funktion ist differenzierbar.“", options: ["wahr", "falsch"], answer: 1, explain: "Gegenbeispiel: $|x|$ bei $x=0$" },
      { type: "mc", q: "„Eine divergente Folge geht gegen +∞ oder −∞.“", options: ["wahr", "falsch"], answer: 1, explain: "Sie kann auch hin- und herspringen wie $(-1)^n$." },
      { type: "gap", q: R`$f(x) = ax+1$ für $x \le 3$, $f(x) = x^2-2$ für $x > 3$. Für welches a ist f stetig?`, answer: 2, unit: "", explain: "$3a+1 = 7$, also $a = 2$", tol: 0 },
      { type: "mc", q: R`Womit lässt sich $\frac{x^2-9}{x-3}$ bei $x=3$ stetig ergänzen?`, options: ["0", "3", "6", "gar nicht"], answer: 2, explain: R`Kürzen: $x+3 \to 6$` }
    ]}
  ]
});

C.push({
  id: "ma1-a3-ableitungen", title: "Analysis A3: Ableitungen",
  intro: "Drei Funktionen, drei Regeln: <b>Quotientenregel</b>, <b>Produkt- mit Kettenregel</b> sowie <b>e-Funktion und Logarithmus</b> mit Kettenregel. Dazu die Technik für Funktion hoch Funktion.",
  sources: ["Analysis-Klausur mit Musterlösung, Aufgabe 3", "Übungsblatt 5 mit Lösungen"],
  blocks: [
    { table: { head: ["f(x)", "f'(x)", "f(x)", "f'(x)"], rows: [
      ["$x^n$", R`$n\,x^{n-1}$`, R`$\sin x$`, R`$\cos x$`],
      [R`$\frac1x$`, R`$-\frac{1}{x^2}$`, R`$\cos x$`, R`$-\sin x$`],
      [R`$\sqrt x$`, R`$\frac{1}{2\sqrt x}$`, R`$\tan x$`, R`$\frac{1}{\cos^2x} = 1+\tan^2x$`],
      ["$e^x$", "$e^x$", R`$\cot x$`, R`$-\frac{1}{\sin^2x}$`],
      ["$a^x$", R`$a^x\ln a$`, R`$\arcsin x$`, R`$\frac{1}{\sqrt{1-x^2}}$`],
      [R`$\ln x$`, R`$\frac1x$`, R`$\arctan x$`, R`$\frac{1}{1+x^2}$`]
    ]}},
    { table: { head: ["Regel", "Formel"], rows: [
      ["Produkt", "$(uv)' = u'v + uv'$"],
      ["Quotient", R`$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ (NAZ − ZAN durch N²)`],
      ["Kette", R`$f(g(x))' = f'(g(x))\cdot g'(x)$`],
      ["e und ln", R`$(e^{g})' = e^{g}\cdot g'$, $\quad(\ln g)' = \frac{g'}{g}$`]
    ]}},
    { h3: "Musterlösung Klausur" },
    { list: [R`$f(x)=\frac{x^3}{1+x^2}$: $f'(x) = \frac{3x^2(1+x^2) - x^3\cdot 2x}{(1+x^2)^2} = \frac{x^2(x^2+3)}{(1+x^2)^2}$`, R`$g(x)=x^6\cos(3x^4)$: $g'(x) = 6x^5\cos(3x^4) - 12x^9\sin(3x^4)$`, R`$h(x)=e^{1/x} - \ln\sqrt x$: $\ln\sqrt x = \tfrac12\ln x$ → $h'(x) = -\frac{e^{1/x}}{x^2} - \frac{1}{2x}$`] },
    { callout: "merke", body: R`Erst vereinfachen, dann ableiten: $\ln\sqrt x = \frac12\ln x$ spart die Kettenregel.` },
    { h3: "Funktion hoch Funktion" },
    { p: R`Steht x in Basis <b>und</b> Exponent, helfen weder Potenz- noch Exponentialregel. Umschreiben mit $f^g = e^{g\ln f}$, dann Kettenregel.` },
    { steps: { title: "Beispiel mit Produkt in der Basis", task: R`$y = (x\cos x)^x$`, steps: [
      { t: "Umschreiben", b: R`$y = e^{x\ln(x\cos x)}$` },
      { t: "Innere Ableitung", b: R`$\ln(x\cos x)+x\cdot\frac{\cos x-x\sin x}{x\cos x} = \ln(x\cos x)+1-x\tan x$` },
      { t: "Ergebnis", b: R`$y' = (x\cos x)^x\left(\ln(x\cos x)+1-x\tan x\right)$` }
    ]}},
    { h3: "Weitere Übungen mit Lösung" },
    { table: { head: ["f(x)", "f'(x)"], rows: [
      [R`$3\sin x+5x^4$`, R`$3\cos x+20x^3$`],
      [R`$\frac{x}{1+x^2}$`, R`$\frac{1-x^2}{(1+x^2)^2}$`],
      [R`$\sin(2+3x^3)$`, R`$9x^2\cos(2+3x^3)$`],
      [R`$\ln(2\sqrt x)$`, R`$\frac{1}{2x}$`],
      [R`$\frac{1-e^{3x}}{1+e^{3x}}$`, R`$-\frac{6e^{3x}}{(1+e^{3x})^2}$`],
      [R`$\frac{7e^x}{(x-1)(x+2)}$`, R`$\frac{7e^x(x^2-x-3)}{(x-1)^2(x+2)^2}$`],
      [R`$\ln\!\left(2x+\sqrt{4x^2+1}\right)$`, R`$\frac{2}{\sqrt{4x^2+1}}$`]
    ]}},
    { callout: "info", title: "Kettenregel bei cos(3x⁴)", body: "Äußere Ableitung −sin(3x⁴), innere 12x³ → −12x³ sin(3x⁴). Dann mit x⁶ multiplizieren → −12x⁹ sin(3x⁴)." },
    { callout: "trap", title: "Minus bei cos", body: "(cos)' = <b>−</b>sin. Ein vergessenes Minus kostet in b) einen Punkt." },
    { callout: "trap", title: "(1/x)' = 1/x²", body: "Richtig ist −1/x². Daher $(e^{1/x})' = -e^{1/x}/x^2$." },
    { quiz: [
      { type: "mc", q: R`Ableitung von $\frac{x^2}{1+x}$?`, options: ["$2x$", R`$\frac{x^2+2x}{(1+x)^2}$`, R`$\frac{x^2-2x}{(1+x)^2}$`, R`$\frac{2x+3x^2}{(1+x)^2}$`], answer: 1, explain: "(2x(1 + x) − x²)/(1 + x)² = (x² + 2x)/(1 + x)²." },
      { type: "mc", q: R`Ableitung von $x^3\sin(2x^2)$?`, options: [R`$3x^2\sin(2x^2) + 4x^4\cos(2x^2)$`, R`$3x^2\cos(4x)$`, R`$3x^2\sin(2x^2) - 4x^4\cos(2x^2)$`, R`$3x^2\sin(2x^2) + 2x^3\cos(2x^2)$`], answer: 0, explain: "Produkt: 3x² sin(2x²) + x³ · cos(2x²) · 4x." },
      { type: "mc", q: "Ableitung von $e^{2/x}$?", options: ["$e^{2/x}$", R`$\frac{2}{x}e^{2/x}$`, R`$-\frac{2}{x^2}e^{2/x}$`, R`$\frac{2}{x^2}e^{2/x}$`], answer: 2, explain: "Innere Ableitung von 2/x ist −2/x²." },
      { type: "mc", q: R`Ableitung von $\ln(x^2+1)$?`, options: [R`$\frac{1}{x^2+1}$`, R`$\frac{2x}{x^2+1}$`, R`$2x\ln(x^2+1)$`, R`$\frac{2}{x}$`], answer: 1, explain: "(ln g)' = g'/g = 2x/(x² + 1)." },
      { type: "bug", q: "Finde den Fehler beim Ableiten von g(x) = x⁶ cos(3x⁴):", lines: ["u = x⁶, u' = 6x⁵", "v = cos(3x⁴)", "v' = sin(3x⁴) · 12x³", "g' = u'v + uv'", "g' = 6x⁵ cos(3x⁴) + 12x⁹ sin(3x⁴)"], answer: 2, explain: "(cos)' = −sin → v' = −12x³ sin(3x⁴). Dadurch ist auch die letzte Zeile falsch (Minus)." },
      { type: "mc", q: "Ableitung von $x^x$ für $x>0$?", options: [R`$x\cdot x^{x-1}$`, R`$x^x\ln x$`, R`$x^x(\ln x+1)$`, "$x^x$"], answer: 2, explain: R`$x^x = e^{x\ln x}$, innere Ableitung $\ln x+1$.` },
      { type: "mc", q: R`Ableitung von $\cos^2x$?`, options: [R`$-2\sin x\cos x$`, R`$2\cos x$`, R`$-\sin^2x$`, R`$2\sin x\cos x$`], answer: 0, explain: R`Äußere Funktion $u^2$, innere $\cos x$: $2\cos x\cdot(-\sin x)$.` }
    ]}
  ]
});

C.push({
  id: "ma1-a4-zws", title: "Analysis A4: Nullstellen begründen",
  intro: "Zu zeigen ist, dass eine Funktion auf einem Intervall <b>genau eine</b> Nullstelle hat. Das sind zwei Argumente: Der Zwischenwertsatz liefert mindestens eine, strenge Monotonie höchstens eine.",
  sources: ["Analysis-Klausur mit Musterlösung, Aufgabe 4", "Skript Analysis, Kap. Stetigkeit"],
  blocks: [
    { p: "<b>Klausurbeispiel:</b> $f(x) = e^x-3x$ auf $I = [0,1]$." },
    { callout: "def", title: "Zwischenwertsatz", body: R`Ist f auf $[a,b]$ <b>stetig</b> und liegt c zwischen $f(a)$ und $f(b)$, dann gibt es mindestens ein $\xi\in(a,b)$ mit $f(\xi) = c$. Für $c=0$ heißt er Nullstellensatz von Bolzano.` },
    { figure: "<svg viewBox=\"0 0 440 270\" role=\"img\" aria-label=\"Graph von e hoch x minus 3x auf dem Intervall 0 bis 2 mit Nullstellen bei 0,619 und 1,512\" style=\"width:100%;max-width:440px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><g stroke-width=\"1\"><path d=\"M30 168H426\"/><path d=\"M57.6 246V12\"/><path d=\"M149.7 164v8\"/><path d=\"M241.8 164v8\"/><path d=\"M53.6 233h8\"/><path d=\"M53.6 103h8\"/><path d=\"M53.6 38h8\"/></g><g font-size=\"12\"><text x=\"149.7\" y=\"185\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">0,5</text><text x=\"241.8\" y=\"185\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"49.6\" y=\"237\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">−0,5</text><text x=\"49.6\" y=\"107\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">0,5</text><text x=\"49.6\" y=\"42\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">1</text></g><path stroke-width=\"2.2\" d=\"M57.6 38L62 44.1L66.4 50.2L70.8 56.2L75.1 62.1L79.5 67.9L83.9 73.7L88.2 79.3L92.6 84.9L97 90.4L101.4 95.8L105.7 101.1L110.1 106.3L114.5 111.4L118.9 116.4L123.2 121.3L127.6 126.1L132 130.8L136.4 135.4L140.7 139.9L145.1 144.2L149.5 148.4L153.9 152.6L158.2 156.6L162.6 160.4L167 164.2L171.4 167.8L175.7 171.2L180.1 174.6L184.5 177.8L188.9 180.8L193.2 183.7L197.6 186.4L202 189L206.4 191.4L210.7 193.7L215.1 195.8L219.5 197.7L223.9 199.4L228.2 201L232.6 202.4L237 203.5L241.4 204.5L245.7 205.3L250.1 205.9L254.5 206.3L258.9 206.5L263.2 206.4L267.6 206.1L272 205.6L276.3 204.9L280.7 203.9L285.1 202.7L289.5 201.2L293.8 199.4L298.2 197.4L302.6 195.2L307 192.6L311.3 189.8L315.7 186.7L320.1 183.2L324.5 179.5L328.8 175.5L333.2 171.1L337.6 166.4L342 161.4L346.3 156L350.7 150.3L355.1 144.2L359.5 137.8L363.8 131L368.2 123.7L372.6 116.1L377 108.1L381.3 99.7L385.7 90.8L390.1 81.6L394.5 71.8L398.8 61.6L403.2 51L407.6 39.8\"/><circle cx=\"57.6\" cy=\"38\" r=\"4\" fill=\"currentColor\"/><text x=\"69.6\" y=\"40\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">f(0) = 1</text><circle cx=\"241.8\" cy=\"204.6\" r=\"4\" fill=\"currentColor\"/><text x=\"237.8\" y=\"228.6\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">f(1) ≈ −0,28</text><circle cx=\"171.7\" cy=\"168\" r=\"4\" fill=\"currentColor\"/><text x=\"177.7\" y=\"158\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">0,619</text><circle cx=\"336.1\" cy=\"168\" r=\"4\" fill=\"currentColor\"/><text x=\"330.1\" y=\"158\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">1,512</text></svg>", caption: "f(x) = eˣ − 3x fällt auf [0, 1] streng und schneidet die x-Achse dort genau einmal. Die zweite Nullstelle bei 1,512 liegt außerhalb." },
    { h3: "a) Zwischenwertsatz (ZWS)" },
    { list: ["f ist <b>stetig</b> auf [0, 1] (Summe stetiger Funktionen) ← unbedingt hinschreiben!", "f(0) = 1 > 0, f(1) = e − 3 ≈ −0,2817 < 0", "→ Vorzeichenwechsel → nach ZWS mindestens eine Nullstelle in (0, 1)"] },
    { h3: "b) Monotonie" },
    { list: ["f'(x) = eˣ − 3 = 0 ⇔ x = ln 3 ≈ 1,0986 → liegt <b>außerhalb</b> von [0, 1]", "Für x ∈ [0, 1]: eˣ ≤ e < 3 → f'(x) < 0 → f streng monoton fallend", "Streng monoton → höchstens eine Nullstelle. Mit a) → <b>genau eine</b>"] },
    { callout: "merke", title: "Musterformulierung", body: R`„f ist als Summe stetiger Funktionen stetig auf I. Wegen $f(0) > 0$ und $f(1) \lt 0$ gibt es nach dem Zwischenwertsatz mindestens eine Nullstelle in $(0,1)$. Wegen $f'(x) \lt 0$ für alle $x\in I$ ist f dort streng monoton fallend, also gibt es höchstens eine. Zusammen: genau eine.“` },
    { steps: { title: "Nullstelle annähern", task: "Wo liegt die Nullstelle von $f(x) = e^x-3x$ in $[0,1]$? Bisektion mit drei Schritten.", steps: [
      { t: "Mitte 0,5", b: R`$f(0{,}5) = 0{,}1487 > 0$, weiter mit $[0{,}5;\,1]$` },
      { t: "Mitte 0,75", b: R`$f(0{,}75) = -0{,}1330 \lt 0$, weiter mit $[0{,}5;\,0{,}75]$` },
      { t: "Mitte 0,625", b: R`$f(0{,}625) = -0{,}0068 \lt 0$, weiter mit $[0{,}5;\,0{,}625]$` },
      { t: "Genauer Wert", b: R`$x \approx 0{,}6191$, zum Beispiel mit dem Newton-Verfahren (Kapitel 17)` }
    ]}},
    { callout: "info", title: "Variante mit Polynom", body: "f(x) = x³ + x − 1 auf [0, 1]: f(0) = −1, f(1) = 1 → ZWS. f'(x) = 3x² + 1 > 0 überall → streng steigend → genau eine Nullstelle." },
    { callout: "trap", title: "Stetigkeit nicht erwähnt", body: "Der ZWS gilt nur für stetige Funktionen. Ohne diesen Satz fehlt die Voraussetzung, und damit ein Punkt." },
    { callout: "trap", title: "„Zwei Nullstellen, weil f' = 0 bei ln 3“", body: "ln 3 liegt außerhalb von I. Auf I ändert f' sein Vorzeichen nicht." },
    { quiz: [
      { type: "mc", q: "Welche Voraussetzung braucht der Zwischenwertsatz neben dem Vorzeichenwechsel?", options: ["Differenzierbarkeit", "Stetigkeit auf [a, b]", "Monotonie", "Beschränktheit"], answer: 1, explain: "Der ZWS setzt Stetigkeit auf dem abgeschlossenen Intervall voraus." },
      { type: "mc", q: "f(x) = eˣ − 4x auf I = [0, 1]: f(0) = 1, f(1) ≈ −1,28. Wie viele Nullstellen hat f in I?", options: ["keine", "genau eine", "genau zwei", "unendlich viele"], answer: 1, explain: "ZWS → mindestens eine. f'(x) = eˣ − 4 = 0 bei ln 4 ≈ 1,386 > 1 → auf I streng fallend → genau eine." },
      { type: "mc", q: "f(x) = x³ + x − 1 auf [0, 1]: Warum höchstens eine Nullstelle?", options: ["f(0) < 0", "f'(x) = 3x² + 1 > 0 → streng steigend", "f ist ein Polynom", "f(1) = 1"], answer: 1, explain: "Strenge Monotonie schließt eine zweite Nullstelle aus." },
      { type: "order", q: "Bringe die Argumentation für „genau eine Nullstelle“ in die richtige Reihenfolge:", steps: ["f ist stetig auf I", "f(a) und f(b) haben verschiedene Vorzeichen", "ZWS → mindestens eine Nullstelle", "f' hat auf I keine Nullstelle / festes Vorzeichen", "f streng monoton → höchstens eine → genau eine"], explain: "Erst Existenz (ZWS), dann Eindeutigkeit (Monotonie)." },
      { type: "mc", q: R`$f(x) = \frac1x$ hat $f(-1) = -1$ und $f(1) = 1$. Warum folgt keine Nullstelle?`, options: ["Der Vorzeichenwechsel fehlt", "f ist auf [−1, 1] nicht stetig", "f ist nicht monoton", "Doch, bei x = 0"], answer: 1, explain: "Bei x = 0 ist f nicht definiert. Die Voraussetzung des Zwischenwertsatzes fehlt." }
    ]}
  ]
});

C.push({
  id: "ma1-a5-kurvendiskussion", title: "Analysis A5: Kurvendiskussion",
  intro: R`Untersucht wird $f(x) = (2x+4)\sqrt{x+3}$ mit <b>gegebenen</b> Ableitungen. Es kommt auf saubere Begründungen an, vor allem auf die Definitionsmenge: Der Kandidat für den Wendepunkt liegt außerhalb.`,
  sources: ["Analysis-Klausur mit Musterlösung, Aufgabe 5", "Skript Analysis, Kap. Extrema", "Übungsblatt 5"],
  blocks: [
    { figure: "<svg viewBox=\"0 0 440 270\" role=\"img\" aria-label=\"Graph von f(x) = (2x+4) mal Wurzel aus x+3 mit Randpunkt bei minus 3 und Tiefpunkt bei minus 2,667\" style=\"width:100%;max-width:440px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><g stroke-width=\"1\"><path d=\"M30 197.7H426\"/><path d=\"M393 246V12\"/><path d=\"M173 193.7v8\"/><path d=\"M283 193.7v8\"/><path d=\"M389 123.4h8\"/><path d=\"M389 49.1h8\"/></g><g font-size=\"12\"><text x=\"173\" y=\"214.7\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">−2</text><text x=\"283\" y=\"214.7\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">−1</text><text x=\"385\" y=\"127.4\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"385\" y=\"53.1\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">4</text></g><path stroke-width=\"2.2\" d=\"M63 197.7L66.6 210.7L70.1 215.4L73.7 218.6L77.3 221L80.9 222.8L84.4 224.1L88 225.1L91.6 225.7L95.2 226.1L98.8 226.3L102.3 226.3L105.9 226L109.5 225.6L113 225L116.6 224.3L120.2 223.4L123.8 222.4L127.3 221.3L130.9 220L134.5 218.7L138.1 217.2L141.6 215.6L145.2 213.9L148.8 212.1L152.4 210.3L156 208.3L159.5 206.2L163.1 204.1L166.7 201.9L170.3 199.5L173.8 197.2L177.4 194.7L181 192.1L184.6 189.5L188.1 186.8L191.7 184.1L195.3 181.2L198.8 178.3L202.4 175.3L206 172.3L209.6 169.2L213.1 166L216.7 162.8L220.3 159.5L223.9 156.2L227.4 152.8L231 149.3L234.6 145.8L238.2 142.2L241.8 138.5L245.3 134.8L248.9 131.1L252.5 127.3L256 123.4L259.6 119.5L263.2 115.5L266.8 111.5L270.4 107.5L273.9 103.3L277.5 99.2L281.1 94.9L284.6 90.7L288.2 86.4L291.8 82L295.4 77.6L298.9 73.1L302.5 68.6L306.1 64.1L309.7 59.5L313.3 54.9L316.8 50.2L320.4 45.4L324 40.7L327.6 35.9L331.1 31L334.7 26.1L338.3 21.1L341.9 16.2L345.4 11.1L349 6.1\"/><circle cx=\"99.7\" cy=\"226.3\" r=\"4\" fill=\"currentColor\"/><text x=\"107.7\" y=\"244.3\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">Tiefpunkt (−2,667 | −0,770)</text><circle cx=\"63\" cy=\"197.7\" r=\"4\" fill=\"currentColor\"/><text x=\"57\" y=\"185.7\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">−3 (Rand)</text></svg>", caption: "f beginnt bei x = −3, hat dort eine senkrechte Tangente und ist überall linksgekrümmt." },
    { p: R`$f(x) = (2x+4)\sqrt{x+3}$, $f'(x) = \frac{3x+8}{\sqrt{x+3}}$, $f''(x) = \frac{3x+10}{2(x+3)^{3/2}}$` },
    { h3: "a) Definitionsmenge" },
    { p: R`Radikand ≥ 0: x + 3 ≥ 0 → $D_f = [-3, \infty)$. (f' und f'' nur für x > −3.)` },
    { h3: "b) Tangente bei x = 1" },
    { math: "t(x) = f(1) + f'(1)(x-1) = 12 + 5{,}5(x-1) = 5{,}5x + 6{,}5" },
    { h3: "c) Extrempunkt" },
    { list: ["Notwendig: f'(x) = 0 → 3x + 8 = 0 → x₀ = −8/3 ≈ −2,667 (liegt in x > −3 ✓)", "Hinreichend: f''(−8/3) = 2 / (2 · (1/3)^{3/2}) = 3√3 ≈ 5,196 <b>> 0</b> → <b>Minimum</b>", "y-Wert: f(−8/3) = (−4/3) · √(1/3) = −4√3/9 ≈ −0,770 → Tiefpunkt (−2,667 | −0,770)"] },
    { h3: "d) Wendepunkt" },
    { list: ["f''(x) = 0 → 3x + 10 = 0 → x = −10/3 ≈ −3,333 → <b>nicht</b> im Bereich x > −3", "Für x > −3 ist 3x + 10 > 1 > 0 und der Nenner > 0 → f'' > 0 überall", "Kein Vorzeichenwechsel → <b>kein Wendepunkt</b>, f ist durchgehend linksgekrümmt"] },
    { callout: "info", title: "Randpunkt nicht vergessen", body: R`Am Rand $x=-3$ ist $f(-3) = 0$. Rechts davon fällt f zuerst, also liegt dort ein <b>lokales Randmaximum</b>. Der Tiefpunkt ist zugleich das globale Minimum, denn f fällt bis $-\frac83$ und steigt danach. Ein globales Maximum gibt es nicht, weil $f(x)\to\infty$.` },
    { h3: "Schema für die vollständige Kurvendiskussion" },
    { olist: ["Definitionsmenge", "Verhalten am Rand, Polstellen, Asymptoten", "Symmetrie und Periode", "Nullstellen und Schnitt mit der y-Achse", R`Extrema: $f'(x_0) = 0$ und $f''(x_0) \neq 0$ (&lt; 0 Maximum, > 0 Minimum), dazu Randpunkte und Knicke`, R`Wendepunkte: $f''(x_W) = 0$ und Vorzeichenwechsel von $f''$ (oder $f'''(x_W) \neq 0$)`, "Skizze"] },
    { callout: "def", title: "Krümmung und Sattelpunkt", body: R`$f'' > 0$: linksgekrümmt (konvex). $f'' \lt 0$: rechtsgekrümmt (konkav). <b>Sattelpunkt</b> = Wendepunkt mit waagrechter Tangente.` },
    { steps: { title: "Rationale Funktion komplett", task: R`$f(x) = \frac{x}{1+x^2}$ mit $f'(x) = \frac{1-x^2}{(1+x^2)^2}$ und $f''(x) = \frac{2x(x^2-3)}{(1+x^2)^3}$`, steps: [
      { t: "D, Symmetrie, Asymptote", b: R`$D = \mathbb{R}$. $f(-x) = -f(x)$: ungerade. $f(x)\to 0$ für $x\to\pm\infty$: Asymptote $y=0$.` },
      { t: "Nullstelle", b: "$x = 0$" },
      { t: "Extrema", b: R`$1-x^2 = 0$, also $x = \pm1$. $f''(1) = -\frac12 \lt 0$: Hochpunkt $\left(1\,\middle|\,\frac12\right)$. Aus der Symmetrie: Tiefpunkt $\left(-1\,\middle|\,-\frac12\right)$.` },
      { t: "Wendepunkte", b: R`$x = 0$ und $x = \pm\sqrt3$, jeweils mit Vorzeichenwechsel: $(0|0)$, $\left(\sqrt3\,\middle|\,\frac{\sqrt3}{4}\right)$, $\left(-\sqrt3\,\middle|\,-\frac{\sqrt3}{4}\right)$` }
    ]}},
    { steps: { title: "Polynom mit doppelter Nullstelle", task: "$f(x) = x^3-3x-2$", steps: [
      { t: "Nullstellen", b: "$x=-1$ geraten, $f(x) = (x+1)^2(x-2)$: doppelte Nullstelle $-1$, einfache $2$" },
      { t: "Extrema", b: R`$f'(x) = 3x^2-3 = 0$, also $x=\pm1$. $f''(x) = 6x$: Hochpunkt $(-1|0)$, Tiefpunkt $(1|{-4})$` },
      { t: "Wendepunkt", b: R`$6x = 0$ und $f''' = 6 \neq 0$: $(0|{-2})$` }
    ]}},
    { callout: "trap", title: "f''(x₀) = 0 beim Extremum", body: "Dann sagt das Kriterium nichts aus. Weiter ableiten oder den Vorzeichenwechsel von $f'$ prüfen: $x^4$ hat bei 0 ein Minimum, $x^3$ einen Sattelpunkt." },
    { callout: "info", title: "Tangentenformel auswendig", body: "$t(x) = f(x_0) + f'(x_0)(x - x_0)$. Variante bei x₀ = 6: f(6) = 48, f'(6) = 26/3 → t(x) = 26/3 · (x − 6) + 48." },
    { callout: "trap", title: "x = −10/3 als Wendestelle", body: "Der Kandidat liegt außerhalb von D. Wer das nicht prüft, „findet“ einen Wendepunkt, den es nicht gibt." },
    { callout: "trap", title: "−3 aus D ausschließen", body: "f(−3) = (−2) · √0 = 0 ist definiert, also gehört −3 zu D_f (eckige Klammer)." },
    { quiz: [
      { type: "mc", q: "Was ist die maximale Definitionsmenge von f(x) = (2x+4)√(x+3)?", options: ["ℝ", "(−3, ∞)", "[−3, ∞)", "[−2, ∞)"], answer: 2, explain: "x + 3 ≥ 0. Bei x = −3 ist f(−3) = 0 definiert." },
      { type: "mc", q: "Tangente an den Graphen bei x = 1?", options: ["t(x) = 12x", "t(x) = 5,5x + 6,5", "t(x) = 5,5x + 12", "t(x) = 11x + 1"], answer: 1, explain: "f(1) = 12, f'(1) = 11/2 → 12 + 5,5(x − 1) = 5,5x + 6,5." },
      { type: "mc", q: "Tangente bei x = −2? (f(−2) = 0, f'(−2) = 2)", options: ["t(x) = 2x + 4", "t(x) = 2x − 4", "t(x) = −2x", "t(x) = 2x"], answer: 0, explain: "t(x) = 0 + 2(x + 2) = 2x + 4." },
      { type: "mc", q: "Was ist bei x₀ = −8/3?", options: ["Hochpunkt, weil f''(x₀) < 0", "Tiefpunkt, weil f''(x₀) = 3√3 > 0", "Wendepunkt", "Sattelpunkt"], answer: 1, explain: "f'(x₀) = 0 und f''(x₀) > 0 → lokales Minimum." },
      { type: "mc", q: "Hat der Graph einen Wendepunkt?", options: ["Ja, bei x = −10/3", "Ja, bei x = −8/3", "Nein, −10/3 liegt nicht in D und f'' > 0 überall", "Nein, weil f' keine Nullstelle hat"], answer: 2, explain: "Kein Vorzeichenwechsel von f'' im Definitionsbereich → kein Wendepunkt." },
      { type: "mc", q: "„Aus f'(x₀) = 0 folgt, dass x₀ eine Extremstelle ist.“", options: ["wahr", "falsch"], answer: 1, explain: "Nur notwendig. $x^3$ hat bei 0 einen Sattelpunkt." },
      { type: "mc", q: "„Aus f''(x₀) = 0 folgt, dass x₀ eine Wendestelle ist.“", options: ["wahr", "falsch"], answer: 1, explain: "$x^4$ hat $f''(0) = 0$, aber ein Minimum. Der Vorzeichenwechsel fehlt." }
    ]}
  ]
});

C.push({
  id: "ma1-g4-hospital", title: "l'Hospital, Extremwertaufgaben und Newton",
  intro: "Die restlichen Themen der Differentialrechnung aus Vorlesung und Übung: Grenzwerte über Ableitungen, Optimierung mit Nebenbedingung und Näherungsverfahren für Nullstellen.",
  sources: ["Skript Analysis, Kap. Extrema, Grenzwertregeln und Numerik", "Übungsblätter 5 und 6", "Analysis-Spickzettel"],
  blocks: [
    { h3: "Regel von l'Hospital" },
    { math: R`\lim\frac{f(x)}{g(x)} = \lim\frac{f'(x)}{g'(x)} \qquad\text{nur bei der Form } \frac00 \text{ oder } \frac{\infty}{\infty}` },
    { p: "Zähler und Nenner werden <b>getrennt</b> abgeleitet, nicht mit der Quotientenregel. Bleibt es bei 0/0, darf man die Regel wiederholen. Vor jeder Anwendung die Form prüfen." },
    { steps: { title: "Zweimal anwenden", task: R`$\lim_{x\to1}\frac{1+\cos(\pi x)}{x^2-2x+1}$`, steps: [
      { t: "Form", b: R`$\frac{1-1}{0} = \frac00$ ✓` },
      { t: "Erste Ableitung", b: R`$\frac{-\pi\sin(\pi x)}{2x-2}$, wieder $\frac00$ ✓` },
      { t: "Zweite Ableitung", b: R`$\frac{-\pi^2\cos(\pi x)}{2} \to \frac{\pi^2}{2} \approx 4{,}93$` }
    ]}},
    { steps: { title: "Produkt umformen", task: R`$\lim_{x\to\pi/2}\left(\frac{\pi}{2}-x\right)\tan x$, Form $0\cdot\infty$`, steps: [
      { t: "Als Bruch", b: R`$\frac{\frac{\pi}{2}-x}{\cot x}$, Form $\frac00$ ✓` },
      { t: "Ableiten", b: R`$\frac{-1}{-\frac{1}{\sin^2x}} = \sin^2x$` },
      { t: "Grenzwert", b: R`$\sin^2\frac{\pi}{2} = 1$` }
    ]}},
    { table: { head: ["Grenzwert", "Form", "Ergebnis"], rows: [
      [R`$\lim_{x\to0}\frac{e^{2x}-1}{\sin x}$`, "0/0", R`$\frac{2e^{0}}{\cos 0} = 2$`],
      [R`$\lim_{x\to\infty}\frac{\ln x}{e^x}$`, "∞/∞", R`$\frac{1/x}{e^x} \to 0$`],
      [R`$\lim_{x\to\pi/2}\frac{\sin x-1}{\cos^2x}$`, "0/0", R`$\frac{\cos x}{-2\cos x\sin x} \to -\frac12$`],
      [R`$\lim_{x\to0^+}x\ln x$`, "0 · ∞", R`$\frac{\ln x}{1/x} \to \frac{1/x}{-1/x^2} = -x \to 0$`]
    ]}},
    { h3: "Extremwertaufgaben mit Nebenbedingung" },
    { recipe: { title: "Rezept", steps: ["Zielgröße als Formel hinschreiben", "Nebenbedingung aufstellen und nach einer Variablen auflösen", "Einsetzen: Zielfunktion mit nur noch einer Variablen", "Sinnvollen Definitionsbereich angeben", "Ableiten, $f' = 0$, mit $f''$ prüfen, Ränder vergleichen", "Die gestellte Frage beantworten"] } },
    { steps: { title: "Balken aus einem Baumstamm", task: R`Aus einem Stamm mit Durchmesser d wird ein Balken mit Breite b und Höhe h gesägt. Das Widerstandsmoment $W = \frac16bh^2$ soll maximal sein. Welches Verhältnis h : b ist richtig?`, steps: [
      { t: "Nebenbedingung", b: "Pythagoras: $b^2+h^2 = d^2$, also $h^2 = d^2-b^2$" },
      { t: "Zielfunktion", b: R`$W(b) = \frac16(bd^2-b^3)$ für $0 \lt b \lt d$` },
      { t: "Ableitung", b: R`$W'(b) = \frac16(d^2-3b^2) = 0$, also $b = \frac{d}{\sqrt3}$. $W''(b) = -b \lt 0$: Maximum ✓` },
      { t: "Antwort", b: R`$h^2 = \frac23d^2$, also $h:b = \sqrt2 \approx 1{,}41$` }
    ]}},
    { steps: { title: "Dose mit minimaler Oberfläche", task: R`Volumen $V = 1000\,\text{cm}^3$, Durchmesser d, Höhe h. Wann ist der Blechverbrauch am kleinsten?`, steps: [
      { t: "Zielgröße", b: R`$A = 2\cdot\frac{\pi}{4}d^2+\pi dh$` },
      { t: "Nebenbedingung", b: R`$V = \frac{\pi}{4}d^2h$, also $h = \frac{4V}{\pi d^2}$` },
      { t: "Einsetzen", b: R`$A(d) = \frac{\pi}{2}d^2+\frac{4V}{d}$ für $d > 0$` },
      { t: "Ableitung", b: R`$A'(d) = \pi d-\frac{4V}{d^2} = 0$, also $d = \sqrt[3]{\frac{4V}{\pi}} = 10{,}84\,\text{cm}$. $A'' = \pi+\frac{8V}{d^3} > 0$: Minimum ✓` },
      { t: "Antwort", b: R`$h = 10{,}84\,\text{cm} = d$. Die beste Dose ist so hoch wie breit, $A = 553{,}58\,\text{cm}^2$.` }
    ]}},
    { h3: "Nullstellen numerisch bestimmen" },
    { table: { head: ["Verfahren", "Vorschrift", "Eigenschaft"], rows: [
      ["Bisektion", "Intervall mit Vorzeichenwechsel halbieren", "konvergiert immer, aber langsam"],
      ["Sekanten", R`$x_{k+2} = \frac{x_kf(x_{k+1})-x_{k+1}f(x_k)}{f(x_{k+1})-f(x_k)}$`, "braucht keine Ableitung, zwei Startwerte"],
      ["Newton", R`$x_{k+1} = x_k-\frac{f(x_k)}{f'(x_k)}$`, "sehr schnell, aber nicht immer konvergent"]
    ]}},
    { steps: { title: "Newton-Verfahren", task: R`Löse $x\,e^x = 1$ mit Startwert $x_0 = 0{,}5$.`, steps: [
      { t: "Funktion", b: R`$f(x) = x\,e^x-1$ und $f'(x) = (x+1)\,e^x$` },
      { t: "1. Schritt", b: R`$x_1 = 0{,}5-\frac{-0{,}1756}{2{,}4731} = 0{,}5710$` },
      { t: "2. Schritt", b: "$x_2 = 0{,}5672$" },
      { t: "3. Schritt", b: R`$x_3 = 0{,}5671$. Die ersten Stellen stehen fest: $x \approx 0{,}5671$.` }
    ]}},
    { callout: "trap", title: "l'Hospital ohne Prüfung", body: R`$\lim_{x\to0}\frac{\cos x}{x+1} = 1$ durch Einsetzen. Mit l'Hospital käme 0 heraus, denn die Form ist gar nicht 0/0.` },
    { callout: "trap", title: "Schlechter Startwert", body: "Ist $f'(x_k)$ nahe 0, springt Newton weit weg. Dann einen Startwert näher an der Nullstelle wählen, zum Beispiel aus der Bisektion." },
    { quiz: [
      { type: "mc", q: "Bei welcher Form darf man l'Hospital direkt anwenden?", options: [R`$\frac{0}{\infty}$`, R`$\frac{\infty}{\infty}$`, R`$0\cdot\infty$`, R`$\frac{1}{0}$`], answer: 1, explain: "Direkt nur bei 0/0 und ∞/∞. Ein Produkt muss man erst als Bruch schreiben." },
      { type: "mc", q: R`$\lim_{x\to0}\frac{1-\cos x}{x^2}$`, options: ["0", "1/2", "1", "existiert nicht"], answer: 1, explain: R`Zweimal l'Hospital: $\frac{\sin x}{2x}$, dann $\frac{\cos x}{2} \to \frac12$.` },
      { type: "gap", q: "Newton für $f(x) = x^2-2$ mit $x_0 = 1$. Wie groß ist $x_1$?", answer: 1.5, unit: "", explain: R`$1-\frac{1-2}{2} = 1{,}5$`, tol: 0.001 },
      { type: "gap", q: "Ein Rechteck hat den Umfang 40 cm. Wie groß ist seine größtmögliche Fläche in cm²?", answer: 100, unit: "cm²", explain: "$A(a) = a(20-a)$, $A' = 20-2a = 0$, also $a = 10$ und $A = 100$.", tol: 0 },
      { type: "order", q: "Bringe die Schritte einer Extremwertaufgabe in die richtige Reihenfolge:", steps: ["Zielgröße als Formel", "Nebenbedingung nach einer Variablen auflösen", "Einsetzen: nur noch eine Variable", "Ableiten und null setzen", "Mit f'' und den Rändern prüfen", "Frage beantworten"], explain: "Ziel → Nebenbedingung → Einsetzen → Ableiten → Prüfen → Antwort." }
    ]}
  ]
});

C.push({
  id: "ma1-a6-training", title: "Klausurtraining Analysis",
  intro: "Fünf Aufgaben im Aufbau der Altklausur, mit neuen Zahlen. Erst selbst rechnen, dann aufklappen. Achte auf die Begründungen: Definitionsmenge, Form des Grenzwerts, Stetigkeit, Monotonie.",
  sources: ["Aufbau nach Analysis-Klausur", "Zahlenwerte neu gewählt und nachgerechnet"],
  blocks: [
    { steps: { title: "Aufgabe 1: Ungleichung", task: R`Bestimme D und L von $\frac{3x-1}{2x+4} \ge \frac12$.`, steps: [
      { t: "Definitionsmenge", b: R`$2x+4 \neq 0$, also $D = \mathbb{R}\setminus\{-2\}$` },
      { t: "Fall 1: x > −2", b: R`$6x-2 \ge 2x+4$, also $x \ge \frac32$. $L_1 = \left[\tfrac32,\infty\right)$` },
      { t: "Fall 2: x < −2", b: R`$6x-2 \le 2x+4$, also $x \le \frac32$. Mit der Fallbedingung: $L_2 = (-\infty,-2)$` },
      { t: "Ergebnis", b: R`$L = (-\infty,-2)\cup\left[\tfrac32,\infty\right)$` }
    ]}},
    { steps: { title: "Aufgabe 2: Grenzwerte", task: R`a) $\lim_{n\to\infty}\frac{3-4n^2}{(1+2n)^2}$, b) $\lim_{x\to3}\frac{x^3-2x^2-5x+6}{x^2-9}$, c) $\lim_{x\to16}\frac{\sqrt x-5}{x-25}$, d) $\lim_{x\to25}\frac{\sqrt x-5}{x-25}$`, steps: [
      { t: "a)", b: R`Nenner $4n^2+4n+1$, gleicher Grad: $\frac{-4}{4} = -1$` },
      { t: "b)", b: R`0/0. $\frac{(x-3)(x^2+x-2)}{(x-3)(x+3)} = \frac{x^2+x-2}{x+3} \to \frac{10}{6} = \frac53$` },
      { t: "c)", b: R`Kein 0/0: $\frac{4-5}{16-25} = \frac19$` },
      { t: "d)", b: R`0/0. $\frac{1}{\sqrt x+5} \to \frac{1}{10}$` }
    ]}},
    { steps: { title: "Aufgabe 3: Ableitungen", task: R`a) $\frac{x^2}{1+x^3}$, b) $x^5\sin(2x^3)$, c) $e^{3/x}+\ln\sqrt x$`, steps: [
      { t: "a)", b: R`$\frac{2x(1+x^3)-x^2\cdot 3x^2}{(1+x^3)^2} = \frac{2x-x^4}{(1+x^3)^2}$` },
      { t: "b)", b: R`$5x^4\sin(2x^3)+6x^7\cos(2x^3)$` },
      { t: "c)", b: R`$-\frac{3}{x^2}e^{3/x}+\frac{1}{2x}$` }
    ]}},
    { steps: { title: "Aufgabe 4: Genau eine Nullstelle", task: "Zeige, dass $f(x) = e^x-5x$ in $[0,1]$ genau eine Nullstelle hat.", steps: [
      { t: "Mindestens eine", b: R`f ist stetig, $f(0) = 1 > 0$ und $f(1) = e-5 \approx -2{,}28 \lt 0$. Nach dem Zwischenwertsatz gibt es mindestens eine.` },
      { t: "Höchstens eine", b: R`$f'(x) = e^x-5 \le e-5 \lt 0$ auf $[0,1]$, also streng monoton fallend.` },
      { t: "Schluss", b: "Beides zusammen: genau eine Nullstelle." }
    ]}},
    { steps: { title: "Aufgabe 5: Kurvendiskussion", task: R`$f(x) = (x-1)\sqrt{x+2}$, $f'(x) = \frac{3x+3}{2\sqrt{x+2}}$, $f''(x) = \frac{3x+9}{4(x+2)^{3/2}}$. a) $D_f$, b) Tangente bei $x=2$, c) Extrempunkt, d) Wendepunkt?`, steps: [
      { t: "a)", b: R`$x+2 \ge 0$, also $D_f = [-2,\infty)$` },
      { t: "b)", b: R`$f(2) = 2$, $f'(2) = \frac94$, also $t(x) = 2+2{,}25(x-2) = 2{,}25x-2{,}5$` },
      { t: "c)", b: R`$3x+3 = 0$, also $x=-1$. $f''(-1) = \frac64 = 1{,}5 > 0$: Tiefpunkt $(-1|{-2})$` },
      { t: "d)", b: R`$3x+9 = 0$ liefert $x=-3 \notin D_f$. Für $x > -2$ ist $f'' > 0$: kein Wendepunkt.` }
    ]}},
    { h3: "Wahr oder falsch: schneller Durchgang" },
    { quiz: [
      { type: "mc", q: "„Eine Funktion ist genau dann umkehrbar, wenn sie bijektiv ist.“", options: ["wahr", "falsch"], answer: 0, explain: "Injektiv und surjektiv zusammen garantieren zu jedem y genau ein x." },
      { type: "mc", q: "„Für die Ableitung eines Produkts gilt (uv)' = u'v'.“", options: ["wahr", "falsch"], answer: 1, explain: "Produktregel: u'v + uv'." },
      { type: "mc", q: "„Jede differenzierbare Funktion ist stetig.“", options: ["wahr", "falsch"], answer: 0, explain: "Die Umkehrung ist falsch, siehe |x|." },
      { type: "mc", q: "„Ein globales Minimum ist immer auch ein lokales Minimum.“", options: ["wahr", "falsch"], answer: 0, explain: "Was überall der kleinste Wert ist, ist es auch in jeder Umgebung." },
      { type: "mc", q: "„Die Nullfunktion ist gerade und ungerade zugleich.“", options: ["wahr", "falsch"], answer: 0, explain: "Sie ist die einzige Funktion mit dieser Eigenschaft." },
      { type: "mc", q: "„Das Newton-Verfahren konvergiert für jeden Startwert.“", options: ["wahr", "falsch"], answer: 1, explain: "Bei ungünstigem Startwert oder f' nahe 0 kann es versagen." },
      { type: "mc", q: "„Ein Bruch, dessen Zähler und Nenner beide gegen 0 gehen, hat den Grenzwert 1.“", options: ["wahr", "falsch"], answer: 1, explain: "0/0 ist unbestimmt. Der Grenzwert kann jeder Wert sein oder gar nicht existieren." }
    ]}
  ]
});

CONTENT.ma1.cheatsheet = {
  lead: "Zuerst Trigonometrie (1 bis 6), dann Analysis (7 bis 12), dahinter Umformungen und Formulierungshilfen. Zwischenergebnisse 4, Endergebnisse 2 Nachkommastellen. Trigonometrie in DEG, Analysis in RAD.",
  sections: [
    { title: "1 · Ebene Dreiecke", blocks: [
      { math: R`\tfrac{a}{\sin\alpha} = \tfrac{b}{\sin\beta} = \tfrac{c}{\sin\gamma} \quad c^2 = a^2+b^2-2ab\cos\gamma` },
      { table: { head: ["Fall", "Weg"], rows: [
        ["SSS, SWS", "Kosinussatz"],
        ["WSW, SWW", "Winkelsumme, Sinussatz"],
        ["SSW", "Fälle prüfen, Sinussatz"]
      ]}},
      { table: { head: ["SSW, β spitz", "Lösungen"], rows: [
        [R`$b \ge c$`, "genau eine"],
        [R`$b \lt c$, $\sin\gamma \lt 1$`, R`zwei: $\gamma_2 = 180^\circ-\gamma_1$`],
        [R`$\sin\gamma = 1$ / $> 1$`, "eine / keine"]
      ]}},
      { p: "β ≥ 90°: nur lösbar, wenn $b > c$." },
      { math: R`F = \tfrac12ab\sin\gamma = \sqrt{s(s-a)(s-b)(s-c)}` },
      { p: "Rechtwinklig: $a^2 = cp$, $b^2 = cq$, $h^2 = pq$" }
    ]},
    { title: "2 · Gleichungen in (0°, 180°)", blocks: [
      { table: { head: ["Gleichung", "Lösung"], rows: [
        [R`$\sin\alpha = k > 0$`, R`$\sin^{-1}k$ <b>und</b> $180^\circ-\sin^{-1}k$`],
        [R`$\cos\alpha = k$`, R`$\cos^{-1}k$`],
        [R`$\tan\alpha = k$`, R`$\tan^{-1}k$, für $k \lt 0$: $+180^\circ$`],
        [R`$\cot\alpha = k$`, R`$90^\circ-\tan^{-1}k$`]
      ]}},
      { table: { head: ["", "30°", "45°", "60°"], rows: [
        ["sin", R`$\frac12$`, R`$\frac{\sqrt2}2$`, R`$\frac{\sqrt3}2$`],
        ["cos", R`$\frac{\sqrt3}2$`, R`$\frac{\sqrt2}2$`, R`$\frac12$`],
        ["tan", R`$\frac{\sqrt3}3$`, "1", R`$\sqrt3$`]
      ]}}
    ]},
    { title: "3 · Kugelkoordinaten", blocks: [
      { math: R`r = \sqrt{x^2+y^2+z^2} \quad \varphi = \sin^{-1}\tfrac zr` },
      { table: { head: ["Fall", "λ"], rows: [
        ["x > 0", R`$\tan^{-1}(y/x)$`],
        ["x &lt; 0, y > 0", R`$\tan^{-1}(y/x)+180^\circ$`],
        ["x &lt; 0, y &lt; 0", R`$\tan^{-1}(y/x)-180^\circ$`],
        ["x = 0", R`$\mathrm{sgn}(y)\cdot 90^\circ$`]
      ]}},
      { p: R`$x = r\cos\varphi\cos\lambda$, $y = r\cos\varphi\sin\lambda$, $z = r\sin\varphi$` }
    ]},
    { title: "4 · Orthodrome", blocks: [
      { math: R`\cos\mu = \sin\varphi_A\sin\varphi_B+\cos\varphi_A\cos\varphi_B\cos\Delta\lambda` },
      { math: R`s = \tfrac{\mu}{180^\circ}\pi R \quad s_{\text{Breitenkreis}} = \tfrac{\Delta\lambda}{180^\circ}\pi R\cos\varphi` },
      { math: R`\tan\alpha = \frac{\sin\Delta\lambda}{\cos\varphi_A\tan\varphi_B-\sin\varphi_A\cos\Delta\lambda}` },
      { list: ["West = negative Länge. Nenner negativ: + 180°", R`Flug nach Westen: mit $|\Delta\lambda|$ rechnen, dann $360^\circ-\alpha$`, R`Scheitel: $\cos\varphi_S = \sin\alpha\cos\varphi_A$`, "1° Großkreis ≈ 111,3 km ($R = 6378$ km)"] }
    ]},
    { title: "5 · Rechtwinkliges Kugeldreieck (Neper)", blocks: [
      { p: R`Rechter Winkel $\gamma$. Fünfeck: $90^\circ-b,\ \alpha,\ c,\ \beta,\ 90^\circ-a$. cos(Mitte) = cot · cot der Nachbarn = sin · sin der Gegenüber` },
      { table: { head: ["Formel", "Formel"], rows: [
        [R`$\cos c = \cos a\cos b$`, R`$\cos c = \cot\alpha\cot\beta$`],
        [R`$\cos\alpha = \cos a\sin\beta$`, R`$\cos\beta = \cos b\sin\alpha$`],
        [R`$\sin a = \sin c\sin\alpha$`, R`$\sin b = \sin c\sin\beta$`],
        [R`$\tan a = \sin b\tan\alpha$`, R`$\tan b = \sin a\tan\beta$`],
        [R`$\tan a = \tan c\cos\beta$`, R`$\tan b = \tan c\cos\alpha$`]
      ]}},
      { p: "Gleichartig: a und α, b und β (beide spitz oder beide stumpf). tan negativ: + 180°" }
    ]},
    { title: "6 · Kugeldreieck allgemein", blocks: [
      { math: R`\cos c = \cos a\cos b+\sin a\sin b\cos\gamma` },
      { math: R`\cos\gamma = -\cos\alpha\cos\beta+\sin\alpha\sin\beta\cos c` },
      { math: R`\cot a\sin b = \cos b\cos\gamma+\sin\gamma\cot\alpha` },
      { math: R`\cot a\sin c = \cos c\cos\beta+\sin\beta\cot\alpha` },
      { list: ["SWS, SSS: Seitenkosinussatz. WSW, WWW: Winkelkosinussatz", R`$x = 90^\circ-\tan^{-1}(\cot x)$`, R`$E = \alpha+\beta+\gamma-180^\circ$, $F = \frac{E}{180^\circ}\pi r^2$`, R`Seitensumme $\lt 360^\circ$, Winkelsumme 180° bis 540°, $\alpha+\beta \lt \gamma+180^\circ$`, "Äquator ist Breiten- <b>und</b> Großkreis. Oktant: drei rechte Winkel"] }
    ]},
    { title: "7 · Ungleichungen", blocks: [
      { recipe: { title: "Bruch", steps: ["D: Nenner ≠ 0", "Nenner > 0: Zeichen bleibt, mit Fall schneiden", "Nenner &lt; 0: Zeichen <b>dreht</b>, mit Fall schneiden", "L = L₁ ∪ L₂, Nennernullstelle immer runde Klammer"] } },
      { list: [R`$|T| \lt a \iff -a \lt T \lt a$`, R`$\sqrt A > B$: für $B \lt 0$ erfüllt, sonst quadrieren`] }
    ]},
    { title: "8 · Grenzwerte", blocks: [
      { list: ["Immer <b>zuerst einsetzen</b>", "n → ∞: Grad Zähler kleiner: 0, gleich: Leitkoeffizienten, größer: ±∞", "0/0 bei Polynomen: (x − x₀) ausklammern und kürzen", R`Wurzel: erweitern, $\sqrt A-\sqrt B = \frac{A-B}{\sqrt A+\sqrt B}$`, R`l'Hospital nur bei $\frac00$, $\frac\infty\infty$: $\lim\frac fg = \lim\frac{f'}{g'}$`] },
      { p: R`$\frac{\sin x}{x}\to 1$, $\frac{e^x-1}{x}\to 1$ ($x\to0$), $\left(1+\frac1n\right)^n\to e$` }
    ]},
    { title: "9 · Ableitungen", blocks: [
      { math: R`(uv)' = u'v+uv' \quad \left(\tfrac uv\right)' = \tfrac{u'v-uv'}{v^2} \quad f(g)' = f'(g)\,g'` },
      { table: { head: ["f", "f'", "f", "f'"], rows: [
        ["$x^n$", "$nx^{n-1}$", R`$\sin x$`, R`$\cos x$`],
        [R`$\frac1x$`, R`$-\frac1{x^2}$`, R`$\cos x$`, R`$-\sin x$`],
        [R`$\sqrt x$`, R`$\frac1{2\sqrt x}$`, R`$\tan x$`, R`$\frac1{\cos^2x}$`],
        [R`$\ln x$`, R`$\frac1x$`, "$a^x$", R`$a^x\ln a$`]
      ]}},
      { p: R`$f^g = e^{g\ln f}$, vorher vereinfachen: $\ln\sqrt x = \frac12\ln x$` }
    ]},
    { title: "10 · Genau eine Nullstelle", blocks: [
      { recipe: { title: "Begründung", steps: ["f <b>stetig</b> auf [a, b]", "f(a) und f(b) mit verschiedenem Vorzeichen: ZWS, mindestens eine", "f' mit festem Vorzeichen: streng monoton, höchstens eine", "zusammen: genau eine"] } },
      { p: R`Newton: $x_{k+1} = x_k-\frac{f(x_k)}{f'(x_k)}$. Bisektion: Intervall halbieren.` }
    ]},
    { title: "11 · Kurvendiskussion", blocks: [
      { list: ["D: Radikand ≥ 0, Nenner ≠ 0, ln-Argument > 0", "Tangente: $t(x) = f(x_0)+f'(x_0)(x-x_0)$", R`Extremum: $f' = 0$ und $f'' > 0$ (Min) oder $f'' \lt 0$ (Max)`, "Wendepunkt: $f'' = 0$ <b>und</b> Vorzeichenwechsel", "Jeden Kandidaten gegen D prüfen, Randpunkte ansehen", "Extremwertaufgabe: Ziel, Nebenbedingung, einsetzen, ableiten"] }
    ]},
    { title: "12 · Begriffe", blocks: [
      { list: ["Differenzierbar ⇒ stetig, nicht umgekehrt (|x|)", "Monoton und beschränkt ⇒ konvergent", "Konvergent ⇒ beschränkt, nicht umgekehrt $((-1)^n)$", "Bijektiv = injektiv + surjektiv = umkehrbar", "gerade: $f(-x) = f(x)$, ungerade: $f(-x) = -f(x)$"] },
      { math: R`x_{1,2} = -\tfrac p2\pm\sqrt{\tfrac{p^2}{4}-q} \quad T_{1/2} = \tfrac{\ln2}{\lambda}` }
    ]},
    { title: "13 · Trigonometrische Umformungen", blocks: [
      { table: { head: ["Winkel", "sin", "cos", "tan"], rows: [
        [R`$180^\circ-\alpha$`, R`$\sin\alpha$`, R`$-\cos\alpha$`, R`$-\tan\alpha$`],
        [R`$180^\circ+\alpha$`, R`$-\sin\alpha$`, R`$-\cos\alpha$`, R`$\tan\alpha$`],
        [R`$360^\circ-\alpha$`, R`$-\sin\alpha$`, R`$\cos\alpha$`, R`$-\tan\alpha$`],
        [R`$90^\circ-\alpha$`, R`$\cos\alpha$`, R`$\sin\alpha$`, R`$\cot\alpha$`]
      ]}},
      { math: R`\sin^2\alpha+\cos^2\alpha = 1 \quad \sin2\alpha = 2\sin\alpha\cos\alpha` },
      { math: R`\cos2\alpha = \cos^2\alpha-\sin^2\alpha \quad \cos\alpha = \sqrt{\tfrac12(1+\cos2\alpha)}` }
    ]},
    { title: "14 · Potenzen, Logarithmus, Graphen", blocks: [
      { list: [R`$\ln(xy) = \ln x+\ln y$, $\ln\frac xy = \ln x-\ln y$, $\ln x^r = r\ln x$`, R`$a^x = e^{x\ln a}$, $\log_ax = \frac{\ln x}{\ln a}$`, "Umkehrfunktion: $y = f(x)$ nach x auflösen, dann tauschen", "$f(x-c)$: um c nach rechts, $f(x)+c$: nach oben", "Nullstellen: ausklammern, Substitution, raten + Polynomdivision"] },
      { math: R`(a\pm b)^2 = a^2\pm2ab+b^2 \quad (a+b)(a-b) = a^2-b^2` }
    ]},
    { title: "15 · Kugeldreieck: SSS, WWW und Zielpunkt", blocks: [
      { math: R`\cos\alpha = \frac{\cos a-\cos b\cos c}{\sin b\sin c}` },
      { math: R`\cos a = \frac{\cos\alpha+\cos\beta\cos\gamma}{\sin\beta\sin\gamma}` },
      { math: R`\sin\varphi_B = \sin\varphi_A\cos\mu+\cos\varphi_A\sin\mu\cos\alpha` },
      { math: R`\tan\Delta\lambda = \frac{\sin\alpha}{\cos\varphi_A\cot\mu-\sin\varphi_A\cos\alpha}` },
      { p: "Sphärischer Sinussatz liefert zwei Kandidaten. Auswahl: größere Seite gegenüber größerem Winkel." }
    ]},
    { title: "16 · Sätze, die Punkte bringen", blocks: [
      { list: ["SSW: „β liegt der längeren Seite gegenüber, also eindeutig.“", "Gleichung: „sin ist auf (0°, 180°) nicht monoton, daher zwei Lösungen.“", "Neper: „b ist stumpf, also ist auch β stumpf.“", "Grenzwert: „Form 0/0. Der Grenzwert existiert und ist gleich …“", "Nullstelle: „f ist stetig auf [a, b] und f(a) > 0, f(b) &lt; 0.“", "Wendepunkt: „Der Kandidat liegt nicht in D, und f'' > 0. Kein Wendepunkt.“"] }
    ]}
  ]
};
})();
