# Anti-slop patterns: German (de-DE)

Loaded in Step 6 on top of `seo/banned.md`. Register: "du", as on the site. Remove or rewrite; never just soften.

## Pass 1: obvious

### Hype words
tauche ein, eintauchen (figurativ), entfesseln, entfessle, freischalten (figurativ), Gamechanger, bahnbrechend, revolutionär, revolutionieren, nahtlos, mühelos, kinderleicht, spielend leicht, im Handumdrehen, ganzheitlich, maßgeschneidert, auf das nächste Level, nächste Stufe, das volle Potenzial, dein Potenzial, Mehrwert, Erfolgsgeheimnis, Geheimwaffe, Schlüssel zum Erfolg, Reise (außer wörtlich), Sprachreise (außer wörtlich), ultimativ, der ultimative Guide, Komplettguide, unverzichtbar, entscheidend (gestapelt)

### Corporate language
optimieren (außer technisch), nutzen (gestapelt, "nutze die Möglichkeit"), ermöglichen (als Füllwort), befähigen, gewährleisten, sicherstellen (gestapelt), fördern (als Füllwort), umsetzen (→ machen), zielführend, nachhaltig (außer wörtlich), Lösung (für ein Produkt), Mehrwert bieten

### Fake hook questions
"Kennst du das?", "Hast du dich jemals gefragt", "Stell dir vor", "Was wäre, wenn", "Bist du es leid", "Suchst du nach", "Du möchtest endlich", eine Abschnittsüberschrift als rhetorische Frage, die der nächste Satz sofort beantwortet

### Empty marketing phrases
"in der heutigen Zeit", "in der heutigen schnelllebigen Welt", "im digitalen Zeitalter", "egal ob Anfänger oder Profi", "ob Anfänger oder Fortgeschrittener", "suchst du nicht weiter", "es ist kein Geheimnis", "seien wir ehrlich", "Hand aufs Herz", "last but not least", "am Ende des Tages", "es versteht sich von selbst"

### Unsupported claims
"Studien zeigen" (ohne Quelle), "Experten sind sich einig", "viele Nutzer berichten", "bekanntlich", jede Prozentzahl ohne Quelle, "der/die/das beste" ohne Kriterium, "in nur X Tagen", "garantiert"

### Filler openers and closers
"Fazit:", "Zusammenfassend lässt sich sagen", "Abschließend", "In diesem Artikel erfährst du", "Wie bereits erwähnt", "Es ist wichtig zu beachten", "Es sei darauf hingewiesen", "Ich hoffe, das hilft"

## Pass 2: calques and subtle signals

- **"Am Ende des Tages"** from "at the end of the day": cut.
- **"Das macht Sinn"** from "makes sense": "Das ist sinnvoll", "Das ergibt Sinn".
- **"Nicht wirklich"** from "not really" as a stand-alone answer: "eigentlich nicht", "kaum".
- **"Ich erinnere das"** (remember without sich) and **"in 2026"** with a year: "2026", "im Jahr 2026".
- **"Einmal mehr"** from "once more" as filler; **"realisieren"** for "merken"; **"adressieren"** for "ansprechen", "angehen"; **"Herausforderung"** where "Problem" is meant; **"Es geht um"** openings stacked.
- **"Gute Nachricht:" / "Die gute Nachricht ist"** from "the good news is". Same family: "Der Haken:", "Das Ergebnis:" more than once per article.
- **"Nicht X, sondern Y"** used as a rhythm device, including "Es geht nicht um X, es geht um Y" and "Das ist kein X. Das ist Y." Allowed only as a real factual correction, once per article.
- **Apostrophe genitive and Deppenleerzeichen**: "Vocele's", "Englisch Kurs", "Sprech Training". Compounds are one word or hyphenated: "Englischkurs", "KI-Coach".
- **Nominal style**: "die Durchführung von Übungen", "zur Verbesserung der Aussprache". Use the verb: "üben", "damit deine Aussprache besser wird".
- **Passive and "man" stacks**: three in a row reads like a textbook. Talk to "du".
- **Capitalised "Du"** in running text. The site writes "du", lower case.
- **English quote marks in prose**: German text uses „…“. English example words go in italics, not quotes.
- **Em dashes**: never. En dash with spaces only sparingly as a real Gedankenstrich; prefer a comma, colon, or a new sentence.
- **Translated idiom English**: "den Elefanten im Raum ansprechen", "aus der Komfortzone" (stacked), "auf derselben Seite sein", "einen Unterschied machen" for "etwas bewirken".
- **"Das ist X, kein Y"** as a repeated sentence template, and verdict closers at the end of every section (spotted 2026-11-04).
- **English-shaped metaphors**: "dein Hebel", "kostet dich Verständnis", "trägt die Information", "Ein Wert ist ein Urteil" as a bare aphorism, "Kernproblem", "wie du trainiert wurdest".
- **Helvetisms on a de-DE page**: "Fachperson". **Impossible passives**: "du wirst nachgefragt".
- **Author identity**: the author is not German. Never "wir Deutsche", "bei uns", "unser w". Address "du" or "Deutschsprachige".
- **Word order**: English verb position after a fronted clause, "Heute ich zeige", or subordinate clauses with the verb mid-sentence. Read every "weil" clause for verb-final.

## Vocele fence, in German
Never: "unbegrenzt", "grenzenlos", "ohne Limit", "Geld-zurück-Garantie", "90 Tage", "fließend in X Wochen", any named speech or model vendor, any user count or testimonial, "Arabisch lernen".

## Mechanical (slop-check.py)
- regex: (?i)\bunbegrenzt|grenzenlos|ohne limit\b
- regex: (?i)\bstudien zeigen\b
- regex: (?i)\b(tauche|tauch|taucht) .{0,20}\bein\b
- regex: (?i)\bnahtlos|mühelos|kinderleicht|im handumdrehen|bahnbrechend|revolutionär|gamechanger\b
- regex: (?i)\bkennst du das\?|hast du dich jemals gefragt|stell dir vor\b
- regex: (?i)\bam ende des tages|das macht sinn|zusammenfassend lässt sich sagen|in diesem artikel erfährst du\b
