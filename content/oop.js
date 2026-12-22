/* Objektorientierte Programmierung (Python) – Interaktives Lernskript + Klausur-Cheatsheet
   Die IDs oop-01 … oop-09 stammen aus den alten Missionen und dürfen sich nicht ändern (Lesefortschritt).
   Quellen: Folien, Skript, Übungsblätter mit Lösungen, Klausuren 2024 und 2026. Alle Codebeispiele außer numpy/matplotlib wurden ausgeführt. */
window.CONTENT = window.CONTENT || {};
(function(){
const R = String.raw;
CONTENT.oop = {
  title: "Objektorientierte Programmierung",
  lead: "Python von den Grundlagen bis zu Klassen und Vererbung. Nach jedem Grundlagenkapitel folgen die passenden Klausuraufgaben von 2024 und 2026, am Ende zwei Trainings mit neuen Aufgaben.",
  sources: [
    "Folien 1 bis 20 und Skript zur Vorlesung",
    "Übungsblätter 1 bis 13 mit Lösungen",
    "Klausur Sommersemester 2024, Klausur 2026 (Aufgaben 2 bis 6)"
  ],
  chapters: []
};
const C = CONTENT.oop.chapters;

C.push({
  id: "oop-g1-grundlagen", title: "Grundlagen: Werte, Typen, Ein- und Ausgabe",
  intro: "Python als Taschenrechner. Wer Typen und Operatoren sicher beherrscht, holt in Aufgabe 1 schnelle Punkte und versteht die Typprüfungen in allen späteren Aufgaben.",
  sources: ["Folien 01, 02, 04 und 08", "Übungsblätter 1 und 2"],
  blocks: [
    { h3: "Die wichtigsten Datentypen" },
    { table: { head: ["Typ", "Beispiel", "Bedeutung", "veränderbar?"], rows: [
      ["<code>int</code>", "<code>42</code>", "ganze Zahl", "nein"],
      ["<code>float</code>", "<code>3.14</code>, <code>2.0</code>, <code>1e-6</code>", "Fließkommazahl", "nein"],
      ["<code>str</code>", "<code>'Geo'</code>, <code>\"Geo\"</code>", "Zeichenkette", "nein"],
      ["<code>bool</code>", "<code>True</code>, <code>False</code>", "Wahrheitswert", "nein"],
      ["<code>NoneType</code>", "<code>None</code>", "„nichts“, Rückgabe ohne return", "nein"],
      ["<code>tuple</code>", "<code>(1, 2)</code>, <code>(3,)</code>", "Tupel", "nein"],
      ["<code>list</code>", "<code>[1, 2]</code>", "Liste", "<b>ja</b>"],
      ["<code>dict</code>", "<code>{'A': 1}</code>", "Wörterbuch", "<b>ja</b>"],
      ["<code>set</code>", "<code>{1, 2}</code>", "Menge ohne Duplikate", "<b>ja</b>"]
    ]}},
    { h3: "Rechenoperatoren" },
    { code: ">>> 14 / 3\n4.666666666666667\n>>> 4 / 2\n2.0\n>>> 14 // 3\n4\n>>> 14 % 3\n2\n>>> 2 ** 5\n32\n>>> 9 ** 0.5\n3.0", lang: "python" },
    { list: ["<code>/</code> liefert <b>immer</b> einen float, auch wenn die Division aufgeht.", "<code>//</code> und <code>%</code> gehören zusammen: 14 = 4 · 3 + 2.", "Sobald ein float beteiligt ist, wird das Ergebnis ein float: <code>14.0 // 3</code> ergibt <code>4.0</code>."] },
    { table: { head: ["Rang", "Operator", "Auswertung"], rows: [
      ["1", "<code>( )</code>", "Klammern zuerst"],
      ["2", "<code>**</code>", "von rechts nach links: <code>2**3**2</code> ist 2<sup>9</sup> = 512"],
      ["3", "<code>-x</code>", "Vorzeichen: <code>-3**2</code> ist −9"],
      ["4", "<code>* / // %</code>", "gleicher Rang, von links nach rechts"],
      ["5", "<code>+ -</code>", "von links nach rechts"],
      ["6", "<code>== != &lt; &lt;= &gt; &gt;= in is</code>", "Vergleiche"],
      ["7", "<code>not</code>, dann <code>and</code>, dann <code>or</code>", "Logik"]
    ]}},
    { steps: { title: "Ausdruck mit mehreren Operatoren", task: "Was ergibt <code>(23 % 6) * (15 // 4)</code>? (Klausur 2024, Aufgabe 1f)", steps: [
      { t: "Linke Klammer", b: "23 = 3 · 6 + 5, also <code>23 % 6</code> → 5" },
      { t: "Rechte Klammer", b: "15 = 3 · 4 + 3, also <code>15 // 4</code> → 3" },
      { t: "Produkt", b: "5 · 3 = <b>15</b> (int, weil nur ganze Zahlen beteiligt sind)" }
    ]}},
    { h3: "Zeichenketten und ihre Operatoren" },
    { code: ">>> 'FH' + \"WS\"\n'FHWS'\n>>> 'dubi' * 3 + 'du'\n'dubidubidubidu'\n>>> 'Punkt ' + 5\nTypeError: can only concatenate str (not \"int\") to str\n>>> 'Punkt ' + str(5)\n'Punkt 5'", lang: "python" },
    { callout: "trap", title: "Shell oder print?", body: "Die Shell zeigt Strings <b>mit</b> Hochkommas (<code>'FHWS'</code>), <code>print</code> gibt sie <b>ohne</b> aus. In Aufgabe 1 ist nach der Shell gefragt, die Hochkommas gehören also zur Antwort." },
    { h3: "Typumwandlung" },
    { code: ">>> int(2.9)\n2\n>>> int('1' + 3 * '0')\n1000\n>>> float('3.5')\n3.5\n>>> str(1e3)\n'1000.0'\n>>> int('2.5')\nValueError: invalid literal for int() with base 10: '2.5'\n>>> type(2.3e3)\n<class 'float'>", lang: "python" },
    { p: "<code>int</code> schneidet ab, es rundet nicht. Einen String wandelt <code>int</code> nur um, wenn er eine ganze Zahl enthält." },
    { h3: "Ausgabe mit print" },
    { code: R`>>> print('Ergebnis', str(3) + ':' + str(4))
Ergebnis 3:4
>>> print('Fläche:', 7.5, sep='')
Fläche:7.5
>>> print('eins', end=' '); print('zwei')
eins zwei
>>> print('A\tB\nC')
A	B
C`, lang: "python" },
    { list: ["Kommas in <code>print</code> erzeugen Leerzeichen, <code>+</code> verkettet ohne Leerzeichen.", "<code>sep=''</code> ändert das Trennzeichen, <code>end=''</code> unterdrückt den Zeilenumbruch.", R`<code>\n</code> ist ein Zeilenumbruch, <code>\t</code> ein Tabulator.`] },
    { h3: "Eingabe mit input" },
    { code: "a = float(input('Länge a: '))\nb = float(input('Breite b: '))\nprint('Fläche =', a * b)", lang: "python" },
    { callout: "trap", title: "input liefert immer einen String", body: "Ohne Umwandlung wird aus <code>input()</code> plus <code>input()</code> bei den Eingaben 3 und 4 die Zeichenkette <code>'34'</code>, nicht 7. Beim Multiplizieren zweier Strings kommt ein TypeError." },
    { h3: "Zahlen formatieren" },
    { code: ">>> '{0:.3f}'.format(3.14159)\n'3.142'\n>>> '{0:d} {0:f} {0:.2e}'.format(42)\n'42 42.000000 4.20e+01'\n>>> '{0:>6}|{0:<6}|'.format('abc')\n'   abc|abc   |'\n>>> x = 12.3456\n>>> f'x = {x:.2f} m'\n'x = 12.35 m'", lang: "python" },
    { p: "Aufbau: Nummer des Arguments, Doppelpunkt, Mindestbreite, Punkt, Nachkommastellen, Darstellungsart (<code>d</code> ganz, <code>f</code> Fließkomma, <code>e</code> Exponent). <code>&lt;</code> ist links-, <code>&gt;</code> rechtsbündig. Die Schreibweise mit <code>f'…'</code> ist die moderne Kurzform und steht nicht auf den Folien." },
    { h3: "Das Modul math" },
    { code: ">>> import math\n>>> math.sqrt(16)\n4.0\n>>> math.sin(math.radians(90))\n1.0\n>>> math.degrees(math.acos(-1.0))\n180.0\n>>> math.log10(1000)\n3.0\n>>> round(math.cos(50 * math.pi / 200), 4)\n0.7071", lang: "python" },
    { callout: "merke", title: "Winkel immer in rad", body: "Alle Winkelfunktionen rechnen im Bogenmaß. Grad umrechnen mit <code>math.radians</code> und zurück mit <code>math.degrees</code>. Gon von Hand: <code>gon * math.pi / 200</code>." },
    { callout: "info", title: "Zwei Arten zu importieren", body: "<code>import math</code> verlangt danach <code>math.sin(...)</code>. Mit <code>from math import sin, pi</code> schreibst du nur <code>sin(...)</code>." },
    { quiz: [
      { type: "mc", q: "Was gibt die Shell aus?", code: "8 / 4", options: ["2.0", "2", "'2'", "TypeError"], answer: 0, explain: "/ liefert immer einen float." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "2 ** 3 ** 2", options: ["512", "64", "12", "36"], answer: 0, explain: "** wird von rechts ausgewertet: 3**2 = 9, 2**9 = 512." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "'7' * 2", options: ["'77'", "14", "77", "TypeError"], answer: 0, explain: "String mal int bedeutet Wiederholung. Die Shell zeigt Hochkommas." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "int(-2.9)", options: ["-2", "-3", "-2.9", "ValueError"], answer: 0, explain: "int schneidet Richtung 0 ab." },
      { type: "mc", q: "Was passiert?", code: "'3' + 4", options: ["TypeError", "'34'", "7", "ValueError"], answer: 0, explain: "str und int lassen sich nicht addieren." },
      { type: "mc", q: "Folien-Frage: Ein Programm (keine Shell!) besteht aus diesen zwei Zeilen. Was erscheint?", code: "type(5)\nprint(3.0 - 1)", options: ["2.0", "&lt;class 'int'&gt;", "&lt;class 'int'&gt; und 2.0", "2"], answer: 0, explain: "Ein Programm gibt nur aus, was mit print ausgegeben wird. Der Wert von type(5) verfällt." },
      { type: "mc", q: "Welche Zeile ist syntaktisch richtig?", options: ["<code>xy = 2</code>", "<code>x + y = 2</code>", "<code>2 = x</code>", "<code>x*y = 2</code>"], answer: 0, explain: "Links vom Zuweisungsoperator steht ein Name, kein Rechenausdruck." },
      { type: "mc", q: "Was wird ausgegeben?", code: "a = 20\nb = 21\nc = a + b\na = a + 1\nprint(a, c)", options: ["21 41", "20 41", "21 42", "20 42"], answer: 0, explain: "c wurde vor der Änderung von a berechnet und bleibt 41." },
      { type: "gap", q: "Was ergibt <code>17 % 5 + 17 // 5</code>?", answer: 5, unit: "", explain: "2 + 3 = 5", tol: 0 }
    ]}
  ]
});

C.push({
  id: "oop-01-ausgabe-orakel", title: "Aufgabe 1: Ausgabe vorhersagen",
  intro: "In beiden vorliegenden Klausuren ist das die erste Aufgabe: Ausdrücke in der IDLE-Shell, und du schreibst die Ausgabe auf oder beschreibst den Fehler. 2026 begann sie mit demselben Ausdruck wie 2024. Fünf Regeln reichen für alle Teilaufgaben.",
  sources: ["Klausur Sommersemester 2024, Aufgabe 1", "Folien 11 und 16"],
  blocks: [
    { h3: "So gehst du vor" },
    { recipe: { title: "Jeder Ausdruck in vier Schritten", steps: ["<b>Typen bestimmen:</b> Steht da eine Zahl, ein Tupel, eine Liste, ein String? Bei runden Klammern auf das Komma achten.", "<b>Passt der Operator zu den Typen?</b> Falls nicht: Fehlertyp und Grund aufschreiben.", "<b>Auswerten</b> nach Rang, bei gleichem Rang von links nach rechts.", "<b>Schreibweise der Shell:</b> Hochkommas bei Strings, <code>.0</code> bei floats, Leerzeichen nach Kommas, Klammerart des Typs."] } },
    { callout: "def", title: "So beschreibst du einen Fehler", body: "Verlangt ist „die Art des Fehlers, d.h. warum“. Musterformulierung: „<b>TypeError</b>: Links steht ein int, rechts ein Tupel, und + ist für diese Kombination nicht definiert.“" },
    { h3: "Regel 1: Zahlen und Operatoren" },
    { list: ["<code>int</code> und <code>float</code> gemischt → <code>float</code>: <code>5 + (1.7)</code> → <code>6.7</code>", "<code>//</code> Ganzzahldivision, <code>%</code> Rest, <code>**</code> Potenz (bindet am stärksten)", "Gleicher Rang → von links nach rechts: <code>17 // 5 * 17 % 5</code> → <code>3*17 % 5</code> → <code>51 % 5</code> → <code>1</code>"] },
    { h3: "Regel 2: Das Komma macht das Tupel" },
    { code: "(3)      # -> 3       (nur Klammer, int!)\n(3,)     # -> (3,)    (Tupel mit 1 Element)\n(3) + (1,2)   # TypeError: int + tuple\n(3,) + (1,2)  # -> (3, 1, 2)   Verkettung\n3 * (1,2)     # -> (1, 2, 1, 2, 1, 2)   Wiederholung\nt = (1, 2); t[0] = 5   # TypeError: tuple ist unveränderbar", lang: "python" },
    { h3: "Regel 3: range hört vor dem Endwert auf" },
    { code: "list(range(2, 14, 3))     # -> [2, 5, 8, 11]\ntuple(range(24, 3, -5))   # -> (24, 19, 14, 9, 4)\nlist(range(5, 5))         # -> []", lang: "python" },
    { h3: "Regel 4: Slicing" },
    { p: "Gleiche Logik wie <code>range</code> über die Indizes. Negative Indizes zählen von hinten (<code>-1</code> = letztes Element). Bei negativer Schrittweite läuft man rückwärts, <code>stop</code> bleibt ausgeschlossen." },
    { code: "L = [2, 5, 8, 11, 14, 17, 20, 23, 26]\n#    0  1  2   3   4   5   6   7   8     (-1 = Index 8)\nL[2:-1:3]   # Indizes 2, 5      -> [8, 17]\n\nT = (4, 7, 10, 13, 16, 19, 22, 25, 28)\nT[-3:1:-2]  # -3 = Index 6; 6, 4, 2 (1 nicht mehr) -> (22, 16, 10)", lang: "python" },
    { callout: "merke", body: "Klausur-Technik: Indizes unter die Liste schreiben, dann wie bei <code>range(start, stop, step)</code> abzählen. Bei einer Fehlermeldung den <b>Fehlertyp</b> nennen (z. B. TypeError) und begründen." },
    { figure: "<svg viewBox=\"0 0 520 130\" role=\"img\" aria-label=\"Liste mit neun Einträgen 2, 5, 8, 11, 14, 17, 20, 23, 26, darüber die Indizes 0 bis 8, darunter die Indizes minus 9 bis minus 1. Markiert sind Index 2 und 5.\" style=\"width:100%;max-width:520px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"70\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"94\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >2</text><text x=\"94\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">0</text><text x=\"94\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−9</text><rect x=\"118\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"142\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >5</text><text x=\"142\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">1</text><text x=\"142\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−8</text><rect x=\"166\" y=\"40\" width=\"48\" height=\"38\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"190\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >8</text><text x=\"190\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">2</text><text x=\"190\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−7</text><rect x=\"214\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"238\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >11</text><text x=\"238\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">3</text><text x=\"238\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−6</text><rect x=\"262\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"286\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >14</text><text x=\"286\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">4</text><text x=\"286\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−5</text><rect x=\"310\" y=\"40\" width=\"48\" height=\"38\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"334\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >17</text><text x=\"334\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">5</text><text x=\"334\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−4</text><rect x=\"358\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"382\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >20</text><text x=\"382\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">6</text><text x=\"382\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−3</text><rect x=\"406\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"430\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >23</text><text x=\"430\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">7</text><text x=\"430\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−2</text><rect x=\"454\" y=\"40\" width=\"48\" height=\"38\" /><text x=\"478\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >26</text><text x=\"478\" y=\"30\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">8</text><text x=\"478\" y=\"98\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" opacity=\".75\">−1</text><text x=\"60\" y=\"30\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">Index</text><text x=\"60\" y=\"98\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\">von hinten</text><text x=\"286\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">[2:-1:3] nimmt Index 2 und 5, Index 8 (= −1) ist ausgeschlossen</text></svg>", caption: "Klausur 2024, Aufgabe 1j: Indizes über und unter die Liste schreiben, dann abzählen." },
    { h3: "Regel 5: Welche Kombination erlaubt ist" },
    { table: { head: ["Links", "Operator", "Rechts", "Ergebnis"], rows: [
      ["Zahl", "<code>+ - * / // % **</code>", "Zahl", "Zahl"],
      ["Sequenz", "<code>+</code>", "Sequenz <b>gleichen</b> Typs", "Verkettung"],
      ["Sequenz", "<code>*</code>", "int (auch umgekehrt)", "Wiederholung"],
      ["Liste", "<code>+</code>", "Tupel", "<b>TypeError</b>"],
      ["Sequenz", "<code>*</code>", "float", "<b>TypeError</b>"],
      ["int", "<code>+</code>", "str, list oder tuple", "<b>TypeError</b>"]
    ]}},
    { p: "Sequenz heißt hier: <code>str</code>, <code>list</code> oder <code>tuple</code>." },
    { h3: "Alle Teilaufgaben von 2024 mit Lösung" },
    { code: ">>> 5 + (1.7)\n6.7\n>>> (5) * (1.7)\n8.5\n>>> (3) + (1,2)\nTypeError: unsupported operand type(s) for +: 'int' and 'tuple'\n>>> 3 * (1,2)\n(1, 2, 1, 2, 1, 2)\n>>> (3,) + (1,2)\n(3, 1, 2)\n>>> (23%6) * (15//4)\n15\n>>> 2**4 + int('1' + 3*\"0\")\n1016\n>>> list( range(2,14,3) )\n[2, 5, 8, 11]\n>>> tuple( range(24,3,-5) )\n(24, 19, 14, 9, 4)\n>>> [2,5,8,11,14,17,20,23,26][2:-1:3]\n[8, 17]\n>>> (4,7,10,13,16,19,22,25,28)[-3:1:-2]\n(22, 16, 10)", lang: "python" },
    { steps: { title: "Rückwärts schneiden", task: "<code>(4,7,10,13,16,19,22,25,28)[-3:1:-2]</code>", steps: [
      { t: "Länge und Start", b: "9 Einträge, Index 0 bis 8. <code>-3</code> ist Index 9 − 3 = 6." },
      { t: "Indexfolge", b: "wie <code>range(6, 1, -2)</code>: 6, 4, 2. Die 1 ist ausgeschlossen." },
      { t: "Werte ablesen", b: "Index 6 → 22, Index 4 → 16, Index 2 → 10" },
      { t: "Ergebnis", b: "<code>(22, 16, 10)</code>, ein Tupel bleibt ein Tupel" }
    ]}},
    { h3: "Weitere Ausdrücke zum Üben" },
    { code: ">>> 7 // 2 * 2.0\n6.0\n>>> [1, 2] + (3,)\nTypeError: can only concatenate list (not \"tuple\") to list\n>>> 'Geo' * 2.0\nTypeError: can't multiply sequence by non-int of type 'float'\n>>> 4, 5\n(4, 5)\n>>> len((3, (1, 2)))\n2\n>>> 'Vermessung'[3:7]\n'mess'\n>>> 'Vermessung'[::-3]\n'gsmV'\n>>> [1, 2, 3][5]\nIndexError: list index out of range\n>>> [1, 2, 3][5:]\n[]\n>>> range(3)\nrange(0, 3)\n>>> (1, 2) < (1, 3)\nTrue\n>>> True + 2\n3", lang: "python" },
    { callout: "info", title: "Strings verhalten sich wie Tupel", body: "<code>'1' + 3*'0'</code> → <code>'1000'</code>, und <code>\"Geo\"[::-1]</code> → <code>'oeG'</code>. Strings sind ebenfalls unveränderbare Sequenzen." },
    { callout: "info", title: "Hinweis zu Folie 16 (zip)", body: "Auf der Folie steht, dass <code>print(zip(...))</code> eine Liste ausgibt. Das stimmt nur in Python 2. In Python 3 kommt <code>&lt;zip object …&gt;</code>, für die Liste brauchst du <code>list(zip(...))</code>." },
    { callout: "trap", title: "(3) ist kein Tupel", body: "Erst das Komma macht ein Tupel: <code>(3,)</code>. <code>(3) + (1,2)</code> ist deshalb <code>int + tuple</code> → TypeError." },
    { callout: "trap", title: "Endwert mitgezählt", body: "<code>range(2,14,3)</code> endet bei 11, nicht bei 14. Das gleiche gilt beim Slicing: Der stop-Index gehört nie dazu." },
    { callout: "trap", title: "Tupel-Elemente zuweisen", body: "<code>t[0] = 5</code> oder <code>t.append(…)</code> bei Tupeln → TypeError bzw. AttributeError." },
    { quiz: [
      { type: "mc", q: "Was gibt die Shell aus?", code: "(7,) * 2", options: ["14", "(14,)", "(7, 7)", "TypeError"], answer: 2, explain: "Das Komma macht ein Tupel, und * wiederholt es: (7, 7)." },
      { type: "mc", q: "Und jetzt ohne Komma?", code: "(7) * 2", options: ["14", "(7, 7)", "(14,)", "TypeError"], answer: 0, explain: "(7) ist nur ein geklammerter int → 14." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "list(range(10, 0, -3))", options: ["[10, 7, 4, 1]", "[10, 7, 4, 1, -2]", "[10, 7, 4]", "[]"], answer: 0, explain: "Start 10, Schritt −3, Stop 0 ausgeschlossen: 10, 7, 4, 1." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "[1, 2, 3, 4, 5, 6, 7, 8][1:-2:2]", options: ["[2, 4, 6, 8]", "[2, 4, 6]", "[1, 3, 5]", "[2, 4]"], answer: 1, explain: "Index 1 bis (ausschließlich) Index 6 (−2), Schritt 2 → Indizes 1, 3, 5 → [2, 4, 6]." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "(4, 7, 10, 13, 16)[-1:0:-2]", options: ["(16, 10, 4)", "(16, 10)", "(4, 10, 16)", "()"], answer: 1, explain: "Start Index 4 (16), rückwärts in 2er-Schritten, Index 0 ist ausgeschlossen → (16, 10)." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "17 // 5 * 17 % 5", options: ["0", "1", "3", "51"], answer: 1, explain: "Gleicher Rang, von links: 17//5 = 3 → 3*17 = 51 → 51 % 5 = 1." },
      { type: "order", q: "Sortiere die Auswertungsschritte von <code>2**4 + int('1' + 3*'0')</code>:", steps: ["2**4 → 16", "3*'0' → '000'", "'1' + '000' → '1000'", "int('1000') → 1000", "16 + 1000 → 1016"], explain: "Python wertet den linken Operanden von + zuerst aus, dann rechts von innen nach außen." },
      { type: "bug", q: "Welche Zeile wirft einen Fehler?", lines: ["punkte = (101, 102, 103)", "anzahl = len(punkte)", "erster = punkte[0]", "punkte.append(104)", "print(anzahl, erster)"], answer: 3, explain: "Tupel sind unveränderbar und haben keine append-Methode → AttributeError. Lösung: Liste verwenden oder punkte + (104,)." },
      { type: "mc", q: "Was gibt print(a) aus?", code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)", options: ["[1, 2]", "[1, 2, 3]", "[3]", "NameError"], answer: 1, explain: "b = a kopiert nicht, beide Namen zeigen auf dieselbe Liste." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "(2) * (3, 4)", options: ["(3, 4, 3, 4)", "(6, 8)", "(2, 3, 4)", "TypeError"], answer: 0, explain: "(2) ist die Zahl 2. Zahl mal Tupel wiederholt das Tupel, es wird nicht elementweise gerechnet." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "(1, 2) + [3]", options: ["TypeError", "(1, 2, 3)", "[1, 2, 3]", "(1, 2, [3])"], answer: 0, explain: "+ verkettet nur Sequenzen gleichen Typs." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "tuple(range(3, 20, 6))", options: ["(3, 9, 15)", "(3, 9, 15, 21)", "(3, 9)", "[3, 9, 15]"], answer: 0, explain: "3, 9, 15. Die 21 liegt hinter dem Ende." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "[10, 20, 30, 40, 50, 60][-2::-2]", options: ["[50, 30, 10]", "[50, 30]", "[50, 60]", "[60, 40, 20]"], answer: 0, explain: "Start Index 4, dann 2, dann 0. Ohne Endwert läuft es bis zum Anfang durch." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "2 * '3' + str(4)", options: ["'334'", "10", "'64'", "TypeError"], answer: 0, explain: "2 * '3' ist '33', dann wird '4' angehängt." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "list(range(8, 2))", options: ["[]", "[8, 7, 6, 5, 4, 3]", "[2, 3, 4, 5, 6, 7]", "ValueError"], answer: 0, explain: "Schrittweite 1 und der Start liegt schon hinter dem Ende: leere Folge, kein Fehler." }
    ]}
  ]
});

C.push({
  id: "oop-g2-ablauf", title: "Vergleiche, Verzweigungen, Schleifen",
  intro: "Jedes Programm besteht aus Anweisungen, Verzweigungen und Schleifen. Hier stehen die Bausteine und eine Technik, mit der du fremden Code zuverlässig von Hand durchspielst.",
  sources: ["Folien 05, 06, 07, 11 und 16", "Übungsblätter 3 und 4"],
  blocks: [
    { h3: "Vergleiche und Logik" },
    { code: ">>> 1 == 1.0\nTrue\n>>> 3 < 4 < 5\nTrue\n>>> not 3 > 4 and 'a' in 'Geodaten'\nTrue\n>>> 'Z' < 'a'\nTrue\n>>> [1, 2] == (1, 2)\nFalse", lang: "python" },
    { list: ["<code>and</code>: beide müssen wahr sein. <code>or</code>: mindestens eins. <code>not</code>: Umkehrung.", "<code>=</code> weist zu, <code>==</code> vergleicht.", "Strings werden nach Zeichencode verglichen: Großbuchstaben kommen vor Kleinbuchstaben."] },
    { callout: "trap", title: "x == 1 or 2", body: "<code>if x == 1 or 2:</code> ist <b>immer</b> wahr, denn <code>2</code> allein zählt als wahr. Richtig: <code>if x == 1 or x == 2:</code> oder <code>if x in (1, 2):</code>." },
    { h3: "Tupel, Listen und Strings vergleichen" },
    { p: "Python vergleicht Eintrag für Eintrag. Das <b>erste ungleiche</b> Paar entscheidet, der Rest ist egal." },
    { code: ">>> (1, 1, 5, 0) < (2, 3, 4, 1000)\nTrue\n>>> (1, 5) < (1, 3)\nFalse\n>>> 'Main' < 'Mainz'\nTrue", lang: "python" },
    { callout: "info", title: "Hinweis zu Folie 16", body: "Dort steht für <code>(1, 1, 5, 0) &lt; (2, 3, 4, 1000)</code> die Ausgabe False. Python liefert <b>True</b>, weil schon 1 &lt; 2 entscheidet." },
    { h3: "Verzweigung mit if, elif, else" },
    { code: "def mittlere(a, b, c):\n    if a <= b <= c or c <= b <= a:\n        return b\n    elif b <= a <= c or c <= a <= b:\n        return a\n    else:\n        return c\n\nprint(mittlere(5, -3, 9))   # 5", lang: "python" },
    { list: ["Nach jeder Kopfzeile steht ein <b>Doppelpunkt</b>, der Block darunter ist eingerückt.", "Es läuft genau <b>ein</b> Zweig: der erste, dessen Bedingung wahr ist.", "<code>elif</code> wird nur geprüft, wenn alles darüber falsch war. Zwei getrennte <code>if</code> werden dagegen beide geprüft."] },
    { h3: "while-Schleife" },
    { code: "def heron(a, eps):\n    x_alt = a\n    x = 0.5 * (1 + a)\n    while abs(x - x_alt) >= eps:\n        x_alt = x\n        x = 0.5 * (x_alt + a / x_alt)\n    return x\n\nprint(round(heron(2, 1e-9), 6))   # 1.414214", lang: "python" },
    { p: "Das ist das Heron-Verfahren für die Quadratwurzel (Übungsblatt 4). Vor <b>jedem</b> Durchlauf wird die Bedingung geprüft. In der Schleife muss sich etwas ändern, sonst läuft sie endlos." },
    { h3: "for-Schleife und range" },
    { code: "for i in range(3):\n    print(i, end=' ')          # 0 1 2\n\nfor z in 'Geo':\n    print(z, end='-')          # G-e-o-\n\nfor x, y in zip([1, 2], ['a', 'b']):\n    print(x, y, end=' ')       # 1 a 2 b", lang: "python" },
    { table: { head: ["Schreibweise", "Folge", "Anzahl"], rows: [
      ["<code>range(n)</code>", "0, 1, …, n − 1", "n"],
      ["<code>range(1, n + 1)</code>", "1, 2, …, n", "n"],
      ["<code>range(a, b, s)</code>", "a, a + s, … (b nie dabei)", ""],
      ["<code>range(n - 1, -1, -1)</code>", "n − 1, …, 1, 0", "n"]
    ]}},
    { table: { head: ["Schleife", "Wann nehmen?"], rows: [
      ["<code>for e in L</code>", "jeder Eintrag, Position egal"],
      ["<code>for i in range(len(L))</code>", "Position nötig, z. B. Nachbarn vergleichen"],
      ["<code>while Bedingung</code>", "Anzahl der Durchläufe vorher unbekannt"]
    ]}},
    { h3: "break, continue und else bei Schleifen" },
    { code: "for k in range(1, 8):\n    if k % 2 == 0:\n        continue            # nächster Durchlauf\n    if k > 5:\n        break               # Schleife verlassen\n    print(k, end=' ')       # 1 3 5", lang: "python" },
    { p: "Ein <code>else</code> hinter einer Schleife läuft nur, wenn sie <b>nicht</b> durch <code>break</code> beendet wurde. <code>pass</code> tut nichts und füllt einen Block, der syntaktisch nötig ist." },
    { h3: "Code von Hand durchspielen" },
    { steps: { title: "Trace-Tabelle", task: "Welche Folge erzeugt die Collatz-Regel ab n = 6? Gerade: halbieren. Ungerade: 3n + 1. Stopp bei 1. Gesucht ist auch die Anzahl der Schritte.", steps: [
      { t: "Tabelle anlegen", b: "Eine Spalte je Variable, eine Zeile je Durchlauf: n und Schrittzähler s, Start n = 6, s = 0." },
      { t: "Durchspielen", b: "6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1" },
      { t: "Zählen", b: "8 Pfeile, also s = 8" },
      { t: "Als Code", b: "<pre><code class=\"language-python\">def collatz(n):\n    s = 0\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = 3 * n + 1\n        s = s + 1\n    return s\n\nprint(collatz(6))   # 8</code></pre>" }
    ]}},
    { quiz: [
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "a = 1\ni = 0\nwhile i < 4:\n    a *= 2\n    i += 1\nprint(a)", options: ["16", "32", "8", "4"], answer: 0, explain: "Vier Durchläufe: 2, 4, 8, 16." },
      { type: "mc", q: "Folien-Frage: Was passiert bei <code>a = 13</code>, <code>while a != 0: a -= 2</code>?", options: ["Endlosschleife", "Die Schleife endet nach 6 Durchläufen", "Die Schleife endet nach 7 Durchläufen", "Fehlermeldung"], answer: 0, explain: "a wird 1, dann −1 und trifft die 0 nie." },
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "a = -1\nb = 0\nif a > 0 and b > 0:\n    print('positiv')\nelif a < 0 and b < 0:\n    print('positiv')\nelif a == 0 or b == 0:\n    print('Null')\nelse:\n    print('negativ')", options: ["Null", "positiv", "negativ", "nichts"], answer: 0, explain: "Die ersten beiden Bedingungen sind falsch, b == 0 trifft zu." },
      { type: "mc", q: "Was wird ausgegeben?", code: "s = 0\nfor k in range(1, 5):\n    s = s + k\nprint(s)", options: ["10", "15", "6", "4"], answer: 0, explain: "1 + 2 + 3 + 4 = 10." },
      { type: "mc", q: "Was wird ausgegeben?", code: "for e in [4, 7, 9]:\n    if e == 5:\n        break\nelse:\n    print('keine 5')", options: ["keine 5", "nichts", "SyntaxError", "5"], answer: 0, explain: "Kein break, also läuft der else-Zweig der Schleife." },
      { type: "bug", q: "Diese Schleife soll 5, 4, 3, 2, 1 ausgeben und läuft endlos. Welche Zeile ist schuld?", lines: ["n = 5", "while n > 0:", "    print(n)", "    n - 1"], answer: 3, explain: "<code>n - 1</code> rechnet nur, speichert aber nichts. Richtig: <code>n = n - 1</code>." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "(2, 9, 9) < (3, 0, 0)", options: ["True", "False", "TypeError", "None"], answer: 0, explain: "2 < 3 entscheidet sofort." },
      { type: "gap", q: "Wie oft läuft <code>for k in range(3, 20, 4)</code>?", answer: 5, unit: "-mal", explain: "3, 7, 11, 15, 19: fünf Werte.", tol: 0 }
    ]}
  ]
});

C.push({
  id: "oop-08-schleifen", title: "Klausur 2024, Aufgabe 3: Schleife umschreiben",
  intro: "Gegeben ist eine Funktion mit <code>while True</code>, <code>break</code> und <code>continue</code>. Du schreibst sie ohne diese drei Schlüsselwörter. Das geht fast immer mit einer for-Schleife über den richtigen range.",
  sources: ["Klausur Sommersemester 2024, Aufgabe 3", "Folien 7, 11 und 17"],
  blocks: [
    { h3: "Rezept" },
    { recipe: { title: "while in for umwandeln", steps: ["<b>Startwert:</b> Welchen Wert hat die Zählvariable, wenn sie zum ersten Mal benutzt wird? (Achtung, wenn vorher erhöht wird.)", "<b>Endwert:</b> Bei welchem letzten Wert läuft der Rest noch?", "<b>Schrittweite</b> ablesen und <code>range(start, letzter + 1, schritt)</code> aufschreiben.", "<b>continue</b> entfernen: Bedingung umdrehen und den Rest in dieses <code>if</code> setzen.", "<b>Probe</b> mit einem kleinen Wert, z. B. n = 6 und n = 1."] } },
    { h3: "Gegebene Funktion" },
    { code: "def Teilerliste(n):\n    L = []\n    k = 0\n    while True:\n        k = k + 1\n        if k > n:\n            break\n        elif n % k != 0:\n            continue\n        else:\n            L.append(k)\n    return L", lang: "python" },
    { h3: "Lösung ohne while, break und continue" },
    { code: "def Teilerliste(n):\n    L = []\n    for k in range(1, n + 1):\n        if n % k == 0:\n            L.append(k)\n    return L\n\nTeilerliste(12)   # [1, 2, 3, 4, 6, 12]", lang: "python" },
    { table: { head: ["Original", "wird zu"], rows: [
      ["<code>k = 0</code> + <code>k = k + 1</code> + <code>if k > n: break</code>", "<code>for k in range(1, n + 1):</code>"],
      ["<code>elif n % k != 0: continue</code>", "fällt weg (nichts tun)"],
      ["<code>else: L.append(k)</code>", "<code>if n % k == 0: L.append(k)</code>"]
    ]}},
    { h3: "Weitere Umwandlungen" },
    { steps: { title: "Rückwärts zählen", task: "Schreibe mit for: Start <code>k = n</code>, solange <code>k > 0</code>, am Ende <code>k = k - 2</code>.", steps: [
      { t: "Werte", b: "n, n − 2, … bis zum letzten Wert über 0" },
      { t: "range", b: "Start n, Schritt −2, Ende 0 (ausgeschlossen, passt zu k > 0)" },
      { t: "Code", b: "<pre><code class=\"language-python\">def rueckwaerts(n):\n    L = []\n    for k in range(n, 0, -2):\n        L.append(k)\n    return L\n\nprint(rueckwaerts(7))   # [7, 5, 3, 1]</code></pre>" }
    ]}},
    { steps: { title: "break durch return ersetzen", task: "Der kleinste Teiler größer 1 einer Zahl n ≥ 2, ohne while und break.", steps: [
      { t: "Idee", b: "In einer Funktion beendet <code>return</code> die Schleife genauso wie break." },
      { t: "Code", b: "<pre><code class=\"language-python\">def kleinster_teiler(n):\n    for k in range(2, n + 1):\n        if n % k == 0:\n            return k\n\nprint(kleinster_teiler(35))   # 5\nprint(kleinster_teiler(13))   # 13</code></pre>" }
    ]}},
    { h3: "Umgekehrt: aus for wird while" },
    { code: "def Teilerliste_while(n):\n    L = []\n    k = 1                 # 1. Startwert\n    while k <= n:         # 2. Bedingung\n        if n % k == 0:\n            L.append(k)\n        k = k + 1         # 3. Schritt, auf Höhe des if!\n    return L\n\nprint(Teilerliste_while(12))   # [1, 2, 3, 4, 6, 12]", lang: "python" },
    { callout: "info", title: "Kurzform als List Comprehension", body: "<code>return [k for k in range(1, n + 1) if n % k == 0]</code>. In der Klausur ist die ausgeschriebene Variante sicherer." },
    { callout: "trap", title: "range(n)", body: "<code>range(n)</code> startet bei 0 → <code>n % 0</code> = ZeroDivisionError. Und n selbst fehlt. Richtig: <code>range(1, n + 1)</code>." },
    { quiz: [
      { type: "mc", q: "Welche for-Schleife ersetzt k = 0 / k = k + 1 / if k > n: break?", options: ["for k in range(n):", "for k in range(1, n):", "for k in range(1, n + 1):", "for k in range(0, n + 1):"], answer: 2, explain: "k nimmt die Werte 1, 2, …, n an." },
      { type: "mc", q: "Was liefert Teilerliste(15)?", options: ["[1, 3, 5]", "[1, 3, 5, 15]", "[3, 5]", "[1, 15]"], answer: 1, explain: "Teiler von 15: 1, 3, 5, 15." },
      { type: "bug", q: "Diese Umschreibung wirft einen Fehler. Welche Zeile?", lines: ["def Teilerliste(n):", "    L = []", "    for k in range(n):", "        if n % k == 0:", "            L.append(k)", "    return L"], answer: 2, explain: "range(n) startet bei 0 → n % 0 → ZeroDivisionError." },
      { type: "order", mono: true, q: "Setze die Lösung ohne while/break/continue zusammen:", steps: ["def Teilerliste(n):", "    L = []", "    for k in range(1, n + 1):", "        if n % k == 0:", "            L.append(k)", "    return L"], explain: "Leere Liste → for über 1..n → bei Teiler anhängen → zurückgeben." },
      { type: "mc", q: "<code>k = 5</code>, dann <code>while True: k = k + 5</code>, <code>if k > 30: break</code>, Verarbeitung von k. Welche for-Schleife passt?", options: ["<code>for k in range(10, 31, 5):</code>", "<code>for k in range(5, 31, 5):</code>", "<code>for k in range(5, 30, 5):</code>", "<code>for k in range(10, 30, 5):</code>"], answer: 0, explain: "k wird vor der ersten Verarbeitung erhöht, beginnt also bei 10. Die 30 wird noch verarbeitet." },
      { type: "bug", q: "Die while-Fassung hängt bei n = 4. Welche Zeile ist falsch?", lines: ["def Teilerliste(n):", "    L = []", "    k = 1", "    while k <= n:", "        if n % k == 0:", "            L.append(k)", "            k = k + 1", "    return L"], answer: 6, explain: "Die Erhöhung steht im if-Block. Bei k = 3 (kein Teiler von 4) ändert sich k nicht mehr." },
      { type: "mc", q: "Welche Liste liefert die Funktion?", code: "def f(n):\n    L = []\n    for k in range(n, 0, -3):\n        L.append(k)\n    return L\n\nf(10)", options: ["[10, 7, 4, 1]", "[10, 7, 4]", "[10, 7, 4, 1, -2]", "[1, 4, 7, 10]"], answer: 0, explain: "0 ist ausgeschlossen, 1 kommt noch." }
    ]}
  ]
});

C.push({
  id: "oop-g3-funktionen", title: "Funktionen: Parameter, return, Sichtbarkeit",
  intro: "Fast alle Punkte ab Aufgabe 2 gibt es für selbst geschriebene Funktionen. Entscheidend sind die Kopfzeile, das return an der richtigen Stelle und optionale Parameter.",
  sources: ["Folien 03, 09, 17 und 18", "Übungsblätter 5 und 12"],
  blocks: [
    { h3: "Aufbau einer Funktion" },
    { code: "def grad_zu_gon(winkel):\n    \"\"\"Rechnet Grad in Gon um.\"\"\"\n    return winkel / 0.9\n\nprint(grad_zu_gon(45))   # 50.0", lang: "python" },
    { table: { head: ["Teil", "Bedeutung"], rows: [
      ["<code>def Name(Parameter):</code>", "Kopfzeile, endet mit Doppelpunkt"],
      ["<code>\"\"\"…\"\"\"</code>", "Beschreibung, wird von <code>help</code> angezeigt (freiwillig)"],
      ["eingerückter Block", "Körper der Funktion"],
      ["<code>return Wert</code>", "gibt den Wert zurück und <b>beendet</b> die Funktion sofort"]
    ]}},
    { h3: "return ist nicht print" },
    { code: "def add(x, y):\n    return x + y\n\ndef zeige(x, y):\n    print(x + y)\n\na = add(2, 3)      # a ist 5, keine Ausgabe\nb = zeige(2, 3)    # gibt 5 aus, b ist aber None\nprint(a, b)        # 5 None", lang: "python" },
    { callout: "trap", title: "„Gibt zurück“ heißt return", body: "Steht in der Aufgabe „zurückgeben“ oder „als Funktionswert“, muss <code>return</code> stehen. Mit <code>print</code> ist das Ergebnis None und die Aufgabe nicht erfüllt." },
    { callout: "merke", title: "Kein return erreicht", body: "Läuft eine Funktion ohne return bis zum Ende, ist der Rückgabewert <code>None</code>. In der Shell erscheint dann gar nichts." },
    { h3: "Optionale Parameter und Schlüsselwörter" },
    { code: "def termin(tag, monat, jahr=2026):\n    return str(tag) + '.' + str(monat) + '.' + str(jahr)\n\nprint(termin(2, 8))                 # 2.8.2026\nprint(termin(13, 5, 2027))          # 13.5.2027\nprint(termin(monat=8, tag=2))       # 2.8.2026", lang: "python" },
    { list: ["„Optionaler Parameter mit default-Wert“ heißt: <code>name=wert</code> in der Kopfzeile.", "Optionale Parameter stehen <b>hinter</b> den Pflichtparametern.", "Beim Aufruf stehen Werte nach Position vor Werten mit Schlüsselwort."] },
    { callout: "trap", title: "Liste als default-Wert", body: "<code>def f(L=[])</code> benutzt bei jedem Aufruf <b>dieselbe</b> Liste. Nimm <code>L=None</code> und lege die Liste in der Funktion an. So macht es auch die Musterlösung zur Klasse Bruch mit <code>g=None</code>." },
    { h3: "Mehrere Werte zurückgeben" },
    { code: "def polar(x, y):\n    from math import atan2, degrees\n    r = (x**2 + y**2)**0.5\n    phi = degrees(atan2(y, x))     # erst y, dann x!\n    return (r, phi)\n\nr, phi = polar(1, 1)\nprint(round(r, 4), round(phi, 4))   # 1.4142 45.0", lang: "python" },
    { p: "Zurück kommt ein Tupel. Mit <code>r, phi = …</code> wird es gleich entpackt. Verlangt die Aufgabe ein „Paar (2-Tupel)“, ist genau das gemeint." },
    { h3: "Sichtbarkeit von Variablen" },
    { code: "a = 1\ndef dings(a):\n    a = a + 1      # neue lokale Variable a\n    return a\n\nprint(dings(a), a)   # 2 1", lang: "python" },
    { table: { head: ["Situation", "Was passiert"], rows: [
      ["Variable in der Funktion angelegt", "lokal, außerhalb unsichtbar (NameError)"],
      ["globale Variable nur gelesen", "erlaubt"],
      ["globale Variable gelesen und später im selben Körper zugewiesen", "UnboundLocalError"],
      ["<code>global a</code>", "Zuweisung ändert die globale Variable, gilt als schlechter Stil"],
      ["Liste als Parameter mit <code>append</code> geändert", "Änderung ist außen sichtbar, denn es ist dasselbe Objekt"]
    ]}},
    { h3: "Beliebig viele Argumente" },
    { code: "def summe(*zahlen):          # zahlen ist ein Tupel\n    s = 0\n    for z in zahlen:\n        s = s + z\n    return s\n\ndef berufe(**leute):         # leute ist ein Dictionary\n    for name in leute:\n        print(name, leute[name], end='; ')\n\nprint(summe(1, 2, 3))        # 6\nt = (4, 5)\nprint(summe(*t))             # 9\nberufe(Berta='Geodätin', Anton='Wirt')   # Berta Geodätin; Anton Wirt;", lang: "python" },
    { h3: "Funktionen als Werte" },
    { p: "Eine Funktion kann wie jeder andere Wert übergeben werden, dann ohne Klammern. Das Newton-Verfahren (Übungsblatt 12) nutzt das:" },
    { code: "from math import cos, sin, pi\n\ndef Newton_Verfahren(Funktion, Ableitung, x0, epsilon=1e-16):\n    x = x0 - Funktion(x0) / Ableitung(x0)\n    n = 1\n    while abs(x - x0) >= epsilon:\n        x0 = x\n        x = x0 - Funktion(x0) / Ableitung(x0)\n        n = n + 1\n    return (n, x)\n\ndef f1(x):\n    return x - cos(x)\ndef Df1(x):\n    return 1 + sin(x)\n\nn, x = Newton_Verfahren(f1, Df1, pi / 4, 1e-10)\nprint(round(x, 6))   # 0.739085", lang: "python" },
    { callout: "info", title: "Eigene Module", body: "Speicherst du Funktionen in <code>geo.py</code>, kannst du sie im selben Ordner mit <code>import geo</code> und <code>geo.funktion(…)</code> oder mit <code>from geo import funktion</code> nutzen." },
    { quiz: [
      { type: "mc", q: "Folien-Frage: Wie viele Zeilen gibt das Programm aus? Zähle mit.", code: "def add(x, y):\n    return x + y\ndef mult(x, y):\n    print(x * y)\nadd(1, 2)\nprint(add(2, 3))\nmult(3, 4)\nprint(mult(4, 5))", options: ["4 Zeilen: 5, 12, 20, None", "2 Zeilen: 5, 12", "3 Zeilen: 5, 12, 20", "5 Zeilen: 3, 5, 12, 20, None"], answer: 0, explain: "add(1, 2) gibt nichts aus. mult(4, 5) druckt 20, zurück kommt None, das ebenfalls gedruckt wird." },
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "def f(p, q):\n    return p / q\np = 4.0\nq = 2.0\nprint(f(q, p))", options: ["0.5", "2.0", "2", "NameError"], answer: 0, explain: "Es zählt die Position: In der Funktion ist p = 2.0 und q = 4.0." },
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "def f(*p):\n    a, b = p[2]\n    print(b)\nL = [(1, 2), (2, 1), (4, 3)]\nf(*L)", options: ["3", "2", "1", "IndexError"], answer: 0, explain: "*L entpackt die Liste in drei Argumente. p[2] ist (4, 3), b also 3." },
      { type: "mc", q: "Was wird ausgegeben?", code: "def f(x):\n    if x > 0:\n        return 'positiv'\nprint(f(-1))", options: ["None", "positiv", "nichts", "NameError"], answer: 0, explain: "Kein return wird erreicht, also None." },
      { type: "mc", q: "Was wird ausgegeben?", code: "def f(n):\n    for k in range(1, n + 1):\n        return k\nprint(f(5))", options: ["1", "5", "15", "None"], answer: 0, explain: "return beendet die Funktion schon im ersten Durchlauf." },
      { type: "mc", q: "Welche Kopfzeile ist ungültig?", options: ["<code>def f(a=1, b):</code>", "<code>def f(a, b=1):</code>", "<code>def f(a=1, b=2):</code>", "<code>def f(a, *b):</code>"], answer: 0, explain: "Pflichtparameter dürfen nicht hinter optionalen stehen: SyntaxError." },
      { type: "mc", q: "Was wird ausgegeben?", code: "def f(L):\n    L.append(4)\nZ = [1, 2, 3]\nf(Z)\nprint(Z)", options: ["[1, 2, 3, 4]", "[1, 2, 3]", "None", "NameError"], answer: 0, explain: "L und Z verweisen auf dieselbe Liste." }
    ]}
  ]
});

