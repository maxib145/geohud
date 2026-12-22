/* Angewandte Informatik – Interaktives Lernskript + Klausur-Cheatsheet
   Teil 1 OOP mit Python und PyQt5 (Kapitel 1 bis 13), Teil 2 Webprogrammierung (14 bis 24).
   Die IDs ai-… dürfen sich nicht ändern (Lesefortschritt).
   Quellen: Folien und Übungsblätter Python/PyQt5, Kurs Webprogrammierung WS 2026/27. Alle Programme und Ausgaben sind ausgeführt und geprüft. */
window.CONTENT = window.CONTENT || {};
(function(){
const R = String.raw;
CONTENT.ai = {
  title: "Angewandte Informatik",
  lead: "Die Prüfung hat zwei Hälften: Klassen und Oberflächen mit Python (Kapitel 1 bis 13) und Webprogrammierung mit HTML, CSS und JavaScript (14 bis 24). Alle drei Übungsblätter sind vollständig gelöst.",
  sources: [
    "Folien OOP mit Python, Teil 2 (Intro, 01 bis 05)",
    "Übungsblätter 01, 02 und 03",
    "Kurs Webprogrammierung, Kapitel 01 bis 06 mit Kursfragen, WS 2026/27"
  ],
  chapters: []
};
const C = CONTENT.ai.chapters;

C.push({
  id: "ai-01-ueberblick", title: "Prüfung und Überblick",
  intro: "Die Klausur besteht aus zwei Hälften mit zwei Prüfern. Hier steht, was in welcher Hälfte drankommt und wofür das Fach überhaupt gut ist.",
  sources: ["E-Learning-Kurse Angewandte Informatik und Webprogrammierung (WS 2026/27)", "Studienplan Webprogrammierung", "Folien Intro"],
  blocks: [
    { h3: "So ist die Prüfung aufgebaut" },
    { table: { head: ["", "Teil Python und GUI", "Teil Webprogrammierung"], rows: [
      ["Prüfer", "Prof. Dr. Keller", "Stefan Sauer"],
      ["Anteil", "rund 50 %", "50 %"],
      ["Form", "schriftlich", "elektronisch mit EvaExam"],
      ["Hilfsmittel", "im Kurs nicht genannt", "keine"],
      ["Inhalt", "Klassen, Vererbung, PyQt5 (Übungsblätter 1 bis 3)", "Theorie und Codeverständnis zu HTML, CSS, JavaScript"],
      ["Hier im Skript", "Kapitel 1 bis 13", "Kapitel 14 bis 24"]
    ]}},
    { p: "Zusammen dauert die Prüfung 90 Minuten. Rechne also mit etwa 45 Minuten je Teil." },
    { callout: "info", title: "Bonus im Webteil", body: "Eine anerkannte Portfolioseite (eigener Onepager) verbessert das Prüfungsergebnis um eine Teilnotenstufe (§ 29 APO)." },
    { callout: "merke", title: "Keine Altklausur gefunden", body: "Weder in den lokalen Unterlagen noch im E-Learning liegt eine alte Klausur. Die Aufgabentypen hier folgen deshalb den Fragen auf den Folien, den Übungsblättern und den als klausurrelevant markierten Quizfragen." },
    { h3: "Was Angewandte Informatik macht" },
    { p: "Sie entwickelt Werkzeuge für praktische Aufgaben anderer Fächer. Auf den Folien stehen drei Gebiete:" },
    { list: ["<b>Datenverarbeitung:</b> vor allem große Datenmengen. Werkzeuge sind Excel (Formeln, Makros, VBA), Datenbanken (SQL) und Python. Ein GIS verbindet beides.", "<b>Computergrafik:</b> Daten sichtbar machen, 3D-Szenen auf dem 2D-Bildschirm, grafische Oberflächen (GUI).", "<b>Simulation:</b> reale Vorgänge im Rechner nachbilden."] },
    { h3: "API: fertige Funktionen nutzen" },
    { callout: "def", title: "API", body: "Application Programming Interface: eine Schnittstelle, über die ein Programm Funktionen einer anderen Anwendung aufruft." },
    { p: "Beispiel: Viele Werkzeuge von ArcGIS lassen sich aus Python aufrufen. Statt ein Problem neu zu programmieren, sucht man eine fertige Lösung und spricht deren API an. Besonders verbreitet sind dafür Python und JavaScript, also genau die beiden Sprachen dieses Fachs." },
    { h3: "Lernplan" },
    { recipe: { title: "Reihenfolge, wenn die Zeit knapp ist", steps: ["Kapitel 2 bis 6: Klassen und Vererbung. Das ist die Grundlage für alle Python-Aufgaben.", "Kapitel 10 bis 12: die drei Übungsblätter selbst lösen, dann vergleichen.", "Kapitel 16 bis 18 und 20 bis 23: HTML, CSS und JavaScript mit allen Fragen.", "Kapitel 14, 15 und 19: Theorie zum Auswendiglernen.", "Kapitel 13 und 24: Klausurtraining auf Zeit."] } },
    { quiz: [
      { type: "mc", q: "Was ist eine API?", options: ["Eine Schnittstelle, über die Programme Funktionen einer Anwendung aufrufen", "Ein Datenbanksystem", "Ein Zeichensatz", "Ein Bauteil der Grafikkarte"], answer: 0, explain: "Application Programming Interface. Beispiel: ArcGIS-Werkzeuge aus Python aufrufen." },
      { type: "mc", q: "Welche Hilfsmittel sind im Webteil erlaubt?", options: ["keine", "ein handgeschriebenes Blatt", "das Skript", "Internet"], answer: 0, explain: "Der Webteil läuft elektronisch mit EvaExam ohne Hilfsmittel." },
      { type: "mc", q: "Welches Werkzeug gehört nicht zur Datenverarbeitung im engeren Sinn?", options: ["Qt Designer", "SQL", "Excel mit VBA", "Python"], answer: 0, explain: "Der Qt Designer baut grafische Oberflächen." }
    ]}
  ]
});

C.push({
  id: "ai-02-klassen", title: "Klassen, Objekte, Instanzen",
  intro: "Eine Klasse ist der Bauplan, eine Instanz das fertige Objekt. Wer __init__ und self sicher schreibt, hat die halbe Python-Aufgabe schon gelöst.",
  sources: ["Folien 01: Objekte, Klassen, Instanzen"],
  blocks: [
    { h3: "Alles ist ein Objekt" },
    { p: "Objekte haben <b>Attribute</b> (Daten) und <b>Methoden</b> (Funktionen). Beides erreichst du mit einem Punkt." },
    { code: "L = [3, 1]\nL.append(2)\nprint(L)\nx = 5\nx.append(2)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "[3, 1, 2]\nAttributeError: 'int' object has no attribute 'append'", lang: "plaintext" },
    { p: "Eine Liste kennt <code>append</code>, eine ganze Zahl nicht. Den AttributeError bekommst du immer, wenn es das Attribut hinter dem Punkt nicht gibt." },
    { h3: "Eine eigene Klasse" },
    { code: "import math\n\nclass Point:\n    \"\"\"Punkt in der Ebene\"\"\"\n    def __init__(self, x=0, y=0):\n        self.x = x\n        self.y = y\n\n    def dist_to(self, other):\n        dx = self.x - other.x\n        dy = self.y - other.y\n        return math.sqrt(dx**2 + dy**2)\n\np1 = Point(3, 0)\np2 = Point(0, 4)\nprint(p1.dist_to(p2))\nprint(Point.__doc__)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "5.0\nPunkt in der Ebene", lang: "plaintext" },
    { table: { head: ["Baustein", "Bedeutung"], rows: [
      ["<code>class Point:</code>", "Name der Klasse, üblich mit großem Anfangsbuchstaben"],
      ["<code>\"\"\"…\"\"\"</code>", "Docstring, abrufbar über <code>Point.__doc__</code>"],
      ["<code>__init__</code>", "Konstruktor, läuft automatisch bei <code>Point(3, 0)</code>"],
      ["<code>self</code>", "die Instanz selbst, immer der erste Parameter jeder Methode"],
      ["<code>self.x = x</code>", "legt ein Attribut der Instanz an"],
      ["<code>p1.dist_to(p2)</code>", "Aufruf: <code>p1</code> wird zu <code>self</code>, <code>p2</code> zu <code>other</code>"]
    ]}},
    { callout: "trap", title: "self vergessen", body: "Fehlt <code>self</code> in der Kopfzeile einer Methode, kommt beim Aufruf ein TypeError. Fehlt <code>self.</code> vor dem Attribut, entsteht nur eine lokale Variable, die nach der Methode verschwindet." },
    { h3: "Klasse oder Instanz?" },
    { figure: "<svg viewBox=\"0 0 560 190\" role=\"img\" aria-label=\"Eine Klasse Point als Bauplan, daraus zwei Instanzen mit eigenen Werten\" style=\"width:100%;max-width:560px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"20\" y=\"45\" width=\"170\" height=\"100\" rx=\"8\"/><text x=\"105\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Klasse Point</text><text x=\"105\" y=\"97\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">x, y</text><text x=\"105\" y=\"122\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">dist_to()</text><path d=\"M195 80 L330 45 M195 110 L330 145\"/><path d=\"M322 41 L331 45 L324 52 M324 138 L331 145 L322 149\"/><rect x=\"340\" y=\"15\" width=\"190\" height=\"60\" rx=\"8\"/><text x=\"435\" y=\"38\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Instanz p1</text><text x=\"435\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">x = 3, y = 0</text><rect x=\"340\" y=\"115\" width=\"190\" height=\"60\" rx=\"8\"/><text x=\"435\" y=\"138\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Instanz p2</text><text x=\"435\" y=\"161\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">x = 0, y = 4</text></svg>", caption: "Ein Bauplan, viele Objekte. Jede Instanz hat eigene Attributwerte." },
    { code: "class Point:\n    pass\n\np = Point()\np.x = 3\np.y = 4\nprint(isinstance(p, Point))\nprint(isinstance(3, Point))\nprint((p.x**2 + p.y**2)**0.5)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "True\nFalse\n5.0", lang: "plaintext" },
    { p: "Attribute darf man auch nachträglich von außen anlegen. Sauberer ist es, alle im Konstruktor zu setzen, dann hat jede Instanz garantiert dieselben." },
    { steps: { title: "Eine Klasse nach Text schreiben", task: "Schreibe eine Klasse <code>Kfz</code> mit Anzahl der Räder, Anzahl der Türen und einer Farbe. Die Farbe ist am Anfang <code>'weiß'</code> und lässt sich mit <code>lackieren</code> ändern.", steps: [
      { t: "Attribute und Parameter trennen", b: "Räder und Türen kommen beim Erzeugen von außen, also Parameter. Die Farbe hat einen festen Startwert, also kein Parameter." },
      { t: "Konstruktor", b: "<pre><code class=\"language-python\">class Kfz:\n    def __init__(self, r, t):\n        self.raeder = r\n        self.tueren = t\n        self.farbe = 'weiß'</code></pre>" },
      { t: "Methode", b: "Sie bekommt die neue Farbe und schreibt sie in das Attribut:<pre><code class=\"language-python\">    def lackieren(self, f):\n        self.farbe = f</code></pre>" },
      { t: "Testen", b: "<pre><code class=\"language-python\">auto = Kfz(4, 5)\nauto.lackieren('rot')\nprint(auto.raeder, auto.tueren, auto.farbe)</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">4 5 rot</code></pre>" }
    ]}},
    { quiz: [
      { type: "mc", q: "Wie erzeugt man eine Instanz richtig?", code: "class Kfz:\n    def __init__(self, r, t):\n        self.raeder = r\n        self.tueren = t", options: ["<code>auto = Kfz(4, 5)</code>", "<code>auto = Kfz(self, 4, 5)</code>", "<code>auto = Kfz.__init__(4, 5)</code>", "<code>Kfz auto(4, 5)</code>"], answer: 0, explain: "self setzt Python selbst ein." },
      { type: "mc", q: "Welche Methode ändert die Farbe dauerhaft?", code: "# in der Klasse Kfz", options: ["<code>def lackieren(self, f): self.farbe = f</code>", "<code>def lackieren(f): self.farbe = f</code>", "<code>def lackieren(self, f): farbe = f</code>", "<code>def lackieren(self): farbe = self.f</code>"], answer: 0, explain: "Nur mit self als erstem Parameter und self. vor dem Attribut." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class Konto:\n    def __init__(self, stand):\n        self.stand = stand\n    def einzahlen(self, b):\n        self.stand = self.stand + b\n\na = Konto(10)\nb = Konto(20)\na.einzahlen(5)\nprint(a.stand, b.stand)", options: ["<code>15 20</code>", "<code>15 25</code>", "<code>10 20</code>", "<code>25 25</code>"], answer: 0, explain: "Jede Instanz hat ihr eigenes Attribut stand." },
      { type: "bug", q: "In welcher Zeile steckt der Fehler?", lines: ["class Kreis:", "    def __init__(self, r):", "        self.r = r", "    def flaeche():", "        return 3.14 * self.r**2"], answer: 3, explain: "flaeche braucht self als Parameter. Beim Aufruf k.flaeche() übergibt Python die Instanz automatisch." },
      { type: "mc", q: "Richtig oder falsch? Eine Klasse kann beliebig viele Instanzen haben.", options: ["richtig", "falsch"], answer: 0, explain: "Die Klasse ist nur der Bauplan." },
      { type: "mc", q: "Was liefert <code>isinstance(p, Point)</code>?", options: ["True, wenn p ein Objekt der Klasse Point ist", "die Klasse von p als Text", "immer True", "die Anzahl der Instanzen"], answer: 0, explain: "isinstance prüft die Zugehörigkeit und gibt einen Wahrheitswert zurück." }
    ]}
  ]
});

C.push({
  id: "ai-03-referenzen", title: "Referenzen und Kopien",
  intro: "Eine Zuweisung kopiert kein Objekt. Zwei Namen können auf dieselbe Instanz zeigen, und genau das wird gern gefragt.",
  sources: ["Folien 01: Instanzen sind veränderbar"],
  blocks: [
    { h3: "Zwei Namen, ein Objekt" },
    { code: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np1 = Point(3, 0)\np2 = p1\np2.y = 4\nprint(p1.y)\nprint(p1 is p2)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "4\nTrue", lang: "plaintext" },
    { figure: "<svg viewBox=\"0 0 560 170\" role=\"img\" aria-label=\"p1 und p2 zeigen auf dasselbe Objekt, eine tiefe Kopie zeigt auf ein eigenes Objekt\" style=\"width:100%;max-width:560px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><text x=\"40\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">p1</text><text x=\"40\" y=\"115\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">p2</text><path d=\"M60 46 L150 66 M60 110 L150 88\"/><path d=\"M141 60 L151 67 L141 71 M141 83 L151 87 L144 95\"/><rect x=\"158\" y=\"45\" width=\"120\" height=\"62\" rx=\"8\"/><text x=\"218\" y=\"82\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">x = 3, y = 4</text><text x=\"160\" y=\"150\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">p2 = p1</text><text x=\"335\" y=\"50\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">p1</text><text x=\"335\" y=\"115\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">p3</text><path d=\"M355 46 H415 M355 111 H415\"/><path d=\"M407 41 L416 46 L407 51 M407 106 L416 111 L407 116\"/><rect x=\"422\" y=\"25\" width=\"120\" height=\"42\" rx=\"8\"/><text x=\"482\" y=\"51\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">x = 3, y = 4</text><rect x=\"422\" y=\"90\" width=\"120\" height=\"42\" rx=\"8\"/><text x=\"482\" y=\"116\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">x = 3, y = 4</text><text x=\"440\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">p3 = copy.deepcopy(p1)</text></svg>", caption: "Links: Alias. Rechts: echte Kopie." },
    { callout: "def", title: "Alias", body: "Nach <code>p2 = p1</code> sind beide Namen Verweise auf dieselbe Instanz. Jede Änderung über den einen Namen siehst du auch über den anderen." },
    { h3: "Echte Kopie mit copy" },
    { code: "import copy\n\nclass Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np1 = Point(3, 0)\np3 = copy.deepcopy(p1)\np3.y = 4\nprint(p1.y, p3.y)\nprint(p1 is p3)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "0 4\nFalse", lang: "plaintext" },
    { p: "<code>copy.copy</code> kopiert nur die oberste Ebene. Enthält ein Objekt selbst Listen oder andere Objekte, brauchst du <code>copy.deepcopy</code>." },
    { h3: "Objekte als Argument" },
    { p: "Auch beim Funktionsaufruf wird nur der Verweis übergeben. Eine Funktion kann das übergebene Objekt also verändern:" },
    { code: "class Point:\n    def __init__(self, x):\n        self.x = x\n\ndef verschieben(p):\n    p.x = p.x + 10\n\ndef ersetzen(p):\n    p = Point(99)\n\na = Point(1)\nverschieben(a)\nersetzen(a)\nprint(a.x)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "11", lang: "plaintext" },
    { callout: "merke", title: "Ändern oder neu zuweisen", body: "<code>p.x = …</code> ändert das Objekt und wirkt nach außen. <code>p = …</code> hängt nur den lokalen Namen um und wirkt nicht nach außen." },
    { quiz: [
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A:\n    pass\n\na = A()\na.w = 1\nb = a\nb.w = 7\nprint(a.w + b.w)", options: ["<code>14</code>", "<code>8</code>", "<code>2</code>", "<code>AttributeError</code>"], answer: 0, explain: "a und b sind dasselbe Objekt, beide haben w = 7." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "import copy\nx = [1, 2]\ny = x\nz = copy.deepcopy(x)\nx.append(3)\nprint(len(y), len(z))", options: ["<code>3 2</code>", "<code>2 2</code>", "<code>3 3</code>", "<code>2 3</code>"], answer: 0, explain: "y ist ein Alias, z eine unabhängige Kopie." },
      { type: "mc", q: "Wie prüft man, ob zwei Namen auf dasselbe Objekt zeigen?", options: ["<code>a is b</code>", "<code>a = b</code>", "<code>isinstance(a, b)</code>", "<code>a.copy(b)</code>"], answer: 0, explain: "is vergleicht die Identität, == den Wert." },
      { type: "mc", q: "Richtig oder falsch? Nach <code>p2 = p1</code> hat p2 eigene Attribute.", options: ["richtig", "falsch"], answer: 1, explain: "Beide Namen zeigen auf dieselbe Instanz." }
    ]}
  ]
});

C.push({
  id: "ai-04-spezial", title: "Spezielle Methoden und Klassenvariablen",
  intro: "Methoden mit doppelten Unterstrichen bestimmen, was print, + und &lt; mit eigenen Objekten machen.",
  sources: ["Folien 02: Spezielle Attribute und Methoden"],
  blocks: [
    { h3: "Klassenvariablen zählen Instanzen" },
    { code: "class Messung:\n    anzahl = 0              # gehört der Klasse\n    def __init__(self):\n        self.nummer = Messung.anzahl    # gehört der Instanz\n        Messung.anzahl += 1\n\na = Messung()\nb = Messung()\nc = Messung()\nprint('Es gibt', Messung.anzahl, 'Messungen.')\nprint(b.nummer)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "Es gibt 3 Messungen.\n1", lang: "plaintext" },
    { callout: "trap", title: "Nummern beginnen hier bei 0", body: "Zuerst wird der alte Zählerstand gemerkt, dann erhöht. Die zweite Instanz bekommt deshalb die Nummer 1." },
    { table: { head: ["", "Klassenvariable", "Instanzattribut"], rows: [
      ["angelegt", "direkt in der Klasse", "mit <code>self.</code> in einer Methode"],
      ["Zugriff", "<code>Messung.anzahl</code>", "<code>a.nummer</code>"],
      ["Wert", "für alle gleich", "für jede Instanz eigen"]
    ]}},
    { h3: "print mit __str__" },
    { code: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __str__(self):\n        return f'({self.x},{self.y})'\n\np = Point(3, 4)\nprint(p)\nprint('Punkt ' + str(p))", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "(3,4)\nPunkt (3,4)", lang: "plaintext" },
    { p: "Ohne <code>__str__</code> erscheint so etwas wie <code>&lt;__main__.Point object at 0x000001F…&gt;</code>." },
    { callout: "trap", title: "return statt print", body: "<code>__str__</code> muss einen <b>String zurückgeben</b>. Wer darin nur <code>print</code> aufruft, bekommt einen TypeError, weil <code>None</code> zurückkommt." },
    { h3: "Operatoren überladen" },
    { table: { head: ["Schreibweise", "aufgerufene Methode", "liefert meist"], rows: [
      ["<code>a + b</code>", "<code>a.__add__(b)</code>", "neues Objekt"],
      ["<code>a - b</code>", "<code>a.__sub__(b)</code>", "neues Objekt"],
      ["<code>a * b</code>", "<code>a.__mul__(b)</code>", "neues Objekt oder Zahl"],
      ["<code>a == b</code>", "<code>a.__eq__(b)</code>", "True oder False"],
      ["<code>a &lt; b</code>", "<code>a.__lt__(b)</code>", "True oder False"],
      ["<code>print(a)</code>, <code>str(a)</code>", "<code>a.__str__()</code>", "String"],
      ["<code>a.x = 5</code>", "<code>a.__setattr__('x', 5)</code>", "nichts"]
    ]}},
    { code: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __add__(self, other):\n        return Point(self.x + other.x, self.y + other.y)\n    def __lt__(self, other):\n        return self.x**2 + self.y**2 < other.x**2 + other.y**2\n\np1 = Point(1, 1)\np2 = Point(2, 3)\np3 = p1 + p2\nprint(p3.x, p3.y)\nprint(p1 < p2)\nprint(min([p3, p2, p1]).x)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "3 4\nTrue\n1", lang: "plaintext" },
    { p: "Mit <code>__lt__</code> funktionieren auch <code>min</code>, <code>sorted</code> und <code>list.sort</code>." },
    { h3: "Rein oder unrein" },
    { callout: "def", title: "Reine Funktion", body: "Sie verändert ihre Argumente nicht und hat keine Nebenwirkungen. Das Ergebnis steckt allein im Rückgabewert." },
    { code: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __add__(self, other):       # unrein!\n        other.x += self.x\n        other.y += self.y\n        return other\n\np1 = Point(1, 1)\np2 = Point(2, 3)\np3 = p1 + p2\nprint(p2.x, p2.y)\nprint(p3 is p2)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "3 4\nTrue", lang: "plaintext" },
    { p: "Hier wird <code>p2</code> beim Addieren verändert und ist danach dasselbe Objekt wie <code>p3</code>. Bei <code>a + b</code> erwartet niemand, dass sich <code>b</code> ändert. Gib deshalb immer ein neues Objekt zurück." },
    { steps: { title: "Rein machen", task: "Wandle die unreine Addition in eine reine um.", steps: [
      { t: "Problem finden", b: "<code>other.x += …</code> schreibt in das Argument." },
      { t: "Neue Werte berechnen", b: "<code>self.x + other.x</code> und <code>self.y + other.y</code> nur lesen." },
      { t: "Neues Objekt zurückgeben", b: "<code>return Point(self.x + other.x, self.y + other.y)</code>" }
    ]}},
    { quiz: [
      { type: "mc", q: "Was gibt das Programm aus?", code: "class Z:\n    n = 0\n    def __init__(self):\n        Z.n += 2\n\na = Z()\nb = Z()\nprint(Z.n, a.n)", options: ["<code>4 4</code>", "<code>2 2</code>", "<code>4 2</code>", "<code>4 0</code>"], answer: 0, explain: "a hat kein eigenes n, deshalb findet Python die Klassenvariable." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class T:\n    def __init__(self, g):\n        self.g = g\n    def __str__(self):\n        return str(self.g) + ' °C'\n\nprint(T(20))", options: ["<code>20 °C</code>", "<code>T(20)</code>", "<code>20</code>", "<code>&lt;__main__.T object&gt;</code>"], answer: 0, explain: "print ruft __str__ auf." },
      { type: "mc", q: "Welche Methode muss man schreiben, damit <code>r1 &lt; r2</code> funktioniert?", options: ["<code>__lt__</code>", "<code>__le__</code>", "<code>__min__</code>", "<code>__less__</code>"], answer: 0, explain: "lt steht für less than." },
      { type: "bug", q: "Welche Zeile macht die Addition unrein?", lines: ["def __add__(self, other):", "    self.x = self.x + other.x", "    return Point(self.x, self.y + other.y)"], answer: 1, explain: "Hier wird self.x überschrieben, also der linke Summand verändert." },
      { type: "mc", q: "Richtig oder falsch? <code>__str__</code> darf den Text einfach mit print ausgeben.", options: ["richtig", "falsch"], answer: 1, explain: "Die Methode muss einen String zurückgeben." },
      { type: "mc", q: "Wo steht eine Klassenvariable?", options: ["direkt im Klassenrumpf, außerhalb der Methoden", "in <code>__init__</code> mit <code>self.</code>", "außerhalb der Klasse", "in <code>__str__</code>"], answer: 0, explain: "Zugriff über den Klassennamen, etwa Messung.anzahl." }
    ]}
  ]
});

C.push({
  id: "ai-05-vererbung", title: "Vererbung",
  intro: "Eine abgeleitete Klasse übernimmt alles von ihrer Basisklasse und ergänzt oder ändert, was sie braucht.",
  sources: ["Folien 03: Vererbung und Polymorphie"],
  blocks: [
    { h3: "Grundprinzip" },
    { code: "class A:\n    def __init__(self, x):\n        self.x = x\n    def doppelt(self):\n        return str(self.x) * 2\n\nclass B(A):\n    def dreifach(self):\n        return str(self.x) * 3\n\nb = B(42)\nprint(b.doppelt())\nprint(b.dreifach())", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "4242\n424242", lang: "plaintext" },
    { list: ["<code>class B(A)</code>: B erbt von A. A heißt Basis-, Ober- oder Superklasse, B abgeleitete oder Unterklasse.", "B hat keinen eigenen Konstruktor, also läuft der von A.", "Ein String mal 2 wird wiederholt, nicht verdoppelt. Darum 4242 und nicht 84."] },
    { h3: "Methoden überschreiben" },
    { code: "class A:\n    def __init__(self, x):\n        self.x = x\n    def doppelt(self):\n        return str(self.x) * 2\n\nclass B(A):\n    def doppelt(self):\n        return float(self.x) * 2\n\nprint(A(42).doppelt())\nprint(B(42).doppelt())", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "4242\n84.0", lang: "plaintext" },
    { callout: "merke", title: "Suchreihenfolge", body: "Python sucht eine Methode zuerst in der Klasse der Instanz, dann in der Basisklasse, dann in deren Basisklasse. Die erste gefundene gewinnt." },
    { h3: "Konstruktor der Basisklasse aufrufen" },
    { p: "Hat die Unterklasse einen eigenen Konstruktor, läuft der der Basisklasse <b>nicht</b> mehr automatisch. Du musst ihn selbst aufrufen:" },
    { code: "class Kfz:\n    def __init__(self, r, t):\n        self.raeder = r\n        self.tueren = t\n    def anz_raeder(self):\n        return self.raeder\n\nclass Pkw(Kfz):\n    def __init__(self, t):\n        Kfz.__init__(self, 4, t)\n\ngolf = Pkw(5)\nprint(golf.anz_raeder(), golf.tueren)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "4 5", lang: "plaintext" },
    { table: { head: ["Schreibweise", "Hinweis"], rows: [
      ["<code>Kfz.__init__(self, 4, t)</code>", "Stil der Folien. <code>self</code> muss mit übergeben werden."],
      ["<code>super().__init__(4, t)</code>", "gleichwertig, hier ohne <code>self</code>"]
    ]}},
    { callout: "trap", title: "Konstruktor vergessen", body: "Ohne den Aufruf fehlen die Attribute der Basisklasse. <code>golf.anz_raeder()</code> endet dann mit einem AttributeError." },
    { h3: "Mehrfachvererbung" },
    { code: "class A:\n    def __init__(self):\n        print('Konstruktor A')\n\nclass B:\n    def __init__(self):\n        print('Konstruktor B')\n\nclass C(A, B):\n    pass\n\nc = C()", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "Konstruktor A", lang: "plaintext" },
    { p: "Bei <code>class C(A, B)</code> entscheidet die Reihenfolge in der Klammer: A wird vor B durchsucht. Nur ein Konstruktor läuft." },
    { steps: { title: "Vererbung nachverfolgen", task: "Was gibt das Programm aus?<pre><code class=\"language-python\">class A:\n    def f(self):\n        return 'A'\n    def g(self):\n        return self.f() + '!'\n\nclass B(A):\n    def f(self):\n        return 'B'\n\nprint(B().g())</code></pre>", steps: [
      { t: "g suchen", b: "B hat kein g, also nimmt Python das g aus A." },
      { t: "self klären", b: "<code>self</code> ist weiterhin die Instanz von <b>B</b>, auch wenn der Code in A steht." },
      { t: "f suchen", b: "<code>self.f()</code> beginnt die Suche in B und findet dort f, Ergebnis 'B'." },
      { t: "Ergebnis", b: "<pre><code class=\"language-python\">print(B().g())</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">B!</code></pre>" }
    ]}},
    { quiz: [
      { type: "mc", q: "Was gibt das Programm aus?", code: "class X:\n    def wert(self):\n        return 1\n\nclass Y(X):\n    def wert(self):\n        return X.wert(self) + 10\n\nprint(Y().wert())", options: ["<code>11</code>", "<code>1</code>", "<code>10</code>", "<code>RecursionError</code>"], answer: 0, explain: "X.wert(self) ruft ausdrücklich die Methode der Basisklasse auf." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A:\n    def __init__(self):\n        self.a = 1\n\nclass B(A):\n    def __init__(self):\n        self.b = 2\n\nb = B()\nprint(hasattr(b, 'a'), hasattr(b, 'b'))", options: ["<code>False True</code>", "<code>True True</code>", "<code>True False</code>", "<code>False False</code>"], answer: 0, explain: "Der Konstruktor von A wurde nicht aufgerufen." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A:\n    def name(self): return 'A'\nclass B:\n    def name(self): return 'B'\nclass C(B, A):\n    pass\nprint(C().name())", options: ["<code>B</code>", "<code>A</code>", "<code>AB</code>", "<code>C</code>"], answer: 0, explain: "Die Reihenfolge in der Klammer zählt, B steht zuerst." },
      { type: "mc", q: "Welche Zeile gehört in den Konstruktor von Pkw?", code: "class Pkw(Kfz):\n    def __init__(self, t):\n        ...", options: ["<code>Kfz.__init__(self, 4, t)</code>", "<code>Kfz.__init__(4, t)</code>", "<code>Kfz(4, t)</code>", "<code>self.Kfz(4, t)</code>"], answer: 0, explain: "Beim Aufruf über den Klassennamen muss self ausdrücklich dabei sein." },
      { type: "mc", q: "Richtig oder falsch? Eine Instanz der Unterklasse ist auch eine Instanz der Oberklasse.", options: ["richtig", "falsch"], answer: 0, explain: "isinstance(golf, Kfz) liefert True." },
      { type: "order", mono: true, q: "Bringe die Zeilen in die richtige Reihenfolge.", steps: ["class Wuerfel(Quader):", "    def __init__(self, a):", "        Quader.__init__(self, a, a, a)", "w = Wuerfel(3)", "print(w.volumen())"], explain: "Erst die Klasse mit Konstruktor, dann die Instanz, dann der Aufruf." }
    ]}
  ]
});

C.push({
  id: "ai-06-polymorphie", title: "Polymorphie und __setattr__",
  intro: "Derselbe Aufruf verhält sich je nach Objekt anders. Dazu die Methode, mit der eine Klasse ihre Attribute überwacht.",
  sources: ["Folien 03: Vererbung und Polymorphie"],
  blocks: [
    { h3: "Polymorphie" },
    { callout: "def", title: "Polymorphie", body: "„Vielgestaltigkeit“: Dieselbe Schreibweise wirkt je nach Typ verschieden. <code>3 + 4</code> addiert, <code>'3' + '4'</code> verkettet." },
    { p: "Mit Vererbung kann eine Funktion mit allen Unterklassen arbeiten, ohne sie einzeln zu kennen:" },
    { code: "class Location:\n    def __init__(self, lon, lat):\n        self.lon = lon\n        self.lat = lat\n    def get_longitude(self):\n        return self.lon\n    def get_latitude(self):\n        return self.lat\n\nclass City(Location):\n    def __init__(self, lon, lat, einwohner):\n        Location.__init__(self, lon, lat)\n        self.einwohner = einwohner\n\nclass Mountain(Location):\n    def __init__(self, lon, lat, hoehe):\n        Location.__init__(self, lon, lat)\n        self.hoehe = hoehe\n\ndef draw_on_map(ding):\n    if isinstance(ding, Location):\n        print('Zeichne bei', ding.get_longitude(), ding.get_latitude())\n    else:\n        print('Nicht zeichenbar.')\n\ndraw_on_map(City(9.93, 49.79, 127000))\ndraw_on_map(Mountain(10.98, 47.42, 2962))\ndraw_on_map('Würzburg')", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "Zeichne bei 9.93 49.79\nZeichne bei 10.98 47.42\nNicht zeichenbar.", lang: "plaintext" },
    { p: "<code>isinstance</code> liefert auch für <b>abgeleitete</b> Klassen True. Kommt später eine Klasse <code>See(Location)</code> dazu, funktioniert <code>draw_on_map</code> ohne Änderung." },
    { h3: "Attribute überwachen mit __setattr__" },
    { p: "Jede Zuweisung <code>objekt.name = wert</code> ruft <code>__setattr__(self, name, wert)</code> auf, auch die im Konstruktor. Überschreibt man die Methode, lassen sich Werte prüfen:" },
    { code: "class PositiverWert:\n    def __init__(self, w):\n        self.w = w\n    def __setattr__(self, attr, value):\n        if value > 0:\n            self.__dict__[attr] = value\n        else:\n            print('Ungültiger Wert, keine Änderung')\n\nz = PositiverWert(2)\nprint(z.w)\nz.w = -5\nprint(z.w)", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "2\nUngültiger Wert, keine Änderung\n2", lang: "plaintext" },
    { callout: "def", title: "__dict__", body: "Wörterbuch mit allen Attributen einer Instanz, zum Beispiel <code>{'w': 2}</code>. Der Attributname steht darin als String." },
    { callout: "trap", title: "Endlose Rekursion", body: "Schreibe in <code>__setattr__</code> niemals <code>self.w = value</code>. Diese Zuweisung ruft wieder <code>__setattr__</code> auf und endet mit einem RecursionError. Nur der Weg über <code>self.__dict__[attr]</code> umgeht das." },
    { quiz: [
      { type: "mc", q: "Was gibt das Programm aus?", code: "class Tier:\n    def laut(self): return '...'\nclass Hund(Tier):\n    def laut(self): return 'Wuff'\nclass Fisch(Tier):\n    pass\n\nfor t in [Hund(), Fisch()]:\n    print(t.laut(), end=' ')", options: ["<code>Wuff ...</code>", "<code>... ...</code>", "<code>Wuff Wuff</code>", "<code>AttributeError</code>"], answer: 0, explain: "Hund überschreibt laut, Fisch erbt die Fassung von Tier." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A: pass\nclass B(A): pass\nb = B()\na = A()\nprint(isinstance(b, A), isinstance(a, B))", options: ["<code>True False</code>", "<code>True True</code>", "<code>False True</code>", "<code>False False</code>"], answer: 0, explain: "Ein B ist auch ein A, aber nicht umgekehrt." },
      { type: "bug", q: "Welche Zeile führt zu endloser Rekursion?", lines: ["class Alter:", "    def __init__(self, a):", "        self.a = a", "    def __setattr__(self, attr, value):", "        if value >= 0:", "            self.a = value"], answer: 5, explain: "Die Zuweisung ruft erneut __setattr__ auf. Richtig ist self.__dict__[attr] = value." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class K:\n    def __setattr__(self, attr, value):\n        self.__dict__[attr] = value * 2\n\nk = K()\nk.z = 5\nprint(k.__dict__)", options: ["<code>{'z': 10}</code>", "<code>{'z': 5}</code>", "<code>{z: 10}</code>", "<code>10</code>"], answer: 0, explain: "Der Name steht als String im Wörterbuch, der Wert wurde verdoppelt." },
      { type: "mc", q: "Welcher Ausdruck zeigt Polymorphie?", options: ["<code>+</code> addiert Zahlen und verkettet Strings", "<code>x = 5</code> legt eine Variable an", "<code>import math</code> lädt ein Modul", "<code># Text</code> ist ein Kommentar"], answer: 0, explain: "Derselbe Operator, je nach Typ anderes Verhalten." }
    ]}
  ]
});

C.push({
  id: "ai-07-fenster", title: "PyQt5: Fenster und Designer",
  intro: "Ein Fenster besteht aus immer denselben Zeilen. Lerne sie auswendig, dann ist jede GUI-Aufgabe nur noch Ergänzung.",
  sources: ["Folien 04: Einführung und GUI-Designer"],
  blocks: [
    { p: "Qt (gesprochen wie „cute“) ist eine in C++ geschriebene Bibliothek für grafische Oberflächen. PyQt5 macht sie in Python nutzbar." },
    { h3: "Das kleinste Programm" },
    { code: "from PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.resize(800, 600)\n        self.setWindowTitle('Mein Messprogramm')\n        self.show()\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { table: { head: ["Zeile", "Aufgabe"], rows: [
      ["<code>class MainWindow(QMainWindow)</code>", "eigenes Fenster erbt alles vom fertigen Hauptfenster"],
      ["<code>QMainWindow.__init__(self)</code>", "Konstruktor der Basisklasse, <b>immer zuerst</b>"],
      ["<code>self.resize(800, 600)</code>", "Breite und Höhe in Pixeln"],
      ["<code>self.show()</code>", "macht das Fenster sichtbar"],
      ["<code>app = QApplication([])</code>", "genau <b>eine</b> Instanz pro Programm, vor dem ersten Fenster"],
      ["<code>window = MainWindow()</code>", "erzeugt das Fenster"],
      ["<code>app.exec_()</code>", "startet die Ereignisschleife. Das Programm wartet hier auf Klicks, bis das Fenster zu ist."]
    ]}},
    { callout: "trap", title: "Beliebte Fehlersuche", body: "Ohne <code>show()</code> bleibt das Fenster unsichtbar. Ohne <code>app.exec_()</code> endet das Programm sofort. Ohne den Konstruktor der Basisklasse kommt ein RuntimeError." },
    { h3: "Bedienelemente ohne Designer" },
    { code: "from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget,\n                             QPushButton, QLineEdit, QVBoxLayout)\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.eingabe = QLineEdit()\n        self.knopf = QPushButton('Berechnen')\n\n        layout = QVBoxLayout()\n        layout.addWidget(self.eingabe)\n        layout.addWidget(self.knopf)\n\n        zentral = QWidget()\n        zentral.setLayout(layout)\n        self.setCentralWidget(zentral)\n        self.show()\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { p: "Ein <b>Layout</b> ordnet die Elemente an und passt sie an, wenn sich die Fenstergröße ändert. Ein QMainWindow braucht dafür ein zentrales Widget:" },
    { recipe: { title: "Layout in ein Hauptfenster setzen", steps: ["Layout anlegen: <code>QVBoxLayout</code> (untereinander), <code>QHBoxLayout</code> (nebeneinander), <code>QGridLayout</code> (Raster)", "Elemente mit <code>addWidget</code> einfügen, ein Layout im Layout mit <code>addLayout</code>", "leeres <code>QWidget</code> erzeugen, <code>setLayout(layout)</code>", "<code>self.setCentralWidget(widget)</code>"] } },
    { h3: "Der Qt Designer" },
    { list: ["Start mit <code>designer.exe</code>, Vorlage <b>Main Window</b> oder Widget wählen.", "<b>Links</b> die Liste der Widgets, per Drag and Drop ins Fenster ziehen.", "<b>Mitte</b> der Entwurf.", "<b>Rechts</b> die Eigenschaften, nach Klassen sortiert. Wichtig ist <code>objectName</code>: Unter diesem Namen sprichst du das Element in Python an.", "Gespeichert wird eine <code>.ui</code>-Datei."] },
    { code: "from PyQt5 import uic\nfrom PyQt5.QtWidgets import QApplication, QMainWindow\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        uic.loadUi('fenster.ui', self)\n        self.show()\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { p: "Nach <code>loadUi</code> gibt es für jedes Element ein Attribut mit dem Namen aus <code>objectName</code>. Heißt der Knopf im Designer <code>knopf</code>, erreichst du ihn mit <code>self.knopf</code>." },
    { quiz: [
      { type: "order", mono: true, q: "Bringe das Programm in die richtige Reihenfolge.", steps: ["class MainWindow(QMainWindow):", "    def __init__(self):", "        QMainWindow.__init__(self)", "        self.show()", "app = QApplication([])", "window = MainWindow()", "app.exec_()"], explain: "Klasse, dann QApplication, dann das Fenster, zuletzt die Ereignisschleife." },
      { type: "mc", q: "Wie viele QApplication-Instanzen braucht ein Programm?", options: ["genau eine", "eine pro Fenster", "keine", "zwei"], answer: 0, explain: "Sie muss vor dem ersten Fenster existieren." },
      { type: "mc", q: "Was macht <code>app.exec_()</code>?", options: ["Startet die Ereignisschleife, das Programm wartet auf Aktionen", "Schließt das Fenster", "Lädt die .ui-Datei", "Zeigt das Fenster an"], answer: 0, explain: "Ohne sie endet das Programm sofort." },
      { type: "mc", q: "Wie heißt die Eigenschaft im Designer, die den Namen in Python festlegt?", options: ["objectName", "text", "windowTitle", "className"], answer: 0, explain: "Aus objectName = knopf wird self.knopf." },
      { type: "bug", q: "Das Fenster erscheint nicht. Welche Zeile muss anders heißen?", lines: ["class MainWindow(QMainWindow):", "    def __init__(self):", "        QMainWindow.__init__(self)", "        self.resize(400, 300)", "        self.hide()"], answer: 4, explain: "hide versteckt das Fenster, gebraucht wird self.show()." },
      { type: "mc", q: "Welches Layout ordnet Elemente nebeneinander an?", options: ["QHBoxLayout", "QVBoxLayout", "QLabel", "QMainWindow"], answer: 0, explain: "H steht für horizontal, V für vertikal." }
    ]}
  ]
});

C.push({
  id: "ai-08-signale", title: "Signale und Slots",
  intro: "Ein Klick löst ein Signal aus, das Signal ruft eine Methode auf. Mehr steckt hinter der Bedienung nicht.",
  sources: ["Folien 05: Exemplarische Komponenten"],
  blocks: [
    { figure: "<svg viewBox=\"0 0 560 130\" role=\"img\" aria-label=\"Ein Knopf sendet das Signal clicked, das mit connect an die Methode button_click gebunden ist\" style=\"width:100%;max-width:560px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"15\" y=\"35\" width=\"140\" height=\"56\" rx=\"10\"/><text x=\"85\" y=\"60\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">QPushButton</text><text x=\"85\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">knopf</text><path d=\"M160 63 H380\"/><path d=\"M371 57 L381 63 L371 69\"/><text x=\"270\" y=\"48\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Signal clicked</text><text x=\"270\" y=\"88\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">connect</text><rect x=\"388\" y=\"35\" width=\"155\" height=\"56\" rx=\"10\"/><text x=\"465\" y=\"60\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Slot</text><text x=\"465\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"currentColor\" stroke=\"none\">button_click()</text></svg>", caption: "Signal und Slot" },
    { callout: "def", title: "Signal und Slot", body: "Ein <b>Signal</b> meldet ein Ereignis, zum Beispiel <code>clicked</code>. Ein <b>Slot</b> ist die Funktion oder Methode, die darauf reagiert." },
    { code: "from PyQt5.QtWidgets import QApplication, QMainWindow, QPushButton\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.knopf = QPushButton('Klick mich', self)\n        self.knopf.clicked.connect(self.button_click)\n        self.zaehler = 0\n        self.show()\n\n    def button_click(self):\n        self.zaehler += 1\n        self.knopf.setText(str(self.zaehler) + ' Klicks')\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { p: "Der Aufbau ist immer gleich: <code>self.element.signal.connect(self.methode)</code>" },
    { callout: "trap", title: "Keine Klammern bei connect", body: "<code>connect(self.button_click)</code> übergibt die Methode. Mit Klammern würde sie sofort ausgeführt und ihr Rückgabewert <code>None</code> übergeben, was einen TypeError auslöst." },
    { h3: "Signale, die einen Wert mitschicken" },
    { table: { head: ["Element", "Signal", "Argument für den Slot"], rows: [
      ["QPushButton", "<code>clicked</code>", "keins nötig"],
      ["QLineEdit", "<code>textChanged</code>", "neuer Text (str)"],
      ["QLineEdit", "<code>returnPressed</code>", "keins, bei Enter"],
      ["QComboBox", "<code>activated</code>", "Index des gewählten Eintrags (int)"],
      ["QRadioButton", "<code>toggled</code>", "True oder False"],
      ["QSlider", "<code>valueChanged</code>", "neuer Wert (int)"],
      ["QDoubleSpinBox", "<code>valueChanged</code>", "neuer Wert (float)"],
      ["QListWidget", "<code>itemPressed</code>", "das angeklickte Item"],
      ["QAction (Menü)", "<code>triggered</code>", "keins nötig"]
    ]}},
    { code: "from PyQt5.QtWidgets import QApplication, QMainWindow, QLineEdit, QLabel\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.eingabe = QLineEdit(self)\n        self.anzeige = QLabel(self)\n        self.anzeige.move(0, 40)\n        self.eingabe.textChanged.connect(self.text_neu)\n        self.show()\n\n    def text_neu(self, text):\n        self.anzeige.setText(str(len(text)) + ' Zeichen')\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { h3: "Ein Slot für mehrere Sender" },
    { p: "Verbindest du mehrere Elemente mit derselben Methode, verrät <code>self.sender()</code>, wer das Signal geschickt hat. Das Beispiel dazu steht im nächsten Kapitel bei den Radio Buttons." },
    { quiz: [
      { type: "mc", q: "Welche Zeile verbindet den Knopf richtig?", code: "# Slot: def start(self)", options: ["<code>self.knopf.clicked.connect(self.start)</code>", "<code>self.knopf.clicked.connect(self.start())</code>", "<code>self.knopf.connect.clicked(self.start)</code>", "<code>self.start.connect(self.knopf.clicked)</code>"], answer: 0, explain: "Element, Signal, connect, Methode ohne Klammern." },
      { type: "mc", q: "Was übergibt <code>textChanged</code> an den Slot?", options: ["den neuen Text", "den alten Text", "die Textlänge", "nichts"], answer: 0, explain: "Der Slot braucht dafür einen Parameter neben self." },
      { type: "mc", q: "Welches Signal eines QLineEdit kommt beim Drücken der Eingabetaste?", options: ["returnPressed", "clicked", "textChanged", "enter"], answer: 0, explain: "textChanged kommt bei jeder Änderung." },
      { type: "mc", q: "Richtig oder falsch? Ein Signal kann mit mehreren Slots verbunden werden.", options: ["richtig", "falsch"], answer: 0, explain: "Mehrere connect-Aufrufe sind erlaubt, alle Slots werden ausgeführt." },
      { type: "bug", q: "Welche Zeile ist falsch?", lines: ["def __init__(self):", "    QMainWindow.__init__(self)", "    self.slider = QSlider(self)", "    self.slider.valueChanged.connect(self.neu)", "def neu(self):", "    print(wert)"], answer: 4, explain: "valueChanged liefert den neuen Wert, der Slot muss def neu(self, wert) heißen." }
    ]}
  ]
});

C.push({
  id: "ai-09-komponenten", title: "Die wichtigsten Widgets",
  intro: "Für jede Komponente die Methoden, die auf den Folien stehen, mit einem kurzen Beispiel.",
  sources: ["Folien 05: Exemplarische Komponenten"],
  blocks: [
    { h3: "Methoden aller Widgets" },
    { table: { head: ["Methode", "Wirkung"], rows: [
      ["<code>x()</code>, <code>y()</code>", "Position der linken oberen Ecke"],
      ["<code>move(x, y)</code>", "verschieben"],
      ["<code>width()</code>, <code>height()</code>", "Größe lesen"],
      ["<code>resize(b, h)</code>", "Größe setzen"]
    ]}},
    { p: "Der Ursprung liegt links oben, die <b>y-Achse zeigt nach unten</b>." },
    { h3: "Übersicht" },
    { table: { head: ["Widget", "Zweck", "lesen", "setzen"], rows: [
      ["QLabel", "Text anzeigen", "<code>text()</code>", "<code>setText(s)</code>"],
      ["QLineEdit", "eine Zeile Eingabe", "<code>text()</code>", "<code>setText(s)</code>"],
      ["QTextEdit", "mehrere Zeilen", "<code>toPlainText()</code>", "<code>append(s)</code>"],
      ["QComboBox", "Dropdown-Menü", "<code>currentText()</code>, <code>count()</code>", "<code>addItem(s)</code>, <code>clear()</code>"],
      ["QRadioButton", "genau eine Option", "<code>isChecked()</code>", "<code>setChecked(True)</code>"],
      ["QSlider", "ganze Zahl per Regler", "<code>value()</code>", "<code>setValue(int)</code>"],
      ["QDoubleSpinBox", "Kommazahl", "<code>value()</code>", "<code>setValue(v)</code>"],
      ["QListWidget", "Liste mit Auswahl", "<code>selectedItems()</code>, <code>count()</code>", "<code>addItem(s)</code>"],
      ["QMessageBox", "Dialogfenster", "<code>exec_()</code>", "<code>setText(s)</code>"]
    ]}},
    { callout: "trap", title: "text() liefert immer einen String", body: "Vor dem Rechnen mit <code>float(self.eingabe.text())</code> umwandeln. Für die Ausgabe mit <code>str(…)</code> oder einem f-String zurückwandeln, denn <code>setText</code> nimmt nur Strings." },
    { h3: "QComboBox" },
    { code: "from PyQt5.QtWidgets import QApplication, QMainWindow, QComboBox\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.auswahl = QComboBox(self)\n        self.auswahl.addItem('Gon')\n        self.auswahl.addItem('Grad')\n        self.auswahl.activated.connect(self.gewaehlt)\n        self.show()\n\n    def gewaehlt(self, index):\n        print(index, self.auswahl.currentText())\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { h3: "QMessageBox" },
    { code: "from PyQt5.QtWidgets import QApplication, QMainWindow, QMessageBox\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.show()\n\n    def fragen(self):\n        msg = QMessageBox()\n        msg.setText('Daten löschen?')\n        msg.setStandardButtons(QMessageBox.Ok | QMessageBox.Cancel)\n        antwort = msg.exec_()\n        if antwort == QMessageBox.Ok:\n            print('gelöscht')\n        else:\n            print('abgebrochen')\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { p: "<code>exec_()</code> hält das Programm an, bis ein Knopf gedrückt ist, und gibt dessen Nummer zurück. Vergleiche mit <code>QMessageBox.Ok</code> statt mit der nackten Zahl." },
    { h3: "Radio Buttons" },
    { code: "from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget,\n                             QRadioButton, QVBoxLayout)\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.rb_gon = QRadioButton('Gon')\n        self.rb_grad = QRadioButton('Grad')\n        layout = QVBoxLayout()\n        for rb in [self.rb_gon, self.rb_grad]:\n            layout.addWidget(rb)\n            rb.toggled.connect(self.umschalten)\n        zentral = QWidget()\n        zentral.setLayout(layout)\n        self.setCentralWidget(zentral)\n        self.show()\n\n    def umschalten(self):\n        rb = self.sender()\n        if rb.isChecked():\n            print(rb.text(), 'ist aktiv.')\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { callout: "merke", title: "Warum isChecked prüfen?", body: "Beim Umschalten senden <b>zwei</b> Knöpfe das Signal <code>toggled</code>: der neue, weil er angeht, und der alte, weil er ausgeht. Die Abfrage lässt nur den aktiven durch." },
    { p: "Innerhalb derselben umgebenden Komponente kann immer nur ein Radio Button aktiv sein. Zwei unabhängige Gruppen brauchen zwei umgebende Widgets." },
    { h3: "Regler und Zahlenfeld koppeln" },
    { code: "from PyQt5.QtCore import Qt\nfrom PyQt5.QtWidgets import QApplication, QMainWindow, QSlider, QDoubleSpinBox\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.regler = QSlider(Qt.Horizontal, self)\n        self.zahl = QDoubleSpinBox(self)\n        self.zahl.move(0, 40)\n        self.regler.setMaximum(100)\n        self.zahl.setMaximum(100)\n        self.regler.valueChanged.connect(self.regler_neu)\n        self.zahl.valueChanged.connect(self.zahl_neu)\n        self.show()\n\n    def regler_neu(self, wert):\n        self.zahl.setValue(wert)\n\n    def zahl_neu(self, wert):\n        self.regler.setValue(int(wert))\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { list: ["Der Regler kennt nur ganze Zahlen, deshalb <code>int(wert)</code>.", "Weitere Eigenschaften: <code>minimum</code>, <code>maximum</code>, <code>singleStep</code>.", "Es entsteht keine Endlosschleife, weil <code>valueChanged</code> nur bei einer echten Änderung kommt."] },
    { h3: "QListWidget mit Mehrfachauswahl" },
    { code: "from PyQt5.QtWidgets import (QApplication, QMainWindow, QListWidget,\n                             QAbstractItemView)\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.liste = QListWidget(self)\n        for name in ['TP 1', 'TP 2', 'TP 3']:\n            self.liste.addItem(name)\n        self.liste.setSelectionMode(QAbstractItemView.ExtendedSelection)\n        self.liste.itemPressed.connect(self.angeklickt)\n        self.show()\n\n    def angeklickt(self, item):\n        zeile = self.liste.indexFromItem(item).row()\n        print(zeile, item.text())\n        print([i.text() for i in self.liste.selectedItems()])\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { table: { head: ["Aktion", "Wirkung bei ExtendedSelection"], rows: [
      ["einfacher Klick", "löscht die bisherige Auswahl, wählt nur dieses Item"],
      ["Strg + Klick", "nimmt das Item zur Auswahl dazu"],
      ["Umschalt + Klick", "wählt alle Items bis zum angeklickten"]
    ]}},
    { quiz: [
      { type: "mc", q: "Was gibt <code>self.liste.selectedItems()</code> zurück?", options: ["eine Liste von Items", "eine Liste von Strings", "die Anzahl", "den ersten Text"], answer: 0, explain: "Den Text holt man mit item.text()." },
      { type: "bug", q: "Welche Zeile verursacht einen Fehler?", lines: ["def rechnen(self):", "    wert = self.eingabe.text()", "    zahl = float(wert)", "    self.ausgabe.setText(zahl * 2)"], answer: 3, explain: "setText erwartet einen String: setText(str(zahl * 2))." },
      { type: "mc", q: "Warum steht beim Koppeln <code>int(wert)</code>?", options: ["Der QSlider nimmt nur ganze Zahlen", "Die SpinBox nimmt nur ganze Zahlen", "int ist schneller", "Damit gerundet wird"], answer: 0, explain: "Die QDoubleSpinBox liefert einen float." },
      { type: "mc", q: "Woran erkennt der gemeinsame Slot, welcher Radio Button gemeint ist?", options: ["<code>self.sender()</code>", "<code>self.index()</code>", "<code>app.sender</code>", "<code>rb.name</code>"], answer: 0, explain: "sender liefert das Objekt, das das Signal geschickt hat." },
      { type: "mc", q: "Wie bekommt man den gewählten Text einer QComboBox?", options: ["currentText()", "text()", "value()", "selectedItems()"], answer: 0, explain: "text() gehört zu QLabel und QLineEdit." },
      { type: "mc", q: "Richtig oder falsch? <code>msg.exec_()</code> gibt den Text des gedrückten Knopfes zurück.", options: ["richtig", "falsch"], answer: 1, explain: "Es ist die Nummer des Knopfes, zu vergleichen mit QMessageBox.Ok." }
    ]}
  ]
});

C.push({
  id: "ai-10-uebung1", title: "Übungsblatt 1: Rechtecke",
  intro: "Fünf Aufgaben rund um eine Klasse Rectangle. Sie decken fast alles aus den Kapiteln 2 bis 6 ab.",
  sources: ["Übungsblatt 01"],
  blocks: [
    { callout: "info", title: "Zuerst selbst lösen", body: "Klapp die Schritte erst auf, wenn du eine eigene Fassung hast. In der Prüfung schreibst du auch ohne Vorlage." },
    { figure: "<svg viewBox=\"0 0 420 250\" role=\"img\" aria-label=\"Rechteck mit y-Achse nach unten und Eckpunkten im Uhrzeigersinn\" style=\"width:100%;max-width:420px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><path d=\"M40 30 H390 M40 30 V235\"/><path d=\"M382 25 L391 30 L382 35 M35 226 L40 236 L45 226\"/><text x=\"398\" y=\"24\" text-anchor=\"end\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">x</text><text x=\"26\" y=\"232\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">y</text><rect x=\"120\" y=\"80\" width=\"190\" height=\"100\"/><text x=\"112\" y=\"72\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">1 (x0, y0)</text><text x=\"330\" y=\"72\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">2</text><text x=\"328\" y=\"198\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">3</text><text x=\"106\" y=\"198\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"215\" y=\"72\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">width</text><text x=\"345\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">height</text></svg>", caption: "Die y-Achse zeigt nach unten, wie auf dem Bildschirm. Nummerierung im Uhrzeigersinn." },
    { h3: "Die vollständige Klasse" },
    { code: "class Rectangle:\n    def __init__(self, x0=0, y0=0, width=0, height=0):\n        self.x0 = x0\n        self.y0 = y0\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def corners(self):\n        x1 = self.x0 + self.width\n        y1 = self.y0 + self.height\n        return [(self.x0, self.y0), (x1, self.y0), (x1, y1), (self.x0, y1)]\n\n    def overlaps(self, other):\n        tl1, _, br1, _ = self.corners()\n        tl2, _, br2, _ = other.corners()\n        return (tl1[0] < br2[0] and tl1[1] < br2[1]\n                and br1[0] > tl2[0] and br1[1] > tl2[1])\n\n    def __str__(self):\n        mx = self.x0 + self.width / 2\n        my = self.y0 + self.height / 2\n        return f'{mx:g}, {my:g}'\n\n    def __lt__(self, other):\n        return self.area() < other.area()", lang: "python" },
    { steps: { title: "Aufgabe 1: Konstruktor und Fläche", task: "Klasse <code>Rectangle</code> mit Höhe, Breite und linker oberer Ecke. Alles ist anfangs 0. Eine Methode liefert die Fläche.", steps: [
      { t: "Attribute festlegen", b: "<code>x0</code>, <code>y0</code>, <code>width</code>, <code>height</code>. Mit Standardwerten im Konstruktor klappt sowohl <code>Rectangle()</code> als auch <code>Rectangle(3, 4, 2, 1)</code>." },
      { t: "Fläche", b: "<code>return self.width * self.height</code>" },
      { t: "Test", b: "<pre><code class=\"language-python\">r = Rectangle()\nprint(r.area())\nr.width = 2\nr.height = 5\nprint(r.area())</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">0\n10</code></pre>" }
    ]}},
    { steps: { title: "Aufgabe 2: Eckpunkte und Überlappung", task: "Eine Methode liefert die vier Eckpunkte im Uhrzeigersinn ab links oben. Eine zweite prüft, ob sich zwei Rechtecke überlappen.", steps: [
      { t: "Eckpunkte", b: "Rechts heißt x größer, unten heißt y größer. Also (x0, y0), (x0+b, y0), (x0+b, y0+h), (x0, y0+h)." },
      { t: "Überlappung", b: "Es reichen zwei Ecken je Rechteck, links oben (TL) und rechts unten (BR). Bedingung: TL1 liegt links und oberhalb von BR2 <b>und</b> BR1 liegt rechts und unterhalb von TL2." },
      { t: "Test", b: "<pre><code class=\"language-python\">a = Rectangle(0, 0, 4, 3)\nb = Rectangle(2, 1, 4, 4)\nc = Rectangle(5, 0, 1, 1)\nprint(a.corners())\nprint(a.overlaps(b), a.overlaps(c))</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">[(0, 0), (4, 0), (4, 3), (0, 3)]\nTrue False</code></pre>" }
    ]}},
    { steps: { title: "Aufgabe 3: print gibt den Mittelpunkt aus", task: "Bei Breite 2, Höhe 1, x0 = 3, y0 = 4 soll <code>print(r)</code> die Ausgabe <code>4, 4.5</code> liefern.", steps: [
      { t: "Mittelpunkt", b: R`$x_m=3+\tfrac{2}{2}=4$ und $y_m=4+\tfrac{1}{2}=4{,}5$` },
      { t: "Methode", b: "<code>__str__</code> muss den Text zurückgeben." },
      { t: "Format", b: "<code>3 + 2 / 2</code> ist in Python <code>4.0</code>. Das Format <code>:g</code> lässt überflüssige Nullen weg." },
      { t: "Test", b: "<pre><code class=\"language-python\">print(Rectangle(3, 4, 2, 1))</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">4, 4.5</code></pre>" }
    ]}},
    { steps: { title: "Aufgabe 4: Vergleich mit dem Kleiner-Zeichen", task: "<code>r1 &lt; r2</code> soll genau dann True sein, wenn die Fläche von r1 kleiner ist.", steps: [
      { t: "Passende Methode", b: "<code>__lt__(self, other)</code>" },
      { t: "Test", b: "<pre><code class=\"language-python\">r1 = Rectangle(0, 0, 2, 3)\nr2 = Rectangle(0, 0, 1, 7)\nprint(r1 &lt; r2, r2 &lt; r1)</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">True False</code></pre>" }
    ]}},
    { h3: "Aufgabe 5: Quadrat als Unterklasse" },
    { p: "<code>Square</code> soll von <code>Rectangle</code> erben, eine Methode <code>set_edge_length</code> haben und dafür sorgen, dass Breite und Höhe immer gleich bleiben, auch wenn man nur eine davon ändert." },
    { code: "class Rectangle:\n    def __init__(self):\n        self.width = 0\n        self.height = 0\n    def area(self):\n        return self.width * self.height\n\nclass Square(Rectangle):\n    def set_edge_length(self, a):\n        self.width = a\n\n    def __setattr__(self, attr, value):\n        if attr == 'width' or attr == 'height':\n            self.__dict__['width'] = value\n            self.__dict__['height'] = value\n        else:\n            self.__dict__[attr] = value\n\nq = Square()\nq.set_edge_length(3)\nprint(q.width, q.height, q.area())\nq.height = 5\nprint(q.width, q.height, q.area())", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "3 3 9\n5 5 25", lang: "plaintext" },
    { callout: "trap", title: "Der else-Zweig fehlt oft", body: "Ohne ihn gehen alle anderen Attribute verloren, etwa x0 und y0. Sie lassen sich dann gar nicht mehr setzen." },
    { quiz: [
      { type: "gap", q: "Wie groß ist die Fläche nach q.height = 7 bei einem Square?", answer: 49, explain: "Breite und Höhe werden beide 7." },
      { type: "mc", q: "Warum reicht es nicht, in Square nur <code>set_edge_length</code> zu schreiben?", options: ["Wer direkt q.width ändert, würde sonst ein Rechteck erhalten", "Methoden werden nicht vererbt", "Rectangle hat keinen Konstruktor", "Python verbietet zwei Attribute"], answer: 0, explain: "Erst __setattr__ fängt auch die direkte Zuweisung ab." },
      { type: "mc", q: "Zwei Rechtecke berühren sich nur an einer Kante. Was liefert <code>overlaps</code> mit strengem Kleiner?", options: ["False", "True", "einen Fehler", "None"], answer: 0, explain: "Bei Berührung sind die Koordinaten gleich, also nicht kleiner." },
      { type: "bug", q: "Welche Zeile ist falsch? Die y-Achse zeigt nach unten.", lines: ["def bottom_right(self):", "    x = self.x0 + self.width", "    y = self.y0 - self.height", "    return (x, y)"], answer: 2, explain: "Unten bedeutet hier größeres y, also self.y0 + self.height." }
    ]}
  ]
});

C.push({
  id: "ai-11-uebung2", title: "Übungsblatt 2: Polyeder, Zoom und Umrechner",
  intro: "Ein fremdes Programm lesen, eine Unterklasse schreiben und die ersten beiden kleinen GUIs bauen.",
  sources: ["Übungsblatt 02"],
  blocks: [
    { h3: "Aufgabe 1: Programm lesen" },
    { p: "Gegeben ist eine Klasse mit zwei Koordinatenlisten. Sinngemäß sieht sie so aus:" },
    { code: R`class Polyeder:
    def __init__(self, p_x, p_y):
        self.p_x = p_x
        self.p_y = p_y
        if len(p_x) == len(p_y):
            self.edges = len(p_x)
        else:
            self.edges = 0

    def add_edge(self, x, y):
        self.p_x.append(x)
        self.p_y.append(y)
        self.edges += 1

    def skalarmult_edges(self):
        s = 0
        for i in range(self.edges):
            s += self.p_x[i] * self.p_y[i]
        return s

    def __str__(self):
        text = ''
        for i in range(self.edges):
            text += f'E_{i+1} = ({self.p_x[i]},{self.p_y[i]})\n'
        return text`, lang: "python" },
    { steps: { title: "a) Ausgabe ohne Rechner bestimmen", task: "<pre><code class=\"language-python\">p = Polyeder([0, 1], [2, 1])\np.add_edge(2, 3)\nprint(p)\nprint(p.skalarmult_edges())</code></pre>", steps: [
      { t: "Konstruktor", b: "Beide Listen haben zwei Einträge, also <code>edges = 2</code>. Punkte: (0,2) und (1,1)." },
      { t: "add_edge", b: "Der Punkt (2,3) kommt dazu, <code>edges = 3</code>." },
      { t: "print(p)", b: "<code>__str__</code> baut drei Zeilen. Jede endet mit einem Zeilenumbruch, <code>print</code> hängt noch einen an. Darum folgt eine Leerzeile." },
      { t: "Summe", b: R`$0\cdot 2+1\cdot 1+2\cdot 3=7$` },
      { t: "Ausgabe", b: "<pre><code class=\"language-python\">p = Polyeder([0, 1], [2, 1])\np.add_edge(2, 3)\nprint(p)\nprint(p.skalarmult_edges())</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">E_1 = (0,2)\nE_2 = (1,1)\nE_3 = (2,3)\n\n7</code></pre>" }
    ]}},
    { steps: { title: "b) Unterklasse Dreieck", task: R`Das Dreieck ist durch $\alpha$ in Grad und die Seiten b und c gegeben. Die Ecke A liegt im Ursprung, c auf der x-Achse.`, steps: [
      { t: "Eckpunkte", b: R`$A=(0,0)$, $B=(c,0)$, $C=(b\cos\alpha,\ b\sin\alpha)$` },
      { t: "Winkel umrechnen", b: "<code>math.cos</code> erwartet Radiant, also zuerst <code>math.radians(alpha)</code>." },
      { t: "Konstruktor der Basisklasse", b: "Er bekommt die fertigen Listen: <code>Polyeder.__init__(self, p_x, p_y)</code>" },
      { t: "Code", b: "<pre><code class=\"language-python\">import math\n\nclass Dreieck(Polyeder):\n    def __init__(self, alpha, b, c):\n        a = math.radians(alpha)\n        p_x = [0, c, b * math.cos(a)]\n        p_y = [0, 0, b * math.sin(a)]\n        Polyeder.__init__(self, p_x, p_y)\n        self.alpha = a\n        self.b = b\n        self.c = c\n\n    def flaeche(self):\n        return 0.5 * self.b * self.c * math.sin(self.alpha)\n\n    def __lt__(self, other):\n        return self.flaeche() &lt; other.flaeche()</code></pre>" }
    ]}},
    { steps: { title: "c) Fläche, Addition und Vergleich", task: R`Fläche: $F=\tfrac12\,b\,c\,\sin\alpha$. Die Addition soll eckenweise geschehen, der Vergleich nach Fläche.`, steps: [
      { t: "Fläche prüfen", b: "<pre><code class=\"language-python\">d1 = Dreieck(90, 4, 3)\nd2 = Dreieck(30, 4, 5)\nprint(round(d1.flaeche(), 3), round(d2.flaeche(), 3))\nprint(d2 &lt; d1)</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">6.0 5.0\nTrue</code></pre>" },
      { t: "Addition", b: "Ecke A bleibt im Ursprung, B bleibt auf der x-Achse. Das Ergebnis ist also wieder ein solches Dreieck, dessen b, c und Winkel aus der neuen Ecke C folgen." },
      { t: "Code", b: "<pre><code class=\"language-python\">def __add__(self, other):\n    c = self.p_x[1] + other.p_x[1]\n    x = self.p_x[2] + other.p_x[2]\n    y = self.p_y[2] + other.p_y[2]\n    b = math.sqrt(x**2 + y**2)\n    alpha = math.degrees(math.atan2(y, x))\n    return Dreieck(alpha, b, c)</code></pre>" },
      { t: "Test", b: "<pre><code class=\"language-python\">d = d1 + d2\nprint([round(v, 3) for v in d.p_x])\nprint([round(v, 3) for v in d.p_y])</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">[0, 8, 3.464]\n[0, 0, 6.0]</code></pre>" }
    ]}},
    { steps: { title: "d) Punkte statt zweier Listen", task: "Die Ecken sollen als Objekte einer Klasse <code>Point</code> in <b>einer</b> Liste stehen.", steps: [
      { t: "Idee", b: "Aus <code>p_x[i]</code> und <code>p_y[i]</code> wird <code>points[i].x</code> und <code>points[i].y</code>. Die Längen können dann nicht mehr auseinanderlaufen." },
      { t: "Umbau", b: "<pre><code class=\"language-python\">class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\nclass Polyeder:\n    def __init__(self, points):\n        self.points = points\n    def add_edge(self, p):\n        self.points.append(p)\n    def skalarmult_edges(self):\n        return sum(p.x * p.y for p in self.points)\n\np = Polyeder([Point(0, 2), Point(1, 1)])\np.add_edge(Point(2, 3))\nprint(len(p.points), p.skalarmult_edges())</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">3 7</code></pre>" }
    ]}},
    { h3: "Aufgabe 2: Fensterbreite zoomen" },
    { p: "Zwei Knöpfe vergrößern oder verkleinern die Breite des Fensters um 10 %." },
    { code: "from PyQt5.QtWidgets import QApplication, QMainWindow, QPushButton\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.resize(500, 300)\n        self.plus = QPushButton('+10 %', self)\n        self.minus = QPushButton('-10 %', self)\n        self.minus.move(0, 40)\n        self.plus.clicked.connect(self.groesser)\n        self.minus.clicked.connect(self.kleiner)\n        self.show()\n\n    def groesser(self):\n        self.resize(int(self.width() * 1.1), self.height())\n\n    def kleiner(self):\n        self.resize(int(self.width() * 0.9), self.height())\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { callout: "trap", title: "Plus und minus heben sich nicht auf", body: R`$500\cdot 1{,}1\cdot 0{,}9=495$. Außerdem braucht <code>resize</code> ganze Zahlen, deshalb <code>int(…)</code>.` },
    { h3: "Aufgabe 3: Kilometer und Meilen" },
    { p: "Ein Dropdown wählt die Richtung, ein Eingabefeld nimmt den Wert, ein Label zeigt das Ergebnis. Eine Meile sind 1,609344 km." },
    { code: "from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QComboBox,\n                             QLineEdit, QLabel, QPushButton, QVBoxLayout)\n\nMEILE = 1.609344\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.richtung = QComboBox()\n        self.richtung.addItem('km in Meilen')\n        self.richtung.addItem('Meilen in km')\n        self.eingabe = QLineEdit()\n        self.knopf = QPushButton('Umrechnen')\n        self.ausgabe = QLabel()\n\n        layout = QVBoxLayout()\n        for w in [self.richtung, self.eingabe, self.knopf, self.ausgabe]:\n            layout.addWidget(w)\n        zentral = QWidget()\n        zentral.setLayout(layout)\n        self.setCentralWidget(zentral)\n\n        self.knopf.clicked.connect(self.umrechnen)\n        self.show()\n\n    def umrechnen(self):\n        wert = float(self.eingabe.text())\n        if self.richtung.currentIndex() == 0:\n            self.ausgabe.setText(str(wert / MEILE))\n        else:\n            self.ausgabe.setText(str(wert * MEILE))\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { quiz: [
      { type: "gap", q: "Ein Fenster ist 400 Pixel breit. Wie breit ist es nach einem Klick auf +10 %?", answer: 440, unit: "px", explain: "400 · 1,1 = 440" },
      { type: "gap", q: "Wie viele Kilometer sind 5 Meilen?", answer: 8.04672, unit: "km", tol: 0.01, explain: "5 · 1,609344 = 8,04672" },
      { type: "mc", q: "Warum braucht das Dreieck <code>math.radians</code>?", options: ["sin und cos erwarten den Winkel in Radiant", "Die Fläche wird sonst negativ", "Listen speichern nur Radiant", "Gon wird nicht unterstützt"], answer: 0, explain: "math.sin(90) wäre der Sinus von 90 Radiant." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class P:\n    def __init__(self, a, b):\n        self.n = len(a) if len(a) == len(b) else 0\n\nprint(P([1, 2], [3]).n, P([1], [2]).n)", options: ["<code>0 1</code>", "<code>2 1</code>", "<code>1 1</code>", "<code>ValueError</code>"], answer: 0, explain: "Bei verschieden langen Listen gilt 0 Ecken." }
    ]}
  ]
});

C.push({
  id: "ai-12-uebung3", title: "Übungsblatt 3: Umrechner, Menü, Mitternachtsformel",
  intro: "Das aktuelle Übungsblatt aus dem E-Learning. Neu sind Fehlerbehandlung, Menüleiste und Dateidialog.",
  sources: ["Übungsblatt 03 (E-Learning)"],
  blocks: [
    { h3: "Baustein: Eingabe sicher in eine Zahl wandeln" },
    { p: "Zwei Dinge kommen in diesem Blatt mehrfach vor: Ein Dezimalkomma soll erlaubt sein, und bei Buchstaben darf das Programm nicht abstürzen." },
    { code: "def zahl(text):\n    return float(text.replace(',', '.'))\n\nprint(zahl('3,5'))\ntry:\n    zahl('abc')\nexcept ValueError:\n    print('Bitte Dezimalzahl eingeben')", lang: "python" },
    { p: "<b>Ausgabe:</b>" },
    { code: "3.5\nBitte Dezimalzahl eingeben", lang: "plaintext" },
    { callout: "def", title: "try und except", body: "Schlägt etwas im <code>try</code>-Block fehl, springt Python in den passenden <code>except</code>-Block. <code>float('abc')</code> löst einen <code>ValueError</code> aus." },
    { h3: "Aufgabe 1: Umrechner verbessern" },
    { p: "Dazu kommen Radio Buttons, die mit dem Dropdown gekoppelt sind, drei Nachkommastellen, die Angabe der Einheiten und die Meldung bei falscher Eingabe." },
    { code: "from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QComboBox,\n                             QLineEdit, QLabel, QPushButton, QRadioButton,\n                             QVBoxLayout, QMessageBox)\n\nMEILE = 1.609344\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.richtung = QComboBox()\n        self.richtung.addItem('km in Meilen')\n        self.richtung.addItem('Meilen in km')\n        self.rb_km = QRadioButton('km in Meilen')\n        self.rb_mi = QRadioButton('Meilen in km')\n        self.rb_km.setChecked(True)\n        self.eingabe = QLineEdit()\n        self.knopf = QPushButton('Umrechnen')\n        self.ausgabe = QLabel()\n\n        layout = QVBoxLayout()\n        for w in [self.richtung, self.rb_km, self.rb_mi,\n                  self.eingabe, self.knopf, self.ausgabe]:\n            layout.addWidget(w)\n        zentral = QWidget()\n        zentral.setLayout(layout)\n        self.setCentralWidget(zentral)\n\n        self.richtung.activated.connect(self.dropdown_neu)\n        self.rb_km.toggled.connect(self.radio_neu)\n        self.knopf.clicked.connect(self.umrechnen)\n        self.show()\n\n    def dropdown_neu(self, index):\n        self.rb_km.setChecked(index == 0)\n        self.rb_mi.setChecked(index == 1)\n\n    def radio_neu(self, km_aktiv):\n        self.richtung.setCurrentIndex(0 if km_aktiv else 1)\n\n    def umrechnen(self):\n        try:\n            wert = float(self.eingabe.text().replace(',', '.'))\n        except ValueError:\n            msg = QMessageBox()\n            msg.setText('Bitte Dezimalzahl eingeben')\n            msg.exec_()\n            return\n        if self.rb_km.isChecked():\n            self.ausgabe.setText(f'{wert} km = {wert / MEILE:.3f} Meilen')\n        else:\n            self.ausgabe.setText(f'{wert} Meilen = {wert * MEILE:.3f} km')\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" },
    { list: ["<b>Kopplung ohne Endlosschleife:</b> <code>activated</code> kommt nur, wenn der Benutzer selbst wählt. <code>setCurrentIndex</code> löst es nicht aus.", "<b>return im except:</b> Nach der Meldung endet die Methode, das Fenster bleibt offen und eine neue Eingabe ist möglich.", "<b>Runden:</b> <code>{wert:.3f}</code> zeigt genau drei Nachkommastellen."] },
    { h3: "Aufgabe 2: Menüleiste und Datei öffnen" },
    { code: R`from PyQt5.QtWidgets import (QApplication, QMainWindow, QTextEdit,
                             QFileDialog, QAction)

class MainWindow(QMainWindow):
    def __init__(self):
        QMainWindow.__init__(self)
        self.text = QTextEdit()
        self.setCentralWidget(self.text)

        datei = self.menuBar().addMenu('Datei')
        oeffnen = QAction('Öffnen', self)
        oeffnen.triggered.connect(self.datei_oeffnen)
        datei.addAction(oeffnen)
        self.show()

    def datei_oeffnen(self):
        name, _ = QFileDialog.getOpenFileName(self, 'Datei öffnen', '',
                                              'Textdateien (*.txt)')
        if name:
            self.text.clear()
            with open(name, encoding='utf-8') as f:
                for zeile in f:
                    self.text.append(zeile.rstrip('\n'))

app = QApplication([])
window = MainWindow()
app.exec_()`, lang: "python" },
    { table: { head: ["Baustein", "Bedeutung"], rows: [
      ["<code>self.menuBar().addMenu('Datei')</code>", "Menüleiste des Hauptfensters, neues Menü"],
      ["<code>QAction('Öffnen', self)</code>", "ein Eintrag, Signal <code>triggered</code>"],
      ["<code>getOpenFileName(…)</code>", "liefert <b>zwei</b> Werte: Dateiname und gewählter Filter"],
      ["<code>if name:</code>", "leerer Name heißt, der Benutzer hat abgebrochen"],
      ["<code>append(zeile)</code>", "hängt eine Zeile an und macht selbst einen Umbruch"]
    ]}},
    { h3: "Aufgabe 3: Mitternachtsformel ohne Designer" },
    { p: R`Drei Eingabefelder für a, b, c und ein Knopf. Das Ergebnis erscheint in einer Meldung. $x_{1,2}=\dfrac{-b\mp\sqrt{b^2-4ac}}{2a}$` },
    { steps: { title: "Fallunterscheidung aufstellen", task: "Welche Fälle muss das Programm unterscheiden?", steps: [
      { t: "a ist nicht 0", b: R`Diskriminante $D=b^2-4ac$. Bei $D\lt 0$ keine reelle Lösung, bei $D=0$ eine, bei $D>0$ zwei.` },
      { t: "a = 0, b nicht 0", b: R`Dann ist es eine lineare Gleichung: $x=-\tfrac{c}{b}$. Die Formel würde durch null teilen.` },
      { t: "a = 0 und b = 0", b: "Bei c = 0 ist jede Zahl Lösung, sonst gibt es keine." }
    ]}},
    { code: R`import math
from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QLabel,
                             QLineEdit, QPushButton, QGridLayout, QMessageBox)

def loese(a, b, c):
    if a == 0:
        if b == 0:
            return 'wahr für jedes reelle x' if c == 0 else 'keine Lösung'
        return f'x = {-c / b}'
    d = b**2 - 4 * a * c
    if d < 0:
        return 'keine reelle Lösung'
    if d == 0:
        return f'x = {-b / (2 * a)}'
    x1 = (-b - math.sqrt(d)) / (2 * a)
    x2 = (-b + math.sqrt(d)) / (2 * a)
    return f'x1 = {x1}\nx2 = {x2}'

class MainWindow(QMainWindow):
    def __init__(self):
        QMainWindow.__init__(self)
        self.setWindowTitle('Mitternachtsformel')
        self.felder = []
        layout = QGridLayout()
        for zeile, name in enumerate(['a', 'b', 'c']):
            feld = QLineEdit()
            layout.addWidget(QLabel(name + ' ='), zeile, 0)
            layout.addWidget(feld, zeile, 1)
            self.felder.append(feld)
        self.knopf = QPushButton('Berechnen')
        self.knopf.clicked.connect(self.berechnen)
        layout.addWidget(self.knopf, 3, 0, 1, 2)

        zentral = QWidget()
        zentral.setLayout(layout)
        self.setCentralWidget(zentral)
        self.show()

    def berechnen(self):
        try:
            a, b, c = [float(f.text().replace(',', '.')) for f in self.felder]
            text = loese(a, b, c)
        except ValueError:
            text = 'Bitte Dezimalzahlen eingeben'
        msg = QMessageBox()
        msg.setText(text)
        msg.exec_()

app = QApplication([])
window = MainWindow()
app.exec_()`, lang: "python" },
    { p: "<code>addWidget(knopf, 3, 0, 1, 2)</code> heißt: Zeile 3, Spalte 0, eine Zeile hoch, zwei Spalten breit. Weil alles in einem Layout sitzt, wächst es mit dem Fenster." },
    { quiz: [
      { type: "gap", q: "Welchen kleineren Wert x1 liefert das Programm für a = 1, b = -5, c = 6?", answer: 2, explain: "D = 25 - 24 = 1, x1 = (5 - 1)/2 = 2, x2 = 3" },
      { type: "mc", q: "Welche Ausnahme löst <code>float('12,5')</code> aus?", options: ["ValueError", "TypeError", "keine, das Ergebnis ist 12.5", "SyntaxError"], answer: 0, explain: "Python kennt nur den Dezimalpunkt. Darum erst replace." },
      { type: "mc", q: "Wie bekommt man nur den Dateinamen aus dem Dialog?", code: "# PyQt5", options: ["<code>name, _ = QFileDialog.getOpenFileName(self)</code>", "<code>name = QFileDialog.getOpenFileName(self)</code>", "<code>name = QFileDialog(self).text()</code>", "<code>name, _ = open(self)</code>"], answer: 0, explain: "Die Funktion gibt ein Paar aus Name und Filter zurück." },
      { type: "bug", q: "Bei falscher Eingabe stürzt das Programm trotz Meldung ab. Nach welcher Zeile fehlt ein return?", lines: ["try:", "    wert = float(self.eingabe.text())", "except ValueError:", "    self.meldung('Bitte Zahl eingeben')", "self.ausgabe.setText(str(wert * 2))"], answer: 3, explain: "Ohne return läuft die Methode weiter und wert existiert nicht." },
      { type: "mc", q: "Welches Signal sendet ein Menüeintrag (QAction)?", options: ["triggered", "clicked", "activated", "toggled"], answer: 0, explain: "clicked gehört zu Knöpfen." },
      { type: "mc", q: "Richtig oder falsch? Bei a = 0 darf man die Mitternachtsformel nicht verwenden.", options: ["richtig", "falsch"], answer: 0, explain: "Der Nenner 2a wäre null." }
    ]}
  ]
});

C.push({
  id: "ai-13-training-python", title: "Klausurtraining Python",
  intro: "Aufgaben im Stil der Folienfragen und Übungsblätter. Plane ungefähr 45 Minuten ein und arbeite zuerst ohne Rechner.",
  sources: ["Aufgabentypen nach Folien 01 bis 05 und Übungsblättern"],
  blocks: [
    { steps: { title: "Aufgabe 1: Ausgabe bestimmen", task: "<pre><code class=\"language-python\">class Netz:\n    punkte = 0\n    def __init__(self, name):\n        self.name = name\n        Netz.punkte += 1\n    def __str__(self):\n        return self.name + '/' + str(Netz.punkte)\n\na = Netz('A')\nprint(a)\nb = a\nc = Netz('C')\nb.name = 'B'\nprint(a)\nprint(c)</code></pre>", steps: [
      { t: "Erste Ausgabe", b: "Nach einer Instanz steht der Zähler auf 1: <code>A/1</code>" },
      { t: "Alias", b: "<code>b = a</code> erzeugt keine Instanz, der Konstruktor läuft nicht. Erst <code>Netz('C')</code> zählt auf 2." },
      { t: "Name ändern", b: "<code>b.name = 'B'</code> ändert auch a." },
      { t: "Lösung", b: "<pre><code class=\"language-python\">a = Netz('A')\nprint(a)\nb = a\nc = Netz('C')\nb.name = 'B'\nprint(a)\nprint(c)</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">A/1\nB/2\nC/2</code></pre>" }
    ]}},
    { steps: { title: "Aufgabe 2: Klasse mit Operatoren", task: "Schreibe eine Klasse <code>Winkel</code> für Werte in Gon. Addition soll auf den Bereich 0 bis unter 400 gon normieren, <code>print</code> soll zum Beispiel <code>50 gon</code> ausgeben.", steps: [
      { t: "Normieren", b: "Der Rest bei Division durch 400: <code>% 400</code>" },
      { t: "Klasse", b: "<pre><code class=\"language-python\">class Winkel:\n    def __init__(self, gon):\n        self.gon = gon % 400\n    def __add__(self, other):\n        return Winkel(self.gon + other.gon)\n    def __str__(self):\n        return f'{self.gon} gon'</code></pre>" },
      { t: "Test", b: "<pre><code class=\"language-python\">print(Winkel(350) + Winkel(100))\nprint(Winkel(-50))</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">50 gon\n350 gon</code></pre>" },
      { t: "Rein?", b: "Ja, die Addition erzeugt ein neues Objekt und ändert keinen Summanden." }
    ]}},
    { steps: { title: "Aufgabe 3: Vererbung ergänzen", task: "Zu <code>Punkt(x, y)</code> soll es <code>HoehenPunkt(x, y, z)</code> geben. <code>str</code> soll die Höhe anhängen, ohne den Code der Basisklasse zu kopieren.", steps: [
      { t: "Konstruktor", b: "Basisklasse aufrufen, dann z setzen." },
      { t: "__str__", b: "<code>Punkt.__str__(self)</code> liefert den ersten Teil." },
      { t: "Lösung", b: "<pre><code class=\"language-python\">class Punkt:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __str__(self):\n        return f'{self.x} | {self.y}'\n\nclass HoehenPunkt(Punkt):\n    def __init__(self, x, y, z):\n        Punkt.__init__(self, x, y)\n        self.z = z\n    def __str__(self):\n        return Punkt.__str__(self) + f' | {self.z}'\n\nprint(HoehenPunkt(1, 2, 305.4))</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">1 | 2 | 305.4</code></pre>" }
    ]}},
    { steps: { title: "Aufgabe 4: GUI mit Zähler", task: "Ein Fenster mit einem Label und zwei Knöpfen „+1“ und „Zurück auf 0“. Der Stand darf nicht über 10 steigen, dann erscheint eine Meldung.", steps: [
      { t: "Gerüst", b: "Klasse, Konstruktor der Basisklasse, Widgets, Layout, zentrales Widget, <code>show</code>." },
      { t: "Slots", b: "Zähler als Attribut <code>self.stand</code>. In <code>plus</code> zuerst prüfen, dann erhöhen." },
      { t: "Lösung", b: "<pre><code class=\"language-python\">from PyQt5.QtWidgets import (QApplication, QMainWindow, QWidget, QLabel,\n                             QPushButton, QVBoxLayout, QMessageBox)\n\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.stand = 0\n        self.label = QLabel('0')\n        self.k_plus = QPushButton('+1')\n        self.k_null = QPushButton('Zurück auf 0')\n        self.k_plus.clicked.connect(self.plus)\n        self.k_null.clicked.connect(self.null)\n        layout = QVBoxLayout()\n        for w in [self.label, self.k_plus, self.k_null]:\n            layout.addWidget(w)\n        zentral = QWidget()\n        zentral.setLayout(layout)\n        self.setCentralWidget(zentral)\n        self.show()\n\n    def plus(self):\n        if self.stand == 10:\n            msg = QMessageBox()\n            msg.setText('Maximum erreicht')\n            msg.exec_()\n            return\n        self.stand += 1\n        self.label.setText(str(self.stand))\n\n    def null(self):\n        self.stand = 0\n        self.label.setText('0')\n\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()</code></pre>" }
    ]}},
    { callout: "merke", title: "Punkte sichern", body: "Schreibe bei GUI-Aufgaben immer zuerst das Gerüst hin: import, Klasse, <code>QMainWindow.__init__(self)</code>, <code>show()</code>, <code>QApplication([])</code>, Fenster, <code>exec_()</code>. Das sind sichere Punkte, noch bevor du die Aufgabe lösst." },
    { quiz: [
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A:\n    def __init__(self, n):\n        self.n = n\n    def __add__(self, o):\n        return A(self.n * o.n)\n\nprint((A(2) + A(3) + A(4)).n)", options: ["<code>24</code>", "<code>9</code>", "<code>10</code>", "<code>TypeError</code>"], answer: 0, explain: "__add__ multipliziert hier: 2·3 = 6, 6·4 = 24." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class K:\n    liste = []\n    def neu(self, x):\n        self.liste.append(x)\n\na = K()\nb = K()\na.neu(1)\nb.neu(2)\nprint(a.liste)", options: ["<code>[1, 2]</code>", "<code>[1]</code>", "<code>[]</code>", "<code>[2]</code>"], answer: 0, explain: "liste ist eine Klassenvariable, alle Instanzen teilen sie. append ändert dieselbe Liste." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A:\n    x = 1\na = A()\nb = A()\na.x = 5\nprint(a.x, b.x, A.x)", options: ["<code>5 1 1</code>", "<code>5 5 5</code>", "<code>1 1 1</code>", "<code>5 1 5</code>"], answer: 0, explain: "a.x = 5 legt ein eigenes Attribut in a an und verdeckt die Klassenvariable." },
      { type: "mc", q: "Was gibt das Programm aus?", code: "class A:\n    def hallo(self):\n        return 'A'\nclass B(A):\n    pass\nclass C(B):\n    def hallo(self):\n        return 'C' + B.hallo(self)\nprint(C().hallo())", options: ["<code>CA</code>", "<code>C</code>", "<code>CB</code>", "<code>AC</code>"], answer: 0, explain: "B hat kein eigenes hallo, also wird das von A genommen." },
      { type: "order", mono: true, q: "Bringe den Slot in die richtige Reihenfolge.", steps: ["def rechnen(self):", "    try:", "        wert = float(self.eingabe.text().replace(',', '.'))", "    except ValueError:", "        self.ausgabe.setText('keine Zahl')", "        return", "    self.ausgabe.setText(str(wert * 2))"], explain: "Erst versuchen, im Fehlerfall melden und beenden, sonst rechnen." },
      { type: "mc", q: "Ein Knopf reagiert schon beim Programmstart, danach nie. Was ist falsch?", options: ["Bei connect stehen Klammern hinter der Methode", "show() fehlt", "Der Slot hat self", "QApplication steht zu früh"], answer: 0, explain: "connect(self.start()) führt start sofort aus." }
    ]}
  ]
});

C.push({
  id: "ai-14-web-grundlagen", title: "Web: Technik hinter der Seite",
  intro: "HTTP, Domains, Server und Browser. Reines Auswendiglernen, dafür leichte Punkte im EvaExam-Teil.",
  sources: ["Webprogrammierung Kapitel 01 und 02"],
  blocks: [
    { callout: "info", title: "So lernst du den Webteil", body: "Der Webteil fragt Theorie und Codeverständnis ab. Lies erst die Tabellen, beantworte dann die Fragen am Kapitelende und kreuze jede Woche noch einmal alle durch." },
    { h3: "Entstehung" },
    { p: "Tim Berners-Lee entwickelte das World Wide Web ab 1989 am CERN in Genf. Forschende mit verschiedenen Rechnern sollten Dokumente einfach austauschen und <b>verlinken</b> können. Dazu gehörten HTML, HTTP, die URL sowie der erste Browser und Webserver." },
    { h3: "Vom Klick zur Seite" },
    { figure: "<svg viewBox=\"0 0 560 150\" role=\"img\" aria-label=\"Der Browser sendet eine Anfrage an den Webserver, dieser sendet eine Antwort zurück\" style=\"width:100%;max-width:560px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"15\" y=\"40\" width=\"130\" height=\"70\" rx=\"8\"/><text x=\"80\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Browser</text><text x=\"80\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">Client</text><rect x=\"415\" y=\"40\" width=\"130\" height=\"70\" rx=\"8\"/><text x=\"480\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">Webserver</text><text x=\"480\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">z. B. Apache</text><path d=\"M150 60 H408 M410 92 H152\"/><path d=\"M400 55 L409 60 L400 65 M160 87 L151 92 L160 97\"/><text x=\"280\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">Request: GET /index.html</text><text x=\"280\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">Response: 200 OK + HTML</text></svg>", caption: "Client-Server-Modell" },
    { table: { head: ["Schicht", "Protokoll", "Frage"], rows: [
      ["Anwendung", "HTTP", "Was wird übertragen?"],
      ["Transport", "TCP", "Wie? Zuverlässig, über Ports"],
      ["Netzwerk", "IP", "Wohin? Adresse und Weg"]
    ]}},
    { callout: "def", title: "HTTP ist zustandslos", body: "Jede Anfrage steht für sich, der Server merkt sich nichts. Für Logins und Warenkörbe braucht man deshalb Cookies oder Sessions." },
    { table: { head: ["Methode", "Zweck"], rows: [
      ["GET", "Daten lesen, Seite laden"],
      ["POST", "Daten senden (Formular, Upload)"],
      ["PUT", "Daten vollständig ersetzen"],
      ["DELETE", "Daten löschen"]
    ]}},
    { table: { head: ["Statuscode", "Bedeutung"], rows: [
      ["200", "OK, alles gut"],
      ["301 / 302", "Umleitung dauerhaft / vorübergehend"],
      ["404", "nicht gefunden, Fehler beim Client (Adresse falsch)"],
      ["500", "interner Fehler auf dem Server"]
    ]}},
    { h3: "HTTPS und Zertifikate" },
    { table: { head: ["Protokoll", "Port", "Merkmal"], rows: [
      ["HTTP", "80", "unverschlüsselt"],
      ["HTTPS", "443", "verschlüsselt mit TLS (früher SSL)"],
      ["FTP", "21 (Daten: 20)", "Dateitransfer, unverschlüsselt, zustandsbehaftet"],
      ["SFTP", "22", "Dateitransfer über SSH, sicher"],
      ["FTPS", "21 oder 990", "FTP mit TLS"]
    ]}},
    { list: ["Ein <b>Zertifikat</b> bestätigt die Identität der Website. Es wird nicht verlängert, sondern durch ein <b>neues ersetzt</b>, zum Beispiel automatisch mit Let's Encrypt und Certbot alle 60 bis 90 Tage.", "<b>Mixed Content:</b> Eine HTTPS-Seite lädt einzelne Dateien über <code>http://</code>. Der Browser warnt oder blockiert. Abhilfe: relative Pfade oder <code>https://</code>, dazu Umleitung 301 von Port 80 auf 443.", "<b>Passives FTP</b> ist beim Webhosting üblich, weil der Client beide Verbindungen aufbaut und die Firewall nicht stört."] },
    { h3: "Domain und DNS" },
    { p: "Das <b>DNS</b> übersetzt Namen in IP-Adressen. Gelesen wird von rechts nach links: <code>elearning.thws.de</code> hat die Top-Level-Domain <code>de</code>, die Second-Level-Domain <code>thws</code> und die Subdomain <code>elearning</code>." },
    { list: ["<b>DENIC eG</b> in Frankfurt verwaltet alle .de-Domains. Registrieren kann man über den Webhoster.", "Höchstens <b>63 Zeichen</b> je Abschnitt und <b>253 Zeichen</b> für den vollständigen Namen (FQDN).", "Ein <b>sprechender Domainname</b> verrät den Inhalt, ist kurz und verletzt keine Markenrechte."] },
    { h3: "Lokal testen" },
    { table: { head: ["Begriff", "Bedeutung"], rows: [
      ["<code>localhost</code>", "der eigene Rechner, <code>127.0.0.1</code> (IPv4) oder <code>::1</code> (IPv6)"],
      ["XAMPP", "Apache, MariaDB, PHP, Perl; X steht für plattformübergreifend"],
      ["<code>htdocs</code>", "Ordner, dessen Inhalt Apache ausliefert"],
      ["Mongoose", "winziger Server ohne Installation, nur statische Dateien, Port 8080"],
      ["Live Server", "VS-Code-Erweiterung, lädt nach dem Speichern neu, Port 5500"],
      ["<code>index.html</code>", "Startseite, die der Server ohne Dateiangabe ausliefert"]
    ]}},
    { callout: "trap", title: "Apache startet nicht", body: "Meist ist Port 80 schon belegt. In <code>httpd.conf</code> <code>Listen 80</code> auf <code>Listen 8080</code> ändern, dann <code>http://localhost:8080/</code> aufrufen." },
    { h3: "Browser und Entwicklertools" },
    { p: "<b>Rendering</b> heißt: Der Browser baut aus HTML, CSS, JavaScript und Bildern die sichtbare Seite auf." },
    { table: { head: ["Engine", "Browser", "JavaScript-Engine"], rows: [
      ["Blink", "Chrome, Edge, Opera, Brave", "V8"],
      ["WebKit", "Safari", "JavaScriptCore"],
      ["Gecko", "Firefox", "SpiderMonkey"]
    ]}},
    { table: { head: ["Reiter (F12)", "wofür"], rows: [
      ["Elemente", "DOM und CSS ansehen und live ändern, nur bis zum Neuladen"],
      ["Konsole", "Fehlermeldungen, JavaScript ausprobieren"],
      ["Netzwerk", "alle Anfragen, Ladezeiten, Statuscodes"],
      ["Quellen", "Breakpoints, schrittweise ausführen"],
      ["Lighthouse", "Bericht zu Performance, Barrierefreiheit, Best Practices, SEO"]
    ]}},
    { callout: "trap", title: "CSS geändert, aber nichts passiert", body: "Der <b>Browser-Cache</b> liefert die alte Datei. Mit Strg + F5 neu laden oder in den DevTools unter Netzwerk den Cache deaktivieren." },
    { p: "<b>Usability-Regeln:</b> Texte lesbar, Navigation auffindbar, Formulare bedienbar, Skripte fehlerfrei. Pixelgenaue Gleichheit auf allen Geräten ist kein Ziel." },
    { quiz: [
      { type: "mc", q: "Was bedeutet „HTTP ist zustandslos“?", options: ["Jede Anfrage wird unabhängig von früheren behandelt", "Der Server hat keinen Strom", "Es gibt keine Statuscodes", "Daten werden nicht übertragen"], answer: 0, explain: "Darum braucht man Cookies oder Sessions." },
      { type: "gap", q: "Welchen Standardport nutzt HTTPS?", answer: 443, explain: "HTTP nutzt 80." },
      { type: "mc", q: "Welcher Statuscode meldet einen Fehler auf dem Server?", options: ["500", "404", "301", "200"], answer: 0, explain: "404 ist ein Fehler auf Client-Seite." },
      { type: "mc", q: "Was regelt TCP?", options: ["die zuverlässige Übertragung", "das Aussehen der Seite", "die Namensauflösung", "den Inhalt der Seite"], answer: 0, explain: "Transportschicht. Für Namen ist DNS zuständig." },
      { type: "mc", q: "Wie wird ein TLS-Zertifikat erneuert?", options: ["Es wird durch ein neues ersetzt", "Man ändert das Datum darin", "Die DENIC verlängert es", "Gar nicht, es gilt ewig"], answer: 0, explain: "Oft automatisch per Certbot." },
      { type: "gap", q: "Wie viele Zeichen darf ein Abschnitt (Label) einer Domain höchstens haben?", answer: 63, explain: "Der ganze Name höchstens 253." },
      { type: "mc", q: "Welche Engine steckt in Firefox?", options: ["Gecko", "Blink", "WebKit", "V8"], answer: 0, explain: "V8 ist die JavaScript-Engine von Chrome." },
      { type: "mc", q: "Richtig oder falsch? Eine Änderung im Reiter „Elemente“ wird dauerhaft auf dem Server gespeichert.", options: ["richtig", "falsch"], answer: 1, explain: "Nach dem Neuladen ist sie weg." },
      { type: "mc", q: "Wo sieht man, ob eine Bilddatei mit 404 beantwortet wurde?", options: ["Netzwerk", "Lighthouse", "Elemente", "Impressum"], answer: 0, explain: "Der Reiter Netzwerk zeigt jeden Statuscode." }
    ]}
  ]
});

C.push({
  id: "ai-15-web-recht", title: "Web: Recht, gute Gestaltung und SEO",
  intro: "Impressum, Datenschutz und Cookies, dazu die Regeln für lesbare Seiten. Vieles davon steht als Theoriefrage im Raum.",
  sources: ["Webprogrammierung Kapitel 01 und 03"],
  blocks: [
    { h3: "Pflichten einer Website" },
    { table: { head: ["Thema", "Vorschrift", "Kern"], rows: [
      ["Impressum", "§ 5 DDG, § 18 MStV", "Name, ladungsfähige Anschrift (kein Postfach), schnelle Kontaktwege wie E-Mail, ggf. Register und USt-IdNr."],
      ["Datenschutzerklärung", "Art. 13 DSGVO", "praktisch immer nötig, weil schon die IP-Adresse in Logdateien personenbezogen ist"],
      ["Cookies", "§ 25 TDDDG", "Einwilligung vorab (Opt-in), außer für technisch notwendige Cookies"],
      ["Bilder, Texte, Schriften", "Urheberrecht", "nur mit Erlaubnis oder passender Lizenz verwenden"]
    ]}},
    { callout: "merke", title: "Guter Cookie-Banner", body: "Ablehnen ist genauso leicht wie Zustimmen, nichts ist vorausgewählt, der Zweck wird erklärt." },
    { callout: "trap", title: "Google Fonts", body: "Wer Schriften direkt von Google lädt, überträgt die IP-Adresse der Besucher an Google. Ohne Einwilligung ist das nach DSGVO unzulässig (LG München I, 2022). Lösung: Schrift herunterladen und selbst mit <code>@font-face</code> ausliefern." },
    { h3: "Gestaltungsregeln" },
    { list: ["Zielgruppe zuerst, Form folgt der Funktion.", "Der Blick wandert im <b>F-Muster</b>, Wichtiges gehört nach oben links.", "<b>Drei-Sekunden-Regel:</b> Besucher müssen sofort verstehen, worum es geht. Dafür sorgt der große Einstiegsbereich (Hero).", "Weißraum und Kontrast schaffen Ordnung."] },
    { table: { head: ["Schriftregel", "Wert"], rows: [
      ["Zeilenlänge", "höchstens etwa 70 Zeichen"],
      ["Zeilenabstand", "1,4 bis 1,5"],
      ["Schriftarten", "höchstens zwei"],
      ["Schriftgröße", "relativ, am besten <code>rem</code>"],
      ["Großbuchstaben", "normal schreiben, dann <code>text-transform: uppercase</code>"],
      ["Laufweite", "in der Regel nicht verändern"]
    ]}},
    { h3: "Suchmaschinen (SEO)" },
    { list: ["aussagekräftiger <code>&lt;title&gt;</code>, höchstens rund 60 Zeichen", "<code>&lt;meta name=\"description\"&gt;</code> als Vorschautext in den Suchergebnissen", "genau eine <code>h1</code>, sinnvolle Überschriftenstufen", "<code>alt</code>-Texte, sprechende Adressen, HTTPS, schnelle Ladezeit, mobile Fassung", "<code>sitemap.xml</code> zeigt Seiten, <code>robots.txt</code> steuert, was Crawler besuchen sollen"] },
    { h3: "Werkzeuge" },
    { table: { head: ["Werkzeug", "Aufgabe"], rows: [
      ["VS Code", "Editor mit Erweiterungen, Terminal und Git"],
      ["Notepad++", "einfacher Editor, nur Windows"],
      ["Emmet", "Kürzel ausschreiben: <code>!</code> + Tab erzeugt das Grundgerüst, <code>ul&gt;li*3</code> eine Liste mit drei Punkten"],
      ["Git", "Versionsverwaltung: Repository, Commit, Branch"],
      ["FileZilla", "Dateien per FTP oder SFTP hochladen"],
      ["Can I use", "zeigt, welcher Browser welche Funktion kennt"],
      ["MDN, SelfHTML", "Nachschlagewerke"],
      ["W3C-Validator", "prüft HTML und CSS auf Fehler"]
    ]}},
    { quiz: [
      { type: "mc", q: "Welche Cookies brauchen keine Einwilligung?", options: ["technisch notwendige", "Werbe-Cookies", "Analyse-Cookies", "alle"], answer: 0, explain: "§ 25 TDDDG nimmt nur das technisch Notwendige aus." },
      { type: "mc", q: "Richtig oder falsch? Im Impressum reicht ein Postfach als Anschrift.", options: ["richtig", "falsch"], answer: 1, explain: "Es muss eine ladungsfähige Anschrift sein." },
      { type: "mc", q: "Warum ist die direkte Einbindung von Google Fonts heikel?", options: ["Die IP-Adresse geht ohne Einwilligung an Google", "Die Schriften kosten Geld", "Die Schriften sind unlesbar", "Der Browser blockiert sie"], answer: 0, explain: "Abhilfe: selbst hosten." },
      { type: "mc", q: "Wie lang sollte eine Textzeile höchstens sein?", options: ["etwa 70 Zeichen", "etwa 20 Zeichen", "etwa 150 Zeichen", "egal"], answer: 0, explain: "Sonst findet das Auge den Zeilenanfang schlecht." },
      { type: "mc", q: "Was erzeugt das Emmet-Kürzel <code>ul&gt;li*3</code>?", options: ["eine Liste mit drei Einträgen", "drei Listen", "drei Absätze", "eine Tabelle"], answer: 0, explain: "Das Größer-Zeichen bedeutet: Kind von." }
    ]}
  ]
});

C.push({
  id: "ai-16-html", title: "HTML5: Struktur und Semantik",
  intro: "HTML beschreibt, was ein Text bedeutet, nicht wie er aussieht. Das Grundgerüst musst du auswendig schreiben können.",
  sources: ["Webprogrammierung Kapitel 02 und 03"],
  blocks: [
    { callout: "def", title: "HTML", body: "Hypertext Markup Language, eine <b>Auszeichnungssprache</b>. Man programmiert damit nicht, sondern kennzeichnet Inhalte. Bilder und Videos werden nur verlinkt, nicht eingebettet." },
    { h3: "Das Grundgerüst" },
    { code: "<!DOCTYPE html>\n<html lang=\"de\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Messpunkte Würzburg</title>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n  <script src=\"js/script.js\" defer></script>\n</head>\n<body>\n  <h1>Messpunkte</h1>\n  <p>Alle Punkte im Überblick.</p>\n</body>\n</html>", lang: "html" },
    { table: { head: ["Zeile", "Aufgabe"], rows: [
      ["<code>&lt;!DOCTYPE html&gt;</code>", "erste Zeile, meldet HTML5"],
      ["<code>&lt;html lang=\"de\"&gt;</code>", "Wurzelelement mit Sprache, wichtig für Screenreader und Suchmaschinen"],
      ["<code>&lt;head&gt;</code>", "Angaben über die Seite, nicht sichtbar"],
      ["<code>charset</code>", "Umlaute richtig anzeigen, als erstes im Head. Die Datei selbst muss auch als UTF-8 gespeichert sein."],
      ["<code>viewport</code>", "Seite an die Gerätebreite anpassen, Pflicht für responsives Design"],
      ["<code>&lt;title&gt;</code>", "<b>Pflichtelement</b>, Text im Browser-Tab und in Suchergebnissen"],
      ["<code>&lt;body&gt;</code>", "alles Sichtbare"]
    ]}},
    { h3: "Tags, Attribute, leere Elemente" },
    { figure: "<svg viewBox=\"0 0 560 150\" role=\"img\" aria-label=\"Aufbau eines HTML-Elements: Start-Tag mit Attribut, Inhalt, End-Tag\" style=\"width:100%;max-width:560px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><text x=\"280\" y=\"70\" text-anchor=\"middle\" font-size=\"20\" fill=\"currentColor\" stroke=\"none\">&lt;a href=&quot;karte.html&quot;&gt;Zur Karte&lt;/a&gt;</text><path d=\"M92 88 V96 H300 V88 M310 88 V96 H398 V88 M408 88 V96 H468 V88\"/><text x=\"196\" y=\"120\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">Start-Tag mit Attribut</text><text x=\"354\" y=\"120\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">Inhalt</text><text x=\"440\" y=\"120\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">End-Tag</text></svg>", caption: "Ein Element besteht aus Start-Tag, Inhalt und End-Tag." },
    { list: ["<b>Attribute</b> stehen im Start-Tag: <code>name=\"wert\"</code>.", "<b>Leere Elemente</b> haben keinen Inhalt und kein End-Tag: <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>, <code>&lt;input&gt;</code>.", "Groß- und Kleinschreibung ist bei Tags egal, klein ist üblich.", "Leerzeichen und Umbrüche im Quelltext fasst der Browser zu einem Leerzeichen zusammen. Einrücken dient nur der Lesbarkeit.", "Kommentar: <code>&lt;!-- Text --&gt;</code>"] },
    { h3: "Texte auszeichnen" },
    { table: { head: ["Tag", "Bedeutung"], rows: [
      ["<code>h1</code> bis <code>h6</code>", "Überschriften, nur eine <code>h1</code> pro Seite"],
      ["<code>p</code>", "Absatz, darf keine Blockelemente enthalten"],
      ["<code>ul</code>, <code>ol</code>, <code>li</code>", "Liste ohne / mit Reihenfolge, Eintrag. Direkte Kinder sind nur <code>li</code>."],
      ["<code>strong</code>", "wichtig, meist fett. <code>b</code> ist nur optisch."],
      ["<code>em</code>", "betont, meist kursiv. <code>i</code> ist nur optisch."],
      ["<code>br</code>", "Umbruch, der zum Inhalt gehört (Adresse, Gedicht), nicht für Abstände"],
      ["<code>hr</code>", "Themenwechsel"],
      ["<code>pre</code> mit <code>code</code>", "Quelltext mit allen Leerzeichen"],
      ["<code>a href</code>", "Link. Der Text soll das Ziel beschreiben, nicht „hier klicken“."]
    ]}},
    { h3: "Seitenaufbau mit semantischen Elementen" },
    { figure: "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Seitenaufbau aus header, nav, main mit article, aside und footer\" style=\"width:100%;max-width:420px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"20\" y=\"15\" width=\"380\" height=\"42\"/><text x=\"210\" y=\"41\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">header</text><rect x=\"20\" y=\"65\" width=\"380\" height=\"32\"/><text x=\"210\" y=\"86\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">nav</text><rect x=\"20\" y=\"105\" width=\"265\" height=\"135\"/><text x=\"60\" y=\"126\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">main</text><rect x=\"40\" y=\"136\" width=\"225\" height=\"42\"/><text x=\"152\" y=\"162\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">article</text><rect x=\"40\" y=\"186\" width=\"225\" height=\"42\"/><text x=\"152\" y=\"212\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">section</text><rect x=\"295\" y=\"105\" width=\"105\" height=\"135\"/><text x=\"347\" y=\"177\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">aside</text><rect x=\"20\" y=\"248\" width=\"380\" height=\"38\"/><text x=\"210\" y=\"272\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">footer</text></svg>", caption: "Typische Gliederung einer Seite" },
    { table: { head: ["Element", "Inhalt"], rows: [
      ["<code>header</code>, <code>footer</code>", "Kopf und Fuß einer Seite oder eines Artikels"],
      ["<code>nav</code>", "Navigation"],
      ["<code>main</code>", "der einmalige Hauptinhalt"],
      ["<code>section</code>", "thematischer Abschnitt"],
      ["<code>article</code>", "in sich geschlossener Beitrag, der auch allein funktioniert"],
      ["<code>aside</code>", "Nebeninhalt, Randspalte"],
      ["<code>div</code>", "neutraler <b>Block</b> ohne Bedeutung"],
      ["<code>span</code>", "neutrales <b>Inline</b>-Element ohne Bedeutung"]
    ]}},
    { callout: "merke", title: "Div-Suppe vermeiden", body: "Semantische Elemente helfen Suchmaschinen und Screenreadern. <code>div</code> und <code>span</code> nur, wenn nichts Passendes existiert." },
    { table: { head: ["", "Block", "Inline"], rows: [
      ["Verhalten", "neue Zeile, volle Breite", "im Text, nur so breit wie der Inhalt"],
      ["Beispiele", "<code>p</code>, <code>h1</code>, <code>ul</code>, <code>div</code>, <code>section</code>", "<code>a</code>, <code>strong</code>, <code>em</code>, <code>span</code>, <code>img</code>"]
    ]}},
    { h3: "Pfade" },
    { table: { head: ["Schreibweise", "Start der Suche"], rows: [
      ["<code>img/logo.png</code>", "Ordner der aktuellen Datei"],
      ["<code>../img/logo.png</code>", "eine Ebene höher"],
      ["<code>/img/logo.png</code>", "Hauptverzeichnis des Servers"],
      ["<code>https://thws.de/…</code>", "vollständige Adresse, nötig für fremde Seiten"]
    ]}},
    { steps: { title: "Pfade bestimmen", task: "Die Datei <code>seiten/service/info.html</code> soll <code>css/style.css</code> und <code>img/logo.png</code> einbinden, beide Ordner liegen im Hauptverzeichnis.", steps: [
      { t: "Standort", b: "Wir sind zwei Ordner tief: seiten, dann service." },
      { t: "Nach oben", b: "Zweimal <code>../</code> führt ins Hauptverzeichnis." },
      { t: "Lösung", b: "<pre><code class=\"language-html\">&lt;link rel=\"stylesheet\" href=\"../../css/style.css\"&gt;\n&lt;img src=\"../../img/logo.png\" alt=\"Logo\"&gt;</code></pre>" },
      { t: "Falsch wäre", b: R`<code>C:\Projekt\img\logo.png</code>. Diesen Pfad gibt es auf dem Server und bei Besuchern nicht.` }
    ]}},
    { p: "<b>Dateinamen:</b> klein, ohne Umlaute, Leerzeichen und Sonderzeichen, zum Beispiel <code>ueber-uns.html</code>. Viele Server unterscheiden Groß- und Kleinschreibung." },
    { h3: "Formulare" },
    { code: "<form id=\"poi\">\n  <label for=\"titel\">Titel</label>\n  <input type=\"text\" id=\"titel\" name=\"titel\" required minlength=\"3\">\n\n  <label for=\"mail\">E-Mail</label>\n  <input type=\"email\" id=\"mail\" name=\"mail\" required>\n\n  <label for=\"art\">Art</label>\n  <select id=\"art\" name=\"art\">\n    <option value=\"tp\">Trigonometrischer Punkt</option>\n    <option value=\"np\">Nivellementpunkt</option>\n  </select>\n\n  <button type=\"submit\">Speichern</button>\n</form>", lang: "html" },
    { p: "<code>for</code> am Label muss zur <code>id</code> des Feldes passen. <code>name</code> ist der Schlüssel, unter dem der Wert übertragen wird." },
    { quiz: [
      { type: "mc", q: "Welches Element ist im Head zwingend vorgeschrieben?", options: ["title", "script", "link", "meta robots"], answer: 0, explain: "Ohne title ist das Dokument nicht valide." },
      { type: "mc", q: "Welche Zeile ist richtig?", options: ["<code>&lt;img src=\"karte.png\" alt=\"Karte\"&gt;</code>", "<code>&lt;img&gt;karte.png&lt;/img&gt;</code>", "<code>&lt;img href=\"karte.png\"&gt;</code>", "<code>&lt;image src=\"karte.png\"&gt;</code>"], answer: 0, explain: "img ist ein leeres Element mit src und alt." },
      { type: "mc", q: "Welches Element passt für eine Montageanleitung in Schritten?", options: ["ol", "ul", "p", "div"], answer: 0, explain: "Die Reihenfolge zählt, also geordnete Liste." },
      { type: "bug", q: "Welche Zeile ist falsch verschachtelt?", lines: ["<section>", "  <h2>Punkte</h2>", "  <p>Liste:", "    <ul><li>TP 1</li></ul>", "  </p>", "</section>"], answer: 3, explain: "Ein Absatz darf keine Liste enthalten. Der Browser schließt das p vorzeitig." },
      { type: "mc", q: "Umlaute erscheinen als „Ã¼“. Was ist die wahrscheinliche Ursache?", options: ["Zeichensatz fehlt oder die Datei ist nicht als UTF-8 gespeichert", "title fehlt", "Der Server ist aus", "lang ist falsch"], answer: 0, explain: "charset-Angabe und Dateikodierung müssen beide UTF-8 sein." },
      { type: "mc", q: "Welches Paar hat keine eigene Bedeutung?", options: ["div und span", "main und nav", "strong und em", "article und section"], answer: 0, explain: "Beide sind neutrale Container." },
      { type: "mc", q: "Richtig oder falsch? <code>&lt;strong&gt;</code> und <code>&lt;b&gt;</code> bedeuten dasselbe.", options: ["richtig", "falsch"], answer: 1, explain: "strong kennzeichnet Wichtigkeit, b ist nur fett." },
      { type: "gap", q: "Wie oft braucht man „../“, um von a/b/c/seite.html ins Hauptverzeichnis zu kommen?", answer: 3, explain: "Drei Ordner tief, also dreimal." },
      { type: "order", mono: true, q: "Bringe das Grundgerüst in die richtige Reihenfolge.", steps: ["<!DOCTYPE html>", "<html lang=\"de\">", "<head>", "<title>Karte</title>", "</head>", "<body>", "<h1>Karte</h1>", "</body>", "</html>"], explain: "Erst Doctype, dann html mit head und body." }
    ]}
  ]
});

C.push({
  id: "ai-17-css", title: "CSS: Regeln, Kaskade und Boxmodell",
  intro: "Welche Regel gewinnt und wie breit ist die Box? Diese zwei Fragen kommen bei CSS am häufigsten.",
  sources: ["Webprogrammierung Kapitel 02 und 03"],
  blocks: [
    { h3: "Aufbau einer Regel" },
    { code: "h1 {                    /* Selektor */\n  color: #005564;       /* Eigenschaft: Wert; */\n  font-size: 2rem;\n}", lang: "css" },
    { table: { head: ["Einbindung", "Beispiel", "Einsatz"], rows: [
      ["extern", "<code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>", "Standard, eine Datei für alle Seiten"],
      ["intern", "<code>&lt;style&gt; … &lt;/style&gt;</code> im Head", "einzelne Seite, Onepager"],
      ["inline", "<code>&lt;p style=\"color: red\"&gt;</code>", "nur im Ausnahmefall, schwer zu pflegen"]
    ]}},
    { p: "Die Trennung von Inhalt (HTML), Aussehen (CSS) und Verhalten (JavaScript) heißt <b>Separation of Concerns</b>." },
    { h3: "Selektoren" },
    { table: { head: ["Selektor", "trifft"], rows: [
      ["<code>p</code>", "alle Absätze"],
      ["<code>.wichtig</code>", "alle Elemente mit <code>class=\"wichtig\"</code>"],
      ["<code>#kopf</code>", "das eine Element mit <code>id=\"kopf\"</code>"],
      ["<code>p.wichtig</code>", "nur Absätze mit dieser Klasse"],
      ["<code>nav a</code>", "Links irgendwo innerhalb von nav"],
      ["<code>h1, h2</code>", "beide (Komma heißt „und auch“)"],
      ["<code>a:hover</code>", "Link unter der Maus"],
      ["<code>*</code>", "alles"]
    ]}},
    { p: "Ein Element darf mehrere Klassen haben, getrennt durch Leerzeichen: <code>class=\"karte aktiv\"</code>. Eine ID gibt es pro Seite nur einmal." },
    { h3: "Welche Regel gewinnt?" },
    { recipe: { title: "Kaskade in drei Schritten", steps: ["<b>Spezifität:</b> Inline-Style schlägt ID, ID schlägt Klasse, Klasse schlägt Element.", "<b>Reihenfolge:</b> Bei gleicher Spezifität gewinnt die zuletzt stehende Regel.", "<b>Vererbung:</b> Nur wenn keine Regel das Element selbst trifft, gilt der geerbte Wert."] } },
    { table: { head: ["Selektor", "Inline, ID, Klasse, Element"], rows: [
      ["<code>p</code>", "0, 0, 0, 1"],
      ["<code>nav a</code>", "0, 0, 0, 2"],
      ["<code>.info</code>", "0, 0, 1, 0"],
      ["<code>p.info</code>", "0, 0, 1, 1"],
      ["<code>#intro</code>", "0, 1, 0, 0"],
      ["<code>style=\"…\"</code>", "1, 0, 0, 0"]
    ]}},
    { steps: { title: "Kaskade auswerten", task: "<pre><code class=\"language-html\">&lt;p id=\"intro\" class=\"info\"&gt;Text&lt;/p&gt;</code></pre><pre><code class=\"language-css\">#intro { color: green; }\n.info  { color: blue; }\np      { color: red; }</code></pre>", steps: [
      { t: "Alle passenden Regeln", b: "Alle drei treffen den Absatz." },
      { t: "Spezifität vergleichen", b: "ID (0,1,0,0) ist höher als Klasse (0,0,1,0) und Element (0,0,0,1)." },
      { t: "Ergebnis", b: "Der Text ist <b>grün</b>, obwohl die rote Regel zuletzt steht." }
    ]}},
    { callout: "def", title: "Vererbung", body: "Schrift und Textfarbe gehen an Kindelemente über: <code>font-family</code>, <code>color</code>, <code>line-height</code>, <code>text-align</code>. <b>Nicht</b> vererbt werden <code>margin</code>, <code>padding</code>, <code>border</code>, <code>width</code> und <code>background-color</code>." },
    { h3: "Boxmodell" },
    { figure: "<svg viewBox=\"0 0 420 250\" role=\"img\" aria-label=\"Boxmodell mit content, padding, border und margin von innen nach außen\" style=\"width:100%;max-width:420px;height:auto\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" font-family=\"inherit\" font-size=\"15\"><rect x=\"20\" y=\"15\" width=\"380\" height=\"220\" stroke-dasharray=\"6 5\"/><text x=\"210\" y=\"36\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">margin (Außenabstand)</text><rect x=\"65\" y=\"48\" width=\"290\" height=\"155\" stroke-width=\"6\"/><text x=\"210\" y=\"72\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">border (Rahmen)</text><path d=\"M85 82 H335 V185 H85 Z\" stroke-dasharray=\"3 4\"/><text x=\"210\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" fill=\"currentColor\" stroke=\"none\">padding (Innenabstand)</text><rect x=\"125\" y=\"115\" width=\"170\" height=\"50\"/><text x=\"210\" y=\"146\" text-anchor=\"middle\" font-size=\"15\" fill=\"currentColor\" stroke=\"none\">content</text></svg>", caption: "Von innen nach außen: content, padding, border, margin" },
    { callout: "merke", title: "Breite einer Box", body: "Standard <code>content-box</code>: sichtbare Breite = width + 2 · padding + 2 · border. Mit <code>box-sizing: border-box</code> ist width schon die sichtbare Breite." },
    { steps: { title: "Breite berechnen", task: "Eine Box hat <code>width: 300px; padding: 20px; border: 5px solid;</code>. Wie breit ist sie auf dem Bildschirm?", steps: [
      { t: "content-box", b: R`$300+2\cdot 20+2\cdot 5=350$ px` },
      { t: "border-box", b: "300 px. Für den Inhalt bleiben 300 − 40 − 10 = 250 px." },
      { t: "Folge", b: "Zwei Spalten mit je 50 % Breite und Innenabstand brechen um, weil sie zusammen mehr als 100 % brauchen. Abhilfe:<pre><code class=\"language-css\">* { box-sizing: border-box; }</code></pre>" }
    ]}},
    { table: { head: ["Kurzform", "Bedeutung"], rows: [
      ["<code>margin: 10px</code>", "alle vier Seiten"],
      ["<code>margin: 5px 20px</code>", "oben und unten 5, links und rechts 20"],
      ["<code>margin: 1px 2px 3px 4px</code>", "im Uhrzeigersinn: oben, rechts, unten, links"],
      ["<code>margin: 0 auto</code>", "Block mit fester Breite waagerecht zentrieren"]
    ]}},
    { p: "Senkrechte Außenabstände benachbarter Blöcke <b>fallen zusammen</b>, es gilt der größere. margin darf negativ sein, padding nicht." },
    { h3: "Einheiten" },
    { table: { head: ["Einheit", "bezogen auf"], rows: [
      ["<code>px</code>", "fest"],
      ["<code>em</code>", "Schriftgröße des Elternelements (bei font-size)"],
      ["<code>rem</code>", "Schriftgröße des <code>html</code>-Elements, meist 16 px"],
      ["<code>%</code>", "umgebender Container"],
      ["<code>vw</code>, <code>vh</code>", "1 % der Fensterbreite, Fensterhöhe"],
      ["<code>vmin</code>, <code>vmax</code>", "kürzere, längere Fensterseite"]
    ]}},
    { steps: { title: "Der em-Effekt", task: "<code>ul { font-size: 1.5em; }</code>, Grundgröße 16 px. Wie groß ist die Schrift in einer dreifach geschachtelten Liste?", steps: [
      { t: "Ebene 1", b: R`$16\cdot 1{,}5=24$ px` },
      { t: "Ebene 2", b: R`$24\cdot 1{,}5=36$ px` },
      { t: "Ebene 3", b: R`$36\cdot 1{,}5=54$ px` },
      { t: "Abhilfe", b: "<code>1.5rem</code> bleibt auf jeder Ebene bei 24 px." }
    ]}},
    { h3: "Farben" },
    { table: { head: ["Schreibweise", "Rot"], rows: [
      ["Name", "<code>red</code>"],
      ["Hex", "<code>#FF0000</code>, kurz <code>#F00</code>"],
      ["RGB", "<code>rgb(255, 0, 0)</code>"],
      ["RGB mit Deckkraft", "<code>rgba(255, 0, 0, 0.5)</code>, 0 durchsichtig, 1 deckend"],
      ["HSL", "<code>hsl(0, 100%, 50%)</code>, Farbton 0 rot, 120 grün, 240 blau"]
    ]}},
    { h3: "Schriften" },
    { code: "body {\n  font-family: \"Helvetica Neue\", Arial, sans-serif;\n}\n@font-face {\n  font-family: \"Meine Schrift\";\n  src: url(\"../fonts/meine.woff2\") format(\"woff2\");\n  font-display: swap;\n}", lang: "css" },
    { p: "Der Browser nimmt die erste vorhandene Schrift der Liste (<b>Font-Stack</b>). Am Ende steht immer eine allgemeine Familie wie <code>sans-serif</code>. Namen mit Leerzeichen gehören in Anführungszeichen. <b>woff2</b> komprimiert am besten." },
    { quiz: [
      { type: "gap", q: "width: 200px, padding: 15px, border: 2px, content-box. Wie breit ist die Box?", answer: 234, unit: "px", explain: "200 + 30 + 4" },
      { type: "gap", q: "Dieselbe Box mit border-box: Wie breit ist der Platz für den Inhalt?", answer: 166, unit: "px", explain: "200 − 30 − 4" },
      { type: "mc", q: "Welche Farbe hat der Text in &lt;p class=\"a b\"&gt;?", code: ".b { color: blue; }\n.a { color: green; }\np  { color: red; }", lang: "css", options: ["<code>grün</code>", "<code>blau</code>", "<code>rot</code>", "<code>schwarz</code>"], answer: 0, explain: "a und b sind gleich spezifisch, die spätere Regel (.a) gewinnt. p ist schwächer." },
      { type: "mc", q: "Welche Elemente werden rot?", code: "nav a { color: red; }", lang: "css", options: ["<code>Links innerhalb von nav</code>", "<code>nav und alle Links</code>", "<code>nur nav</code>", "<code>Links direkt vor nav</code>"], answer: 0, explain: "Das Leerzeichen bedeutet: innerhalb von." },
      { type: "mc", q: "Welche Eigenschaft wird nicht vererbt?", options: ["margin", "color", "font-family", "line-height"], answer: 0, explain: "Abstände und Rahmen werden nie automatisch vererbt." },
      { type: "gap", q: "html hat 16 px. Wie viele Pixel sind 1.25rem?", answer: 20, unit: "px", explain: "16 · 1,25" },
      { type: "mc", q: "Was bedeutet <code>padding: 10px 20px 30px 40px</code> für die linke Seite?", options: ["40px", "10px", "20px", "30px"], answer: 0, explain: "Uhrzeigersinn: oben, rechts, unten, links." },
      { type: "mc", q: "Welche Farbe ist <code>hsl(120, 100%, 50%)</code>?", options: ["Grün", "Rot", "Blau", "Gelb"], answer: 0, explain: "120 Grad auf dem Farbkreis." },
      { type: "mc", q: "Wie bindet man style.css ein?", options: ["<code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>", "<code>&lt;style src=\"style.css\"&gt;</code>", "<code>&lt;css href=\"style.css\"&gt;</code>", "<code>&lt;link src=\"style.css\"&gt;</code>"], answer: 0, explain: "link mit rel und href im Head." }
    ]}
  ]
});

C.push({
  id: "ai-18-layout", title: "CSS: Flexbox, Grid und Media Queries",
  intro: "Wie Elemente nebeneinander stehen und wann das Layout umbricht. Mobile First ist der rote Faden.",
  sources: ["Webprogrammierung Kapitel 03"],
  blocks: [
    { h3: "Layout-Begriffe" },
    { table: { head: ["Typ", "Einheit", "Verhalten"], rows: [
      ["Fixed", "px", "starr, auf dem Handy waagerechter Scrollbalken"],
      ["Fluid", "%", "füllt immer den verfügbaren Platz"],
      ["Elastic", "em, rem", "wächst mit der Schriftgröße"]
    ]}},
    { table: { head: ["", "Responsive", "Adaptive"], rows: [
      ["Layouts", "eines, das fließt", "mehrere feste für bestimmte Breiten"],
      ["Technik", "Media Queries, flexible Raster und Bilder", "Auswahl durch Server oder Client"],
      ["Einsatz", "Standard bei neuen Seiten", "Sonderfälle, etwa stark reduzierte mobile Fassung"]
    ]}},
    { h3: "Flexbox: eine Richtung" },
    { code: "nav {\n  display: flex;\n  justify-content: space-between;  /* Verteilung entlang der Hauptachse */\n  align-items: center;             /* Ausrichtung quer dazu */\n  gap: 1rem;\n  flex-wrap: wrap;                 /* Umbruch erlauben */\n}", lang: "css" },
    { table: { head: ["Eigenschaft", "Wirkung"], rows: [
      ["<code>flex-direction: row | column</code>", "Zeile (Standard) oder Spalte"],
      ["<code>justify-content</code>", "<code>flex-start</code>, <code>center</code>, <code>space-between</code> … entlang der Hauptachse"],
      ["<code>align-items</code>", "<code>stretch</code>, <code>center</code> … quer zur Hauptachse"],
      ["<code>flex: 1</code> am Kind", "nimmt gleichmäßig freien Platz ein"]
    ]}},
    { callout: "merke", title: "Genau in die Mitte", body: "Am Container: <code>display: flex; justify-content: center; align-items: center;</code> und eine Höhe." },
    { h3: "Grid: Zeilen und Spalten" },
    { code: ".seite {\n  display: grid;\n  grid-template-columns: 250px 1fr;  /* feste Randspalte, Rest flexibel */\n  gap: 20px;\n}\n.galerie {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);  /* drei gleiche Spalten */\n}", lang: "css" },
    { callout: "def", title: "Die Einheit fr", body: "Ein <b>Anteil</b> am freien Platz. Bei <code>1fr 2fr</code> bekommt die zweite Spalte doppelt so viel." },
    { steps: { title: "Spaltenbreite ausrechnen", task: "Container 800 px breit, <code>grid-template-columns: 200px 1fr 2fr; gap: 15px</code>. Wie breit sind die Spalten?", steps: [
      { t: "Abstände abziehen", b: "Zwei Lücken: 800 − 30 = 770 px" },
      { t: "Feste Spalte abziehen", b: "770 − 200 = 570 px" },
      { t: "Aufteilen", b: "3 Anteile: 1fr = 190 px, 2fr = 380 px" },
      { t: "Probe", b: "200 + 190 + 380 + 30 = 800" }
    ]}},
    { callout: "merke", title: "Faustregel", body: "Grid für das grobe Seitenraster, Flexbox für eine Reihe von Elementen darin, etwa eine Navigation." },
    { h3: "Media Queries und Mobile First" },
    { p: "<b>Mobile First:</b> Die Grundregeln gelten für kleine Bildschirme. Mit <code>min-width</code> kommen Änderungen für größere dazu. So laden Handys nichts Überflüssiges." },
    { code: ".box { width: 100%; }                      /* Handy */\n\n@media (min-width: 600px) {\n  .box { width: 50%; }                     /* Tablet */\n}\n@media (min-width: 900px) {\n  .box { width: 33.333%; }                 /* Desktop */\n}", lang: "css" },
    { callout: "trap", title: "Reihenfolge der Breakpoints", body: "Bei <code>min-width</code> aufsteigend und <b>nach</b> den Grundregeln. Steht 600px hinter 900px, überschreibt die Tablet-Regel auch den Desktop." },
    { table: { head: ["Abfrage", "greift"], rows: [
      ["<code>(min-width: 768px)</code>", "ab 768 px Breite"],
      ["<code>(max-width: 767px)</code>", "bis 767 px"],
      ["<code>screen and (min-width: 1024px)</code>", "nur Bildschirm <b>und</b> mindestens 1024 px"],
      ["<code>screen, print</code>", "Komma bedeutet <b>oder</b>"],
      ["<code>(orientation: landscape)</code>", "Querformat"],
      ["<code>print</code>", "beim Drucken, etwa <code>nav { display: none; }</code>"],
      ["<code>(prefers-color-scheme: dark)</code>", "Dunkelmodus im System gewählt"],
      ["<code>(hover: none) and (pointer: coarse)</code>", "Touchgerät ohne Maus"]
    ]}},
    { p: "Breakpoints setzt man dort, wo das <b>Layout</b> bricht, nicht nach bestimmten Handymodellen." },
    { h3: "Bilder, die nie überstehen" },
    { code: "img { max-width: 100%; height: auto; }", lang: "css" },
    { h3: "Das Hamburger-Menü" },
    { p: "Auf kleinen Bildschirmen ist die Navigation versteckt und erscheint, sobald JavaScript die Klasse <code>active</code> setzt:" },
    { code: "@media (max-width: 767px) {\n  nav        { display: none; }\n  nav.active { display: block; }\n}\n@media (min-width: 768px) {\n  .hamburger { display: none; }\n}", lang: "css" },
    { quiz: [
      { type: "mc", q: "Was unterscheidet Flexbox und Grid?", options: ["Flexbox ordnet in einer Richtung, Grid in Zeilen und Spalten", "Grid kann nur Spalten", "Flexbox ist veraltet", "Flexbox braucht JavaScript"], answer: 0, explain: "Eindimensional gegen zweidimensional." },
      { type: "mc", q: "Der Bildschirm ist 700 px breit. Wie breit ist .box?", code: ".box { width: 100%; }\n@media (min-width: 600px) { .box { width: 50%; } }\n@media (min-width: 900px) { .box { width: 25%; } }", lang: "css", options: ["<code>50 %</code>", "<code>100 %</code>", "<code>25 %</code>", "<code>75 %</code>"], answer: 0, explain: "700 erfüllt nur die erste Abfrage." },
      { type: "mc", q: "Der Bildschirm ist 1000 px breit. Wie breit ist .box?", code: ".box { width: 100%; }\n@media (min-width: 900px) { .box { width: 25%; } }\n@media (min-width: 600px) { .box { width: 50%; } }", lang: "css", options: ["<code>50 %</code>", "<code>25 %</code>", "<code>100 %</code>", "<code>75 %</code>"], answer: 0, explain: "Beide Abfragen treffen zu, die spätere gewinnt. Genau deshalb aufsteigend sortieren." },
      { type: "gap", q: "Container 600 px, grid-template-columns: 1fr 2fr, kein gap. Wie breit ist die zweite Spalte?", answer: 400, unit: "px", explain: "3 Anteile zu 200 px" },
      { type: "mc", q: "Welche Zeile legt eine 250-px-Randspalte und eine flexible Spalte an?", options: ["<code>grid-template-columns: 250px 1fr</code>", "<code>flex: 250px 1fr</code>", "<code>columns: 250 auto</code>", "<code>grid: 2</code>"], answer: 0, explain: "fr verteilt den Restplatz." },
      { type: "mc", q: "Was passiert auf dem Handy, wenn das Viewport-Meta-Tag fehlt?", options: ["Die Seite wird wie für den Desktop berechnet und verkleinert angezeigt", "Die Seite bleibt leer", "Das CSS wird ignoriert", "Der Browser meldet 404"], answer: 0, explain: "Media Queries für kleine Breiten greifen dann nicht wie gewünscht." },
      { type: "mc", q: "Richtig oder falsch? Bei Mobile First stehen die Grundregeln in einer max-width-Abfrage.", options: ["richtig", "falsch"], answer: 1, explain: "Die Grundregeln stehen ohne Abfrage, größere Breiten kommen mit min-width dazu." },
      { type: "mc", q: "Welche Eigenschaft verteilt Flex-Elemente entlang der Hauptachse?", options: ["justify-content", "align-items", "flex-wrap", "text-align"], answer: 0, explain: "align-items richtet quer dazu aus." }
    ]}
  ]
});

C.push({
  id: "ai-19-a11y-ki", title: "Barrierefreiheit, Qualität und KI-Workflows",
  intro: "Zugängliche Medien, Prüfwerkzeuge und das Vorgehen Spec-Driven Development. Ein eigenes Quizkapitel im Kurs, also ernst nehmen.",
  sources: ["Webprogrammierung Kapitel 01, 04 und 06, Studienplan"],
  blocks: [
    { h3: "Barrierefreiheit" },
    { table: { head: ["Maßnahme", "Beispiel"], rows: [
      ["Alternativtext", "<code>&lt;img src=\"dom.jpg\" alt=\"Würzburger Dom von Westen\"&gt;</code>"],
      ["rein dekoratives Bild", "<code>alt=\"\"</code>, dann überspringt es der Screenreader"],
      ["Beschriftung ohne sichtbaren Text", "<code>&lt;button aria-label=\"Menü\"&gt;☰&lt;/button&gt;</code>"],
      ["Beschriftete Felder", "<code>&lt;label for=\"mail\"&gt;</code>"],
      ["Bedienung per Tastatur", "sichtbarer Fokus, echte <code>button</code> und <code>a</code>"],
      ["Kontrast und Schriftgröße", "dunkel auf hell, relative Einheiten"]
    ]}},
    { callout: "merke", title: "Erst HTML, dann ARIA", body: "ARIA-Attribute ergänzen Bedeutung für Screenreader. Gibt es ein passendes HTML-Element, ist es die bessere Wahl." },
    { h3: "Bilder passend ausliefern" },
    { code: "<picture>\n  <source media=\"(min-width: 1024px)\" srcset=\"img/kopf-gross.jpg\">\n  <img src=\"img/kopf-klein.jpg\" alt=\"Werkstattwagen am See\">\n</picture>", lang: "html" },
    { p: "Der Browser nimmt die erste passende <code>source</code>, sonst das <code>img</code>. <b>SVG</b> ist ein Vektorformat und bleibt in jeder Größe scharf, gut für Logos und Karten. JPG eignet sich für Fotos, PNG für Grafiken mit Transparenz." },
    { h3: "Qualität prüfen" },
    { list: ["<b>W3C-Validator</b> für HTML und CSS", "<b>Lighthouse</b> für Performance, Barrierefreiheit, Best Practices und SEO", "Test in mehreren Engines: Blink, WebKit, Gecko", "Verschiedene Breiten im Gerätemodus der DevTools"] },
    { h3: "Entwickeln mit KI" },
    { table: { head: ["", "früher", "mit KI"], rows: [
      ["Tätigkeit", "Code zeilenweise schreiben", "Anforderungen beschreiben, Ergebnisse prüfen"],
      ["Rolle", "Handwerker", "Dirigent (Orchestrator)"],
      ["wichtigste Fähigkeit", "Syntax", "Probleme genau formulieren, Teile zusammenführen"]
    ]}},
    { callout: "def", title: "Spec-Driven Development (SDD)", body: "Erst die Spezifikation, dann der Code. Reihenfolge: <b>Specify → Plan → Tasks → Implement</b>." },
    { table: { head: ["Begriff", "Bedeutung"], rows: [
      ["Digital Shepherd", "„digitaler Hirte“: Der Mensch überwacht Qualität, Sicherheit und Semantik des KI-Ergebnisses"],
      ["Algorithmischer Skeptizismus", "KI-Ergebnissen nicht blind vertrauen, sondern prüfen"],
      ["Scaffolding", "automatisch erzeugtes Grundgerüst aus HTML, CSS und JS"],
      ["Code Smell", "Hinweis auf schlechten Code, etwa doppelte Blöcke oder veraltete Technik"],
      ["Refactoring", "Code verbessern, ohne das Verhalten zu ändern, zum Beispiel <code>float</code> durch Flexbox ersetzen"],
      ["Vibe Coding", "Code nach Gefühl erzeugen lassen, ohne ihn zu verstehen"],
      ["KI-native IDE", "Editor, der das ganze Projekt als Kontext kennt (Cursor, Antigravity, VS Code mit Copilot)"],
      ["<code>AGENTS.md</code>, <code>GEMINI.md</code>, <code>.cursorrules</code>", "Regeldateien mit den Vorgaben des Projekts für den KI-Agenten"]
    ]}},
    { recipe: { title: "Guter Prompt für eine Unterseite", steps: ["Ziel und Ort nennen: welche Datei, welcher Bereich", "auf Vorhandenes verweisen: bestehende Seite, Klasse, Bilderordner", "Verhalten und Aussehen genau beschreiben", "vor dem Absenden noch einmal lesen", "danach prüfen: Inhalte, Links, Bildpfade und <code>alt</code>-Texte"] } },
    { p: "Agenten fragen vor dem Lesen von Ordnern oder dem Ausführen von Befehlen um Erlaubnis. Das schützt vor ungewollten Änderungen." },
    { quiz: [
      { type: "order", q: "Ordne die Schritte von Spec-Driven Development.", steps: ["Specify", "Plan", "Tasks", "Implement"], explain: "Zuerst die Spezifikation, zuletzt der Code." },
      { type: "mc", q: "Was macht ein „Digital Shepherd“?", options: ["Er prüft und steuert den Code der KI", "Er schreibt jede Zeile selbst", "Er verkauft Domains", "Er verwaltet Server"], answer: 0, explain: "Der Mensch bleibt verantwortlich." },
      { type: "mc", q: "Was ist Scaffolding?", options: ["ein automatisch erzeugtes Grundgerüst", "ein Serverfehler", "ein Farbschema", "ein Testverfahren"], answer: 0, explain: "Englisch für Gerüst." },
      { type: "mc", q: "Welcher alt-Text ist richtig bei einem reinen Schmuckbild?", options: ["<code>alt=\"\"</code>", "<code>alt=\"Bild\"</code>", "gar kein alt-Attribut", "der Dateiname"], answer: 0, explain: "Der leere Text sagt dem Screenreader, dass er überspringen darf." },
      { type: "mc", q: "Wozu dient <code>AGENTS.md</code>?", options: ["Projektregeln für KI-Agenten", "Liste der Nutzer", "Startseite", "Impressum"], answer: 0, explain: "Der Agent liest daraus Vorgaben zu Aufbau und Stil." },
      { type: "mc", q: "Richtig oder falsch? KI-Code muss man nicht prüfen, wenn die Seite gut aussieht.", options: ["richtig", "falsch"], answer: 1, explain: "Links, Bildpfade, Sicherheit und Semantik können trotzdem falsch sein." },
      { type: "mc", q: "Welches Refactoring passt zu <code>float: left; width: 50%</code>?", options: ["Flexbox oder Grid", "Tabellen", "mehr div", "Inline-Styles"], answer: 0, explain: "float ist für Layouts veraltet." }
    ]}
  ]
});

C.push({
  id: "ai-20-js-grundlagen", title: "JavaScript: Variablen, Typen, Kontrollstrukturen",
  intro: "Vieles kennst du aus Python. Achte auf die Unterschiede: Klammern, Typumwandlung und der dreifache Gleichheitsstrich.",
  sources: ["Webprogrammierung Kapitel 05"],
  blocks: [
    { h3: "Einordnung" },
    { list: ["1995 von Netscape eingeführt, hat mit <b>Java</b> nichts zu tun.", "<b>ECMAScript</b> ist der Standard, die <b>Engine</b> (V8, SpiderMonkey, JavaScriptCore) führt den Code aus.", "Der Code läuft im Browser in einer <b>Sandbox</b>: kein direkter Zugriff auf Dateien oder Hardware, keine direkten Datenbankabfragen."] },
    { h3: "Einbinden" },
    { table: { head: ["Art", "Beispiel", "Bewertung"], rows: [
      ["extern", "<code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code>", "Standard"],
      ["intern", "<code>&lt;script&gt; … &lt;/script&gt;</code>", "kleine Tests"],
      ["inline", "<code>onclick=\"…\"</code>", "veraltet, vermischt HTML und Logik"]
    ]}},
    { table: { head: ["Attribut", "Wirkung"], rows: [
      ["keins", "HTML-Aufbau hält an, Skript läuft sofort"],
      ["<code>defer</code>", "lädt im Hintergrund, läuft <b>nach</b> dem HTML-Aufbau in der richtigen Reihenfolge"],
      ["<code>async</code>", "läuft, sobald geladen, Reihenfolge unklar"],
      ["<code>type=\"module\"</code>", "wie defer, erlaubt <code>import</code> und <code>export</code>, braucht einen Server"]
    ]}},
    { callout: "trap", title: "null beim Zugriff auf ein Element", body: "Ein Skript im Head ohne <code>defer</code> läuft, bevor der Body existiert. <code>document.querySelector('#knopf')</code> liefert dann <code>null</code>." },
    { h3: "Variablen" },
    { table: { head: ["", "const", "let", "var"], rows: [
      ["neu zuweisen", "nein", "ja", "ja"],
      ["gilt im", "Block", "Block", "in der ganzen Funktion"],
      ["verwenden", "Standard", "wenn sich der Wert ändert", "nicht mehr"]
    ]}},
    { code: "const punkte = [1, 2];\npunkte.push(3);          // Inhalt ändern ist erlaubt\nconsole.log(punkte);\n\nlet summe = 0;\nsumme = summe + 5;\nconsole.log(summe);\n\nconst pi = 3.14;\npi = 3;                  // neue Zuweisung nicht", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "[ 1, 2, 3 ]\n5\nTypeError: Assignment to constant variable.", lang: "plaintext" },
    { p: "<b>Hoisting:</b> Deklarationen werden gedanklich nach oben gezogen. Bei <code>var</code> liest man vor der Zuweisung <code>undefined</code>, bei <code>let</code> und <code>const</code> gibt es einen ReferenceError." },
    { h3: "Datentypen" },
    { table: { head: ["Typ", "Beispiel", "<code>typeof</code>"], rows: [
      ["string", "<code>\"Hallo\"</code>", "\"string\""],
      ["number", "<code>42</code>, <code>3.14</code>, <code>NaN</code>", "\"number\""],
      ["boolean", "<code>true</code>", "\"boolean\""],
      ["undefined", "<code>let x;</code>", "\"undefined\""],
      ["null", "bewusst leer", "\"object\" (alter Fehler)"],
      ["bigint", "<code>10n</code>", "\"bigint\""],
      ["symbol", "<code>Symbol(\"id\")</code>", "\"symbol\""]
    ]}},
    { h3: "Vergleiche und Typumwandlung" },
    { code: "console.log(\"5\" == 5);     // wandelt um\nconsole.log(\"5\" === 5);    // vergleicht auch den Typ\nconsole.log(\"5\" + 5);      // Text verketten\nconsole.log(\"5\" * 2);      // hier wird gerechnet\nconsole.log(Number(\"5\") + 5);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "true\nfalse\n55\n10\n10", lang: "plaintext" },
    { callout: "merke", title: "Eingaben sind immer Text", body: "<code>.value</code> eines Eingabefeldes ist ein String. Vor dem Addieren mit <code>Number(…)</code> umwandeln. Und immer <code>===</code> statt <code>==</code> verwenden." },
    { h3: "Strings und Template Literals" },
    { code: "const ort = \"Würzburg\";\nconst n = 3;\nconsole.log(`${ort} hat ${n * 2} Punkte`);\nconsole.log(ort.length, ort.toUpperCase());\nconsole.log(ort.includes(\"burg\"), ort.slice(0, 4));\nconsole.log(\"  x \".trim().length);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "Würzburg hat 6 Punkte\n8 WÜRZBURG\ntrue Würz\n1", lang: "plaintext" },
    { p: "Backticks erlauben <code>${…}</code> und Zeilenumbrüche im Text. In normalen Anführungszeichen bleibt <code>${…}</code> einfach stehen." },
    { h3: "Verzweigungen" },
    { code: "const note = 2.3;\nif (note <= 1.5) {\n  console.log(\"sehr gut\");\n} else if (note <= 2.5) {\n  console.log(\"gut\");\n} else {\n  console.log(\"weiter üben\");\n}\n\nconst status = note <= 4 ? \"bestanden\" : \"nicht bestanden\";\nconsole.log(status);\n\nconst ebene = \"osm\";\nswitch (ebene) {\n  case \"osm\":\n    console.log(\"Karte\");\n  case \"satellit\":\n    console.log(\"Luftbild\");\n    break;\n  default:\n    console.log(\"Standard\");\n}", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "gut\nbestanden\nKarte\nLuftbild", lang: "plaintext" },
    { callout: "trap", title: "break vergessen", body: "Nach <code>case \"osm\"</code> fehlt <code>break</code>. Deshalb läuft der nächste Fall mit (Fallthrough)." },
    { table: { head: ["Python", "JavaScript"], rows: [
      ["<code>and</code>, <code>or</code>, <code>not</code>", "<code>&amp;&amp;</code>, <code>||</code>, <code>!</code>"],
      ["<code>elif</code>", "<code>else if</code>"],
      ["<code>True</code>, <code>None</code>", "<code>true</code>, <code>null</code>"],
      ["<code>print(x)</code>", "<code>console.log(x)</code>"],
      ["<code>a if b else c</code>", "<code>b ? a : c</code>"],
      ["<code># Kommentar</code>", "<code>// Kommentar</code>"]
    ]}},
    { h3: "Schleifen" },
    { code: "for (let i = 0; i < 3; i++) {\n  if (i === 1) continue;       // diesen Durchlauf überspringen\n  console.log(\"i =\", i);\n}\nfor (const name of [\"A\", \"B\"]) {   // Werte\n  console.log(name);\n}\nconst punkt = { x: 3, y: 4 };\nfor (const k in punkt) {           // Schlüssel\n  console.log(k, punkt[k]);\n}\nlet z = 3;\ndo { z--; } while (z > 5);         // läuft mindestens einmal\nconsole.log(z);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "i = 0\ni = 2\nA\nB\nx 3\ny 4\n2", lang: "plaintext" },
    { callout: "merke", title: "of oder in", body: "<code>for…of</code> für Werte einer Liste, <code>for…in</code> für Schlüssel eines Objekts." },
    { h3: "Fehler lesen" },
    { table: { head: ["Meldung", "Ursache"], rows: [
      ["ReferenceError: x is not defined", "Name nicht deklariert oder vertippt"],
      ["TypeError: Cannot read properties of null", "Element nicht gefunden oder Wert fehlt"],
      ["SyntaxError", "Klammer oder Zeichen falsch"]
    ]}},
    { p: "Zum Suchen: Konsole lesen, im Reiter Quellen einen <b>Breakpoint</b> setzen oder <code>debugger;</code> in den Code schreiben. Das hält nur an, wenn die DevTools offen sind." },
    { quiz: [
      { type: "mc", q: "Was erscheint in der Konsole?", code: "console.log(\"10\" + 5);", lang: "javascript", options: ["<code>105</code>", "<code>15</code>", "<code>NaN</code>", "<code>TypeError</code>"], answer: 0, explain: "Ist ein Operand ein String, verkettet das Pluszeichen." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "let x;\nconsole.log(typeof x, typeof null);", lang: "javascript", options: ["<code>undefined object</code>", "<code>null null</code>", "<code>undefined null</code>", "<code>object undefined</code>"], answer: 0, explain: "typeof null ist aus historischen Gründen \"object\"." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "for (let i = 1; i <= 5; i++) {\n  if (i === 4) break;\n  if (i % 2 === 0) continue;\n  console.log(i);\n}", lang: "javascript", options: ["<code>1</code><br><code>3</code>", "<code>1</code><br><code>3</code><br><code>5</code>", "<code>2</code><br><code>4</code>", "<code>1</code><br><code>2</code><br><code>3</code>"], answer: 0, explain: "2 wird übersprungen, bei 4 endet die Schleife." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const a = 7;\nconsole.log(a > 5 ? \"gross\" : \"klein\");", lang: "javascript", options: ["<code>gross</code>", "<code>klein</code>", "<code>true</code>", "<code>7</code>"], answer: 0, explain: "Ternärer Operator: Bedingung ? wenn wahr : sonst." },
      { type: "mc", q: "Was bewirkt <code>defer</code>?", options: ["Das Skript läuft erst, wenn das HTML aufgebaut ist", "Das Skript wird nie ausgeführt", "Das Skript läuft vor dem HTML", "Das Skript wird verschlüsselt"], answer: 0, explain: "Geladen wird im Hintergrund." },
      { type: "bug", q: "Welche Zeile löst einen Fehler aus?", lines: ["const liste = [];", "liste.push(4);", "const n = 0;", "n = liste.length;"], answer: 3, explain: "n ist const und darf nicht neu zugewiesen werden. push auf eine const-Liste ist erlaubt." },
      { type: "mc", q: "Welcher Vergleich ergibt false?", options: ["<code>\"7\" === 7</code>", "<code>\"7\" == 7</code>", "<code>7 === 7</code>", "<code>0 == false</code>"], answer: 0, explain: "Bei drei Gleichheitszeichen muss auch der Typ passen." },
      { type: "mc", q: "Richtig oder falsch? JavaScript im Browser kann direkt Dateien auf der Festplatte lesen.", options: ["richtig", "falsch"], answer: 1, explain: "Die Sandbox verhindert das. Nur Dateien, die der Nutzer auswählt, sind lesbar." }
    ]}
  ]
});

C.push({
  id: "ai-21-js-daten", title: "JavaScript: Funktionen, Objekte, Arrays",
  intro: "Pfeilfunktionen, map und filter, Destructuring. Hier entscheidet sich der Codeverständnis-Teil.",
  sources: ["Webprogrammierung Kapitel 05"],
  blocks: [
    { h3: "Funktionen" },
    { code: "function flaeche(b, h = 10) {      // Standardwert\n  return b * h;\n}\nconst quadrat = x => x * x;        // Pfeilfunktion, return entfällt\nconst falsch = x => { x * x };     // Klammern ohne return\nconst summe = (...z) => z.reduce((s, n) => s + n, 0);\n\nconsole.log(flaeche(5, 4), flaeche(6));\nconsole.log(quadrat(7), falsch(7));\nconsole.log(summe(1, 2, 3));", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "20 60\n49 undefined\n6", lang: "plaintext" },
    { callout: "trap", title: "Geschweifte Klammern brauchen return", body: "Ohne <code>{}</code> gibt die Pfeilfunktion den Ausdruck automatisch zurück. Mit <code>{}</code> musst du <code>return</code> schreiben, sonst kommt <code>undefined</code>." },
    { table: { head: ["", "function name() {}", "const name = () =&gt; {}"], rows: [
      ["vor der Definition aufrufbar", "ja", "nein"],
      ["<code>this</code>", "hängt vom Aufruf ab", "aus der Umgebung übernommen"],
      ["return automatisch", "nein", "ja, bei Einzeilern ohne Klammern"]
    ]}},
    { h3: "Gültigkeitsbereich und Closure" },
    { code: "function zaehlerBauen() {\n  let n = 0;                 // von außen unsichtbar\n  return () => ++n;\n}\nconst a = zaehlerBauen();\nconst b = zaehlerBauen();\nconsole.log(a(), a(), b());\nconsole.log(n);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "1 2 1\nReferenceError: n is not defined", lang: "plaintext" },
    { callout: "def", title: "Closure", body: "Eine innere Funktion behält den Zugriff auf Variablen ihrer Umgebung, auch wenn die äußere Funktion schon beendet ist." },
    { h3: "Objekte und JSON" },
    { code: "const tp = { name: \"TP 12\", hoehe: 305.4 };\nconsole.log(tp.name, tp[\"hoehe\"]);\ntp.hoehe = 306;              // trotz const erlaubt\ntp.gemessen = true;\n\nconst text = JSON.stringify(tp);   // Objekt zu Text\nconsole.log(text, typeof text);\nconst zurueck = JSON.parse(text);  // Text zu Objekt\nconsole.log(zurueck.hoehe + 1);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "TP 12 305.4\n{\"name\":\"TP 12\",\"hoehe\":306,\"gemessen\":true} string\n307", lang: "plaintext" },
    { h3: "Klassen" },
    { code: "class Punkt {\n  constructor(name) {\n    this.name = name;\n  }\n  info() {\n    return `Punkt ${this.name}`;\n  }\n}\nclass Festpunkt extends Punkt {\n  constructor(name, h) {\n    super(name);             // Konstruktor der Basisklasse\n    this.h = h;\n  }\n}\nconst f = new Festpunkt(\"A\", 200);\nconsole.log(f.info(), f.h);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "Punkt A 200", lang: "plaintext" },
    { table: { head: ["Python", "JavaScript"], rows: [
      ["<code>__init__(self, …)</code>", "<code>constructor(…)</code>"],
      ["<code>self.x</code>", "<code>this.x</code>"],
      ["<code>class B(A)</code>", "<code>class B extends A</code>"],
      ["<code>A.__init__(self, x)</code>", "<code>super(x)</code>"],
      ["<code>B(1)</code>", "<code>new B(1)</code>"]
    ]}},
    { p: "Felder mit <code>#</code> am Anfang, etwa <code>#geheim</code>, sind privat und von außen nicht erreichbar." },
    { h3: "Arrays" },
    { table: { head: ["Methode", "liefert"], rows: [
      ["<code>map(f)</code>", "neues Array, jedes Element umgewandelt"],
      ["<code>filter(f)</code>", "neues Array mit den passenden Elementen"],
      ["<code>reduce(f, start)</code>", "einen einzigen Wert, etwa die Summe"],
      ["<code>find(f)</code>", "erstes passendes Element oder <code>undefined</code>"],
      ["<code>includes(x)</code>", "true oder false"],
      ["<code>push(x)</code>", "hängt an und <b>ändert</b> das Array"],
      ["<code>forEach(f)</code>", "nichts, führt f für jedes Element aus"]
    ]}},
    { code: "const hoehen = [180, 305, 212, 290];\nconst hoch = hoehen.filter(h => h > 200);\nconst texte = hoch.map(h => `${h} m`);\nconst summe = hoehen.reduce((s, h) => s + h, 0);\nconsole.log(hoch);\nconsole.log(texte);\nconsole.log(summe / hoehen.length);\nconsole.log(hoehen.find(h => h > 250), hoehen.length);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "[ 305, 212, 290 ]\n[ '305 m', '212 m', '290 m' ]\n246.75\n305 4", lang: "plaintext" },
    { steps: { title: "reduce Schritt für Schritt", task: "Was liefert <code>[10, 20, 30].reduce((s, n) => s + n, 0)</code>?", steps: [
      { t: "Start", b: "Der zweite Parameter 0 ist der Anfangswert von s." },
      { t: "Durchlauf 1", b: "0 + 10 = 10" },
      { t: "Durchlauf 2", b: "10 + 20 = 30" },
      { t: "Durchlauf 3", b: "30 + 30 = 60, das ist das Ergebnis." }
    ]}},
    { h3: "Destructuring und Spread" },
    { code: "const [lat, lng] = [49.79, 9.93];       // nach Reihenfolge\nconst { stadt, plz } = { plz: 97070, stadt: \"Würzburg\" };  // nach Name\nconsole.log(lat, lng, stadt, plz);\n\nconst nord = [\"Kiel\"];\nconst alle = [...nord, \"Ulm\"];          // kopieren und ergänzen\nconst basis = { zoom: 10, thema: \"hell\" };\nconst neu = { ...basis, zoom: 14 };     // spätere Werte gewinnen\nconsole.log(alle, nord.length);\nconsole.log(neu, basis.zoom);", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "49.79 9.93 Würzburg 97070\n[ 'Kiel', 'Ulm' ] 1\n{ zoom: 14, thema: 'hell' } 10", lang: "plaintext" },
    { callout: "merke", title: "Drei Punkte, zwei Rollen", body: "<b>Spread</b> packt aus (in einem Array oder Objekt), <b>Rest</b> packt ein (in der Parameterliste)." },
    { quiz: [
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const f = (x) => { x + 1 };\nconsole.log(f(4));", lang: "javascript", options: ["<code>undefined</code>", "<code>5</code>", "<code>4</code>", "<code>SyntaxError</code>"], answer: 0, explain: "Mit geschweiften Klammern fehlt das return." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const z = [3, 8, 5];\nconsole.log(z.map(x => x * 2).filter(x => x > 8));", lang: "javascript", options: ["<code>[ 16, 10 ]</code>", "<code>[ 8 ]</code>", "<code>[ 6, 16, 10 ]</code>", "<code>[ 16 ]</code>"], answer: 0, explain: "Erst verdoppeln zu 6, 16, 10, dann filtern." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const a = { x: 1 };\nconst b = a;\nconst c = { ...a };\na.x = 9;\nconsole.log(b.x, c.x);", lang: "javascript", options: ["<code>9 1</code>", "<code>1 1</code>", "<code>9 9</code>", "<code>1 9</code>"], answer: 0, explain: "b ist ein Alias, c eine Kopie." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const o = { marke: \"Leica\", preis: 900 };\nconst { preis } = o;\nconsole.log(preis, o[\"marke\"]);", lang: "javascript", options: ["<code>900 Leica</code>", "<code>undefined Leica</code>", "<code>Leica 900</code>", "<code>900 undefined</code>"], answer: 0, explain: "Destructuring holt preis nach dem Namen." },
      { type: "mc", q: "Was liefert <code>JSON.parse(text)</code>?", options: ["ein JavaScript-Objekt", "einen String", "eine Datei", "eine Zahl mit der Länge"], answer: 0, explain: "stringify geht in die andere Richtung." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "function gruss(name = \"Gast\") {\n  return `Hallo ${name}`;\n}\nconsole.log(gruss());", lang: "javascript", options: ["<code>Hallo Gast</code>", "<code>Hallo undefined</code>", "<code>Hallo</code>", "<code>ReferenceError</code>"], answer: 0, explain: "Ohne Argument greift der Standardwert." },
      { type: "mc", q: "Welche Methode verändert das ursprüngliche Array?", options: ["push", "map", "filter", "reduce"], answer: 0, explain: "map und filter liefern neue Arrays." },
      { type: "gap", q: "Was ergibt [4, 6].reduce((s, n) => s + n, 5)?", answer: 15, explain: "Start 5, dann 9, dann 15." }
    ]}
  ]
});

C.push({
  id: "ai-22-dom", title: "DOM und Events",
  intro: "JavaScript findet Elemente, ändert sie und reagiert auf Klicks. Das ist dieselbe Idee wie Signale und Slots in PyQt5.",
  sources: ["Webprogrammierung Kapitel 06"],
  blocks: [
    { callout: "def", title: "DOM", body: "Document Object Model: die Seite als Baum im Arbeitsspeicher. HTML ist der Bauplan, das DOM das veränderbare Bauwerk. Knotenarten sind Dokument, Element und Text." },
    { h3: "Elemente finden" },
    { table: { head: ["Aufruf", "liefert"], rows: [
      ["<code>document.querySelector(\".karte\")</code>", "<b>erstes</b> passendes Element oder <code>null</code>"],
      ["<code>document.querySelectorAll(\".karte\")</code>", "<b>alle</b> als NodeList, durchlaufen mit <code>forEach</code>"],
      ["<code>document.getElementById(\"kopf\")</code>", "das Element mit dieser ID, ohne #"],
      ["<code>el.parentElement</code>", "Elternelement"],
      ["<code>el.children</code>", "direkte Kinder"],
      ["<code>el.closest(\"form\")</code>", "nächster passender Vorfahr nach oben (oder das Element selbst)"]
    ]}},
    { p: "In <code>querySelector</code> steht ein CSS-Selektor, also mit Punkt für Klassen und Raute für IDs." },
    { callout: "trap", title: "forEach is not a function", body: "<code>querySelector</code> liefert nur ein einzelnes Element, und das hat kein <code>forEach</code>. Für mehrere brauchst du <code>querySelectorAll</code>." },
    { h3: "Elemente ändern und erzeugen" },
    { code: "const liste = document.querySelector(\"#punkte\");\n\nconst li = document.createElement(\"li\");   // nur im Speicher\nli.textContent = \"TP 4\";\nli.classList.add(\"neu\");\nliste.append(li);                          // am Ende einfügen\n\nliste.insertAdjacentHTML(\"beforeend\", \"<li>TP 5</li>\");", lang: "javascript" },
    { table: { head: ["Aufruf", "Wirkung"], rows: [
      ["<code>el.textContent = \"…\"</code>", "Text setzen"],
      ["<code>eltern.append(kind)</code>", "als letztes Kind einfügen"],
      ["<code>eltern.prepend(kind)</code>", "als erstes Kind einfügen"],
      ["<code>el.classList.add / remove</code>", "Klasse setzen / entfernen"],
      ["<code>el.classList.toggle(\"active\")</code>", "umschalten"],
      ["<code>el.classList.contains(\"active\")</code>", "true oder false"],
      ["<code>el.style.backgroundColor</code>", "Inline-Style, Schreibweise mit Großbuchstaben statt Bindestrich"],
      ["<code>el.dataset.poiId</code>", "liest <code>data-poi-id</code>, immer als String"]
    ]}},
    { callout: "merke", title: "Klassen statt Styles", body: "<code>classList</code> lässt das Aussehen im CSS. <code>style</code> nur für Werte, die sich erst beim Laufen ergeben." },
    { h3: "Auf Ereignisse reagieren" },
    { code: "const knopf = document.querySelector(\"#speichern\");\n\nknopf.addEventListener(\"click\", (event) => {\n  console.log(\"geklickt:\", event.target.id);\n});", lang: "javascript" },
    { table: { head: ["Baustein", "Bedeutung"], rows: [
      ["<code>addEventListener(\"click\", fn)</code>", "Funktion anmelden, beliebig viele je Element"],
      ["<code>event.target</code>", "Element, das das Ereignis ausgelöst hat"],
      ["<code>event.preventDefault()</code>", "Standardverhalten verhindern, etwa Neuladen beim Absenden"],
      ["<code>submit</code>", "Formular wird abgeschickt"],
      ["<code>input</code>", "bei jeder Änderung, also jedem Tastendruck"],
      ["<code>change</code>", "nach dem Verlassen des Feldes oder bei Auswahl im Dropdown"],
      ["<code>DOMContentLoaded</code>", "HTML ist fertig aufgebaut"]
    ]}},
    { callout: "trap", title: "Klammern beim Anmelden", body: "<code>addEventListener(\"click\", speichern())</code> führt die Funktion sofort aus. Richtig ist <code>speichern</code> ohne Klammern, genau wie bei <code>connect</code> in PyQt5." },
    { steps: { title: "Hamburger-Menü programmieren", task: "Ein Klick auf <code>#menue</code> soll die Navigation ein- und ausblenden.", steps: [
      { t: "CSS vorbereiten", b: "Auf kleinen Bildschirmen <code>nav { display: none; }</code> und <code>nav.active { display: block; }</code>" },
      { t: "Warten, bis die Seite steht", b: "<code>DOMContentLoaded</code> oder <code>defer</code>, sonst liefert querySelector null." },
      { t: "Code", b: "<pre><code class=\"language-javascript\">document.addEventListener(\"DOMContentLoaded\", () =&gt; {\n  const knopf = document.querySelector(\"#menue\");\n  const nav = document.querySelector(\"nav\");\n  if (knopf &amp;&amp; nav) {\n    knopf.addEventListener(\"click\", (event) =&gt; {\n      event.preventDefault();          // Link springt nicht nach oben\n      nav.classList.toggle(\"active\");\n    });\n  }\n});</code></pre>" }
    ]}},
    { h3: "Beispiel: Zähler" },
    { code: "<button id=\"plus\">+1</button> <span id=\"stand\">0</span>\n<script>\n  let stand = 0;\n  document.querySelector(\"#plus\").addEventListener(\"click\", () => {\n    stand++;\n    document.querySelector(\"#stand\").textContent = stand;\n  });\n</script>", lang: "html" },
    { quiz: [
      { type: "mc", q: "Was liefert <code>querySelector</code>, wenn nichts passt?", options: ["null", "undefined", "ein leeres Array", "einen Fehler"], answer: 0, explain: "querySelectorAll liefert dagegen eine leere NodeList." },
      { type: "bug", q: "Welche Zeile ist falsch? Alle Karten sollen markiert werden.", lines: ["const karten = document.querySelector(\".karte\");", "karten.forEach((k) => {", "  k.classList.add(\"markiert\");", "});"], answer: 0, explain: "Gebraucht wird querySelectorAll." },
      { type: "mc", q: "Wie liest man die ID?", code: "<button id=\"b\" data-poi-id=\"7\">Info</button>", lang: "html", options: ["<code>b.dataset.poiId</code>", "<code>b.dataset.poi-id</code>", "<code>b.data.poiId</code>", "<code>b.poiId</code>"], answer: 0, explain: "Aus poi-id wird poiId." },
      { type: "mc", q: "Eine Klasse „aktiv“ ist gesetzt. Was macht <code>classList.toggle(\"aktiv\")</code>?", options: ["Es entfernt sie", "Es setzt sie doppelt", "nichts", "Es löscht das Element"], answer: 0, explain: "toggle schaltet um." },
      { type: "mc", q: "Welches Ereignis kommt bei jedem Tastendruck in einem Textfeld?", options: ["input", "change", "submit", "load"], answer: 0, explain: "change kommt erst beim Verlassen." },
      { type: "mc", q: "Welche Zeile meldet die Funktion start richtig an?", code: "// function start() { … }", lang: "javascript", options: ["<code>knopf.addEventListener(\"click\", start);</code>", "<code>knopf.addEventListener(\"click\", start());</code>", "<code>knopf.addEventListener(start, \"click\");</code>", "<code>knopf.onclick(\"start\");</code>"], answer: 0, explain: "Ereignisname zuerst, dann die Funktion ohne Klammern." },
      { type: "mc", q: "Warum ruft man im submit-Handler <code>preventDefault()</code> auf?", options: ["Sonst lädt der Browser die Seite neu", "Damit das Formular schneller ist", "Damit die Felder leer werden", "Damit CSS geladen wird"], answer: 0, explain: "Beim Neuladen geht der Zustand verloren." },
      { type: "mc", q: "Richtig oder falsch? <code>createElement</code> fügt das Element sofort in die Seite ein.", options: ["richtig", "falsch"], answer: 1, explain: "Es liegt nur im Speicher, bis append es einhängt." }
    ]}
  ]
});

C.push({
  id: "ai-23-async", title: "Fetch, Formulare, Speicher und Web-APIs",
  intro: "Daten nachladen, Eingaben prüfen und Einstellungen merken. Mit Geodaten als Beispiel.",
  sources: ["Webprogrammierung Kapitel 06"],
  blocks: [
    { h3: "Warum asynchron?" },
    { p: "Das Laden einer großen Datei dauert. Würde der Browser darauf warten, wäre die Seite so lange eingefroren. Asynchroner Code lädt im Hintergrund und macht weiter, sobald die Daten da sind." },
    { code: "async function ladePunkte(url) {\n  try {\n    const response = await fetch(url);        // auf die Antwort warten\n    if (!response.ok) {                       // 404, 500 …\n      throw new Error(\"Status \" + response.status);\n    }\n    const daten = await response.json();      // Text zu Objekt\n    return daten;\n  } catch (error) {\n    console.error(\"Laden fehlgeschlagen:\", error.message);\n  }\n}", lang: "javascript" },
    { table: { head: ["Baustein", "Bedeutung"], rows: [
      ["<code>async</code>", "macht die Funktion asynchron, sie liefert ein <b>Promise</b>"],
      ["<code>await</code>", "wartet auf das Ergebnis, in Funktionen nur mit <code>async</code> erlaubt"],
      ["<code>response.ok</code>", "true bei Statuscode 200 bis 299"],
      ["<code>response.json()</code>", "wandelt den JSON-Text um, braucht selbst <code>await</code>"],
      ["<code>try … catch</code>", "fängt Fehler ab"]
    ]}},
    { callout: "trap", title: "404 ist für fetch kein Fehler", body: "<code>fetch</code> wirft nur bei echten Netzwerkproblemen. Bei 404 kommt eine normale Antwort, meist eine HTML-Seite. <code>json()</code> scheitert dann mit einem SyntaxError. Deshalb immer <code>response.ok</code> prüfen." },
    { steps: { title: "Reihenfolge bei async", task: "<pre><code class=\"language-javascript\">async function laden() {\n  console.log(\"B\");\n  await null;\n  console.log(\"D\");\n}\nconsole.log(\"A\");\nladen();\nconsole.log(\"C\");</code></pre>", steps: [
      { t: "Start", b: "Zuerst A." },
      { t: "Aufruf", b: "laden läuft sofort los bis zum await, also B." },
      { t: "await", b: "Die Funktion pausiert, das übrige Programm geht weiter: C." },
      { t: "Danach", b: "Erst jetzt folgt D." },
      { t: "Ausgabe", b: "<pre><code class=\"language-javascript\">async function laden() {\n  console.log(\"B\");\n  await null;\n  console.log(\"D\");\n}\nconsole.log(\"A\");\nladen();\nconsole.log(\"C\");</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">A\nB\nC\nD</code></pre>" }
    ]}},
    { h3: "GeoJSON" },
    { code: "const geo = {\n  type: \"FeatureCollection\",\n  features: [\n    { type: \"Feature\",\n      properties: { name: \"Residenz\" },\n      geometry: { type: \"Point\", coordinates: [9.939, 49.793] } }\n  ]\n};\nfor (const f of geo.features) {\n  const [lon, lat] = f.geometry.coordinates;\n  console.log(`${f.properties.name}: Breite ${lat}, Länge ${lon}`);\n}", lang: "javascript" },
    { p: "<b>Ausgabe:</b>" },
    { code: "Residenz: Breite 49.793, Länge 9.939", lang: "plaintext" },
    { callout: "trap", title: "Reihenfolge der Koordinaten", body: "GeoJSON speichert <b>Länge zuerst</b>, dann Breite. Viele Kartenbibliotheken wie Leaflet erwarten es umgekehrt." },
    { h3: "Formulare auswerten" },
    { code: "const form = document.querySelector(\"#poi\");\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  if (!form.checkValidity()) {\n    form.reportValidity();          // Fehlermeldungen anzeigen\n    return;\n  }\n  const daten = Object.fromEntries(new FormData(form));\n  console.log(daten);               // { titel: \"…\", art: \"tp\" }\n});", lang: "javascript" },
    { table: { head: ["Prüfung im HTML", "Bedeutung"], rows: [
      ["<code>required</code>", "Pflichtfeld"],
      ["<code>type=\"email\"</code>", "Form einer E-Mail-Adresse"],
      ["<code>minlength=\"3\"</code>", "Mindestlänge"],
      ["<code>pattern=\"[0-9]{5}\"</code>", "Muster, hier fünf Ziffern"]
    ]}},
    { callout: "merke", title: "FormData braucht name", body: "Felder ohne <code>name</code>-Attribut tauchen in <code>FormData</code> nicht auf. Eine <code>id</code> reicht nicht." },
    { h3: "Daten im Browser speichern" },
    { table: { head: ["", "localStorage", "sessionStorage"], rows: [
      ["bleibt", "dauerhaft, auch nach dem Neustart", "bis der Tab geschlossen wird"],
      ["Datentyp", "nur Strings", "nur Strings"],
      ["sichtbar für", "dieselbe Herkunft (Protokoll, Domain, Port)", "dieselbe Herkunft im selben Tab"]
    ]}},
    { code: "const karte = { ebene: \"osm\", zoom: 12 };\nlocalStorage.setItem(\"karte\", JSON.stringify(karte));\n\nconst geladen = JSON.parse(localStorage.getItem(\"karte\"));\nconsole.log(geladen.zoom);   // 12", lang: "javascript" },
    { callout: "trap", title: "Arrays ohne stringify", body: "<code>setItem(\"ids\", [101, 204])</code> speichert den Text <code>\"101,204\"</code>. Das erste „Element“ ist dann das Zeichen <code>\"1\"</code>." },
    { h3: "Standort abfragen" },
    { code: "if (\"geolocation\" in navigator) {\n  navigator.geolocation.getCurrentPosition(\n    (pos) => console.log(pos.coords.latitude, pos.coords.longitude),\n    (err) => console.error(err.message)     // z. B. abgelehnt\n  );\n}", lang: "javascript" },
    { p: "Der Browser fragt zuerst um Erlaubnis, denn der Standort ist persönlich. Die zweite Funktion behandelt die Ablehnung." },
    { h3: "Dateien im Browser" },
    { table: { head: ["Aufgabe", "Technik"], rows: [
      ["Datei herunterladen lassen", "<code>new Blob([text])</code>, <code>URL.createObjectURL(blob)</code>, Link mit <code>download</code>"],
      ["Datei einlesen", "<code>&lt;input type=\"file\"&gt;</code> und <code>FileReader</code> mit <code>readAsText</code>"],
      ["Daten an eine API senden", "<code>fetch(url, { method: \"POST\", body: JSON.stringify(obj) })</code>"]
    ]}},
    { quiz: [
      { type: "mc", q: "Wann wirft <code>fetch</code> selbst einen Fehler?", options: ["bei einem Netzwerkproblem", "bei jedem 404", "bei jedem 500", "immer bei JSON"], answer: 0, explain: "Statuscodes prüft man mit response.ok." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "async function f() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\nf();\nconsole.log(3);", lang: "javascript", options: ["<code>1</code><br><code>3</code><br><code>2</code>", "<code>1</code><br><code>2</code><br><code>3</code>", "<code>3</code><br><code>1</code><br><code>2</code>", "<code>2</code><br><code>1</code><br><code>3</code>"], answer: 0, explain: "Nach await geht es erst weiter, wenn der übrige Code fertig ist." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const ids = [101, 204];\nconst gespeichert = String(ids);   // so speichert localStorage\nconsole.log(gespeichert[0]);", lang: "javascript", options: ["<code>1</code>", "<code>101</code>", "<code>101,204</code>", "<code>undefined</code>"], answer: 0, explain: "Aus der Liste wird der Text 101,204. Index 0 ist das erste Zeichen." },
      { type: "bug", q: "Die Funktion liefert keine Daten. Welche Zeile ist unvollständig?", lines: ["async function lade() {", "  const r = await fetch(\"orte.geojson\");", "  const d = r.json();", "  console.log(d.features.length);", "}"], answer: 2, explain: "json() ist ebenfalls asynchron: await r.json()." },
      { type: "mc", q: "Welches Attribut braucht ein Feld, damit FormData es kennt?", options: ["name", "id", "class", "for"], answer: 0, explain: "name wird zum Schlüssel." },
      { type: "mc", q: "Welche Methode prüft alle HTML-Regeln eines Formulars?", options: ["checkValidity()", "preventDefault()", "validate()", "submit()"], answer: 0, explain: "reportValidity zeigt zusätzlich die Meldungen." },
      { type: "mc", q: "Richtig oder falsch? sessionStorage bleibt nach dem Schließen des Tabs erhalten.", options: ["richtig", "falsch"], answer: 1, explain: "Das gilt nur für localStorage." },
      { type: "mc", q: "In welcher Reihenfolge stehen Koordinaten in GeoJSON?", options: ["Länge, Breite", "Breite, Länge", "Höhe, Länge", "beliebig"], answer: 0, explain: "[lon, lat]" }
    ]}
  ]
});

C.push({
  id: "ai-24-training-web", title: "Klausurtraining Web",
  intro: "Gemischte Aufgaben wie in EvaExam: erst Code lesen, dann ankreuzen. Zielzeit rund 45 Minuten, ohne Hilfsmittel.",
  sources: ["Aufgabentypen nach den klausurrelevanten Kursfragen 01 bis 06"],
  blocks: [
    { steps: { title: "Fall 1: Die Summe stimmt nicht", task: "<pre><code class=\"language-javascript\">const preis = document.querySelector(\"#preis\").value;  // Eingabe 500\nconst gesamt = preis + 50;\nconsole.log(gesamt);</code></pre>", steps: [
      { t: "Ausgabe", b: "50050" },
      { t: "Ursache", b: "<code>.value</code> ist immer ein String, das Pluszeichen verkettet." },
      { t: "Prüfen", b: "<code>console.log(typeof preis)</code> zeigt \"string\"." },
      { t: "Lösung", b: "<code>const gesamt = Number(preis) + 50;</code> ergibt 550." }
    ]}},
    { steps: { title: "Fall 2: Der Knopf reagiert nicht", task: "Die Konsole meldet: Cannot read properties of null (reading 'addEventListener'). Im Head steht <code>&lt;script src=\"app.js\"&gt;&lt;/script&gt;</code>.", steps: [
      { t: "Meldung lesen", b: "null heißt: querySelector hat nichts gefunden." },
      { t: "Ursache", b: "Das Skript läuft, bevor der Knopf im DOM ist." },
      { t: "Lösung", b: "<code>&lt;script src=\"app.js\" defer&gt;&lt;/script&gt;</code>" }
    ]}},
    { steps: { title: "Fall 3: Zwei Spalten brechen um", task: "<pre><code class=\"language-css\">.spalte { width: 50%; padding: 20px; border: 2px solid; float: left; }</code></pre>", steps: [
      { t: "Rechnung", b: "Je Spalte 50 % + 40 px + 4 px, zusammen 100 % + 88 px." },
      { t: "Lösung", b: "<code>* { box-sizing: border-box; }</code>" },
      { t: "Moderner", b: "Container mit <code>display: flex</code>, Kinder mit <code>flex: 1</code>" }
    ]}},
    { steps: { title: "Fall 4: Seite semantisch umbauen", task: "<pre><code class=\"language-html\">&lt;div id=\"oben\"&gt;\n  &lt;div id=\"menue\"&gt;&lt;a href=\"index.html\"&gt;Start&lt;/a&gt;&lt;/div&gt;\n&lt;/div&gt;\n&lt;div id=\"inhalt\"&gt;&lt;div class=\"beitrag\"&gt;…&lt;/div&gt;&lt;/div&gt;\n&lt;div id=\"unten\"&gt;Impressum&lt;/div&gt;</code></pre>", steps: [
      { t: "Rollen bestimmen", b: "oben = Kopf, menue = Navigation, inhalt = Hauptteil, beitrag = eigenständiger Text, unten = Fuß" },
      { t: "Lösung", b: "<pre><code class=\"language-html\">&lt;header&gt;\n  &lt;nav&gt;&lt;a href=\"index.html\"&gt;Start&lt;/a&gt;&lt;/nav&gt;\n&lt;/header&gt;\n&lt;main&gt;&lt;article&gt;…&lt;/article&gt;&lt;/main&gt;\n&lt;footer&gt;Impressum&lt;/footer&gt;</code></pre>" },
      { t: "Nutzen", b: "Suchmaschinen und Screenreader erkennen die Bereiche, das CSS braucht weniger IDs." }
    ]}},
    { steps: { title: "Fall 5: Ticketpreis", task: "Unter 6 Jahren frei, unter 18 Jahren 8 €, sonst 12 €. Dienstags 20 % Rabatt. Schreibe eine Funktion.", steps: [
      { t: "Alter", b: "<code>if / else if / else</code>, von klein nach groß." },
      { t: "Wochentag", b: "ein Vergleich, hier passt der ternäre Operator." },
      { t: "Lösung", b: "<pre><code class=\"language-javascript\">function preis(alter, tag) {\n  let basis;\n  if (alter &lt; 6) {\n    basis = 0;\n  } else if (alter &lt; 18) {\n    basis = 8;\n  } else {\n    basis = 12;\n  }\n  return tag === \"Dienstag\" ? basis * 0.8 : basis;\n}\nconsole.log(preis(16, \"Dienstag\"), preis(30, \"Montag\"), preis(4, \"Dienstag\"));</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">6.4 12 0</code></pre>" }
    ]}},
    { steps: { title: "Fall 6: Daten filtern und anzeigen", task: "Aus einer Liste von Orten sollen die Namen aller Orte über 250 m, alphabetisch, als Text mit Komma erscheinen.", steps: [
      { t: "Kette planen", b: "filter → map → sort → join" },
      { t: "Lösung", b: "<pre><code class=\"language-javascript\">const orte = [\n  { name: \"Volkach\", h: 203 },\n  { name: \"Rothenburg\", h: 430 },\n  { name: \"Ansbach\", h: 405 }\n];\nconst text = orte\n  .filter(o =&gt; o.h &gt; 250)\n  .map(o =&gt; o.name)\n  .sort()\n  .join(\", \");\nconsole.log(text);</code></pre><p>Ausgabe:</p><pre><code class=\"language-plaintext\">Ansbach, Rothenburg</code></pre>" }
    ]}},
    { callout: "merke", title: "Strategie für EvaExam", body: "Erst alle sicheren Fragen, dann der Rest. Bei Codefragen die Variablen auf dem Papier mitschreiben. Antworten mit „immer“ oder „nie“ besonders kritisch lesen." },
    { quiz: [
      { type: "mc", q: "Was erscheint in der Konsole?", code: "let s = \"\";\nfor (const c of \"abc\") {\n  s = c + s;\n}\nconsole.log(s);", lang: "javascript", options: ["<code>cba</code>", "<code>abc</code>", "<code>c</code>", "<code>undefined</code>"], answer: 0, explain: "Jedes Zeichen kommt vorne dran, das Wort dreht sich um." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const p = [{ n: \"A\", h: 5 }, { n: \"B\", h: 9 }];\nconsole.log(p.find(x => x.h > 6).n);", lang: "javascript", options: ["<code>B</code>", "<code>A</code>", "<code>9</code>", "<code>undefined</code>"], answer: 0, explain: "find liefert das erste passende Objekt." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const x = 5;\n{\n  const x = 7;\n}\nconsole.log(x);", lang: "javascript", options: ["<code>5</code>", "<code>7</code>", "<code>SyntaxError</code>", "<code>undefined</code>"], answer: 0, explain: "const gilt nur im Block, außen bleibt 5." },
      { type: "mc", q: "Was erscheint in der Konsole?", code: "const t = \"3\";\nconsole.log(t + 2, t - 2);", lang: "javascript", options: ["<code>32 1</code>", "<code>5 1</code>", "<code>32 NaN</code>", "<code>5 32</code>"], answer: 0, explain: "Plus verkettet, Minus rechnet." },
      { type: "mc", q: "Wie groß ist der Abstand zwischen zwei Blöcken untereinander?", code: ".oben  { margin-bottom: 20px; }\n.unten { margin-top: 30px; }", lang: "css", options: ["<code>30 px</code>", "<code>50 px</code>", "<code>20 px</code>", "<code>10 px</code>"], answer: 0, explain: "Senkrechte margins fallen zusammen, der größere gilt." },
      { type: "mc", q: "Welche Farbe hat der Link?", code: "#menu a { color: white; }\nnav a.aktiv { color: yellow; }\n/* <nav id=\"menu\"><a class=\"aktiv\">Start</a></nav> */", lang: "css", options: ["<code>weiß</code>", "<code>gelb</code>", "<code>blau</code>", "<code>schwarz</code>"], answer: 0, explain: "Der erste Selektor enthält eine ID (0,1,0,1) und schlägt (0,0,1,2)." },
      { type: "bug", q: "Der Preis soll live aktualisiert werden. Welche Zeile ist falsch?", lines: ["const feld = document.querySelector(\"#menge\");", "const aus = document.querySelector(\"#aus\");", "feld.addEventListener(\"submit\", () => {", "  aus.textContent = Number(feld.value) * 3;", "});"], answer: 2, explain: "Ein Eingabefeld sendet input, submit kommt nur vom Formular." },
      { type: "mc", q: "Eine Unterseite im Ordner <code>html/</code> soll <code>js/script.js</code> aus dem Hauptverzeichnis laden. Welcher Pfad stimmt?", options: ["<code>../js/script.js</code>", "<code>js/script.js</code>", "<code>html/js/script.js</code>", "<code>./script.js</code>"], answer: 0, explain: "Eine Ebene hoch, dann in den Ordner js." },
      { type: "order", mono: true, q: "Bringe das Laden von Daten in die richtige Reihenfolge.", steps: ["async function lade(url) {", "  const antwort = await fetch(url);", "  if (!antwort.ok) throw new Error(antwort.status);", "  const daten = await antwort.json();", "  return daten;", "}"], explain: "Anfragen, prüfen, umwandeln, zurückgeben." },
      { type: "mc", q: "Was gehört nicht zu HTML-Semantik?", options: ["Schriftfarbe", "Hauptinhalt kennzeichnen", "Überschriftenebenen", "Navigation kennzeichnen"], answer: 0, explain: "Aussehen ist Sache von CSS." }
    ]}
  ]
});

CONTENT.ai.cheatsheet = {
  lead: "Angewandte Informatik auf zwei Seiten. Oben Python und GUI (Teil Keller), unten Web (Teil Sauer). Im Webteil sind keine Hilfsmittel erlaubt, also zum Auswendiglernen.",
  sections: [
    { title: "1 · Klasse, komplett", blocks: [
      { code: "class Point:\n    anzahl = 0              # Klassenvariable\n    def __init__(self, x=0, y=0):\n        self.x = x\n        self.y = y\n        Point.anzahl += 1\n    def __str__(self):      # print\n        return f'({self.x},{self.y})'\n    def __add__(self, o):   # p + q, neues Objekt!\n        return Point(self.x + o.x, self.y + o.y)\n    def __lt__(self, o):    # p < q\n        return self.x < o.x", lang: "python" }
    ]},
    { title: "2 · Vererbung und Fallen", blocks: [
      { code: "class HPoint(Point):\n    def __init__(self, x, y, h):\n        Point.__init__(self, x, y)\n        self.h = h\n    def __str__(self):      # überschreibt\n        return Point.__str__(self) + str(self.h)", lang: "python" },
      { list: ["Suche: eigene Klasse → Basisklasse. Bei <code>C(A, B)</code> zuerst A", "<code>isinstance(hp, Point)</code> ist True", "eigener <code>__init__</code>: Basis selbst aufrufen"] },
      { list: ["<code>p2 = p1</code> ist nur ein Alias, Kopie: <code>copy.deepcopy(p1)</code>", "<code>p.x = …</code> wirkt nach außen, <code>p = …</code> nicht", "<code>'42' * 2</code> ist <code>'4242'</code>", "in <code>__setattr__</code>: <code>self.__dict__[attr] = value</code>, sonst Endlosrekursion", "<code>__str__</code> gibt zurück, druckt nicht"] }
    ]},
    { title: "3 · GUI-Gerüst", blocks: [
      { code: "from PyQt5.QtWidgets import *\nclass MainWindow(QMainWindow):\n    def __init__(self):\n        QMainWindow.__init__(self)\n        self.ein = QLineEdit()\n        self.knopf = QPushButton('Los')\n        layout = QVBoxLayout()\n        layout.addWidget(self.ein)\n        layout.addWidget(self.knopf)\n        z = QWidget()\n        z.setLayout(layout)\n        self.setCentralWidget(z)\n        self.knopf.clicked.connect(self.los)\n        self.show()\n    def los(self):\n        try:\n            w = float(self.ein.text().replace(',', '.'))\n            text = f'{w * 2:.3f}'\n        except ValueError:\n            text = 'Bitte Dezimalzahl eingeben'\n        msg = QMessageBox()\n        msg.setText(text)\n        msg.exec_()\napp = QApplication([])\nwindow = MainWindow()\napp.exec_()", lang: "python" }
    ]},
    { title: "4 · Widgets und Signale", blocks: [
      { table: { head: ["Widget", "lesen / setzen", "Signal → Argument"], rows: [
        ["QLabel", "<code>setText(s)</code>", "–"],
        ["QLineEdit", "<code>text()</code>", "<code>textChanged</code> → Text"],
        ["QComboBox", "<code>currentText()</code>, <code>addItem</code>", "<code>activated</code> → Index"],
        ["QRadioButton", "<code>isChecked()</code>", "<code>toggled</code> → bool"],
        ["QSlider", "<code>value()</code>, nur int", "<code>valueChanged</code> → Wert"],
        ["QListWidget", "<code>selectedItems()</code>", "<code>itemPressed</code> → Item"],
        ["QAction", "Menüeintrag", "<code>triggered</code>"]
      ]}},
      { list: ["<code>connect(self.f)</code> ohne Klammern, Sender: <code>self.sender()</code>", "Designer: <code>uic.loadUi('x.ui', self)</code>, Name = objectName", "Menü: <code>self.menuBar().addMenu('Datei')</code>", "<code>name, _ = QFileDialog.getOpenFileName(self)</code>"] }
    ]},
    { title: "5 · Web-Technik", blocks: [
      { table: { head: ["Zahl", "Bedeutung"], rows: [
        ["80 / 443", "HTTP / HTTPS"],
        ["21 / 22", "FTP / SFTP"],
        ["200, 301, 404, 500", "OK, Umleitung, nicht gefunden, Serverfehler"],
        ["63 / 253", "Zeichen je Label / je Domain"],
        ["127.0.0.1", "localhost"]
      ]}},
      { list: ["HTTP = was, TCP = wie, IP = wohin. HTTP ist zustandslos", "GET lesen, POST senden, PUT ersetzen, DELETE löschen", "Blink: Chrome, Edge. WebKit: Safari. Gecko: Firefox"] }
    ]},
    { title: "6 · Recht und Begriffe", blocks: [
      { list: ["Impressum § 5 DDG, Datenschutz Art. 13 DSGVO, Cookies § 25 TDDDG (Opt-in)", "Google Fonts selbst hosten, sonst geht die IP an Google", "SDD: Specify → Plan → Tasks → Implement", "Digital Shepherd: Mensch prüft das KI-Ergebnis", "Scaffolding: erzeugtes Grundgerüst. Code Smell: Zeichen für schlechten Code", "Mixed Content: http-Dateien auf einer https-Seite", "Text: höchstens 70 Zeichen je Zeile, line-height 1.4 bis 1.5", "Deko-Bild <code>alt=\"\"</code>, Symbolknopf <code>aria-label</code>"] }
    ]},
    { title: "7 · HTML", blocks: [
      { code: "<!DOCTYPE html>\n<html lang=\"de\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n    content=\"width=device-width, initial-scale=1.0\">\n  <title>Pflicht!</title>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n  <script src=\"js/script.js\" defer></script>\n</head>\n<body> … </body>\n</html>", lang: "html" },
      { list: ["header, nav, main, section, article, aside, footer", "neutral: <code>div</code> (Block), <code>span</code> (Inline)", "leer: br, hr, img, input, meta, link", "<code>../</code> eine Ebene hoch, <code>/</code> ab Hauptverzeichnis"] }
    ]},
    { title: "8 · CSS", blocks: [
      { list: ["Inline &gt; ID &gt; Klasse &gt; Element, bei Gleichstand gewinnt die letzte", "vererbt: Schrift, color, line-height. Nicht: margin, padding, border", "content-box: $b = w+2p+2r$, border-box: $b = w$ (p Innenabstand, r Rahmen)", "vier Werte: oben, rechts, unten, links", "em: Elternschrift (multipliziert sich), rem: html-Schrift", "Flexbox 1D: justify-content (Haupt-), align-items (Querachse)", "Grid 2D: <code>grid-template-columns: 250px 1fr</code>", "Mobile First: Basis klein, dann <code>@media (min-width: 768px)</code> aufsteigend", "<code>img { max-width: 100%; height: auto; }</code>"] }
    ]},
    { title: "9 · JavaScript", blocks: [
      { code: "const hoch = orte\n  .filter(o => o.h > 200)\n  .map(o => o.name);\nfor (const n of hoch) console.log(n);\nconst s = z.reduce((a, b) => a + b, 0);\nconst t = x >= 4 ? \"ja\" : \"nein\";\nconst { name, h } = ort;", lang: "javascript" },
      { list: ["const Standard, let bei Änderung, nie var", "<code>\"5\" + 5</code> = \"55\", <code>\"5\" * 2</code> = 10, immer <code>===</code>", "Text mit Backticks und <code>${x}</code>", "<code>x =&gt; x * 2</code>, mit <code>{}</code> braucht es return", "of: Werte, in: Schlüssel", "map umwandeln, filter auswählen, reduce zusammenfassen", "<code>{ ...a, zoom: 5 }</code> Kopie mit Änderung", "JSON.stringify: Objekt → Text, JSON.parse: Text → Objekt"] }
    ]},
    { title: "10 · DOM und Daten laden", blocks: [
      { code: "const k = document.querySelector(\"#menue\");\nk.addEventListener(\"click\", (event) => {\n  event.preventDefault();\n  document.querySelector(\"nav\").classList.toggle(\"active\");\n});\nasync function lade(url) {\n  const r = await fetch(url);\n  if (!r.ok) throw new Error(r.status);   // 404!\n  return await r.json();\n}", lang: "javascript" },
      { list: ["querySelector: erstes oder null, querySelectorAll: NodeList", "<code>data-poi-id</code> → <code>dataset.poiId</code> (String)", "input: jeder Tastendruck, change: Auswahl oder Verlassen", "<code>Object.fromEntries(new FormData(form))</code>, Felder brauchen name", "localStorage dauerhaft, sessionStorage bis Tab zu, nur Strings", "GeoJSON: Länge vor Breite"] }
    ]},
    { title: "11 · Layout-Code", blocks: [
      { code: "* { box-sizing: border-box; }\nnav { display: none; gap: 1rem;       /* Handy: zu */\n      justify-content: space-between; }\nnav.active { display: flex; }         /* per JS auf */\n.seite { display: grid; gap: 20px;\n         grid-template-columns: 1fr; }\n@media (min-width: 768px) {\n  .seite { grid-template-columns: 250px 1fr; }\n  nav { display: flex; }\n  .hamburger { display: none; }\n}", lang: "css" }
    ]},
    { title: "12 · Fehler deuten", blocks: [
      { table: { head: ["Meldung oder Zeichen", "Ursache"], rows: [
        ["AttributeError (Python)", "Attribut fehlt, Basis-Konstruktor vergessen"],
        ["ReferenceError", "Name nicht deklariert"],
        ["Cannot read … of null", "Element fehlt, <code>defer</code> vergessen"],
        ["Assignment to constant", "const neu zugewiesen"],
        ["forEach is not a function", "querySelector statt querySelectorAll"],
        ["Seite lädt beim Absenden neu", "preventDefault fehlt"],
        ["Ã¼ statt ü", "charset oder Dateikodierung"],
        ["CSS-Änderung unsichtbar", "Cache: Strg + F5"]
      ]}}
    ]}
  ]
};
})();
