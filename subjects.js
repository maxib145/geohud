/* Fächer-Register. status: "full" = neues Skript + Cheatsheet (content/<id>.js),
   "legacy" = vorläufig aus studyData.js, "todo" = noch leer.
   Neues Fach: Eintrag ergänzen + content/<id>.js anlegen. IDs nie ändern (Lesefortschritt). */
window.SUBJECTS = {
  version: "2026-12-23.18",
  groups: [
    { id: "sem3", label: "3. Semester" },
    { id: "nach", label: "Nachholfächer" }
  ],
  list: [
    { id: "agl",       group: "sem3", title: "Ausgleichsrechnung",                 meta: "Modul 6018014 · Prof. Dr.-Ing. M. Müller", file: "content/agl.js", status: "full" },
    { id: "photo",     group: "sem3", title: "Photogrammetrie und Fernerkundung",  meta: "Modul 6018013 · Prof. Dr.-Ing. S. Knoblach, E. Heß", file: "content/photo.js", status: "full" },
    { id: "av",        group: "sem3", title: "Angewandte Vermessung",              meta: "Modul 6018015 · Prof. Dr.-Ing. S. Knoblach · Portfolio (5 Ausarbeitungen)", file: "content/av.js", status: "full" },
    { id: "gisdb-anw", group: "sem3", title: "GIS- und Datenbankanwendungen",      meta: "Modul 6018016 · Übungen ArcGIS Pro + PostgreSQL", file: "content/gisdb-anw.js", status: "full" },
    { id: "gisdb",     group: "sem3", title: "Geoinformationssysteme und Datenbanken", meta: "Modul 6018012 · Prof. Wenzel / Prof. Wilkening · 90 min Klausur", file: "content/gisdb.js", status: "full" },
    { id: "ai",        group: "sem3", title: "Angewandte Informatik",              meta: "OOP mit Python/PyQt5 + Webprogrammierung · 24 Kapitel", file: "content/ai.js", status: "full" },
    { id: "ma1",       group: "nach", title: "Mathematik I",                       meta: "Trigonometrie + Analysis · 18 Kapitel nach Altklausur", file: "content/ma1.js", status: "full",
      pdfs: [
        { t: "Trigonometrie: letzte Klausur", f: "pdf/mathe1-trigonometrie-letzte-klausur.pdf" },
        { t: "Trigonometrie: Klausur 2019", f: "pdf/mathe1-trigonometrie-2019.pdf" },
        { t: "Analysis: letzte Klausur", f: "pdf/mathe1-analysis-letzte-klausur.pdf" }
      ] },
    { id: "ma2",       group: "nach", title: "Mathematik II",                      meta: "Fehlerlehre + Analysis/Lineare Algebra · 22 Kapitel, letzte Klausur gelöst", file: "content/ma2.js", status: "full",
      pdfs: [
        { t: "Fehlerlehre: letzte Klausur", f: "pdf/mathe2-fehlerlehre-letzte-klausur.pdf" },
        { t: "Analysis und Lineare Algebra: letzte Klausur", f: "pdf/mathe2-analysis-lineare-algebra-letzte-klausur.pdf" },
        { t: "Fehlerlehre: Klausur 2024", f: "pdf/mathe2-fehlerlehre-2024.pdf" },
        { t: "Fehlerlehre: Klausur 2023", f: "pdf/mathe2-fehlerlehre-2023.pdf" },
        { t: "Fehlerlehre: Klausur 2022", f: "pdf/mathe2-fehlerlehre-2022.pdf" }
      ] },
    { id: "oop",       group: "nach", title: "Objektorientierte Programmierung",   meta: "Python · 21 Kapitel nach Altklausuren", file: "content/oop.js", status: "full",
      pdfs: [
        { t: "Klausur 2026 (Aufgaben 2 bis 6)", f: "pdf/oop-klausur-2026.pdf" },
        { t: "Klausur 2024", f: "pdf/oop-klausur-2024.pdf" }
      ] },
    { id: "lm1",       group: "nach", title: "Landmanagement I",                   meta: "SBP · Liegenschaftskataster · Ländliche Neuordnung", file: "content/lm1.js", status: "full" }
  ]
};