C.push({
  id: "oop-09-typpruefung", title: "Klausur 2024, Aufgaben 5 bis 7: sgn, Schaltjahr, Quersumme",
  intro: "Drei kurze Funktionen nach demselben Muster: erst den Typ prüfen, dann rechnen. Die Typprüfung kam auch 2026 wieder vor, sie ist also ein sicherer Punktebringer.",
  sources: ["Klausur Sommersemester 2024, Aufgaben 5 bis 7", "Folie 18", "Übungsblatt 5"],
  blocks: [
    { h3: "Das Grundmuster" },
    { code: "def meine_funktion(x):\n    if type(x) == int or type(x) == float:   # 1. prüfen\n        ergebnis = 2 * x                     # 2. rechnen\n        return ergebnis                      # 3. zurückgeben\n\nprint(meine_funktion(4), meine_funktion('4'))   # 8 None", lang: "python" },
    { table: { head: ["Aufgabentext", "Python"], rows: [
      ["„vom Typ int“", "<code>type(n) == int</code>"],
      ["„vom Typ int oder float“", "<code>type(x) == int or type(x) == float</code>"],
      ["„eine Liste oder ein Tupel“", "<code>type(L) == list or type(L) == tuple</code>"],
      ["„natürliche Zahl“ (mit 0)", "<code>type(n) == int and n >= 0</code>"],
      ["„nichtleere Liste“", "<code>type(L) == list and L != []</code>"],
      ["„durch 4 teilbar“", "<code>n % 4 == 0</code>"],
      ["„boolesche Funktion“", "gibt <code>True</code> oder <code>False</code> zurück"]
    ]}},
    { h3: "Aufgabe 5: Signumfunktion" },
    { code: "def sgn(x):\n    if type(x) == int or type(x) == float:\n        if x < 0:\n            return -1\n        elif x == 0:\n            return 0\n        else:\n            return 1", lang: "python" },
    { h3: "Aufgabe 6: Schaltjahr" },
    { code: "def ist_Schaltjahr(jjjj=2024):\n    return (jjjj % 4 == 0 and jjjj % 100 != 0) or jjjj % 400 == 0", lang: "python" },
    { table: { head: ["Jahr", "÷4", "÷100", "÷400", "Schaltjahr?"], rows: [
      ["2024", "✓", "", "", "<b>True</b>"],
      ["2025", "", "", "", "False"],
      ["1900", "✓", "✓", "", "<b>False</b>"],
      ["2000", "✓", "✓", "✓", "<b>True</b>"]
    ]}},
    { h3: "Aufgabe 7: Quersumme" },
    { code: "def Quersumme(n=0):\n    if type(n) == int and n >= 0:\n        s = 0\n        for z in str(n):      # '8246357' -> '8', '2', ...\n            s = s + int(z)\n        return s\n\nQuersumme(8246357)   # 35", lang: "python" },
    { h3: "Schaltjahr Schritt für Schritt" },
    { code: "def ist_Schaltjahr_lang(jjjj=2024):\n    if jjjj % 400 == 0:\n        return True\n    if jjjj % 100 == 0:\n        return False\n    if jjjj % 4 == 0:\n        return True\n    return False\n\nprint(ist_Schaltjahr_lang(), ist_Schaltjahr_lang(1900), ist_Schaltjahr_lang(2000))   # True False True", lang: "python" },
    { p: "Wer die Bedingung in einer Zeile nicht sicher hinbekommt, prüft vom Sonderfall zur Regel: erst 400, dann 100, dann 4." },
    { h3: "Dreiecksseiten prüfen (Übungsblatt 5)" },
    { code: "def sind_Seiten_eines_Dreiecks(a, b, c):\n    for x in (a, b, c):\n        if type(x) != int and type(x) != float:\n            return False\n        if x <= 0:\n            return False\n    return a < b + c and b < a + c and c < a + b\n\nprint(sind_Seiten_eines_Dreiecks(3, 4, 5))     # True\nprint(sind_Seiten_eines_Dreiecks(1, 2, 3))     # False\nprint(sind_Seiten_eines_Dreiecks(3, 4, '5'))   # False", lang: "python" },
    { callout: "info", title: "Quersumme ohne str", body: "Rechnerisch: <code>while n > 0: s += n % 10; n //= 10</code>. Funktioniert genauso, aber der Hinweis „Typumwandlungen“ zielt auf <code>str(n)</code>." },
    { callout: "trap", title: "Schaltjahr-Klammern", body: "<code>jjjj % 4 == 0 and jjjj % 100 != 0 or jjjj % 400 == 0</code> funktioniert zwar (and bindet stärker), aber mit Klammern ist es eindeutig und verständlich." },
    { callout: "trap", title: "Default-Wert vergessen", body: "„optionaler Parameter jjjj mit default-Wert 2024“ heißt <code>def ist_Schaltjahr(jjjj=2024):</code>. Dann liefert <code>ist_Schaltjahr()</code> True." },
    { quiz: [
      { type: "mc", q: "Was liefert der Aufruf?", code: "ist_Schaltjahr(2100)", options: ["True", "False", "None", "TypeError"], answer: 1, explain: "2100 ist durch 100, aber nicht durch 400 teilbar → kein Schaltjahr." },
      { type: "mc", q: "Was liefert der Aufruf?", code: "sgn('5')", options: ["1", "-1", "None", "TypeError"], answer: 2, explain: "'5' ist ein str → Typprüfung schlägt fehl → kein return → None." },
      { type: "mc", q: "Was liefert der Aufruf?", code: "Quersumme(2026)", options: ["8", "10", "2026", "None"], answer: 1, explain: "2 + 0 + 2 + 6 = 10." },
      { type: "mc", q: "Was liefert der Aufruf?", code: "Quersumme(3.0)", options: ["3", "3.0", "None", "ValueError"], answer: 2, explain: "3.0 ist float, nicht int → None." },
      { type: "bug", q: "Finde den Fehler in der Quersumme:", lines: ["def Quersumme(n=0):", "    if type(n) == int and n >= 0:", "        s = 0", "        for z in str(n):", "            s = s + z", "        return s"], answer: 4, explain: "z ist ein Zeichen (str) → int + str → TypeError. Richtig: s = s + int(z)." },
      { type: "mc", q: "Was liefert der Aufruf?", code: "sgn(-0.5)", options: ["-1", "-0.5", "0", "None"], answer: 0, explain: "float ist erlaubt, der Wert ist negativ." },
      { type: "mc", q: "Was liefert der Aufruf?", code: "sgn(True)", options: ["None", "1", "True", "TypeError"], answer: 0, explain: "type(True) ist bool, nicht int. Deshalb wird kein return erreicht." },
      { type: "mc", q: "Welche Bedingung prüft „n ist eine positive ganze Zahl“?", options: ["<code>type(n) == int and n > 0</code>", "<code>type(n) == int or n > 0</code>", "<code>n > 0 and type(n) == int</code> ist gleichwertig sicher", "<code>int(n) > 0</code>"], answer: 0, explain: "Beide Teile müssen gelten, und der Typ wird zuerst geprüft. Umgekehrt würde <code>'5' > 0</code> schon einen TypeError auslösen." },
      { type: "order", mono: true, q: "Setze die Quersumme zusammen:", steps: ["def Quersumme(n=0):", "    if type(n) == int and n >= 0:", "        s = 0", "        for z in str(n):", "            s = s + int(z)", "        return s"], explain: "Prüfen, Startwert, Schleife über die Ziffern, return nach der Schleife." },
      { type: "gap", q: "Welchen Wert hat <code>Quersumme(90817)</code>?", answer: 25, unit: "", explain: "9 + 0 + 8 + 1 + 7 = 25", tol: 0 }
    ]}
  ]
});

C.push({
  id: "oop-g4-listen", title: "Listen und Strings verarbeiten",
  intro: "Durchlaufen, sammeln, zählen, suchen: Aus diesen Mustern bestehen die Klausurfunktionen mit Listen. Dazu die Methoden und die Falle mit den Referenzen.",
  sources: ["Folien 10, 11 und 17", "Übungsblätter 7 und 8"],
  blocks: [
    { h3: "Listen ändern" },
    { code: ">>> L = [1, 2, 3, 4]\n>>> L.append(5)\n>>> L.insert(2, 66)\n>>> L\n[1, 2, 66, 3, 4, 5]\n>>> L.pop()\n5\n>>> del L[2]\n>>> L[0] = 10\n>>> L\n[10, 2, 3, 4]\n>>> L.extend([7, 6])\n>>> L\n[10, 2, 3, 4, 7, 6]", lang: "python" },
    { table: { head: ["Aufruf", "Wirkung", "Rückgabe"], rows: [
      ["<code>L.append(x)</code>", "hängt <b>ein</b> Element an", "None"],
      ["<code>L.extend(M)</code>", "hängt alle Elemente von M an", "None"],
      ["<code>L.insert(i, x)</code>", "fügt vor Index i ein", "None"],
      ["<code>L.pop()</code>", "entfernt das letzte Element", "das Element"],
      ["<code>L.sort()</code>", "sortiert die Liste selbst", "<b>None</b>"],
      ["<code>sorted(L)</code>", "lässt L unverändert", "neue sortierte Liste"],
      ["<code>L.index(x)</code>, <code>L.count(x)</code>", "keine Änderung", "erste Position, Anzahl"],
      ["<code>len, sum, min, max</code>", "keine Änderung", "Zahl bzw. Element"]
    ]}},
    { callout: "trap", title: "L = L.sort()", body: "<code>sort</code> und <code>append</code> geben None zurück. Nach <code>L = L.sort()</code> ist die Liste weg. Schreibe nur <code>L.sort()</code>." },
    { h3: "Referenz oder Kopie?" },
    { figure: "<svg viewBox=\"0 0 480 130\" role=\"img\" aria-label=\"Links zeigen a und b auf dieselbe Liste, rechts zeigt c auf eine eigene Kopie\" style=\"width:100%;max-width:480px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"150\" y=\"38\" width=\"120\" height=\"40\"/><rect x=\"340\" y=\"38\" width=\"120\" height=\"40\"/><path d=\"M62 38L142 52M134 45l9 7-11 4M62 88L142 68M131 64l12 4-9 7M362 112L382 84M372 90l11-8 0 13\"/><text x=\"210\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >[1, 2, 3]</text><text x=\"400\" y=\"64\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >[1, 2]</text><text x=\"50\" y=\"42\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >a</text><text x=\"50\" y=\"94\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >b</text><text x=\"350\" y=\"124\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >c</text><text x=\"210\" y=\"26\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">ein Objekt</text><text x=\"400\" y=\"26\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">eigene Kopie</text></svg>", caption: "Nach b = a zeigen beide Namen auf dieselbe Liste. c = a[:] legt eine Kopie an." },
    { code: "a = [1, 2]\nb = a            # kein Kopieren!\nc = a[:]         # Kopie, auch list(a)\nb.append(3)\nprint(a, c)      # [1, 2, 3] [1, 2]\nprint(a == b, a is b, a is c)   # True True False", lang: "python" },
    { p: "<code>==</code> vergleicht den Inhalt, <code>is</code> prüft, ob es dasselbe Objekt ist. Enthält die Liste selbst Listen, braucht man <code>copy.deepcopy</code>." },
    { h3: "Die vier Standardmuster" },
    { code: "def summe(L):                 # aufsummieren\n    s = 0\n    for e in L:\n        s = s + e\n    return s\n\ndef positive(L):              # auswählen\n    N = []\n    for e in L:\n        if e > 0:\n            N.append(e)\n    return N\n\ndef anzahl(L, x):             # zählen\n    n = 0\n    for e in L:\n        if e == x:\n            n = n + 1\n    return n\n\ndef enthaelt(L, x):           # suchen\n    for e in L:\n        if e == x:\n            return True\n    return False              # erst nach der Schleife!\n\nprint(summe([1, 2, 3]), positive([4, -1, 2]), anzahl([5, 6, 5], 5), enthaelt([1, 2], 3))   # 6 [4, 2] 2 False", lang: "python" },
    { callout: "merke", title: "Alle oder mindestens einer", body: "„<b>Mindestens einer</b>“: bei Treffer sofort <code>return True</code>, nach der Schleife <code>return False</code>. „<b>Alle</b>“: beim ersten Gegenbeispiel <code>return False</code>, nach der Schleife <code>return True</code>." },
    { h3: "Duplikate entfernen, Reihenfolge behalten" },
    { code: "def Liste_ohne_Wiederholungen(a):\n    N = []\n    for e in a:\n        if e not in N:\n            N.append(e)\n    return N\n\nprint(Liste_ohne_Wiederholungen(['C', 'B', 'A', 'B', 'A', 'C']))   # ['C', 'B', 'A']", lang: "python" },
    { p: "Mit <code>list(set(a))</code> geht es kürzer, aber die Reihenfolge ist dann nicht garantiert (Übungsblatt 8)." },
    { h3: "Strings verarbeiten" },
    { code: ">>> a = 'Hallo Welt!'\n>>> a[0], a[-1], a[1:4], a[::-1]\n('H', '!', 'all', '!tleW ollaH')\n>>> 'all' in a\nTrue\n>>> a.index('l'), a.index('l', 4)\n(2, 8)\n>>> 'haLLo'.lower(), 'haLLo'.upper(), 'haLLo'.capitalize()\n('hallo', 'HALLO', 'Hallo')\n>>> 'haLLo'.replace('L', 'l'), 'haLLo'.count('L')\n('hallo', 2)\n>>> 'A;3;-2'.split(';')\n['A', '3', '-2']\n>>> a[0] = 'h'\nTypeError: 'str' object does not support item assignment", lang: "python" },
    { steps: { title: "Palindrom prüfen (Übungsblatt 7)", task: "Eine boolesche Funktion, die prüft, ob ein String vorwärts und rückwärts gleich lautet.", steps: [
      { t: "Kurz mit Slicing", b: "<pre><code class=\"language-python\">def ist_Palindrom(a):\n    return a[::-1] == a\n\nprint(ist_Palindrom('rentner'), ist_Palindrom('geo'))   # True False</code></pre>" },
      { t: "Mit Schleife", b: "<pre><code class=\"language-python\">def ist_Palindrom2(a):\n    for k in range(len(a) // 2):\n        if a[k] != a[len(a) - 1 - k]:\n            return False\n    return True\n\nprint(ist_Palindrom2('rentner'), ist_Palindrom2(''))   # True True</code></pre>" },
      { t: "Warum len(a) // 2?", b: "Es reicht, die erste Hälfte mit der gespiegelten zweiten zu vergleichen. Das mittlere Zeichen spielt keine Rolle." }
    ]}},
    { steps: { title: "Primzahlen bis n (Übungsblatt 7)", task: "Liste aller Primzahlen bis einschließlich n.", steps: [
      { t: "Hilfsfunktion", b: "<pre><code class=\"language-python\">def ist_prim(n):\n    if n &lt; 2:\n        return False\n    for t in range(2, int(n**0.5) + 1):\n        if n % t == 0:\n            return False\n    return True</code></pre>" },
      { t: "Warum bis zur Wurzel?", b: "Ist n = a · b, dann ist einer der Faktoren höchstens √n." },
      { t: "Sammeln", b: "<pre><code class=\"language-python\">def Primzahlen_bis(n):\n    L = []\n    for k in range(2, n + 1):\n        if ist_prim(k):\n            L.append(k)\n    return L\n\nprint(Primzahlen_bis(30))   # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]</code></pre>" }
    ]}},
    { h3: "List Comprehension" },
    { code: ">>> [x**2 for x in range(4)]\n[0, 1, 4, 9]\n>>> [x for x in range(1, 100) if x % 3 == 0 if x % 7 == 0]\n[21, 42, 63, 84]\n>>> [(x, y) for x in [1, 2] for y in [2, 4] if y == 2 * x]\n[(1, 2), (2, 4)]", lang: "python" },
    { p: "Lies es als: „Ausdruck <b>für</b> jedes x aus … <b>falls</b> Bedingung“. Das ersetzt das Muster leere Liste, Schleife, append. In der Klausur ist die lange Form genauso richtig." },
    { quiz: [
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "a = 'Never odd or even'\na = a.lower()\na = a.replace(' ', '')\nprint(a[::-1] == a)", options: ["True", "False", "TypeError", "neveroddoreven"], answer: 0, explain: "Ohne Leerzeichen und in Kleinbuchstaben ist es ein Palindrom." },
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "l = ['a', 'b', 'c', 'd', 'e', 'f']\nfor i in range(1, len(l), 2):\n    print(l[i], end=' ')", options: ["b d f", "b c d", "a c e", "b d"], answer: 0, explain: "Indizes 1, 3, 5." },
      { type: "mc", q: "Was wird ausgegeben?", code: "L = [3, 1, 2]\nM = L.sort()\nprint(M)", options: ["None", "[1, 2, 3]", "[3, 1, 2]", "TypeError"], answer: 0, explain: "sort ändert L selbst und gibt None zurück." },
      { type: "mc", q: "Was wird ausgegeben?", code: "L = [1, 2]\nL.append([3, 4])\nprint(len(L))", options: ["3", "4", "2", "TypeError"], answer: 0, explain: "append hängt die Liste als ein Element an: [1, 2, [3, 4]]." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "[2 * k for k in range(5) if k % 2 == 1]", options: ["[2, 6]", "[1, 3]", "[0, 4, 8]", "[2, 6, 10]"], answer: 0, explain: "k = 1 und 3, jeweils verdoppelt." },
      { type: "bug", q: "Die Funktion soll prüfen, ob <b>alle</b> Einträge positiv sind. Bei [1, -2] liefert sie True. Welche Zeile ist falsch platziert?", lines: ["def alle_positiv(L):", "    for e in L:", "        if e <= 0:", "            return False", "        return True"], answer: 4, explain: "return True steht in der Schleife und beendet sie nach dem ersten Eintrag. Es gehört auf die Höhe von for." },
      { type: "order", mono: true, q: "Baue das Muster „auswählen“ zusammen:", steps: ["def gerade(L):", "    N = []", "    for e in L:", "        if e % 2 == 0:", "            N.append(e)", "    return N"], explain: "Leere Liste, Schleife, Bedingung, append, return nach der Schleife." }
    ]}
  ]
});

C.push({
  id: "oop-02-minmax", title: "Klausur 2026, Aufgabe 2: Funktion MinMax",
  intro: "20 Punkte. Zwei Teile: prüfen, ob L eine nichtleere Zahlenliste ist, dann Minimum und Maximum bestimmen und als Paar zurückgeben. „Innerhalb der Funktion zu bestimmen“ heißt: selbst suchen, nicht einfach <code>min()</code> und <code>max()</code> aufrufen.",
  sources: ["Klausur 2026 (Seite 2), Aufgabe 2", "Folie 11"],
  blocks: [
    { h3: "Vom Aufgabentext zum Code" },
    { callout: "info", title: "Name genau übernehmen", body: "Auf dem Foto der Klausur sieht der Funktionsname nach <code>Min_Max</code> aus, hier heißt sie <code>MinMax</code>. In der Klausur gilt immer die Schreibweise auf dem Blatt." },
    { steps: { title: "Aufgabe zerlegen", task: "Die Aufgabe nennt nacheinander alle Schritte. Übersetze sie einzeln.", steps: [
      { t: "„mit einem Parameter L“", b: "<code>def MinMax(L):</code>" },
      { t: "„vom Typ list und ungleich der leeren Liste“", b: "<code>type(L) == list and L != []</code>" },
      { t: "„jeder Eintrag vom Typ int oder float“", b: "Schleife über alle Einträge. Beim ersten falschen Typ abbrechen." },
      { t: "„der kleinste und der größte Eintrag“", b: "Startwert <code>L[0]</code>, dann jeden Eintrag vergleichen." },
      { t: "„Paar (2-Tupel) zurückgeben“", b: "<code>return (Min, Max)</code>" }
    ]}},
    { h3: "Musterlösung" },
    { code: "def MinMax(L):\n    if type(L) == list and L != []:\n        for e in L:\n            if type(e) != int and type(e) != float:\n                return None          # ungültiger Eintrag\n        Min = L[0]\n        Max = L[0]\n        for e in L:\n            if e < Min:\n                Min = e\n            if e > Max:\n                Max = e\n        return (Min, Max)\n    return None                      # keine / leere Liste", lang: "python" },
    { table: { head: ["Aufruf", "Ergebnis"], rows: [
      ["<code>MinMax([3, -2.5, 7, 0])</code>", "<code>(-2.5, 7)</code>"],
      ["<code>MinMax([5])</code>", "<code>(5, 5)</code>"],
      ["<code>MinMax([])</code>", "<code>None</code>"],
      ["<code>MinMax((1, 2))</code>", "<code>None</code> (Tupel, keine Liste)"],
      ["<code>MinMax([1, 'a'])</code>", "<code>None</code>"]
    ]}},
    { callout: "merke", body: "Start mit <code>Min = Max = L[0]</code>, nicht mit 0! Bei <code>[3, 5]</code> würde Min = 0 sonst falsch bleiben." },
    { h3: "Variante mit Merker" },
    { code: "def MinMax2(L):\n    ok = type(L) == list and L != []\n    if ok:\n        for e in L:\n            if type(e) not in (int, float):\n                ok = False\n    if ok:\n        Min = Max = L[0]\n        for e in L:\n            if e < Min:\n                Min = e\n            elif e > Max:\n                Max = e\n        return (Min, Max)\n\nprint(MinMax2([3, -2.5, 7, 0]), MinMax2([]), MinMax2([1, 'a']))   # (-2.5, 7) None None", lang: "python" },
    { h3: "Ähnliche Aufgaben" },
    { steps: { title: "Position des größten Eintrags", task: "Gesucht ist der Index des (ersten) größten Eintrags einer nichtleeren Zahlenliste.", steps: [
      { t: "Änderung", b: "Du merkst dir den Index statt des Werts." },
      { t: "Code", b: "<pre><code class=\"language-python\">def MaxIndex(L):\n    m = 0\n    for i in range(1, len(L)):\n        if L[i] &gt; L[m]:\n            m = i\n    return m\n\nprint(MaxIndex([4, 9, 2, 9]))   # 1</code></pre>" }
    ]}},
    { steps: { title: "Mittelwert mit Prüfung", task: "Mittelwert einer nichtleeren Zahlenliste, sonst None.", steps: [
      { t: "Prüfung", b: "wie bei MinMax" },
      { t: "Code", b: "<pre><code class=\"language-python\">def Mittelwert(L):\n    if type(L) == list and L != []:\n        s = 0\n        for e in L:\n            if type(e) != int and type(e) != float:\n                return None\n            s = s + e\n        return s / len(L)\n\nprint(Mittelwert([2, 3, 7]), Mittelwert([]))   # 4.0 None</code></pre>" }
    ]}},
    { callout: "info", title: "type() vs. isinstance()", body: "<code>isinstance(True, int)</code> ist <code>True</code>, weil bool ein Untertyp von int ist. <code>type(e) == int</code> lässt True/False nicht durch. Beides ist in der Klausur vertretbar, aber <code>type()</code> passt genau zu „vom Typ int oder float“." },
    { callout: "info", title: "Kurze Typprüfung mit in", body: "<code>if type(e) not in (int, float):</code> ist gleichwertig und spart Schreibarbeit." },
    { callout: "trap", title: "L == [] zu spät prüfen", body: "Erst prüfen, dann <code>L[0]</code> lesen. Bei der leeren Liste gibt es sonst einen IndexError." },
    { callout: "trap", title: "return im falschen Block", body: "Ein <code>return (Min, Max)</code> innerhalb der Schleife beendet die Funktion schon nach dem ersten Element." },
    { callout: "trap", title: "and/or vertauscht", body: "Ungültig ist ein Eintrag, wenn er weder int <b>noch</b> float ist: <code>type(e) != int <b>and</b> type(e) != float</code>. Mit <code>or</code> wäre jeder Eintrag ungültig." },
    { quiz: [
      { type: "mc", q: "Was liefert die Musterlösung?", code: "MinMax([4, 9.5, -1, 9.5])", options: ["(-1, 9.5)", "(4, 9.5)", "None", "(-1, 4)"], answer: 0, explain: "Kleinster Eintrag −1, größter 9.5. Doppelte Werte stören nicht." },
      { type: "mc", q: "Was liefert die Musterlösung?", code: "MinMax((1, 2, 3))", options: ["(1, 3)", "None", "TypeError", "(3, 1)"], answer: 1, explain: "Ein Tupel ist keine Liste → type(L) == list ist False → None." },
      { type: "bug", q: "Finde den Bug:", lines: ["def MinMax(L):", "    if type(L) == list and L != []:", "        Min = 0", "        Max = 0", "        for e in L:", "            if e < Min: Min = e", "            if e > Max: Max = e", "        return (Min, Max)"], answer: 2, explain: "Mit Min = 0 liefert MinMax([3, 5]) als Minimum 0 statt 3. Richtig: Min = L[0] (genauso Max = L[0], Zeile 4 ist der gleiche Fehler)." },
      { type: "bug", q: "Diese Typprüfung lehnt JEDE Liste ab. Welche Zeile ist schuld?", lines: ["for e in L:", "    if type(e) != int or type(e) != float:", "        return None"], answer: 1, explain: "Mit or ist die Bedingung immer wahr (ein int ist nie gleichzeitig float). Richtig ist and." },
      { type: "order", mono: true, q: "Baue die Min/Max-Schleife zusammen (Einrückung zählt!):", steps: ["Min = L[0]", "Max = L[0]", "for e in L:", "    if e < Min:", "        Min = e", "    if e > Max:", "        Max = e", "return (Min, Max)"], explain: "Startwerte aus L[0], dann eine Schleife mit zwei if-Abfragen, return erst nach der Schleife." },
      { type: "mc", q: "Was liefert die Musterlösung?", code: "MinMax([7, 7])", options: ["(7, 7)", "(7,)", "7", "None"], answer: 0, explain: "Zurück kommt immer ein Paar." },
      { type: "mc", q: "Was liefert die Musterlösung?", code: "MinMax([2, True])", options: ["None", "(True, 2)", "(1, 2)", "TypeError"], answer: 0, explain: "type(True) ist bool, also ist der Eintrag ungültig." }
    ]}
  ]
});

C.push({
  id: "oop-03-alle-verschieden", title: "Klausur 2026, Aufgabe 3: alle_verschieden",
  intro: "15 Punkte. Eine boolesche Funktion prüft, ob in einer Liste oder einem Tupel kein Eintrag doppelt vorkommt. Leere Liste und ein einziger Eintrag ergeben True.",
  sources: ["Klausur 2026 (Seite 2), Aufgabe 3", "Übungsblatt 8"],
  blocks: [
    { h3: "Idee: jedes Paar einmal vergleichen" },
    { figure: "<svg viewBox=\"0 0 400 170\" role=\"img\" aria-label=\"Paare der Indizes 0 bis 3: verglichen wird nur, wo j größer als i ist\" style=\"width:100%;max-width:400px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"120\" y=\"32\" width=\"60\" height=\"30\" /><text x=\"150\" y=\"52\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"180\" y=\"32\" width=\"60\" height=\"30\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"210\" y=\"52\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">0,1</text><rect x=\"240\" y=\"32\" width=\"60\" height=\"30\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"270\" y=\"52\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">0,2</text><rect x=\"300\" y=\"32\" width=\"60\" height=\"30\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"330\" y=\"52\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">0,3</text><rect x=\"120\" y=\"62\" width=\"60\" height=\"30\" /><text x=\"150\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"180\" y=\"62\" width=\"60\" height=\"30\" /><text x=\"210\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"240\" y=\"62\" width=\"60\" height=\"30\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"270\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">1,2</text><rect x=\"300\" y=\"62\" width=\"60\" height=\"30\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"330\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">1,3</text><rect x=\"120\" y=\"92\" width=\"60\" height=\"30\" /><text x=\"150\" y=\"112\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"180\" y=\"92\" width=\"60\" height=\"30\" /><text x=\"210\" y=\"112\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"240\" y=\"92\" width=\"60\" height=\"30\" /><text x=\"270\" y=\"112\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"300\" y=\"92\" width=\"60\" height=\"30\" fill=\"currentColor\" fill-opacity=\".16\"/><text x=\"330\" y=\"112\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">2,3</text><rect x=\"120\" y=\"122\" width=\"60\" height=\"30\" /><text x=\"150\" y=\"142\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"180\" y=\"122\" width=\"60\" height=\"30\" /><text x=\"210\" y=\"142\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"240\" y=\"122\" width=\"60\" height=\"30\" /><text x=\"270\" y=\"142\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><rect x=\"300\" y=\"122\" width=\"60\" height=\"30\" /><text x=\"330\" y=\"142\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">–</text><text x=\"150\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">j = 0</text><text x=\"108\" y=\"52\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">i = 0</text><text x=\"210\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">j = 1</text><text x=\"108\" y=\"82\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">i = 1</text><text x=\"270\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">j = 2</text><text x=\"108\" y=\"112\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">i = 2</text><text x=\"330\" y=\"24\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">j = 3</text><text x=\"108\" y=\"142\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">i = 3</text></svg>", caption: "Bei vier Einträgen sind es 6 Vergleiche. Die Diagonale (Element mit sich selbst) bleibt außen vor." },
    { h3: "Musterlösung" },
    { code: "def alle_verschieden(LoT):\n    if type(LoT) == list or type(LoT) == tuple:\n        for i in range(len(LoT)):\n            for j in range(i + 1, len(LoT)):\n                if LoT[i] == LoT[j]:\n                    return False\n        return True", lang: "python" },
    { p: "Leer oder ein Element: Die innere Schleife läuft nie, also wird direkt <code>True</code> zurückgegeben, genau wie gefordert." },
    { table: { head: ["Aufruf", "Ergebnis"], rows: [
      ["<code>alle_verschieden([1, 2, 3])</code>", "<code>True</code>"],
      ["<code>alle_verschieden((1, 2, 1))</code>", "<code>False</code>"],
      ["<code>alle_verschieden([])</code>", "<code>True</code>"],
      ["<code>alle_verschieden([[1], [2], [1]])</code>", "<code>False</code>"]
    ]}},
    { h3: "Kurzvariante mit set" },
    { code: "return len(set(LoT)) == len(LoT)", lang: "python" },
    { callout: "merke", body: "Die set-Variante <b>stürzt ab</b>, wenn LoT Listen enthält: <code>set([[1], [2]])</code> → <code>TypeError: unhashable type: 'list'</code>. Die Doppelschleife funktioniert immer." },
    { h3: "Ähnliche Aufgaben" },
    { steps: { title: "Haben zwei Listen ein gemeinsames Element?", task: "Boolesche Funktion mit zwei Listen.", steps: [
      { t: "Muster", b: "„mindestens eins“: bei Treffer return True, nach den Schleifen return False" },
      { t: "Code", b: "<pre><code class=\"language-python\">def gemeinsam(A, B):\n    for a in A:\n        for b in B:\n            if a == b:\n                return True\n    return False\n\nprint(gemeinsam([1, 2], [5, 2]), gemeinsam([1], []))   # True False</code></pre>" }
    ]}},
    { steps: { title: "Ist die Liste aufsteigend sortiert?", task: "Boolesche Funktion, nur Nachbarn vergleichen.", steps: [
      { t: "Muster", b: "„alle“: beim ersten Gegenbeispiel return False" },
      { t: "Code", b: "<pre><code class=\"language-python\">def ist_sortiert(L):\n    for i in range(len(L) - 1):\n        if L[i] &gt; L[i + 1]:\n            return False\n    return True\n\nprint(ist_sortiert([1, 3, 3, 8]), ist_sortiert([2, 1]), ist_sortiert([]))   # True False True</code></pre>" },
      { t: "Grenze", b: "Letzter Vergleich ist Index n − 2 mit n − 1, daher <code>range(len(L) - 1)</code>. Sonst kommt ein IndexError." }
    ]}},
    { callout: "info", title: "Warum j bei i + 1 startet", body: "So wird jedes Paar nur einmal verglichen, und ein Element nie mit sich selbst. Mit <code>range(len(LoT))</code> für j wäre <code>LoT[i] == LoT[i]</code> immer True → falsches False." },
    { callout: "trap", title: "return True in der Schleife", body: "<code>return True</code> gehört <b>hinter</b> beide Schleifen. Sonst ist die Funktion nach dem ersten ungleichen Paar fertig." },
    { callout: "trap", title: "Typprüfung vergessen", body: "Die Aufgabe sagt „zuerst prüft, ob LoT eine Liste oder ein Tupel ist“. Ohne diese Zeile fehlen Punkte, auch wenn der Rest stimmt." },
    { quiz: [
      { type: "mc", q: "Was liefert die Musterlösung?", code: "alle_verschieden(('a',))", options: ["True", "False", "None", "IndexError"], answer: 0, explain: "Ein einziger Eintrag → keine Vergleiche → True." },
      { type: "mc", q: "Was liefert die Musterlösung?", code: "alle_verschieden('Anna')", options: ["True", "False", "None", "TypeError"], answer: 2, explain: "Ein String ist weder list noch tuple → die if-Bedingung ist False → die Funktion endet ohne return → None." },
      { type: "mc", q: "Was passiert bei der set-Variante?", code: "len(set([[1], [2]])) == 2", options: ["True", "False", "TypeError: unhashable type: 'list'", "None"], answer: 2, explain: "Listen sind veränderbar und damit nicht hashbar, also nicht in Sets erlaubt." },
      { type: "bug", q: "Diese Version gibt für [1, 2, 3] fälschlich False zurück. Warum?", lines: ["def alle_verschieden(LoT):", "    if type(LoT) == list or type(LoT) == tuple:", "        for i in range(len(LoT)):", "            for j in range(len(LoT)):", "                if LoT[i] == LoT[j]:", "                    return False", "        return True"], answer: 3, explain: "j startet bei 0 → bei i == j wird ein Element mit sich selbst verglichen. Richtig: range(i + 1, len(LoT))." },
      { type: "order", mono: true, q: "Setze die Funktion zusammen:", steps: ["def alle_verschieden(LoT):", "    if type(LoT) == list or type(LoT) == tuple:", "        for i in range(len(LoT)):", "            for j in range(i + 1, len(LoT)):", "                if LoT[i] == LoT[j]:", "                    return False", "        return True"], explain: "Typprüfung → Doppelschleife → return False beim ersten Duplikat → return True nach den Schleifen." },
      { type: "gap", q: "Wie viele Vergleiche macht die Doppelschleife bei 6 verschiedenen Einträgen?", answer: 15, unit: "", explain: "5 + 4 + 3 + 2 + 1 = 15", tol: 0 },
      { type: "mc", q: "Was liefert die Musterlösung?", code: "alle_verschieden([1, 1.0])", options: ["False", "True", "None", "TypeError"], answer: 0, explain: "1 == 1.0 ist True, die Einträge gelten als gleich." }
    ]}
  ]
});

C.push({
  id: "oop-g5-dict", title: "Tupel, Dictionaries und Sets",
  intro: "Drei weitere Sammlungen. Dictionaries sind der klausurrelevanteste Teil: 2024 waren zwei Aufgaben dazu dabei.",
  sources: ["Folie 16", "Skript, Kap. 8", "Übungsblätter 8 und 9"],
  blocks: [
    { h3: "Welche Sammlung wofür?" },
    { table: { head: ["", "Liste", "Tupel", "Dictionary", "Set"], rows: [
      ["Schreibweise", "<code>[1, 2]</code>", "<code>(1, 2)</code>", "<code>{'A': 1}</code>", "<code>{1, 2}</code>"],
      ["leer", "<code>[]</code>", "<code>()</code>", "<code>{}</code>", "<code>set()</code>"],
      ["ein Element", "<code>[1]</code>", "<code>(1,)</code>", "<code>{'A': 1}</code>", "<code>{1}</code>"],
      ["Zugriff", "Index", "Index", "Schlüssel", "nur <code>in</code>"],
      ["veränderbar", "ja", "nein", "ja", "ja"],
      ["Duplikate", "ja", "ja", "Schlüssel nein", "nein"]
    ]}},
    { h3: "Tupel packen und entpacken" },
    { code: ">>> t = 3, 4\n>>> t\n(3, 4)\n>>> x, y = t\n>>> x, y = y, x\n>>> x, y\n(4, 3)\n>>> a, b = (1, 2, 3)\nValueError: too many values to unpack (expected 2)\n>>> list(zip([1, 2, 3], ['a', 'b', 'c']))\n[(1, 'a'), (2, 'b'), (3, 'c')]", lang: "python" },
    { h3: "Dictionary: Schlüssel und Wert" },
    { code: ">>> D = {'A': (1, 2), 'B': (6, 4)}\n>>> D['C'] = (3, 5)\n>>> D['B']\n(6, 4)\n>>> 'A' in D, (1, 2) in D\n(True, False)\n>>> len(D)\n3\n>>> D['X']\nKeyError: 'X'\n>>> D.get('X', 'unbekannt')\n'unbekannt'\n>>> del D['A']\n>>> D\n{'B': (6, 4), 'C': (3, 5)}", lang: "python" },
    { list: ["<code>D[k] = w</code> legt neu an oder überschreibt.", "<code>in</code> sucht nur in den <b>Schlüsseln</b>.", "Lesen eines fehlenden Schlüssels: KeyError. Mit <code>get</code> kommt ein Ersatzwert."] },
    { h3: "Dictionary durchlaufen" },
    { code: "Punkte = {'A': 3, 'B': 7}\nfor name in Punkte:                 # läuft über die Schlüssel\n    print(name, Punkte[name], end='; ')      # A 3; B 7;\nfor name, wert in Punkte.items():   # Schlüssel und Wert\n    print(name, wert, end='; ')     # A 3; B 7;", lang: "python" },
    { callout: "trap", title: "keys() ist keine Liste", body: "<code>D.keys()[0]</code> ergibt einen TypeError. Für eine Liste schreibst du <code>list(D.keys())</code> oder kurz <code>list(D)</code>, sortiert <code>sorted(D)</code>. Ältere Beispiele auf den Folien stammen noch aus Python 2." },
    { h3: "Zählen mit einem Dictionary" },
    { code: "def haeufigkeit(L):\n    D = {}\n    for e in L:\n        if e not in D:\n            D[e] = 1\n        else:\n            D[e] = D[e] + 1\n    return D\n\nprint(haeufigkeit(['Eck', 'Kante', 'Eck']))   # {'Eck': 2, 'Kante': 1}", lang: "python" },
    { p: "Das ist das gleiche Muster wie <code>Zeichenpositionen</code> aus der Klausur 2024, nur mit einer Zahl statt einer Liste als Wert." },
    { steps: { title: "Dreiecksfläche aus Koordinaten (Übungsblatt 8)", task: "Punkte A(1, 2), B(6, 4), C(3, 5) in einem Dictionary. Gesucht ist der orientierte Flächeninhalt.", steps: [
      { t: "Formel", b: R`$F = \tfrac12\left(x_A(y_B-y_C)+x_B(y_C-y_A)+x_C(y_A-y_B)\right)$` },
      { t: "Code", b: "<pre><code class=\"language-python\">P = {'A': (1, 2), 'B': (6, 4), 'C': (3, 5)}\nxa, ya = P['A']\nxb, yb = P['B']\nxc, yc = P['C']\nF = 0.5 * (xa * (yb - yc) + xb * (yc - ya) + xc * (ya - yb))\nprint(F)   # 5.5</code></pre>" },
      { t: "Von Hand", b: R`$\tfrac12(1\cdot(-1)+6\cdot3+3\cdot(-2)) = \tfrac12\cdot 11 = 5{,}5$. Positiv, also laufen A, B, C gegen den Uhrzeigersinn.` }
    ]}},
    { h3: "Sets: Mengen" },
    { code: ">>> A = {1, 2, 3, 3}\n>>> len(A)\n3\n>>> B = {3, 4}\n>>> A.union(B) == {1, 2, 3, 4}\nTrue\n>>> A.intersection(B)\n{3}\n>>> A.difference(B) == {1, 2}\nTrue\n>>> A.add(9); A.remove(1)\n>>> A == {2, 3, 9}\nTrue", lang: "python" },
    { p: "Ein Set hat keine Reihenfolge und keinen Index. Als Operatoren gehen auch <code>A | B</code>, <code>A &amp; B</code> und <code>A - B</code>." },
    { h3: "Listen von Tupeln sortieren" },
    { code: "L = [('B', 7), ('A', 9), ('C', 4)]\ndef zweiter(t):\n    return t[1]\nprint(sorted(L))                 # [('A', 9), ('B', 7), ('C', 4)]\nprint(sorted(L, key=zweiter))    # [('C', 4), ('B', 7), ('A', 9)]", lang: "python" },
    { quiz: [
      { type: "mc", q: "Was wird ausgegeben?", code: "D = {'a': 1}\nD['a'] = 5\nD['b'] = 2\nprint(D)", options: ["{'a': 5, 'b': 2}", "{'a': 1, 'a': 5, 'b': 2}", "{'a': 1, 'b': 2}", "KeyError"], answer: 0, explain: "Ein Schlüssel kommt nur einmal vor, der Wert wird überschrieben." },
      { type: "mc", q: "Was ist der Typ?", code: "type({})", options: ["&lt;class 'dict'&gt;", "&lt;class 'set'&gt;", "&lt;class 'list'&gt;", "SyntaxError"], answer: 0, explain: "{} ist ein leeres Dictionary, die leere Menge heißt set()." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "2 in {'x': 2, 'y': 3}", options: ["False", "True", "'x'", "KeyError"], answer: 0, explain: "in prüft die Schlüssel, nicht die Werte." },
      { type: "mc", q: "Was gibt die Shell aus?", code: "len(set('Mississippi'))", options: ["4", "11", "3", "TypeError"], answer: 0, explain: "Verschiedene Zeichen: M, i, s, p." },
      { type: "bug", q: "Welche Zeile wirft einen Fehler?", lines: ["D = {}", "D[(1, 2)] = 'Festpunkt'", "D['PP'] = [1, 2]", "D[[1, 2]] = 'Grenzpunkt'", "print(len(D))"], answer: 3, explain: "Listen sind veränderbar und deshalb als Schlüssel verboten: TypeError, unhashable type." },
      { type: "mc", q: "Was wird ausgegeben?", code: "a, b = 1, 2\na, b = b, a + b\nprint(a, b)", options: ["2 3", "2 4", "1 2", "2 2"], answer: 0, explain: "Erst wird die rechte Seite komplett ausgewertet: (2, 3)." }
    ]}
  ]
});

C.push({
  id: "oop-07-dictionary", title: "Klausur 2024, Aufgaben 2 und 4: Lückencode und Schlüssel",
  intro: "Beim Lückencode fehlen Klammern, Doppelpunkte und kurze Ausdrücke. Dazu fünf Wahr/Falsch-Aussagen, welche Typen als Schlüssel erlaubt sind.",
  sources: ["Klausur Sommersemester 2024, Aufgaben 2 und 4", "Folie 16"],
  blocks: [
    { h3: "So füllst du Lücken" },
    { list: ["Nach <code>def</code>, <code>if</code>, <code>else</code>, <code>for</code> und <code>while</code> fehlt fast immer der Doppelpunkt.", "Klammern nach Typ wählen: <code>{}</code> für ein leeres Dictionary, <code>[ ]</code> für Index, Schlüssel und Listen, <code>( )</code> für Aufrufe.", "Kontrolliere am Ende, ob jede geöffnete Klammer geschlossen ist.", "Spiele den Code mit dem Beispiel aus der Aufgabe durch."] },
    { h3: "Lückencode vervollständigt" },
    { code: "def Zeichenpositionen(z):\n    D = {}                    # leeres Dictionary\n    for k in range(len(z)):\n        if z[k] not in D:\n            D[z[k]] = [k]     # neue Liste mit erster Position\n        else:\n            D[z[k]].append(k) # weitere Position anhängen\n    return D\n\nZeichenpositionen(\"Anna\")   # {'A': [0], 'n': [1, 2], 'a': [3]}", lang: "python" },
    { callout: "merke", body: "<code>D[z[k]] = [k]</code> mit <b>eckigen Klammern</b>: Der Wert muss eine Liste sein, sonst klappt das spätere <code>.append(k)</code> nicht (AttributeError bei int)." },
    { h3: "Erlaubte Schlüssel (Aufgabe 4)" },
    { table: { head: ["Typ", "als Schlüssel?", "Warum"], rows: [
      ["int", "✓ wahr", "unveränderbar"],
      ["float", "✓ wahr", "unveränderbar"],
      ["str", "✓ wahr", "unveränderbar"],
      ["list", "✗ <b>falsch</b>", "veränderbar → TypeError: unhashable type"],
      ["tuple", "✓ wahr", "unveränderbar (wenn es nur hashbare Elemente enthält)"]
    ]}},
    { h3: "Durchspielen mit „Anna“" },
    { table: { head: ["k", "z[k]", "schon in D?", "D danach"], rows: [
      ["0", "A", "nein", "<code>{'A': [0]}</code>"],
      ["1", "n", "nein", "<code>{'A': [0], 'n': [1]}</code>"],
      ["2", "n", "ja", "<code>{'A': [0], 'n': [1, 2]}</code>"],
      ["3", "a", "nein", "<code>{'A': [0], 'n': [1, 2], 'a': [3]}</code>"]
    ]}},
    { callout: "info", title: "Tupel mit einer Liste darin", body: "<code>{(1, [2]): 3}</code> ergibt trotzdem einen TypeError. Ein Tupel ist nur dann als Schlüssel erlaubt, wenn auch alle seine Einträge unveränderbar sind." },
    { h3: "Verwandte Aufgabe: Wörter nach Länge ordnen" },
    { code: "def nach_Laenge(L):\n    D = {}\n    for w in L:\n        n = len(w)\n        if n not in D:\n            D[n] = [w]\n        else:\n            D[n].append(w)\n    return D\n\nprint(nach_Laenge(['Lot', 'Mire', 'Nadir', 'Gon']))   # {3: ['Lot', 'Gon'], 4: ['Mire'], 5: ['Nadir']}", lang: "python" },
    { callout: "info", title: "Leeres Dictionary vs. leeres Set", body: "<code>{}</code> ist ein leeres <b>Dictionary</b>. Ein leeres Set schreibt man <code>set()</code>." },
    { callout: "trap", title: "D[z[k]] = k", body: "Dann ist der Wert ein int, und beim zweiten Auftreten des Zeichens kommt <code>AttributeError: 'int' object has no attribute 'append'</code>." },
    { quiz: [
      { type: "mc", q: "Was liefert der Aufruf?", code: "Zeichenpositionen('Otto')", options: ["{'O': [0], 't': [1, 2], 'o': [3]}", "{'o': [0, 3], 't': [1, 2]}", "{'O': 0, 't': 2, 'o': 3}", "['O', 't', 't', 'o']"], answer: 0, explain: "Groß- und Kleinbuchstaben sind verschiedene Schlüssel." },
      { type: "mc", q: "„Als Schlüssel für Dictionaries können Listen vom Typ list verwendet werden.“", options: ["wahr", "falsch"], answer: 1, explain: "Listen sind veränderbar und nicht hashbar → TypeError." },
      { type: "mc", q: "„Als Schlüssel für Dictionaries können Tupel verwendet werden.“", options: ["wahr", "falsch"], answer: 0, explain: "Tupel sind unveränderbar, z. B. D[(4400, 5500)] = 'Festpunkt'." },
      { type: "bug", q: "Welche Zeile führt beim Wort 'Anna' zum Fehler?", lines: ["def Zeichenpositionen(z):", "    D = {}", "    for k in range(len(z)):", "        if z[k] not in D:", "            D[z[k]] = k", "        else:", "            D[z[k]].append(k)", "    return D"], answer: 4, explain: "Der Wert muss eine Liste sein: D[z[k]] = [k]. Sonst scheitert append beim zweiten 'n'." },
      { type: "mc", q: "Welche Zeile gehört in die Lücke, um ein <b>leeres Dictionary</b> anzulegen?", options: ["<code>D = {}</code>", "<code>D = []</code>", "<code>D = ()</code>", "<code>D = set()</code>"], answer: 0, explain: "Geschweifte Klammern ohne Inhalt sind ein Dictionary." },
      { type: "mc", q: "„Als Schlüssel für Dictionaries können Zahlen vom Typ float verwendet werden.“", options: ["wahr", "falsch"], answer: 0, explain: "float ist unveränderbar. Wegen der Rundung ist es trotzdem selten sinnvoll." },
      { type: "mc", q: "„Als Schlüssel für Dictionaries können Sets verwendet werden.“", options: ["wahr", "falsch"], answer: 1, explain: "Sets sind veränderbar, also nicht hashbar." }
    ]}
  ]
});

C.push({
  id: "oop-g6-rekursion", title: "Rekursion verstehen",
  intro: "Eine rekursive Funktion ruft sich mit einem einfacheren Fall selbst auf. Mit Fakultät, ggT und Fibonacci übst du das Muster, das in Aufgabe 4 der Klausur 2026 verlangt war.",
  sources: ["Übungsblatt 6 mit Lösungen", "Skript, Kap. 4.5"],
  blocks: [
    { h3: "Der Bauplan" },
    { recipe: { title: "Von der Formel zur Funktion", steps: ["<b>Kopf:</b> <code>def f(n):</code>", "<b>Anfangswerte</b> zuerst: für jeden gegebenen Wert ein <code>if</code> mit <code>return</code>.", "<b>Fallunterscheidung</b> übernehmen (gerade und ungerade, n > 1 …).", "<b>Rekursionsformel</b> abschreiben, aus dem Index wird das Argument: aus F mit Index n − 1 wird <code>F(n - 1)</code>.", "<b>Prüfen:</b> Wird das Argument bei jedem Aufruf kleiner und trifft es sicher einen Anfangswert?"] } },
    { h3: "Fakultät" },
    { code: "def Fakultaet(n):\n    if n == 0:\n        return 1\n    return n * Fakultaet(n - 1)\n\nprint(Fakultaet(5))   # 120", lang: "python" },
    { figure: "<svg viewBox=\"0 0 460 190\" role=\"img\" aria-label=\"Aufrufkette der Fakultät von 3: hinunter bis 0, dann werden die Werte 1, 1, 2, 6 zurückgegeben\" style=\"width:100%;max-width:460px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"30\" y=\"14\" width=\"80\" height=\"30\"/><text x=\"70\" y=\"34\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >F(3)</text><text x=\"300\" y=\"34\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">gibt zurück: 3 · 2 = 6</text><path d=\"M70 44L88 56M78 54l11 3-4-10\"/><rect x=\"60\" y=\"58\" width=\"80\" height=\"30\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >F(2)</text><text x=\"300\" y=\"78\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">gibt zurück: 2 · 1 = 2</text><path d=\"M100 88L118 100M108 98l11 3-4-10\"/><rect x=\"90\" y=\"102\" width=\"80\" height=\"30\"/><text x=\"130\" y=\"122\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >F(1)</text><text x=\"300\" y=\"122\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">gibt zurück: 1 · 1 = 1</text><path d=\"M130 132L148 144M138 142l11 3-4-10\"/><rect x=\"120\" y=\"146\" width=\"80\" height=\"30\"/><text x=\"160\" y=\"166\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >F(0)</text><text x=\"300\" y=\"166\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">gibt zurück: 1 (Abbruch)</text><path d=\"M280 170V30M274 40l6-11 6 11\"/></svg>", caption: "Erst laufen die Aufrufe bis zum Abbruch, dann werden die Ergebnisse von unten nach oben eingesetzt." },
    { h3: "Größter gemeinsamer Teiler" },
    { code: "def ggT(a, b):\n    if b == 0:\n        return a\n    return ggT(b, a % b)\n\nprint(ggT(84, 36))   # 12", lang: "python" },
    { steps: { title: "ggT(84, 36) von Hand", task: "Schreibe die Aufrufe untereinander.", steps: [
      { t: "Aufruf 1", b: "84 % 36 = 12, weiter mit ggT(36, 12)" },
      { t: "Aufruf 2", b: "36 % 12 = 0, weiter mit ggT(12, 0)" },
      { t: "Abbruch", b: "b == 0, Rückgabe <b>12</b>" }
    ]}},
    { h3: "Fibonacci" },
    { code: "def Fib(n):\n    if n <= 1:\n        return n\n    return Fib(n - 1) + Fib(n - 2)\n\nprint([Fib(n) for n in range(10)])   # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]", lang: "python" },
    { h3: "Rekursion und Schleife im Vergleich" },
    { code: "def Fakultaet_for(n):\n    fak = 1\n    for k in range(1, n + 1):\n        fak = fak * k\n    return fak\n\ndef ggT_while(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\ndef Fib_for(n):\n    a, b = 0, 1\n    for k in range(n):\n        a, b = b, a + b\n    return a\n\nprint(Fakultaet_for(5), ggT_while(84, 36), Fib_for(9))   # 120 12 34", lang: "python" },
    { table: { head: ["", "Rekursion", "Schleife"], rows: [
      ["Code", "nah an der Formel", "mehr Hilfsvariablen"],
      ["Tempo", "Fibonacci rekursiv sehr langsam, weil dieselben Werte mehrfach berechnet werden", "schnell"],
      ["Grenze", "Python bricht bei rund 1000 verschachtelten Aufrufen mit RecursionError ab", "keine"]
    ]}},
    { callout: "trap", title: "Aufruf ohne return", body: "<code>Fakultaet(n - 1)</code> allein wirft das Ergebnis weg. Vor den rekursiven Aufruf gehört <code>return</code>, sonst ist das Ergebnis None." },
    { callout: "trap", title: "Gleichzeitig zuweisen", body: "<code>a, b = b, a + b</code> ist nicht dasselbe wie <code>a = b</code> und dann <code>b = a + b</code>. In der zweiten Fassung ist a schon überschrieben." },
    { quiz: [
      { type: "mc", q: "Was liefert der Aufruf?", code: "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nf(4)", options: ["10", "4", "24", "RecursionError"], answer: 0, explain: "4 + 3 + 2 + 1 + 0 = 10." },
      { type: "mc", q: "Was liefert der Aufruf?", code: "def g(n):\n    if n < 10:\n        return n\n    return n % 10 + g(n // 10)\n\ng(472)", options: ["13", "472", "2", "274"], answer: 0, explain: "2 + 7 + 4 = 13: eine rekursive Quersumme." },
      { type: "bug", q: "Diese Fakultät endet nie. Welche Zeile ist schuld?", lines: ["def fak(n):", "    if n == 0:", "        return 1", "    return n * fak(n)"], answer: 3, explain: "Das Argument wird nicht kleiner. Richtig: <code>fak(n - 1)</code>." },
      { type: "gap", q: "Welchen Wert hat <code>ggT(90, 24)</code>?", answer: 6, unit: "", explain: "90 % 24 = 18, 24 % 18 = 6, 18 % 6 = 0, Ergebnis 6", tol: 0 },
      { type: "order", mono: true, q: "Baue den rekursiven ggT zusammen:", steps: ["def ggT(a, b):", "    if b == 0:", "        return a", "    return ggT(b, a % b)"], explain: "Erst der Abbruch, dann der Aufruf mit dem Rest." }
    ]}
  ]
});

C.push({
  id: "oop-04-rekursion", title: "Klausur 2026, Aufgabe 4: Sternsche Folge",
  intro: "16 Punkte. Die Aufgabe gibt zwei Anfangswerte und zwei Formeln vor, je eine für gerade und ungerade Indizes. Du übersetzt sie Zeile für Zeile.",
  sources: ["Klausur 2026 (Seite 2), Aufgabe 4", "Übungsblatt 6"],
  blocks: [
    { p: "$S_0 = 0$, $S_1 = 1$, $S_{2m} = S_m$, $S_{2m+1} = S_m + S_{m+1}$" },
    { h3: "Musterlösung" },
    { code: "def S(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    if n % 2 == 0:          # n = 2m  ->  m = n // 2\n        return S(n // 2)\n    else:                   # n = 2m+1 -> m = n // 2\n        m = n // 2\n        return S(m) + S(m + 1)", lang: "python" },
    { table: { head: ["n", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
      ["Sₙ", "0", "1", "1", "2", "1", "3", "2", "3", "1", "4", "3"]
    ]}},
    { h3: "Beispiel von Hand: S(5)" },
    { p: "5 ist ungerade → m = 2 → S(2) + S(3). S(2) = S(1) = 1. S(3): m = 1 → S(1) + S(2) = 1 + 1 = 2. Also S(5) = 1 + 2 = <b>3</b>." },
    { h3: "Übertragen auf andere Folgen" },
    { steps: { title: "Folge mit zwei Vorgängern", task: R`$a_0 = 2$, $a_1 = 5$, $a_n = 3a_{n-1}-a_{n-2}$ für $n\ge2$. Schreibe eine rekursive Funktion.`, steps: [
      { t: "Anfangswerte", b: "zwei <code>if</code> mit return" },
      { t: "Formel", b: "<pre><code class=\"language-python\">def a(n):\n    if n == 0:\n        return 2\n    if n == 1:\n        return 5\n    return 3 * a(n - 1) - a(n - 2)\n\nprint([a(n) for n in range(6)])   # [2, 5, 13, 34, 89, 233]</code></pre>" },
      { t: "Probe", b: "a(2) = 3 · 5 − 2 = 13 ✓" }
    ]}},
    { steps: { title: "Schnelles Potenzieren", task: R`$x^0 = 1$, $x^{2m} = (x^m)^2$, $x^{2m+1} = x\cdot(x^m)^2$`, steps: [
      { t: "Gleicher Aufbau wie bei der Sternschen Folge", b: "<code>m = n // 2</code> gilt in beiden Fällen." },
      { t: "Code", b: "<pre><code class=\"language-python\">def potenz(x, n):\n    if n == 0:\n        return 1\n    h = potenz(x, n // 2)\n    if n % 2 == 0:\n        return h * h\n    return x * h * h\n\nprint(potenz(3, 5), potenz(2, 10))   # 243 1024</code></pre>" }
    ]}},
    { callout: "info", title: "// statt /", body: "<code>n // 2</code> liefert eine Ganzzahl. Im ungeraden Fall wäre <code>m = n / 2</code> z. B. 2.5, und S(2.5) kommt nie bei 0 oder 1 an → <b>RecursionError</b>. Im geraden Zweig ginge / zufällig gut (6 / 2 = 3.0), sauber ist trotzdem überall //." },
    { callout: "trap", title: "Abbruchbedingungen fehlen", body: "Ohne <code>if n == 0</code> / <code>if n == 1</code> ruft sich die Funktion endlos auf. Bei S(1) wäre m = 0 und m + 1 = 1 → S(1) ruft S(1) auf." },
    { callout: "trap", title: "Schleife statt Rekursion", body: "Gefordert ist eine <b>rekursive</b> Funktion. Eine Lösung mit Liste und for-Schleife wäre korrekt, bekommt aber nicht die vollen Punkte." },
    { quiz: [
      { type: "mc", q: "Welchen Wert hat S(6)?", options: ["1", "2", "3", "6"], answer: 1, explain: "6 gerade → S(3) = S(1) + S(2) = 1 + 1 = 2." },
      { type: "mc", q: "Welchen Wert hat S(11)?", options: ["3", "4", "5", "6"], answer: 2, explain: "11 = 2·5 + 1 → S(5) + S(6) = 3 + 2 = 5." },
      { type: "mc", q: "Welchen Wert hat S(16)?", options: ["1", "2", "4", "8"], answer: 0, explain: "16 → 8 → 4 → 2 → 1, alles gerade → S(16) = S(1) = 1." },
      { type: "bug", q: "Diese Version endet bei S(5) in einem RecursionError. Welche Zeile ist schuld?", lines: ["def S(n):", "    if n == 0: return 0", "    if n == 1: return 1", "    if n % 2 == 0:", "        return S(n // 2)", "    m = n / 2", "    return S(m) + S(m + 1)"], answer: 5, explain: "5 / 2 = 2.5 → S(2.5) + S(3.5) → die Werte werden nie genau 0 oder 1 → Endlos-Rekursion. Richtig: m = n // 2." },
      { type: "bug", q: "Diese Version liefert S(5) = 2 statt 3. Welche Zeile ist falsch?", lines: ["def S(n):", "    if n == 0: return 0", "    if n == 1: return 1", "    if n % 2 == 0:", "        return S(n // 2)", "    m = n // 2", "    return S(m) + S(m)"], answer: 6, explain: "S₂ₘ₊₁ = Sₘ + Sₘ₊₁, also S(m) + S(m + 1). Mit S(m) + S(m) kommt bei S(5) = S(2) + S(2) = 2 heraus." },
      { type: "order", mono: true, q: "Setze die rekursive Funktion zusammen:", steps: ["def S(n):", "    if n == 0:", "        return 0", "    if n == 1:", "        return 1", "    if n % 2 == 0:", "        return S(n // 2)", "    m = n // 2", "    return S(m) + S(m + 1)"], explain: "Erst Abbruch (0, 1), dann gerade, dann ungerade." },
      { type: "gap", q: "Welchen Wert hat S(13)?", answer: 5, unit: "", explain: "S(6) + S(7) = 2 + 3 = 5", tol: 0 }
    ]}
  ]
});

C.push({
  id: "oop-05-zweierpotenz", title: "Klausur 2026, Aufgabe 5: Zerlegung in Zweierpotenz und ungeraden Rest",
  intro: "11 Punkte. Der Algorithmus ist in der Aufgabe beschrieben: Solange m gerade ist, halbieren und mitzählen. Am Ende kommt ein Paar zurück.",
  sources: ["Klausur 2026 (Seite 2), Aufgabe 5", "Folie 7"],
  blocks: [
    { h3: "Musterlösung" },
    { code: "def F(n):\n    k = 0\n    m = n\n    while m % 2 == 0:\n        m = m // 2\n        k = k + 1\n    return (k, m)", lang: "python" },
    { table: { head: ["Aufruf", "Ergebnis", "Probe"], rows: [
      ["<code>F(12)</code>", "<code>(2, 3)</code>", "2² · 3 = 12"],
      ["<code>F(40)</code>", "<code>(3, 5)</code>", "2³ · 5 = 40"],
      ["<code>F(7)</code>", "<code>(0, 7)</code>", "2⁰ · 7 = 7"],
      ["<code>F(1)</code>", "<code>(0, 1)</code>", ""],
      ["<code>F(96)</code>", "<code>(5, 3)</code>", "32 · 3 = 96"],
      ["<code>F(1024)</code>", "<code>(10, 1)</code>", ""]
    ]}},
    { callout: "merke", body: "n ist laut Aufgabe aus ℕ = {1, 2, 3, …}, also nie 0. Mit n = 0 wäre die while-Schleife endlos (0 % 2 == 0 bleibt immer wahr)." },
    { h3: "Ähnliche while-Aufgaben" },
    { steps: { title: "Anzahl der Dezimalziffern", task: "Wie viele Ziffern hat eine natürliche Zahl n ≥ 1? Ohne str.", steps: [
      { t: "Idee", b: "Durch 10 teilen, bis 0 übrig ist, und mitzählen." },
      { t: "Code", b: "<pre><code class=\"language-python\">def Ziffernzahl(n):\n    k = 0\n    while n &gt; 0:\n        n = n // 10\n        k = k + 1\n    return k\n\nprint(Ziffernzahl(4807), Ziffernzahl(9))   # 4 1</code></pre>" }
    ]}},
    { steps: { title: "Binärdarstellung als Zeichenkette", task: "Natürliche Zahl n ≥ 1 ins Zweiersystem umrechnen.", steps: [
      { t: "Idee", b: "Reste bei Division durch 2 sammeln. Der erste Rest ist die letzte Ziffer, daher vorne anfügen." },
      { t: "Code", b: "<pre><code class=\"language-python\">def binaer(n):\n    s = ''\n    while n &gt; 0:\n        s = str(n % 2) + s\n        n = n // 2\n    return s\n\nprint(binaer(40), binaer(5))   # 101000 101</code></pre>" },
      { t: "Zusammenhang", b: "40 endet auf drei Nullen, passend zu F(40) = (3, 5)." }
    ]}},
    { callout: "info", title: "Trace-Tabelle für F(40)", body: "m = 40, k = 0 → 20, 1 → 10, 2 → 5, 3 → 5 ist ungerade → Ende → (3, 5)." },
    { callout: "trap", title: "Rückgabe als Liste", body: "Gefordert ist ein Paar (2-Tupel): <code>return (k, m)</code>, nicht <code>[k, m]</code>." },
    { callout: "trap", title: "m = m / 2", body: "Ergibt float (5.0 statt 5). Ganzzahldivision <code>//</code> verwenden." },
    { quiz: [
      { type: "mc", q: "Was liefert F(48)?", options: ["(4, 3)", "(3, 6)", "(2, 12)", "(16, 3)"], answer: 0, explain: "48 → 24 → 12 → 6 → 3: viermal halbiert → (4, 3). Probe: 16 · 3 = 48." },
      { type: "mc", q: "Was liefert F(9)?", options: ["(0, 9)", "(1, 9)", "(3, 1)", "(0, 1)"], answer: 0, explain: "9 ist ungerade → Schleife läuft nie → (0, 9)." },
      { type: "mc", q: "Was liefert F(2)?", options: ["(0, 2)", "(1, 1)", "(2, 1)", "(1, 2)"], answer: 1, explain: "2 → 1 → (1, 1). Probe 2¹ · 1 = 2." },
      { type: "order", mono: true, q: "Setze die Funktion zusammen:", steps: ["def F(n):", "    k = 0", "    m = n", "    while m % 2 == 0:", "        m = m // 2", "        k = k + 1", "    return (k, m)"], explain: "Initialisieren, solange gerade halbieren und zählen, dann Tupel zurückgeben." }
    ]}
  ]
});

C.push({
  id: "oop-g7-klassen", title: "Klassen, Objekte und Methoden",
  intro: "Der Kern des Fachs. Eine Klasse ist ein Bauplan, ein Objekt ein konkretes Exemplar davon. Am Beispiel Punkt und Winkel lernst du Konstruktor, Attribute und Methoden.",
  sources: ["Folien 12 und 13", "Skript, Kap. 6", "Übungsblatt 10 mit Lösungen"],
  blocks: [
    { h3: "Begriffe" },
    { table: { head: ["Begriff", "Bedeutung", "Beispiel"], rows: [
      ["Klasse", "Bauplan, eigener Datentyp", "<code>class Punkt2D:</code>"],
      ["Objekt, Instanz", "konkretes Exemplar", "<code>P = Punkt2D(3, 4)</code>"],
      ["Attribut", "Wert, der zu einem Objekt gehört", "<code>P.x</code>"],
      ["Methode", "Funktion, die zur Klasse gehört", "<code>P.abstand()</code>"],
      ["Konstruktor", "wird beim Erzeugen automatisch aufgerufen", "<code>__init__</code>"],
      ["<code>self</code>", "das Objekt, für das die Methode läuft", "<code>self.x</code>"]
    ]}},
    { h3: "Eine vollständige Klasse" },
    { code: "class Punkt2D:\n    def __init__(self, x0=0, y0=0):\n        self.x = x0\n        self.y = y0\n\n    def abstand(self, other):\n        return ((self.x - other.x)**2 + (self.y - other.y)**2)**0.5\n\n    def verschiebe(self, dx, dy):\n        self.x = self.x + dx\n        self.y = self.y + dy\n\nP = Punkt2D(3, 4)\nQ = Punkt2D()\nprint(P.abstand(Q))   # 5.0\nQ.verschiebe(3, 0)\nprint(Q.x, Q.y)       # 3 0", lang: "python" },
    { callout: "def", title: "Was beim Aufruf passiert", body: "<code>P.abstand(Q)</code> bedeutet <code>Punkt2D.abstand(P, Q)</code>. Das Objekt vor dem Punkt landet in <code>self</code>, alles in der Klammer in den übrigen Parametern." },
    { figure: "<svg viewBox=\"0 0 460 150\" role=\"img\" aria-label=\"Zwei Objekte P und Q derselben Klasse mit eigenen Attributwerten\" style=\"width:100%;max-width:460px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"20\" y=\"20\" width=\"160\" height=\"110\"/><path d=\"M20 48H180\"/><rect x=\"260\" y=\"10\" width=\"180\" height=\"56\"/><rect x=\"260\" y=\"84\" width=\"180\" height=\"56\"/><path d=\"M182 60L254 40M243 38l12 2-8 9M182 92L254 110M247 101l8 9-12 2\"/><text x=\"100\" y=\"39\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >class Punkt2D</text><text x=\"100\" y=\"72\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">Attribute: x, y</text><text x=\"100\" y=\"94\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">abstand(…)</text><text x=\"100\" y=\"114\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">verschiebe(…)</text><text x=\"350\" y=\"32\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >P</text><text x=\"350\" y=\"54\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">x = 3, y = 4</text><text x=\"350\" y=\"106\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >Q</text><text x=\"350\" y=\"128\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">x = 0, y = 0</text></svg>", caption: "Eine Klasse, viele Objekte: Die Methoden gibt es einmal, die Attributwerte für jedes Objekt eigens." },
    { h3: "Verändern oder zurückgeben?" },
    { table: { head: ["Aufgabentext", "Lösung"], rows: [
      ["„verändert“, „wechselt“, „setzt“", "<code>self.x = …</code>, kein return nötig"],
      ["„berechnet“, „gibt zurück“", "<code>return …</code>, Attribute bleiben gleich"],
      ["„erzeugt eine Kopie“", "neues Objekt: <code>return Punkt2D(…)</code>"]
    ]}},
    { h3: "Klasse Winkel (Übungsblatt 10)" },
    { code: "from math import radians, degrees\n\nclass Winkel:\n    def __init__(self, w0=0):\n        self.w = w0                      # intern in rad\n\n    def Eingabe_in_Grad(self, w0=0):\n        self.w = radians(w0)\n\n    def Rueckgabe_in_Grad(self):\n        return degrees(self.w)\n\nA = Winkel()\nA.Eingabe_in_Grad(60)\nprint(round(A.w, 4), round(A.Rueckgabe_in_Grad(), 4))   # 1.0472 60.0", lang: "python" },
    { h3: "Polarkoordinaten als Methode" },
    { code: "from math import atan2, degrees\n\nclass Punkt(Punkt2D):\n    def polar_Grad(self):\n        r = (self.x**2 + self.y**2)**0.5\n        return (r, degrees(atan2(self.y, self.x)))\n\nr, phi = Punkt(3, 4).polar_Grad()\nprint(r, round(phi, 4))   # 5.0 53.1301", lang: "python" },
    { callout: "trap", title: "atan2(y, x)", body: "Zuerst y, dann x. <code>atan2</code> findet den richtigen Quadranten selbst, im Gegensatz zu <code>atan(y / x)</code>. In der Geodäsie ist x nach Norden gerichtet: Für den Richtungswinkel heißt es dort <code>atan2(dy, dx)</code> mit y als Rechtswert." },
    { h3: "Objekte sind Referenzen" },
    { code: "A = Punkt2D(1, 1)\nB = A                       # kein neues Objekt\nB.x = 99\nprint(A.x)                  # 99\nprint(A is B)               # True\nC = Punkt2D(99, 1)\nprint(A == C)               # False", lang: "python" },
    { p: "Ohne eigene Methode <code>__eq__</code> vergleicht <code>==</code> bei eigenen Klassen, ob es <b>dasselbe Objekt</b> ist. Eine echte Kopie liefert <code>copy.deepcopy(A)</code>." },
    { h3: "Klassenvariablen" },
    { code: "class Festpunkt:\n    anzahl = 0                      # gehört der Klasse\n    def __init__(self, nr):\n        self.nr = nr                # gehört dem Objekt\n        Festpunkt.anzahl = Festpunkt.anzahl + 1\n\na = Festpunkt(101)\nb = Festpunkt(102)\nprint(Festpunkt.anzahl, a.anzahl, a.nr)   # 2 2 101", lang: "python" },
    { quiz: [
      { type: "mc", q: "Was ist <code>self</code>?", options: ["das Objekt, für das die Methode aufgerufen wird", "die Klasse selbst", "ein reserviertes Schlüsselwort", "der Rückgabewert der Methode"], answer: 0, explain: "self ist nur ein üblicher Name für den ersten Parameter, kein Schlüsselwort." },
      { type: "mc", q: "Was wird ausgegeben?", code: "class K:\n    def __init__(self, a):\n        self.a = a\n    def f(self):\n        self.a = self.a * 2\n\nk = K(5)\nprint(k.f(), k.a)", options: ["None 10", "10 10", "None 5", "10 5"], answer: 0, explain: "f verändert das Attribut, gibt aber nichts zurück. print wertet k.f() zuerst aus." },
      { type: "bug", q: "Welche Zeile ist falsch?", lines: ["class Kreis:", "    def __init__(self, r):", "        self.r = r", "    def flaeche():", "        return 3.14159 * self.r**2"], answer: 3, explain: "self fehlt als erster Parameter. Der Aufruf <code>k.flaeche()</code> ergäbe einen TypeError." },
      { type: "mc", q: "Was passiert?", code: "class K:\n    def __init__(self, a, b=2):\n        self.s = a + b\n\nk = K()", options: ["TypeError", "k.s ist 2", "k.s ist None", "NameError"], answer: 0, explain: "a hat keinen default-Wert und muss angegeben werden." },
      { type: "mc", q: "Was wird ausgegeben?", code: "class K:\n    pass\n\nk = K()\nk.x = 3\nprint(k.x)", options: ["3", "None", "AttributeError", "SyntaxError"], answer: 0, explain: "Attribute lassen sich auch nachträglich anlegen." },
      { type: "order", mono: true, q: "Setze die Klasse zusammen (Attribute in der Reihenfolge a, b, c):", steps: ["class Quader:", "    def __init__(self, a=1, b=1, c=1):", "        self.a = a", "        self.b = b", "        self.c = c", "    def volumen(self):", "        return self.a * self.b * self.c"], explain: "Kopf, Konstruktor mit default-Werten, Attribute, Methode mit return." }
    ]}
  ]
});

C.push({
  id: "oop-06-klasse-temperatur", title: "Klausur 2026, Aufgabe 6: Klasse Temperatur",
  intro: "8 + 5 Punkte. Teil (a) verlangt eine Klasse mit Konstruktor und zwei optionalen Parametern, Teil (b) eine Methode, die Celsius in Fahrenheit umwandelt.",
  sources: ["Klausur 2026 (Seite 2), Aufgabe 6", "Folien 12 und 13"],
  blocks: [
    { h3: "Checkliste" },
    { list: ["Klassenname, Attributnamen und Parameternamen genau so schreiben wie in der Aufgabe.", "<code>__init__</code> hat <b>zwei</b> Unterstriche auf jeder Seite.", "„Optional mit default-Wert“ heißt <code>Name=Wert</code>.", "Jeder Zugriff auf ein Attribut braucht <code>self.</code>"] },
    { h3: "Musterlösung" },
    { code: "class Temperatur:\n    def __init__(self, Mz=0, Eh='°C'):\n        self.Maßzahl = Mz\n        self.Einheit = Eh\n\n    def Wechsel2Fahrenheit(self):\n        if self.Einheit == '°C':\n            self.Maßzahl = 1.8 * self.Maßzahl + 32\n            self.Einheit = '°F'", lang: "python" },
    { code: "t = Temperatur(100)\nt.Wechsel2Fahrenheit()\nprint(t.Maßzahl, t.Einheit)   # 212.0 °F\n\nu = Temperatur()              # Default-Werte\nprint(u.Maßzahl, u.Einheit)   # 0 °C", lang: "python" },
    { h3: "Vier Regeln für Klassen" },
    { list: ["<code>self</code> ist <b>immer</b> der erste Parameter jeder Methode, auch bei <code>__init__</code>", "Attribute immer mit <code>self.</code> davor setzen und lesen, sonst ist es nur eine lokale Variable", "Optionale Parameter = Parameter mit Default-Wert: <code>Mz=0, Eh='°C'</code>", "Methode aufrufen: <code>t.Wechsel2Fahrenheit()</code>, self wird automatisch übergeben"] },
    { callout: "merke", body: "<code>Maßzahl</code> mit ß ist in Python 3 ein erlaubter Name. Schreib ihn genau so, wie er in der Aufgabe steht." },
    { h3: "Erweiterungen, wie sie in einer Klausur kommen könnten" },
    { steps: { title: "Rückweg und Ausgabe", task: "Ergänze eine Methode <code>Wechsel2Celsius</code> und eine Darstellung für print.", steps: [
      { t: "Formel umstellen", b: R`$F = 1{,}8\,C+32$, also $C = \frac{F-32}{1{,}8}$` },
      { t: "Code", b: "<pre><code class=\"language-python\">class Temperatur2:\n    def __init__(self, Mz=0, Eh='°C'):\n        self.Maßzahl = Mz\n        self.Einheit = Eh\n\n    def Wechsel2Celsius(self):\n        if self.Einheit == '°F':\n            self.Maßzahl = (self.Maßzahl - 32) / 1.8\n            self.Einheit = '°C'\n\n    def __str__(self):\n        return str(self.Maßzahl) + ' ' + self.Einheit\n\nt = Temperatur2(212, '°F')\nt.Wechsel2Celsius()\nprint(t)   # 100.0 °C</code></pre>" }
    ]}},
    { callout: "info", title: "Warum die if-Abfrage in (b)?", body: "Ohne Prüfung würde ein zweiter Aufruf aus 212 °F nochmal 413,6 °F machen. Die Aufgabe verlangt es nicht ausdrücklich, aber es zeigt Verständnis und schadet nicht." },
    { callout: "trap", title: "self vergessen", body: "<code>def Wechsel2Fahrenheit():</code> → TypeError beim Aufruf („takes 0 positional arguments but 1 was given“)." },
    { callout: "trap", title: "Maßzahl = … ohne self", body: "Ändert nur eine lokale Variable, das Objekt bleibt bei Celsius." },
    { callout: "trap", title: "Reihenfolge der Umrechnung", body: "Zuerst die Zahl umrechnen, dann die Einheit ändern, oder beides unabhängig. Nicht erst Einheit '°F' setzen und dann mit einer Prüfung auf '°C' rechnen wollen." },
    { quiz: [
      { type: "mc", q: "Was wird ausgegeben?", code: "t = Temperatur(-40)\nt.Wechsel2Fahrenheit()\nprint(t.Maßzahl)", options: ["-40", "-40.0", "-8.0", "40.0"], answer: 1, explain: "1.8 · (−40) + 32 = −40.0 (float wegen 1.8). −40 °C = −40 °F." },
      { type: "mc", q: "Was wird ausgegeben?", code: "u = Temperatur(Eh='°F')\nprint(u.Maßzahl, u.Einheit)", options: ["0 °C", "0 °F", "TypeError", "None °F"], answer: 1, explain: "Mz nimmt den Default 0, Eh wird mit Schlüsselwort auf '°F' gesetzt." },
      { type: "bug", q: "Nach dem Aufruf steht das Objekt immer noch auf Celsius. Welche Zeile ist falsch?", lines: ["class Temperatur:", "    def __init__(self, Mz=0, Eh='°C'):", "        self.Maßzahl = Mz", "        self.Einheit = Eh", "    def Wechsel2Fahrenheit(self):", "        Maßzahl = 1.8 * self.Maßzahl + 32", "        self.Einheit = '°F'"], answer: 5, explain: "Ohne self. entsteht eine lokale Variable, das Attribut bleibt unverändert. Richtig: self.Maßzahl = …" },
      { type: "order", mono: true, q: "Setze die Klasse zusammen:", steps: ["class Temperatur:", "    def __init__(self, Mz=0, Eh='°C'):", "        self.Maßzahl = Mz", "        self.Einheit = Eh", "    def Wechsel2Fahrenheit(self):", "        if self.Einheit == '°C':", "            self.Maßzahl = 1.8 * self.Maßzahl + 32", "            self.Einheit = '°F'"], explain: "Klasse → __init__ mit Defaults → Attribute → Methode mit Prüfung und Umrechnung." },
      { type: "mc", q: "Wie viel °F sind 25 °C?", options: ["45", "57", "77", "102,6"], answer: 2, explain: "1,8 · 25 + 32 = 45 + 32 = 77." }
    ]}
  ]
});

C.push({
  id: "oop-g8-vererbung", title: "Spezielle Methoden, Vererbung und Polymorphie",
  intro: "Mit Methoden wie <code>__str__</code>, <code>__add__</code> und <code>__lt__</code> verhalten sich eigene Objekte wie eingebaute Typen. Vererbung spart Code, wenn mehrere Klassen etwas gemeinsam haben.",
  sources: ["Folien 13 und 14", "Übungsblätter 11 bis 13 mit Lösungen"],
  blocks: [
    { h3: "Welcher Operator ruft welche Methode auf?" },
    { table: { head: ["Schreibweise", "Methode", "Schreibweise", "Methode"], rows: [
      ["<code>print(a)</code>, <code>str(a)</code>", "<code>__str__</code>", "<code>a == b</code>", "<code>__eq__</code>"],
      ["<code>a + b</code>", "<code>__add__</code>", "<code>a != b</code>", "<code>__ne__</code>"],
      ["<code>a - b</code>", "<code>__sub__</code>", "<code>a &lt; b</code>", "<code>__lt__</code>"],
      ["<code>a * b</code>", "<code>__mul__</code>", "<code>a &lt;= b</code>", "<code>__le__</code>"],
      ["<code>a / b</code>", "<code>__truediv__</code>", "<code>a &gt; b</code>", "<code>__gt__</code>"],
      ["<code>a ** b</code>", "<code>__pow__</code>", "<code>a &gt;= b</code>", "<code>__ge__</code>"],
      ["<code>a(…)</code>", "<code>__call__</code>", "<code>K(…)</code>", "<code>__init__</code>"]
    ]}},
    { h3: "Klasse Rectangle (Übungsblatt 11)" },
    { code: "class Rectangle:\n    def __init__(self, w=0, h=0, x=0, y=0):\n        self.width = w\n        self.height = h\n        self.x0 = x\n        self.y0 = y\n\n    def area(self):\n        return self.width * self.height\n\n    def __str__(self):\n        return 'Rechteck ' + str(self.width) + ' x ' + str(self.height)\n\n    def __lt__(self, other):\n        return self.area() < other.area()\n\nR1 = Rectangle(7, 3)\nR2 = Rectangle(4, 6)\nprint(R1)                                # Rechteck 7 x 3\nprint(R1 < R2)                           # True\nprint(sorted([R2, R1])[0])               # Rechteck 7 x 3", lang: "python" },
    { list: ["<code>__str__</code> muss einen <b>String zurückgeben</b>, nicht drucken. Ohne diese Methode erscheint etwas wie <code>&lt;__main__.Rectangle object at 0x…&gt;</code>.", "Mit <code>__lt__</code> funktionieren auch <code>sorted</code>, <code>min</code> und <code>max</code>."] },
    { h3: "Klasse Bruch (Übungsblatt 13)" },
    { code: "def ggT(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n\nclass Bruch:\n    def __init__(self, z, n=1):\n        if n < 0:\n            z = -z\n            n = -n\n        g = ggT(abs(z), n)\n        self.zaehler = z // g\n        self.nenner = n // g\n\n    def __str__(self):\n        return str(self.zaehler) + '/' + str(self.nenner)\n\n    def __add__(self, other):\n        z = self.zaehler * other.nenner + self.nenner * other.zaehler\n        return Bruch(z, self.nenner * other.nenner)\n\n    def __mul__(self, other):\n        return Bruch(self.zaehler * other.zaehler, self.nenner * other.nenner)\n\n    def __eq__(self, other):\n        return self.zaehler * other.nenner == self.nenner * other.zaehler\n\na = Bruch(1, 2)\nb = Bruch(1, -3)\nprint(a + b, a * b, a == Bruch(2, 4))    # 1/6 -1/6 True", lang: "python" },
    { callout: "merke", title: "Rechenmethoden geben ein neues Objekt zurück", body: "<code>a + b</code> darf weder a noch b verändern. Deshalb steht am Ende <code>return Bruch(…)</code>. Solche Methoden ohne Nebenwirkung heißen auf den Folien „pure functions“." },
    { h3: "Vererbung" },
    { figure: "<svg viewBox=\"0 0 420 190\" role=\"img\" aria-label=\"Vererbung: City und Mountain erben von Location\" style=\"width:100%;max-width:420px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"120\" y=\"12\" width=\"180\" height=\"60\"/><rect x=\"20\" y=\"124\" width=\"160\" height=\"54\"/><rect x=\"240\" y=\"124\" width=\"160\" height=\"54\"/><path d=\"M100 122V98H320V122M210 98V76M203 86l7-11 7 11\"/><text x=\"210\" y=\"34\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >Location</text><text x=\"210\" y=\"56\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">longitude, latitude</text><text x=\"100\" y=\"146\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >City</text><text x=\"100\" y=\"166\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">+ inhabitants</text><text x=\"320\" y=\"146\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" >Mountain</text><text x=\"320\" y=\"166\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">+ height</text></svg>", caption: "City und Mountain haben alles, was Location hat, und ergänzen je ein eigenes Attribut." },
    { code: "class Location:\n    def __init__(self, lon, lat):\n        self.longitude = lon\n        self.latitude = lat\n\n    def get_latitude(self):\n        return self.latitude\n\nclass City(Location):                      # City erbt von Location\n    def __init__(self, lon, lat, inhab):\n        Location.__init__(self, lon, lat)  # Konstruktor der Superklasse\n        self.inhabitants = inhab\n\nclass Mountain(Location):\n    def __init__(self, lon, lat, height):\n        Location.__init__(self, lon, lat)\n        self.height = height\n\nberg = Mountain(10.99, 47.42, 2962)\nprint(berg.get_latitude())                 # 47.42\nprint(isinstance(berg, Location))          # True\nprint(isinstance(berg, City))              # False\nprint(type(berg) == Location)              # False", lang: "python" },
    { list: ["Die neue Klasse nennt die Superklasse in Klammern.", "Geerbte Methoden sind sofort nutzbar. Gleich benannte Methoden <b>überschreiben</b> die geerbten.", "Wird <code>__init__</code> überschrieben, muss der Konstruktor der Superklasse selbst aufgerufen werden. Modern geht das auch mit <code>super().__init__(lon, lat)</code>, ohne self."] },
    { callout: "trap", title: "self beim Superaufruf", body: "Bei <code>Location.__init__(self, lon, lat)</code> muss <code>self</code> dabeistehen, weil die Methode über den Klassennamen aufgerufen wird." },
    { h3: "Von eingebauten Typen erben (Übungsblatt 12)" },
    { code: "class Zeichenkette(str):\n    Umlaute = {'Ä': 'Ae', 'Ö': 'Oe', 'Ü': 'Ue',\n               'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}\n\n    def Umlaute_ersetzen(self):\n        z = ''\n        for x in self:\n            if x in Zeichenkette.Umlaute:\n                z = z + Zeichenkette.Umlaute[x]\n            else:\n                z = z + x\n        return Zeichenkette(z)\n\nzk = Zeichenkette('Größe der Hänge')\nprint(zk.Umlaute_ersetzen())               # Groesse der Haenge\nprint(zk.upper())                          # GRÖSSE DER HÄNGE", lang: "python" },
    { h3: "Polymorphie und Mehrfachvererbung" },
    { p: "<b>Polymorph</b> heißt: Dieselbe Schreibweise funktioniert mit verschiedenen Typen. <code>+</code> addiert Zahlen und verkettet Strings. Eine Funktion, die nur <code>get_latitude()</code> braucht, arbeitet mit jeder von Location abgeleiteten Klasse." },
    { p: "Eine Klasse kann von mehreren erben: <code>class C(A, B):</code>. Haben beide eine gleichnamige Methode, gewinnt die <b>zuerst</b> genannte Klasse." },
    { h3: "Setzen von Attributen kontrollieren" },
    { code: "class PositiveValue:\n    def __init__(self):\n        self.val = 0\n\n    def __setattr__(self, attr, value):\n        if attr == 'val' and value >= 0:\n            self.__dict__[attr] = value\n        else:\n            print('ignoriert')\n\nw = PositiveValue()\nw.val = 2\nw.val = -4             # ignoriert\nprint(w.val)           # 2", lang: "python" },
    { quiz: [
      { type: "mc", q: "Folien-Frage: Was wird ausgegeben?", code: "class Kfz:\n    def __init__(self, r, t):\n        self.raeder = r\n        self.tueren = t\n    def anz_raeder(self):\n        return self.raeder\n\nclass Pkw(Kfz):\n    def __init__(self, t):\n        Kfz.__init__(self, 4, t)\n\nauto = Pkw(5)\nprint(auto.anz_raeder())", options: ["4", "5", "TypeError", "AttributeError"], answer: 0, explain: "Pkw übergibt 4 Räder an den Konstruktor der Superklasse, die 5 sind die Türen." },
      { type: "mc", q: "Was wird ausgegeben?", code: "class A:\n    def f(self):\n        return 'A'\nclass B(A):\n    def f(self):\n        return 'B'\nclass C(B):\n    pass\n\nprint(C().f())", options: ["B", "A", "AttributeError", "None"], answer: 0, explain: "C hat kein eigenes f, die nächste Klasse in der Kette ist B." },
      { type: "mc", q: "Was wird ausgegeben?", code: "class A:\n    def __init__(self):\n        self.x = 1\nclass B(A):\n    def __init__(self):\n        self.y = 2\n\nb = B()\nprint(b.x)", options: ["AttributeError", "1", "2", "None"], answer: 0, explain: "B überschreibt __init__ und ruft A.__init__ nicht auf, x wird nie angelegt." },
      { type: "bug", q: "print(p) führt zu einem TypeError. Welche Zeile ist schuld?", lines: ["class P:", "    def __init__(self, nr):", "        self.nr = nr", "    def __str__(self):", "        return self.nr", "p = P(101)", "print(p)"], answer: 4, explain: "__str__ muss einen String liefern: <code>return str(self.nr)</code>." },
      { type: "mc", q: "Welche Methode brauchst du, damit <code>sorted(liste_von_objekten)</code> funktioniert?", options: ["<code>__lt__</code>", "<code>__str__</code>", "<code>__add__</code>", "<code>__call__</code>"], answer: 0, explain: "sorted vergleicht mit dem Kleiner-Operator." },
      { type: "mc", q: "„isinstance(b, A) ist True, wenn b eine Instanz einer von A abgeleiteten Klasse ist.“", options: ["wahr", "falsch"], answer: 0, explain: "Im Unterschied zu type(b) == A, das nur die exakte Klasse akzeptiert." }
    ]}
  ]
});

C.push({
  id: "oop-g9-dateien", title: "Dateien und Ausnahmen",
  intro: "Punktlisten speichern und wieder einlesen, dabei Fehler abfangen. Und die wichtigsten Fehlertypen, die du in Aufgabe 1 benennen musst.",
  sources: ["Folien 15 und 19", "Skript, Kap. 7", "Übungsblätter 9 und 13 mit Lösungen"],
  blocks: [
    { h3: "Dateien öffnen und schließen" },
    { table: { head: ["Modus", "Bedeutung", "Datei existiert schon"], rows: [
      ["<code>'r'</code>", "lesen (Standard)", "muss existieren, sonst FileNotFoundError"],
      ["<code>'w'</code>", "schreiben", "wird <b>überschrieben</b>"],
      ["<code>'a'</code>", "anhängen", "neuer Inhalt kommt ans Ende"],
      ["<code>'r+'</code>", "lesen und schreiben", "muss existieren"]
    ]}},
    { code: R`fo = open('punkte.txt', 'w')
fo.write('P1;4400.5;5500.25\n')
fo.write('P2;4410;5512.5\n')
fo.close()

with open('punkte.txt', 'r') as fo:     # schließt automatisch
    print(fo.read())
# P1;4400.5;5500.25
# P2;4410;5512.5`, lang: "python" },
    { callout: "trap", title: "write nimmt nur Strings", body: R`<code>fo.write(42)</code> ergibt einen TypeError. Zahlen vorher mit <code>str(…)</code> umwandeln und den Zeilenumbruch <code>'\n'</code> selbst anhängen. Das with-Beispiel auf Folie 19 schreibt die Zahl 42 direkt und bricht deshalb ab.` },
    { h3: "Zeilenweise lesen und zerlegen" },
    { code: "Punkte = {}\nwith open('punkte.txt') as fo:\n    for zeile in fo:\n        teile = zeile.strip().split(';')\n        Punkte[teile[0]] = (float(teile[1]), float(teile[2]))\nprint(Punkte)   # {'P1': (4400.5, 5500.25), 'P2': (4410.0, 5512.5)}", lang: "python" },
    { table: { head: ["Aufruf", "Ergebnis"], rows: [
      ["<code>fo.read()</code>", "ganze Datei als ein String"],
      ["<code>fo.read(8)</code>", "die nächsten 8 Zeichen"],
      ["<code>fo.readline()</code>", R`nächste Zeile mit <code>\n</code>, am Ende <code>''</code>`],
      ["<code>for z in fo:</code>", "Zeile für Zeile"],
      ["<code>fo.tell()</code>, <code>fo.seek(0)</code>", "aktuelle Position, zurück an den Anfang"]
    ]}},
    { p: R`Jede Zeile endet mit <code>\n</code>. Entfernen mit <code>zeile.strip()</code> oder wie in der Musterlösung mit <code>zeile[:-1]</code>. Letzteres schneidet ein echtes Zeichen ab, wenn die letzte Zeile keinen Umbruch hat.` },
    { h3: "Dictionary in eine Datei schreiben (Übungsblatt 9)" },
    { code: R`P3D = {'A': (3, -2, 4), 'B': (7, 6, -5)}
with open('punkte3d.txt', 'w') as datei:
    for name in P3D:
        x, y, z = P3D[name]
        datei.write(name + ';' + str(x) + ';' + str(y) + ';' + str(z) + '\n')

neu = {}
with open('punkte3d.txt') as datei:
    for zeile in datei:
        t = zeile.strip().split(';')
        neu[t[0]] = (float(t[1]), float(t[2]), float(t[3]))
print(neu['B'])   # (7.0, 6.0, -5.0)`, lang: "python" },
    { h3: "Die wichtigsten Fehlertypen" },
    { table: { head: ["Fehler", "Ursache", "Beispiel"], rows: [
      ["<code>SyntaxError</code>", "Python versteht die Zeile nicht", "<code>if x = 3:</code>"],
      ["<code>NameError</code>", "Name unbekannt", "Tippfehler im Variablennamen"],
      ["<code>TypeError</code>", "unpassender Datentyp", "<code>'a' + 1</code>, <code>(1, 2)[0] = 5</code>"],
      ["<code>ValueError</code>", "Typ passt, Wert nicht", "<code>int('abc')</code>"],
      ["<code>IndexError</code>", "Index zu groß", "<code>[1, 2][2]</code>"],
      ["<code>KeyError</code>", "Schlüssel fehlt", "<code>{'a': 1}['b']</code>"],
      ["<code>AttributeError</code>", "Attribut oder Methode fehlt", "<code>(1, 2).append(3)</code>"],
      ["<code>ZeroDivisionError</code>", "Division durch 0", "<code>5 / 0</code>, <code>5 % 0</code>"],
      ["<code>FileNotFoundError</code>", "Datei nicht gefunden (Unterart von IOError)", "<code>open('fehlt.txt')</code>"],
      ["<code>RecursionError</code>", "Rekursion ohne Abbruch", "Anfangswert vergessen"]
    ]}},
    { callout: "info", title: "Hinweis zu Folie 19", body: "Dort sind ZeroDivisionError, IndexError und KeyError als Unterarten von ValueError aufgeführt. In Python 3 ist das nicht so. <code>except ValueError</code> fängt sie also <b>nicht</b> ab." },
    { h3: "Ausnahmen behandeln" },
    { code: "def kehrwert(text):\n    try:\n        x = float(text)\n        return 1 / x\n    except ValueError:\n        return 'keine Zahl'\n    except ZeroDivisionError:\n        return 'Null geht nicht'\n\nprint(kehrwert('4'), kehrwert('abc'), kehrwert('0'), sep=' | ')   # 0.25 | keine Zahl | Null geht nicht", lang: "python" },
    { list: ["Beim ersten Fehler springt Python aus dem try-Block in den passenden except-Zweig.", "Es läuft höchstens <b>ein</b> except-Zweig, von oben nach unten gesucht.", "<code>except:</code> ohne Namen fängt alles und gehört ans Ende."] },
    { h3: "Ausnahmen auslösen" },
    { code: "from math import pi\n\nclass WinkelFehler(ValueError):       # eigene Ausnahme\n    pass\n\ndef rad2gon(w):\n    if w < -pi or w > pi:\n        raise WinkelFehler('Winkel außerhalb von -pi bis pi')\n    return 200 * w / pi\n\nprint(rad2gon(pi / 2))                # 100.0\ntry:\n    rad2gon(7)\nexcept WinkelFehler as f:\n    print('Fehler:', f)               # Fehler: Winkel außerhalb von -pi bis pi", lang: "python" },
    { callout: "info", title: "Winkel in den Bereich zurückholen", body: "Auf Folie 19 wird dafür <code>angle%(2*math.pi)-math.pi</code> verwendet. Das verdreht den Winkel um einen halben Kreis. Richtig ist <code>(angle + math.pi) % (2*math.pi) - math.pi</code>." },
    { quiz: [
      { type: "mc", q: "Folien-Frage: Was muss man eingeben, damit „Pech gehabt“ erscheint? (input liefert immer einen String)", code: "try:\n    x = input('Zahl eingeben: ')\n    print(42 / x)\nexcept ZeroDivisionError:\n    print('Knapp daneben')\nexcept TypeError:\n    print('Pech gehabt')", options: ["egal was, es erscheint immer", "0", "'x'", "das kann nicht passieren"], answer: 0, explain: "x ist ein String, 42 / x ist also bei jeder Eingabe ein TypeError." },
      { type: "mc", q: "Welcher Fehler entsteht?", code: "int('3.7')", options: ["ValueError", "TypeError", "NameError", "kein Fehler, Ergebnis 3"], answer: 0, explain: "Der Typ str passt, aber der Text ist keine ganze Zahl." },
      { type: "mc", q: "Welcher Fehler entsteht?", code: "(4, 5).append(6)", options: ["AttributeError", "TypeError", "IndexError", "ValueError"], answer: 0, explain: "Tupel haben keine Methode append." },
      { type: "mc", q: "Welcher Fehler entsteht?", code: "t = (4, 5)\nt[0] = 6", options: ["TypeError", "AttributeError", "IndexError", "ValueError"], answer: 0, explain: "Tupel unterstützen keine Zuweisung an Elemente." },
      { type: "mc", q: "Welcher Modus ergänzt eine Messliste, ohne die alten Zeilen zu löschen?", options: ["<code>'a'</code>", "<code>'w'</code>", "<code>'r'</code>", "<code>'x'</code>"], answer: 0, explain: "append hängt an, w überschreibt." },
      { type: "mc", q: "Was wird ausgegeben?", code: "try:\n    print('A')\n    x = [1, 2][5]\n    print('B')\nexcept IndexError:\n    print('C')\nprint('D')", options: ["A, C, D", "A, B, C, D", "C, D", "A, D"], answer: 0, explain: "Nach dem Fehler wird der Rest des try-Blocks übersprungen, danach geht es normal weiter." }
    ]}
  ]
});

C.push({
  id: "oop-g10-numpy", title: "Ausblick: numpy und matplotlib",
  intro: "In den beiden vorliegenden Klausuren kam das nicht vor, in der Vorlesung schon. Ein Überblick reicht, um Beispiele lesen zu können.",
  sources: ["Folie 20"],
  blocks: [
    { h3: "Arrays statt Listen" },
    { code: "import numpy as np\nv = np.array([1, 2])\nw = np.array([3.0, 4.0])\nm = np.array([[4, 0], [0, 6]])\n\nprint(2 * v)     # [2 4]          elementweise\nprint(v + w)     # [4. 6.]\nprint(v * w)     # [3. 8.]        elementweise\nprint(m @ v)     # [ 4 12]        Matrix mal Vektor", lang: "python" },
    { table: { head: ["", "Liste <code>[1, 2]</code>", "Array <code>np.array([1, 2])</code>"], rows: [
      ["<code>2 * x</code>", "<code>[1, 2, 1, 2]</code>", "<code>[2 4]</code>"],
      ["<code>x + x</code>", "<code>[1, 2, 1, 2]</code>", "<code>[2 4]</code>"],
      ["Typen", "gemischt möglich", "ein gemeinsamer Typ"],
      ["Zugriff in Tabellen", "<code>L[2][0]</code>", "<code>A[2, 0]</code>"]
    ]}},
    { h3: "Eigenschaften und Erzeugung" },
    { table: { head: ["Ausdruck", "Bedeutung"], rows: [
      ["<code>A.shape</code>, <code>A.ndim</code>, <code>A.size</code>", "Form, Anzahl der Dimensionen, Anzahl der Elemente"],
      ["<code>A.dtype</code>", "Datentyp, z. B. float64"],
      ["<code>A.T</code>", "transponierte Matrix"],
      ["<code>A.reshape((5, 2))</code>", "andere Form, gleiche Anzahl, zeilenweise gefüllt"],
      ["<code>np.zeros((m, n))</code>, <code>np.ones((m, n))</code>", "mit 0 bzw. 1 gefüllt"],
      ["<code>np.arange(0, 1, 0.1)</code>", "wie range, auch mit Kommazahlen, Ende nicht dabei"],
      ["<code>np.linspace(0, 1, 11)</code>", "11 gleichmäßige Werte, Ende <b>dabei</b>"],
      ["<code>A[A &gt; 3]</code>", "nur die Elemente, die größer als 3 sind"],
      ["<code>np.loadtxt('d.txt', delimiter=';')</code>", "Tabelle einlesen"],
      ["<code>np.savetxt('d.txt', A, delimiter=';')</code>", "Tabelle speichern"]
    ]}},
    { callout: "info", title: "Hinweise zu Folie 20", body: "Zum Speichern dient <code>np.savetxt</code>. Auf der Folie steht an dieser Stelle versehentlich <code>loadtxt</code>. Unterschiedlich lange innere Listen führen in aktuellen Versionen zu einem ValueError statt zu einem Array aus Listen." },
    { h3: "Ein einfaches Diagramm" },
    { code: "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(0, 2 * np.pi, 100)\nplt.plot(x, np.sin(x))\nplt.xlabel('x in rad')\nplt.ylabel('sin(x)')\nplt.show()", lang: "python" },
    { quiz: [
      { type: "mc", q: "Was ergibt <code>2 * np.array([1, 2])</code>?", options: ["<code>[2 4]</code>", "<code>[1 2 1 2]</code>", "<code>[1, 2, 1, 2]</code>", "TypeError"], answer: 0, explain: "Bei Arrays wird elementweise gerechnet, nur Listen werden wiederholt." },
      { type: "mc", q: "Was ist <code>np.array([[1, 2, 3], [4, 5, 6]]).shape</code>?", options: ["<code>(2, 3)</code>", "<code>(3, 2)</code>", "<code>6</code>", "<code>(6,)</code>"], answer: 0, explain: "2 Zeilen, 3 Spalten." }
    ]}
  ]
});

C.push({
  id: "oop-t1-training-2024", title: "Klausurtraining 1: im Stil von 2024",
  intro: "Neue Aufgaben mit derselben Struktur wie die Klausur 2024. Schreibe die Lösungen erst auf Papier, dann vergleiche. In der Klausur hast du auch keinen Rechner.",
  sources: ["Aufbau nach der Klausur Sommersemester 2024", "Eigene Aufgaben, alle Lösungen mit Python ausgeführt"],
  blocks: [
    { callout: "info", title: "So nutzt du das Training", body: "Decke die Schritte ab. Bei Aufgabe 1 notierst du zuerst alle elf Antworten und kontrollierst dann in einem Rutsch." },
    { h3: "Aufgabe 1: Ausgabe in der Shell" },
    { steps: { title: "Elf Ausdrücke", task: "(a) <code>8 - (2.5)</code>, (b) <code>(4) * (2.0)</code>, (c) <code>(5) + (6, 7)</code>, (d) <code>(0, 1) * 2</code>, (e) <code>(9,) + (8, 7)</code>, (f) <code>(29 % 8) * (22 // 5)</code>, (g) <code>3**3 + int('2' + 2*'5')</code>, (h) <code>list(range(5, 21, 4))</code>, (i) <code>tuple(range(30, 9, -6))</code>, (j) <code>[1, 4, 7, 10, 13, 16, 19][1:-1:2]</code>, (k) <code>(3, 6, 9, 12, 15, 18, 21)[-2:0:-2]</code>", steps: [
      { t: "(a) bis (e)", b: "<pre><code class=\"language-python\">&gt;&gt;&gt; 8 - (2.5)\n5.5\n&gt;&gt;&gt; (4) * (2.0)\n8.0\n&gt;&gt;&gt; (5) + (6, 7)\nTypeError: unsupported operand type(s) for +: 'int' and 'tuple'\n&gt;&gt;&gt; (0, 1) * 2\n(0, 1, 0, 1)\n&gt;&gt;&gt; (9,) + (8, 7)\n(9, 8, 7)</code></pre>" },
      { t: "(f) und (g)", b: "<pre><code class=\"language-python\">&gt;&gt;&gt; (29 % 8) * (22 // 5)\n20\n&gt;&gt;&gt; 3**3 + int('2' + 2*'5')\n282</code></pre>29 % 8 = 5, 22 // 5 = 4. Und 27 + 255 = 282." },
      { t: "(h) und (i)", b: "<pre><code class=\"language-python\">&gt;&gt;&gt; list(range(5, 21, 4))\n[5, 9, 13, 17]\n&gt;&gt;&gt; tuple(range(30, 9, -6))\n(30, 24, 18, 12)</code></pre>" },
      { t: "(j) und (k)", b: "<pre><code class=\"language-python\">&gt;&gt;&gt; [1, 4, 7, 10, 13, 16, 19][1:-1:2]\n[4, 10, 16]\n&gt;&gt;&gt; (3, 6, 9, 12, 15, 18, 21)[-2:0:-2]\n(18, 12, 6)</code></pre>Indizes 1, 3, 5 bzw. 5, 3, 1." }
    ]}},
    { h3: "Aufgabe 2: Lückencode" },
    { steps: { title: "Anfangsbuchstaben", task: "Die Funktion ordnet Wörter nach ihrem Anfangsbuchstaben. Ergänze die Lücken:<pre><code class=\"language-python\">def Register(L)__\n    D = ____\n    for w in L__\n        a = w____\n        if a ____ in D:\n            D[a] = ____\n        else:\n            D[a].________(w)\n    return D</code></pre>", steps: [
      { t: "Lösung", b: "<pre><code class=\"language-python\">def Register(L):\n    D = {}\n    for w in L:\n        a = w[0]\n        if a not in D:\n            D[a] = [w]\n        else:\n            D[a].append(w)\n    return D\n\nprint(Register(['Lot', 'Mire', 'Lage']))   # {'L': ['Lot', 'Lage'], 'M': ['Mire']}</code></pre>" },
      { t: "Kontrolle", b: "Zwei Doppelpunkte, leeres Dictionary, Index, not, Liste mit einem Wort, append." }
    ]}},
    { h3: "Aufgabe 3: ohne while, break und continue" },
    { steps: { title: "Umschreiben", task: "Schreibe ohne while, break und continue:<pre><code class=\"language-python\">def f(n):\n    s = 0\n    k = n\n    while True:\n        if k &lt; 1:\n            break\n        if k % 3 != 0:\n            k = k - 1\n            continue\n        s = s + k\n        k = k - 1\n    return s</code></pre>", steps: [
      { t: "Verstehen", b: "k läuft von n rückwärts bis 1. Addiert werden nur Vielfache von 3." },
      { t: "Umschreiben", b: "<pre><code class=\"language-python\">def f(n):\n    s = 0\n    for k in range(n, 0, -1):\n        if k % 3 == 0:\n            s = s + k\n    return s\n\nprint(f(10))   # 18</code></pre>" },
      { t: "Vereinfachen", b: "Die Reihenfolge ist bei einer Summe egal, <code>range(1, n + 1)</code> ist auch richtig. Probe: 3 + 6 + 9 = 18." }
    ]}},
    { h3: "Aufgabe 4: wahr oder falsch" },
    { quiz: [
      { type: "mc", q: "„Ein Tupel kann nach dem Erzeugen mit append verlängert werden.“", options: ["wahr", "falsch"], answer: 1, explain: "Tupel sind unveränderbar." },
      { type: "mc", q: "„Als Schlüssel für Dictionaries können Zeichenketten verwendet werden.“", options: ["wahr", "falsch"], answer: 0, explain: "str ist unveränderbar." },
      { type: "mc", q: "„range(5) enthält die Zahl 5.“", options: ["wahr", "falsch"], answer: 1, explain: "0 bis 4." },
      { type: "mc", q: "„Eine Funktion ohne return gibt None zurück.“", options: ["wahr", "falsch"], answer: 0, explain: "Das ist der Standardwert." },
      { type: "mc", q: "„L.sort() gibt eine neue, sortierte Liste zurück.“", options: ["wahr", "falsch"], answer: 1, explain: "sort verändert L und gibt None zurück. Eine neue Liste liefert sorted(L)." }
    ]},
    { h3: "Aufgabe 5: Funktion mit Fallunterscheidung" },
    { steps: { title: "Quadrant", task: "Schreibe <code>Quadrant(x, y)</code>. Falls x und y beide vom Typ int oder float sind, soll die Nummer des Quadranten (1 bis 4) zurückgegeben werden, auf den Achsen 0.", steps: [
      { t: "Prüfen", b: "Beide Werte einzeln prüfen, am besten in einer Schleife." },
      { t: "Code", b: "<pre><code class=\"language-python\">def Quadrant(x, y):\n    for w in (x, y):\n        if type(w) != int and type(w) != float:\n            return None\n    if x == 0 or y == 0:\n        return 0\n    if x &gt; 0 and y &gt; 0:\n        return 1\n    elif x &lt; 0 and y &gt; 0:\n        return 2\n    elif x &lt; 0:\n        return 3\n    else:\n        return 4\n\nprint(Quadrant(2, 3), Quadrant(-1, 5), Quadrant(-1, -1), Quadrant(4, -0.5), Quadrant(0, 7), Quadrant('1', 2))   # 1 2 3 4 0 None</code></pre>" }
    ]}},
    { h3: "Aufgabe 6: optionaler Parameter" },
    { steps: { title: "Tage im Monat", task: "Schreibe <code>Tage(monat, jahr=2027)</code>, die die Anzahl der Tage des Monats (1 bis 12) liefert. Du darfst <code>ist_Schaltjahr</code> verwenden.", steps: [
      { t: "Fälle", b: "Februar gesondert, 30 Tage bei 4, 6, 9, 11, sonst 31" },
      { t: "Code", b: "<pre><code class=\"language-python\">def ist_Schaltjahr(j):\n    return (j % 4 == 0 and j % 100 != 0) or j % 400 == 0\n\ndef Tage(monat, jahr=2027):\n    if monat == 2:\n        if ist_Schaltjahr(jahr):\n            return 29\n        return 28\n    if monat in (4, 6, 9, 11):\n        return 30\n    return 31\n\nprint(Tage(2), Tage(2, 2028), Tage(6), Tage(12))   # 28 29 30 31</code></pre>" }
    ]}},
    { h3: "Aufgabe 7: Typumwandlung" },
    { steps: { title: "Spiegelzahl", task: "Schreibe <code>Spiegelzahl(n=0)</code>: Falls n vom Typ int und nicht negativ ist, soll die Zahl mit umgekehrter Ziffernfolge zurückgegeben werden, z. B. 1204 → 4021.", steps: [
      { t: "Idee", b: "int → str, umdrehen, str → int" },
      { t: "Code", b: "<pre><code class=\"language-python\">def Spiegelzahl(n=0):\n    if type(n) == int and n &gt;= 0:\n        return int(str(n)[::-1])\n\nprint(Spiegelzahl(1204), Spiegelzahl(500), Spiegelzahl(), Spiegelzahl(-3))   # 4021 5 0 None</code></pre>" },
      { t: "Beachte", b: "Aus 500 wird '005' und mit int die Zahl 5." }
    ]}}
  ]
});

C.push({
  id: "oop-t2-training-2026", title: "Klausurtraining 2: im Stil von 2026",
  intro: "Fünf Programmieraufgaben mit den Punktzahlen der Aufgaben 2 bis 6 von 2026, zusammen 75 Punkte. Teilpunkte gibt es fast immer schon für Kopfzeile und Typprüfung, also lass nichts leer.",
  sources: ["Aufbau nach der Klausur 2026, Aufgaben 2 bis 6", "Eigene Aufgaben, alle Lösungen mit Python ausgeführt"],
  blocks: [
    { h3: "Aufgabe 2 (20 Punkte): Liste auswerten" },
    { steps: { title: "Spannweite und Position", task: "Schreibe eine Funktion <code>Spannweite(L)</code>. Sie prüft, ob L vom Typ list und nicht leer ist und nur Einträge vom Typ int oder float enthält. Dann bestimmt sie ohne <code>min</code> und <code>max</code> die Differenz d zwischen größtem und kleinstem Eintrag sowie den Index i des ersten kleinsten Eintrags und gibt das Paar (d, i) zurück.", steps: [
      { t: "Prüfen", b: "Typ, leer, alle Einträge" },
      { t: "Suchen", b: "Für das Minimum den Index merken. Echt kleiner sorgt dafür, dass der <b>erste</b> kleinste gewinnt." },
      { t: "Code", b: "<pre><code class=\"language-python\">def Spannweite(L):\n    if type(L) == list and L != []:\n        for e in L:\n            if type(e) != int and type(e) != float:\n                return None\n        i = 0\n        Max = L[0]\n        for k in range(len(L)):\n            if L[k] &lt; L[i]:\n                i = k\n            if L[k] &gt; Max:\n                Max = L[k]\n        return (Max - L[i], i)\n\nprint(Spannweite([4, 1, 9, 1]), Spannweite([5]), Spannweite([]), Spannweite([1, '2']))   # (8, 1) (0, 0) None None</code></pre>" }
    ]}},
    { h3: "Aufgabe 3 (15 Punkte): boolesche Funktion" },
    { steps: { title: "alle_gleich", task: "Schreibe eine boolesche Funktion <code>alle_gleich(LoT)</code>, die prüft, ob LoT eine Liste oder ein Tupel ist, und dann, ob alle Einträge gleich sind. Bei keinem oder einem Eintrag ist das Ergebnis True.", steps: [
      { t: "Idee", b: "Es reicht, jeden Eintrag mit dem ersten zu vergleichen. Eine Doppelschleife ist nicht nötig." },
      { t: "Code", b: "<pre><code class=\"language-python\">def alle_gleich(LoT):\n    if type(LoT) == list or type(LoT) == tuple:\n        for e in LoT:\n            if e != LoT[0]:\n                return False\n        return True\n\nprint(alle_gleich([3, 3, 3]), alle_gleich((1, 2)), alle_gleich([]), alle_gleich('aaa'))   # True False True None</code></pre>" },
      { t: "Warum kein IndexError bei []?", b: "Die Schleife läuft bei einer leeren Liste nie, <code>LoT[0]</code> wird also nicht gelesen." }
    ]}},
    { h3: "Aufgabe 4 (16 Punkte): Rekursion" },
    { steps: { title: "Rekursive Folge", task: R`$T_0 = 1$, $T_1 = 3$, $T_{2m} = T_m+1$ für $m\ge1$ und $T_{2m+1} = 2T_m-T_{m-1}$ für $m\ge1$. Schreibe eine rekursive Funktion <code>T(n)</code>.`, steps: [
      { t: "Anfangswerte", b: "n = 0 und n = 1" },
      { t: "Fälle", b: "m = n // 2 in beiden Fällen" },
      { t: "Code", b: "<pre><code class=\"language-python\">def T(n):\n    if n == 0:\n        return 1\n    if n == 1:\n        return 3\n    m = n // 2\n    if n % 2 == 0:\n        return T(m) + 1\n    return 2 * T(m) - T(m - 1)\n\nprint([T(n) for n in range(8)])   # [1, 3, 4, 5, 5, 5, 6, 6]</code></pre>" },
      { t: "Probe", b: R`$T_3$: m = 1, also $2\cdot3-1 = 5$. $T_5$: m = 2, also $2\cdot4-3 = 5$ ✓` }
    ]}},
    { h3: "Aufgabe 5 (11 Punkte): while-Schleife" },
    { steps: { title: "Zerlegung mit 10", task: R`Jede natürliche Zahl lässt sich als $n = 10^k\cdot m$ schreiben, wobei m nicht durch 10 teilbar ist. Schreibe <code>G(n)</code>, die das Paar (k, m) zurückgibt.`, steps: [
      { t: "Code", b: "<pre><code class=\"language-python\">def G(n):\n    k = 0\n    m = n\n    while m % 10 == 0:\n        m = m // 10\n        k = k + 1\n    return (k, m)\n\nprint(G(45000), G(37), G(100))   # (3, 45) (0, 37) (2, 1)</code></pre>" },
      { t: "Trace für 45000", b: "4500, k = 1 → 450, k = 2 → 45, k = 3 → Ende" }
    ]}},
    { h3: "Aufgabe 6 (8 + 5 Punkte): Klasse" },
    { steps: { title: "Klasse Strecke", task: "(a) Schreibe eine Klasse <code>Strecke</code> mit den Attributen <code>Laenge</code> und <code>Einheit</code>. Der Konstruktor hat zwei optionale Parameter La (default 0) und Eh (default 'm'). (b) Ergänze eine Methode <code>Wechsel2Fuss</code>, die eine Länge in Metern in Fuß umwandelt (1 ft = 0,3048 m) und die Einheit auf 'ft' setzt.", steps: [
      { t: "(a) Konstruktor", b: "default-Werte in der Kopfzeile, zwei Zuweisungen mit self" },
      { t: "(b) Methode", b: "Meter durch 0,3048 teilen, dann die Einheit ändern" },
      { t: "Code", b: "<pre><code class=\"language-python\">class Strecke:\n    def __init__(self, La=0, Eh='m'):\n        self.Laenge = La\n        self.Einheit = Eh\n\n    def Wechsel2Fuss(self):\n        if self.Einheit == 'm':\n            self.Laenge = self.Laenge / 0.3048\n            self.Einheit = 'ft'\n\ns = Strecke(100)\ns.Wechsel2Fuss()\nprint(round(s.Laenge, 2), s.Einheit)   # 328.08 ft</code></pre>" },
      { t: "Zusatz zum Üben", b: "Schreibe eine Methode <code>__lt__</code>, die zwei Strecken vergleicht. Achte darauf, dass beide dieselbe Einheit haben müssen." }
    ]}},
    { h3: "Zeitplan und Reihenfolge" },
    { list: ["Zuerst Aufgabe 1: viele kurze Punkte, danach ist man im Thema.", "Dann die Aufgaben, deren Muster du sicher kannst (while-Zerlegung, Klasse).", "Bei jeder Funktion sofort Kopfzeile und Typprüfung hinschreiben.", "Zum Schluss jede Funktion mit einem kleinen Beispiel und einem Sonderfall (leere Liste, n = 0 oder 1) durchspielen."] },
    { callout: "merke", title: "Kontrolle vor der Abgabe", body: "Doppelpunkte, Einrückung, <code>return</code> an der richtigen Stelle, <code>==</code> statt <code>=</code>, <code>//</code> statt <code>/</code>, <code>self.</code> vor jedem Attribut, Namen genau wie in der Aufgabe." }
  ]
});

CONTENT.oop.cheatsheet = {
  lead: "Links und rechts oben die Regeln für Aufgabe 1, danach fertige Muster zum Abwandeln. Auf dem Klausurblatt 2026 waren Unterlagen in Papierform zugelassen. Prüfe vor deinem Termin, ob das noch gilt.",
  sections: [
    { title: "1 · Aufgabe 1: Regeln", blocks: [
      { list: ["<code>/</code> immer float, <code>//</code> abrunden, <code>%</code> Rest. int mit float → float", "<code>**</code> von rechts, dann <code>* / // %</code> von links, dann <code>+ -</code>", "<code>(3)</code> ist int, <code>(3,)</code> ist Tupel", "Sequenz + gleiche Sequenz: verketten. Sequenz * int: wiederholen", "<code>int + tuple</code>, <code>list + tuple</code>, <code>str + int</code>, <code>seq * float</code>: <b>TypeError</b>", "Shell zeigt Strings mit Hochkommas, print ohne", "<code>int(2.9)</code> = 2 (schneidet ab), <code>str(1e3)</code> = '1000.0'"] }
    ]},
    { title: "2 · range und Slicing", blocks: [
      { list: ["<code>range(a, b, s)</code>: a, a+s, … <b>b nie dabei</b>", "<code>L[a:b:s]</code>: Indizes wie range, −1 ist der letzte", "s negativ: rückwärts. <code>L[::-1]</code> dreht um", "Index zu groß: IndexError. Slice zu groß: kein Fehler"] },
      { code: "list(range(2,14,3))     # [2, 5, 8, 11]\ntuple(range(24,3,-5))   # (24, 19, 14, 9, 4)\n[2,5,8,11,14,17,20,23,26][2:-1:3]        # [8, 17]\n(4,7,10,13,16,19,22,25,28)[-3:1:-2]      # (22, 16, 10)", lang: "python" }
    ]},
    { title: "3 · Typprüfung", blocks: [
      { code: "type(n) == int and n >= 0             # natürliche Zahl\ntype(x) == int or type(x) == float    # Zahl\ntype(L) == list and L != []           # nichtleere Liste\ntype(L) == list or type(L) == tuple   # Liste oder Tupel\nif type(e) != int and type(e) != float: return None", lang: "python" },
      { list: ["Ungültig: <b>and</b> bei <code>!=</code>. Gültig: <b>or</b> bei <code>==</code>", "„zurückgeben“ = return, nicht print. Ohne return: None"] }
    ]},
    { title: "4 · Fehlertypen", blocks: [
      { table: { head: ["Fehler", "Ursache"], rows: [
        ["TypeError", "falscher Typ, Tupel ändern, Liste als Schlüssel"],
        ["ValueError", "<code>int('2.5')</code>, falsche Anzahl beim Entpacken"],
        ["IndexError / KeyError", "Index / Schlüssel gibt es nicht"],
        ["AttributeError", "<code>(1,2).append(3)</code>"],
        ["NameError", "Name unbekannt"],
        ["ZeroDivisionError", "<code>5/0</code>, <code>5%0</code>"],
        ["RecursionError", "Abbruch fehlt"]
      ]}}
    ]},
    { title: "5 · Minimum und Maximum (2026, A2)", blocks: [
      { code: "def MinMax(L):\n    if type(L) == list and L != []:\n        for e in L:\n            if type(e) != int and type(e) != float:\n                return None\n        Min = Max = L[0]\n        for e in L:\n            if e < Min: Min = e\n            if e > Max: Max = e\n        return (Min, Max)", lang: "python" }
    ]},
    { title: "6 · Alle / mindestens einer (2026, A3)", blocks: [
      { code: "def alle_verschieden(LoT):\n    if type(LoT) == list or type(LoT) == tuple:\n        for i in range(len(LoT)):\n            for j in range(i + 1, len(LoT)):\n                if LoT[i] == LoT[j]:\n                    return False\n        return True      # Höhe der ersten for-Schleife!", lang: "python" },
      { list: ["alle: Gegenbeispiel → False, am Ende True", "mindestens einer: Treffer → True, am Ende False"] }
    ]},
    { title: "7 · Rekursion (2026, A4)", blocks: [
      { code: "def S(n):                  # Sternsche Folge\n    if n == 0: return 0\n    if n == 1: return 1\n    m = n // 2             # nie n / 2\n    if n % 2 == 0:\n        return S(m)\n    return S(m) + S(m + 1)\ndef fak(n):\n    if n == 0: return 1\n    return n * fak(n - 1)\ndef ggT(a, b):\n    if b == 0: return a\n    return ggT(b, a % b)", lang: "python" }
    ]},
    { title: "8 · while-Zerlegung (2026, A5) und Schleifen", blocks: [
      { code: "def F(n):                  # n = 2**k * m\n    k = 0\n    m = n\n    while m % 2 == 0:\n        m = m // 2\n        k = k + 1\n    return (k, m)\ndef ggT_while(a, b):\n    while b != 0: a, b = b, a % b\n    return a\ndef Fib(n):\n    a, b = 0, 1\n    for k in range(n): a, b = b, a + b\n    return a", lang: "python" }
    ]},
    { title: "9 · Klasse (2026, A6)", blocks: [
      { code: "class Temperatur:\n    def __init__(self, Mz=0, Eh='°C'):\n        self.Maßzahl = Mz\n        self.Einheit = Eh\n    def Wechsel2Fahrenheit(self):\n        if self.Einheit == '°C':\n            self.Maßzahl = 1.8 * self.Maßzahl + 32\n            self.Einheit = '°F'\n    def __str__(self):     # für print, String zurückgeben\n        return str(self.Maßzahl) + ' ' + self.Einheit\nt = Temperatur(100)\nt.Wechsel2Fahrenheit()\nprint(t)                   # 212.0 °F", lang: "python" }
    ]},
    { title: "10 · Vererbung und Operatoren", blocks: [
      { code: "class Location:\n    def __init__(self, lon, lat):\n        self.longitude = lon\n        self.latitude = lat\nclass Mountain(Location):\n    def __init__(self, lon, lat, height):\n        Location.__init__(self, lon, lat)\n        self.height = height\n    def __lt__(self, other):       # a < b, sorted, min, max\n        return self.height < other.height", lang: "python" },
      { p: "<code>+</code> __add__, <code>-</code> __sub__, <code>*</code> __mul__, <code>/</code> __truediv__, <code>**</code> __pow__, <code>==</code> __eq__, <code>&lt;=</code> __le__, <code>&gt;</code> __gt__, <code>a()</code> __call__" }
    ]},
    { title: "11 · Dictionary (2024, A2 und A4)", blocks: [
      { code: "def Zeichenpositionen(z):\n    D = {}\n    for k in range(len(z)):\n        if z[k] not in D:\n            D[z[k]] = [k]\n        else:\n            D[z[k]].append(k)\n    return D", lang: "python" },
      { list: ["Schlüssel erlaubt: int, float, str, tuple. <b>Nicht:</b> list, dict, set", "<code>in</code> prüft Schlüssel. <code>D.get(k, ersatz)</code>, <code>del D[k]</code>", "<code>for k in D:</code>, <code>for k, w in D.items():</code>", "<code>{}</code> ist dict, leeres Set: <code>set()</code>"] }
    ]},
    { title: "12 · while umschreiben (2024, A3)", blocks: [
      { code: "def Teilerliste(n):\n    L = []\n    for k in range(1, n + 1):      # statt while True/break\n        if n % k == 0:             # statt continue\n            L.append(k)\n    return L", lang: "python" },
      { list: ["Startwert bei der ersten Benutzung, Endwert + 1", "rückwärts bis 1: <code>range(n, 0, -1)</code>", "break in einer Funktion: durch return ersetzen"] }
    ]},
    { title: "13 · Kurze Funktionen (2024, A5 bis A7)", blocks: [
      { code: "def sgn(x):\n    if type(x) == int or type(x) == float:\n        if x < 0: return -1\n        elif x == 0: return 0\n        else: return 1\ndef ist_Schaltjahr(jjjj=2024):\n    return (jjjj%4 == 0 and jjjj%100 != 0) or jjjj%400 == 0\ndef Quersumme(n=0):\n    if type(n) == int and n >= 0:\n        s = 0\n        for z in str(n):\n            s = s + int(z)\n        return s", lang: "python" }
    ]},
    { title: "14 · Listen und Strings", blocks: [
      { list: ["<code>L.append(x)</code>, <code>L.insert(i, x)</code>, <code>L.extend(M)</code>, <code>L.pop()</code>, <code>del L[i]</code>", "<code>L.sort()</code> gibt None, <code>sorted(L)</code> neue Liste", "<code>b = a</code> ist dieselbe Liste, <code>b = a[:]</code> eine Kopie", "<code>s.lower() s.upper() s.replace(a, b) s.count(a) s.index(a) s.split(';')</code>", "Palindrom: <code>s == s[::-1]</code>. Strings und Tupel sind unveränderbar", "<code>[x**2 for x in L if x > 0]</code>", "<code>'{0:.2f}'.format(x)</code>, <code>round(x, 2)</code>"] },
      { code: "def ist_prim(n):\n    if n < 2: return False\n    for t in range(2, int(n**0.5) + 1):\n        if n % t == 0: return False\n    return True", lang: "python" }
    ]},
    { title: "15 · Dateien und Ausnahmen", blocks: [
      { code: R`with open('p.txt', 'w') as fo:     # 'a' anhängen, 'r' lesen
    fo.write('P1' + ';' + str(4.5) + '\n')
D = {}
with open('p.txt') as fo:
    for zeile in fo:
        t = zeile.strip().split(';')
        D[t[0]] = float(t[1])
try:
    x = 1 / float('0')
except ZeroDivisionError:
    x = None
# auslösen: raise ValueError('Text')`, lang: "python" }
    ]},
    { title: "16 · Geometrie und Kontrolle", blocks: [
      { code: "from math import atan2, degrees, radians, pi\nr = (3**2 + 4**2)**0.5             # 5.0\nphi = degrees(atan2(4, 3))         # erst y, dann x\ngon = 45 / 0.9                     # Grad in Gon", lang: "python" },
      { list: ["Dreieck: <code>a &lt; b + c and b &lt; a + c and c &lt; a + b</code>", R`Fläche: $\tfrac12(x_A(y_B-y_C)+x_B(y_C-y_A)+x_C(y_A-y_B))$`, "<b>Vor der Abgabe:</b> Doppelpunkte, Einrückung, return-Höhe, <code>==</code>, <code>//</code>, <code>self.</code>, Namen wie in der Aufgabe, leere Liste und n = 0 testen"] }
    ]}
  ]
};
})();
