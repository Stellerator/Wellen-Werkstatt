/* Wellen-Werkstatt · Heft
   =====================================================================
   Inhalte des Hefts. Jedes Kapitel hat Abschnitte, jeder Abschnitt eine Liste von Bausteinen.

   Bausteine (jeweils eine Liste in eckigen Klammern):
     ["merke",       "Text"]                                blauer Kasten
     ["text",        "Text"]                                normaler Absatz (sparsam benutzen)
     ["formel",      "Formel", "Wann gilt sie?", {fs: 22}]  wichtige Formel: dick gerahmt; fs = Seite in der
                                                            IQB-Formelsammlung (nur, wenn sie dort steht)
     ["nebenformel", "Formel", "Wann gilt sie?"]            weniger wichtige Formel: ohne Rahmen (fs geht auch hier)
     ["groessen",    [["Zeichen","Größe","Einheit"], …]]    Tabelle der Größen
     ["skizze",      "name", "Bildunterschrift"]            Skizze (Namen siehe index.html, HSK)
     ["beispiel",    "Aufgabe", ["Zeile 1", "Zeile 2", …]]  grüner Kasten mit Rechnung
     ["achtung",     "Text"]                                oranger Kasten für typische Fehler

   Karteikarten je Kapitel:  karten: [{id:"k1-…", v:"Vorderseite (Frage)", r:"Rückseite (Antwort)", s:"skizze"}]
   Die id nie ändern (daran hängt der Lernstand der Karte). s ist freiwillig.

   Schreibweise wie in der IQB-Formelsammlung: Schwingung s(t), Amplitude s<sub>max</sub>;
   Welle y(x,t), Amplitude y<sub>max</sub>; Länge des Wellenträgers ℓ; Grundschwingung k = 0.
   Brüche schreibst du so: {Zähler|Nenner}, zum Beispiel {1|f}. Tiefgestellt: <sub>max</sub>. Fett: <b>Wort</b>.
   Ein Abschnitt mit  tief:true  ist Vertiefung und tritt optisch etwas zurück.
   Reihenfolge der Kapitel und Abschnitte = Reihenfolge im Heft.
   ===================================================================== */
window.HEFT = [
  /* ================================ Kapitel 1 ================================ */
  { kap: "k1",
  /* Ich-kann-Liste: kurze Sätze nach „Ich kann …“; {t:"…", tief:true} = Vertiefung (grau) */
  ichkann: [
    "erklären, was eine mechanische Welle ist: Sie transportiert Energie, aber keine Materie.",
    "Quer- und Längswellen unterscheiden.",
    "s, s<sub>max</sub>, T, f und λ erklären und T = {1|f} anwenden.",
    "mit c = λ · f rechnen.",
    "begründen: Der Erreger bestimmt f, das Medium bestimmt c.",
    { t: "die Schnelle v von der Ausbreitungsgeschwindigkeit c unterscheiden.", tief: true }
  ],
  abschnitte: [
    { titel: "Mechanische Welle", inhalt: [
      ["merke", "Eine <b>mechanische Welle</b> ist die Ausbreitung einer Schwingung in einem Medium, auch <b>Wellenträger</b> genannt. Gekoppelte <b>Oszillatoren</b> geben ihre Schwingung an den Nachbarn weiter."],
      ["skizze", "kette", "Der Erreger stößt die Kette an. Jeder Oszillator schwingt nur um seine Ruhelage, weitergegeben wird die Schwingung."],
      ["merke", "Eine Welle transportiert <b>Energie</b>, aber <b>keine Materie</b>."],
      ["achtung", "Die Oszillatoren wandern nicht mit der Welle. Ein Blatt auf dem See schaukelt auf und ab, bleibt aber im Mittel an seinem Platz."]
    ]},
    { titel: "Quer- und Längswelle", inhalt: [
      ["merke", "<b>Transversalwelle (Querwelle):</b> Die Oszillatoren schwingen <b>senkrecht</b> zur Ausbreitungsrichtung.<br><b>Longitudinalwelle (Längswelle):</b> Die Oszillatoren schwingen <b>parallel</b> zur Ausbreitungsrichtung."],
      ["skizze", "querlaengs", "Oben schwingen die Oszillatoren quer, unten längs. Bei der Längswelle wechseln Verdichtung und Verdünnung."],
      ["text", "Querwellen: Seilwelle, S-Welle bei Erdbeben. Längswellen: Schall in Luft, gestauchte Federschlange, P-Welle bei Erdbeben."],
      ["achtung", "In Gasen und im Innern von Flüssigkeiten gibt es nur Längswellen, Schall in Luft ist also immer eine Längswelle. Die Wasserwelle an der Oberfläche ist eine Mischform: Die Wasserteilchen laufen auf kreisähnlichen Bahnen."]
    ]},
    { titel: "Kenngrößen einer Schwingung", inhalt: [
      ["groessen", [["s", "Auslenkung (Elongation): momentane Entfernung aus der Ruhelage", "m"], ["s<sub>max</sub>", "Amplitude: größte Auslenkung", "m"], ["T", "Periodendauer: Zeit für eine volle Schwingung", "s"], ["f", "Frequenz: Zahl der Schwingungen pro Sekunde", "Hz = {1|s}"]]],
      ["formel", "T = {1|f}", "für jede periodische Schwingung. f und T gibt der <b>Erreger</b> vor.", { fs: 21 }],
      ["nebenformel", "f = {n|t}", "n Perioden in der Zeit t: So bestimmst du f durch Abzählen.", { fs: 21 }],
      ["skizze", "zeitbild", "Zeitbild s(t) eines Oszillators: T von Maximum zu Maximum, s<sub>max</sub> von der Ruhelage bis zum Maximum."],
      ["achtung", "T ist eine Zeit, keine Länge. Aus einem Foto der Welle (Momentbild) kannst du T nicht ablesen."]
    ]},
    { titel: "Wellenlänge λ", inhalt: [
      ["merke", "Die <b>Wellenlänge λ</b> ist der Abstand zweier benachbarter Oszillatoren im gleichen Schwingungszustand, zum Beispiel von Wellenberg zu Wellenberg. Einheit: 1 m."],
      ["skizze", "momentbild", "Momentbild y(x) der Welle: λ von Berg zu Berg, von Berg zu Tal nur λ/2."],
      ["text", "Bei Wellen heißt die Auslenkung y, die Amplitude y<sub>max</sub>. So steht es auch in der Formelsammlung."],
      ["achtung", "Von einem Wellenberg zum nächsten Wellental ist es nur λ/2."]
    ]},
    { titel: "Ausbreitungsgeschwindigkeit c", inhalt: [
      ["merke", "Die <b>Ausbreitungsgeschwindigkeit c</b> gibt an, wie schnell sich ein Schwingungszustand, zum Beispiel ein Wellenberg, durch das Medium bewegt."],
      ["formel", "c = λ · f", "für jede fortschreitende periodische Welle. Mit f = {1|T} heißt das: In der Zeit T kommt die Welle genau eine Wellenlänge λ voran, c = {λ|T}.", { fs: 22 }],
      ["skizze", "ausbreitung", "Zwei Momentbilder kurz nacheinander: Der Wellenberg ist um Δx weitergelaufen."],
      ["nebenformel", "Δx = c · Δt", "für jeden Schwingungszustand, Puls oder Schall: Strecke = Ausbreitungsgeschwindigkeit · Laufzeit."],
      ["beispiel", "Eine Stimmgabel schwingt mit f = 440 Hz. Schall breitet sich in Luft mit c = 343 m/s aus. Wie groß ist die Wellenlänge?", ["λ = {c|f} = {343 m/s|440 Hz} ≈ 0,780 m"]],
      ["beispiel", "Ein Echo kommt 1,6 s nach dem Ruf zurück. Wie weit ist die Felswand entfernt? (c = 343 m/s)", ["Der Schall läuft hin und zurück: 2d = c · Δt", "d = {c · Δt|2} = {343 m/s · 1,6 s|2} ≈ 274 m"]],
      ["achtung", "Rechne immer in m, s und Hz: 25 cm = 0,25 m, 200 ms = 0,2 s, 1,5 kHz = 1500 Hz."]
    ]},
    { titel: "Wer bestimmt was?", inhalt: [
      ["merke", "Der <b>Erreger</b> bestimmt f (und T). Das <b>Medium</b> bestimmt c. Daraus folgt die Wellenlänge λ = {c|f}."],
      ["skizze", "medium", "Die Welle läuft in ein Medium mit kleinerem c: f bleibt, λ wird kürzer."],
      ["merke", "Beim Übergang in ein anderes Medium bleibt die Frequenz f gleich. c und λ ändern sich."],
      ["achtung", "Eine größere Amplitude macht die Welle nicht schneller. Schwingt der Erreger schneller, bleibt c gleich und λ wird kleiner."]
    ]},
    { titel: "Schnelle und Ausbreitungsgeschwindigkeit", tief: true, inhalt: [
      ["text", "Die <b>Schnelle</b> v ist die Geschwindigkeit, mit der ein einzelner Oszillator um seine Ruhelage schwingt. Sie ändert sich ständig und ist in der Ruhelage am größten."],
      ["nebenformel", "v<sub>max</sub> = s<sub>max</sub> · ω  mit  ω = 2π · f", "für harmonische Schwingungen. Folgt aus v(t) = s<sub>max</sub> · ω · cos(ω · t + φ<sub>0</sub>).", { fs: "21 und 22" }],
      ["beispiel", "Ein Korken auf dem See schwingt mit s<sub>max</sub> = 3,0 cm und T = 2,0 s. Die Wellenberge sind 4,0 m voneinander entfernt.", ["v<sub>max</sub> = s<sub>max</sub> · 2π · f = 0,030 m · 2π · 0,50 Hz ≈ 0,094 m/s", "c = {λ|T} = {4,0 m|2,0 s} = 2,0 m/s: Die Welle ist viel schneller als der Korken."]]
    ]},
    { titel: "Schallgeschwindigkeit in verschiedenen Medien", tief: true, inhalt: [
      ["groessen", [["Luft (20 °C)", "343", "m/s"], ["Wasser", "≈ 1480", "m/s"], ["Stahl", "≈ 5000 bis 6000", "m/s"]]],
      ["text", "In warmer Luft ist Schall schneller: pro Grad Celsius etwa 0,6 m/s mehr (bei 0 °C etwa 331 m/s)."]
    ]}
  ],
  karten: [
    { id: "k1-welle", v: "Was ist eine mechanische Welle, und was transportiert sie?", r: "Die Ausbreitung einer Schwingung in einem Medium (Wellenträger) über gekoppelte Oszillatoren. Sie transportiert <b>Energie</b>, aber <b>keine Materie</b>.", s: "kette" },
    { id: "k1-arten", v: "Woran unterscheidest du Querwelle und Längswelle?", r: "Querwelle: Schwingung <b>senkrecht</b> zur Ausbreitung. Längswelle: Schwingung <b>parallel</b> zur Ausbreitung. Schall in Luft ist eine Längswelle.", s: "querlaengs" },
    { id: "k1-tf", v: "Wie hängen Periodendauer T und Frequenz f zusammen?", r: "T = {1|f}  (Formelsammlung S. 21). f und T gibt der Erreger vor." },
    { id: "k1-lambda", v: "Was ist die Wellenlänge λ? Wie weit ist es von Berg zu Tal?", r: "Der Abstand zweier benachbarter Oszillatoren im gleichen Schwingungszustand, z. B. Berg zu Berg. Von Berg zu Tal nur λ/2.", s: "momentbild" },
    { id: "k1-c", v: "Wie berechnest du die Ausbreitungsgeschwindigkeit c?", r: "c = λ · f = {λ|T}  (Formelsammlung S. 22)." },
    { id: "k1-wer", v: "Was bestimmt der Erreger, was das Medium? Was passiert beim Wechsel in ein anderes Medium?", r: "Erreger: f. Medium: c. Daraus λ = {c|f}. Beim Medienwechsel bleibt f, c und λ ändern sich." }
  ]},

  /* ================================ Kapitel 2 ================================ */
  { kap: "k2",
  /* Ich-kann-Liste: kurze Sätze nach „Ich kann …“; {t:"…", tief:true} = Vertiefung (grau) */
  ichkann: [
    "λ, T und y<sub>max</sub> aus Momentbild y(x) und Zeitbild y(t) ablesen.",
    "aus beiden Bildern c berechnen.",
    "bestimmen, wohin sich ein Oszillator als Nächstes bewegt.",
    "begründen, warum sich nur Querwellen polarisieren lassen.",
    { t: "mit der Wellenfunktion y(x,t) rechnen.", tief: true }
  ],
  abschnitte: [
    { titel: "Momentbild und Zeitbild", inhalt: [
      ["merke", "<b>Momentbild y(x)</b> (Ortsdarstellung): die Auslenkung aller Oszillatoren zu einem festen Zeitpunkt, wie ein Foto der Welle. Ablesbar: <b>λ</b> und y<sub>max</sub>.<br><b>Zeitbild y(t)</b> (Zeitdarstellung): die Auslenkung eines einzelnen Oszillators im Lauf der Zeit, wie ein Video von diesem Teilchen. Ablesbar: <b>T</b> und y<sub>max</sub>."],
      ["skizze", "ortzeit", "Links das Momentbild mit λ, rechts das Zeitbild eines Oszillators mit T."],
      ["achtung", "Beide Bilder sehen gleich aus. Schau immer zuerst auf die Achse: Steht dort x, liest du Längen ab (λ). Steht dort t, liest du Zeiten ab (T)."]
    ]},
    { titel: "Aus beiden Bildern rechnen", inhalt: [
      ["formel", "c = λ · f", "Aus dem Momentbild λ, aus dem Zeitbild T ablesen, dann c = {λ|T}.", { fs: 22 }],
      ["beispiel", "Im Momentbild liegen zwei Wellenberge 0,80 m auseinander. Im Zeitbild eines Oszillators liegen zwei Maxima 0,40 s auseinander.", ["λ = 0,80 m und T = 0,40 s", "c = {λ|T} = {0,80 m|0,40 s} = 2,0 m/s"]],
      ["achtung", "Achte auf die Einheiten an den Achsen (cm oder m, ms oder s), bevor du rechnest."]
    ]},
    { titel: "Wohin bewegt sich ein Oszillator?", inhalt: [
      ["merke", "Jeder Oszillator macht als Nächstes das, was sein Nachbar <b>in Richtung Erreger</b> gerade eben gemacht hat."],
      ["skizze", "regel", "Die Welle läuft nach rechts: Vor einem Wellenberg geht es nach oben, hinter dem Berg nach unten."],
      ["achtung", "Zuerst die Laufrichtung der Welle klären. Läuft dieselbe Welle nach links, kehren sich alle Pfeile um."]
    ]},
    { titel: "Gleichtakt und Gegentakt", inhalt: [
      ["merke", "Zwei Oszillatoren im Abstand λ (oder 2λ, 3λ, …) schwingen im <b>Gleichtakt</b>. Im Abstand λ/2 (oder 3λ/2, …) schwingen sie im <b>Gegentakt</b>."],
      ["skizze", "takt", "A und B liegen eine Wellenlänge auseinander und schwingen im Gleichtakt. C liegt λ/2 hinter B und schwingt im Gegentakt."]
    ]},
    { titel: "Polarisation", inhalt: [
      ["merke", "Ein Spalt lässt von einer Querwelle nur die Schwingung parallel zum Spalt durch. Danach schwingt die Welle nur noch in dieser Richtung: Sie ist <b>polarisiert</b>.<br>Nur <b>Querwellen</b> lassen sich polarisieren."],
      ["skizze", "polar", "Ein Spalt lässt die senkrechte Schwingung durch. Ein zweiter, gekreuzter Spalt hält sie auf."],
      ["achtung", "Umgekehrt gilt: Lässt sich eine Welle polarisieren, ist sie eine Querwelle. Schall in Luft lässt sich nicht polarisieren, er ist eine Längswelle."]
    ]},
    { titel: "Die Wellenfunktion", tief: true, inhalt: [
      ["nebenformel", "y(x,t) = y<sub>max</sub> · sin(2π · ({t|T} − {x|λ}))", "für eine harmonische Welle, die in +x-Richtung läuft. Der Erreger sitzt bei x = 0 und startet zur Zeit t = 0 nach oben. Die Welle ist erst angekommen, wenn t ≥ {x|c}, vorher ist y = 0.", { fs: 22 }],
      ["beispiel", "y<sub>max</sub> = 4,0 cm, T = 0,50 s, λ = 2,0 m. Wie groß ist die Auslenkung bei x = 1,5 m zur Zeit t = 0,80 s?", ["Angekommen? {x|c} = {1,5 m|4,0 m/s} ≈ 0,38 s, also ja.", "y = 4,0 cm · sin(2π · (1,6 − 0,75)) = 4,0 cm · sin(2π · 0,85) ≈ −3,2 cm"]],
      ["nebenformel", "Δφ = 2π · {Δx|λ}", "Phasenunterschied zweier Oszillatoren im Abstand Δx."],
      ["achtung", "Der Taschenrechner muss im Bogenmaß (RAD) rechnen."]
    ]}
  ],
  karten: [
    { id: "k2-ort", v: "Was zeigt das Momentbild y(x), was das Zeitbild y(t)? Was liest du jeweils ab?", r: "y(x): alle Oszillatoren zu einem Zeitpunkt (Foto), ablesbar λ und y<sub>max</sub>. y(t): ein Oszillator im Lauf der Zeit (Video), ablesbar T und y<sub>max</sub>.", s: "ortzeit" },
    { id: "k2-c", v: "Im Momentbild liest du λ ab, im Zeitbild T. Wie kommst du zu c?", r: "c = {λ|T} = λ · f  (Formelsammlung S. 22)." },
    { id: "k2-regel", v: "Wie bestimmst du, ob ein Oszillator als Nächstes nach oben oder unten schwingt?", r: "Er macht, was sein Nachbar <b>in Richtung Erreger</b> gerade gemacht hat. Laufrichtung der Welle beachten!", s: "regel" },
    { id: "k2-takt", v: "Zwei Oszillatoren sind λ/2 voneinander entfernt. Wie schwingen sie zueinander?", r: "Im Gegentakt. Im Abstand λ, 2λ, … schwingen sie im Gleichtakt." },
    { id: "k2-polar", v: "Welche Wellen lassen sich polarisieren, und was folgt daraus?", r: "Nur Querwellen. Lässt sich eine Welle polarisieren, ist sie eine Querwelle. Schall in Luft lässt sich nicht polarisieren.", s: "polar" }
  ]},

  /* ================================ Kapitel 3 ================================ */
  { kap: "k3",
  /* Ich-kann-Liste: kurze Sätze nach „Ich kann …“; {t:"…", tief:true} = Vertiefung (grau) */
  ichkann: [
    "Wellen nach y = y₁ + y₂ überlagern.",
    "mit dem Gangunterschied Δs entscheiden: Verstärkung oder Auslöschung.",
    "die Reflexion am festen und am losen Ende beschreiben.",
    "Knoten und Bäuche erklären und λ aus dem Knotenabstand bestimmen.",
    "Eigenwellenlängen mit λ<sub>k</sub> = {2ℓ|k + 1} bzw. {2ℓ|k + ½} berechnen.",
    { t: "die Wellenfunktion der stehenden Welle deuten.", tief: true }
  ],
  abschnitte: [
    { titel: "Superposition", inhalt: [
      ["merke", "Treffen sich zwei Wellen, addieren sich ihre Auslenkungen an jeder Stelle: <b>y = y₁ + y₂</b>. Danach laufen beide unverändert weiter (ungestörte Überlagerung)."],
      ["skizze", "superpos", "Ein Berg und ein Tal laufen aufeinander zu. Beim Treffen addieren sich die Auslenkungen, danach laufen beide unverändert weiter."],
      ["achtung", "Ein gerades Seil im Moment der Überlagerung heißt nicht Ruhe: Die Teilchen bewegen sich schnell. Deshalb tauchen beide Pulse wieder auf."]
    ]},
    { titel: "Interferenz", inhalt: [
      ["merke", "Überlagern sich zwei Wellen gleicher Frequenz dauerhaft, spricht man von <b>Interferenz</b>. Im Gleichtakt verstärken sie sich (<b>konstruktiv</b>), im Gegentakt schwächen sie sich ab (<b>destruktiv</b>)."],
      ["skizze", "interferenz", "Links: gleichphasig, die Amplituden addieren sich. Rechts: gegenphasig, die Wellen löschen sich aus."],
      ["achtung", "Vollständige Auslöschung gibt es nur bei gleich großen Amplituden. Sonst bleibt eine kleinere Welle übrig."]
    ]},
    { titel: "Gangunterschied", inhalt: [
      ["merke", "Zwei Quellen schwingen im Gleichtakt. Die Wege s₁ und s₂ bis zum Punkt P unterscheiden sich um den <b>Gangunterschied Δs = |s₂ − s₁|</b>."],
      ["skizze", "gang", "Von Q₁ und Q₂ laufen die Wellen auf verschiedenen Wegen zum Punkt P."],
      ["formel", "Δs = k · λ   (k = 0, 1, 2, …)", "Verstärkung (Maximum): Die Wellen kommen im Gleichtakt an."],
      ["formel", "Δs = (2k − 1) · {λ|2}   (k = 1, 2, 3, …)", "Auslöschung (Minimum): Die Wellen kommen im Gegentakt an."],
      ["beispiel", "λ = 40 cm. Der Punkt P ist 1,20 m von Q₁ und 1,80 m von Q₂ entfernt.", ["Δs = 1,80 m − 1,20 m = 0,60 m = 1,5 · λ", "Das ist (2k − 1) · {λ|2} mit k = 2: Auslöschung."]],
      ["achtung", "Es kommt nur auf den Unterschied der Wege an, und der zählt in Wellenlängen."]
    ]},
    { titel: "Reflexion am Ende des Wellenträgers", inhalt: [
      ["merke", "<b>Festes Ende:</b> Die Welle wird mit Phasensprung um π reflektiert, ein Berg kommt als Tal zurück.<br><b>Loses Ende:</b> Reflexion ohne Phasensprung, ein Berg kommt als Berg zurück."],
      ["skizze", "reflexion", "Oben ein festes Ende, unten ein loses Ende: Was hinläuft, und was zurückkommt."]
    ]},
    { titel: "Stehende Welle", inhalt: [
      ["merke", "Laufen zwei Wellen gleicher Frequenz und Amplitude gegeneinander, entsteht eine <b>stehende Welle</b>. <b>Knoten</b> bleiben immer in Ruhe, in den <b>Bäuchen</b> schwingt der Wellenträger mit doppelter Amplitude. Eine stehende Welle transportiert keine Energie."],
      ["skizze", "stehend", "Knoten (K) und Bäuche (B): Benachbarte Knoten liegen λ/2 auseinander, vom Knoten zum Bauch sind es λ/4."],
      ["merke", "Am <b>festen Ende</b> liegt ein Knoten, am <b>losen Ende</b> ein Bauch."],
      ["achtung", "Der Abstand zweier benachbarter Knoten ist λ/2, nicht λ."]
    ]},
    { titel: "Eigenschwingungen", inhalt: [
      ["formel", "λ<sub>k</sub> = {2ℓ|k + 1}", "für zwei feste oder zwei lose Enden. Grundschwingung k = 0, Oberschwingungen k = 1, 2, 3, …", { fs: 23 }],
      ["formel", "λ<sub>k</sub> = {2ℓ|k + {1|2}}", "für ein festes und ein loses Ende. Grundschwingung k = 0, Oberschwingungen k = 1, 2, 3, …", { fs: 23 }],
      ["skizze", "eigen", "Links zwei feste Enden, rechts ein festes und ein loses Ende, jeweils für k = 0, 1, 2."],
      ["merke", "Mit c = λ · f folgen die <b>Eigenfrequenzen</b>. Bei zwei gleichen Enden ist f<sub>k</sub> = (k + 1) · f<sub>0</sub>: alle ganzzahligen Vielfachen der Grundfrequenz."],
      ["beispiel", "Eine Gitarrensaite (ℓ = 65 cm, c = 143 m/s) ist an beiden Enden fest. Wie groß sind f<sub>0</sub> und die Frequenz der 2. Oberschwingung?", ["λ<sub>0</sub> = 2ℓ = 1,30 m, f<sub>0</sub> = {c|λ<sub>0</sub>} = {143 m/s|1,30 m} = 110 Hz", "k = 2: λ<sub>2</sub> = {2ℓ|3} ≈ 0,433 m, f<sub>2</sub> = 3 · f<sub>0</sub> = 330 Hz"]],
      ["achtung", "Die Grundschwingung hat k = 0. Die 2. Oberschwingung (k = 2) hat drei Bäuche."]
    ]},
    { titel: "Wellenfunktion der stehenden Welle", tief: true, inhalt: [
      ["nebenformel", "y(x,t) = 2y<sub>max</sub> · cos(2π · {x|λ}) · sin(2π · {t|T})", "y<sub>max</sub> ist die Amplitude der beiden gegeneinander laufenden Wellen. Knoten liegen dort, wo der Kosinus null ist.", { fs: 23 }]
    ]}
  ],
  karten: [
    { id: "k3-super", v: "Was passiert, wenn sich zwei Wellen treffen?", r: "Die Auslenkungen addieren sich: y = y₁ + y₂. Danach laufen beide unverändert weiter.", s: "superpos" },
    { id: "k3-gang-max", v: "Bei welchem Gangunterschied verstärken sich zwei gleichphasige Wellen?", r: "Δs = k · λ mit k = 0, 1, 2, …", s: "gang" },
    { id: "k3-gang-min", v: "Bei welchem Gangunterschied löschen sich zwei gleichphasige Wellen aus?", r: "Δs = (2k − 1) · {λ|2} mit k = 1, 2, 3, …, also λ/2, 3λ/2, …" },
    { id: "k3-reflex", v: "Wie wird eine Welle am festen und am losen Ende reflektiert?", r: "Festes Ende: Phasensprung um π, Berg wird Tal. Loses Ende: kein Phasensprung, Berg bleibt Berg.", s: "reflexion" },
    { id: "k3-steh", v: "Knoten und Bäuche: Wie weit liegen sie auseinander? Was liegt am festen, was am losen Ende?", r: "Knoten zu Knoten λ/2, Knoten zu Bauch λ/4. Festes Ende: Knoten. Loses Ende: Bauch.", s: "stehend" },
    { id: "k3-eigen", v: "Welche Wellenlängen passen auf einen Wellenträger der Länge ℓ mit zwei festen Enden?", r: "λ<sub>k</sub> = {2ℓ|k + 1} mit k = 0 (Grundschwingung), 1, 2, …  (Formelsammlung S. 23)", s: "eigen" }
  ]},

  /* ================================ Kapitel 4 ================================ */
  { kap: "k4",
  /* Ich-kann-Liste: kurze Sätze nach „Ich kann …“; {t:"…", tief:true} = Vertiefung (grau) */
  ichkann: [
    "Eigenfrequenzen von Saite, offenem und gedacktem Rohr berechnen.",
    "vorhersagen, wie Länge, Spannung oder Temperatur den Ton ändern.",
    "mit dem Kundt'schen Rohr λ und c bestimmen.",
    "Tonhöhe und Klangfarbe unterscheiden.",
    { t: "die Schwebungsfrequenz f<sub>S</sub> = |f<sub>1</sub> − f<sub>2</sub>| bestimmen.", tief: true }
  ],
  abschnitte: [
    { titel: "Eigenschwingungen einer Saite", inhalt: [
      ["merke", "Eine Saite ist an beiden Enden fest, dort liegen immer Knoten. Es passen nur die Wellenlängen λ<sub>k</sub> = {2ℓ|k + 1} (Formelsammlung S. 23)."],
      ["formel", "f<sub>k</sub> = (k + 1) · {c|2ℓ}", "für Saiten und andere Wellenträger mit zwei festen (oder zwei losen) Enden; folgt aus λ<sub>k</sub> und c = λ · f. Grundfrequenz f<sub>0</sub> = {c|2ℓ}.", { fs: "23 und 22" }],
      ["skizze", "saite", "Grundschwingung (k = 0) und die ersten beiden Oberschwingungen einer Saite."],
      ["beispiel", "Die tiefe E-Saite einer Gitarre ist 65 cm lang und hat die Grundfrequenz 82,4 Hz. Wie schnell laufen Wellen auf ihr?", ["λ<sub>0</sub> = 2ℓ = 1,30 m", "c = λ<sub>0</sub> · f<sub>0</sub> = 1,30 m · 82,4 Hz ≈ 107 m/s"]],
      ["achtung", "Die Saitenlänge ist nicht λ. Bei der Grundschwingung gilt ℓ = λ<sub>0</sub>/2."]
    ]},
    { titel: "Offenes und gedacktes Rohr", inhalt: [
      ["merke", "Im Rohr schwingt die Luft als Längswelle. Am <b>offenen Ende</b> liegt ein Bewegungsbauch, am <b>geschlossenen Ende</b> ein Bewegungsknoten. Offenes Rohr = zwei lose Enden, gedacktes Rohr = ein festes und ein loses Ende."],
      ["formel", "offen: f<sub>k</sub> = (k + 1) · {c|2ℓ}     gedackt: f<sub>k</sub> = (2k + 1) · {c|4ℓ}", "Grundschwingung k = 0; folgt aus λ<sub>k</sub> und c = λ · f.", { fs: "23 und 22" }],
      ["skizze", "rohr", "Bewegungsamplitude der Luft: offenes Rohr mit Bäuchen an beiden Enden, gedacktes Rohr mit Knoten am geschlossenen Ende."],
      ["beispiel", "Ein gedacktes Panflötenrohr ist 10 cm lang (c = 343 m/s). Wie hoch ist sein Grundton?", ["λ<sub>0</sub> = 4ℓ = 0,40 m", "f<sub>0</sub> = {c|λ<sub>0</sub>} = {343 m/s|0,40 m} ≈ 858 Hz"]],
      ["achtung", "Beim gedackten Rohr fehlen die geraden Vielfachen der Grundfrequenz. Sein Grundton liegt bei gleicher Länge eine Oktave tiefer als beim offenen Rohr."]
    ]},
    { titel: "Kundt'sches Rohr", inhalt: [
      ["merke", "Ein Lautsprecher erzeugt im Rohr eine stehende Schallwelle. Leichtes Pulver sammelt sich in den <b>Bewegungsknoten</b>. Benachbarte Häufchen liegen <b>λ/2</b> auseinander."],
      ["skizze", "kundt", "Pulverhäufchen in den Bewegungsknoten: Ihr Abstand ist λ/2."],
      ["formel", "c = λ · f", "Aus dem Häufchenabstand folgt λ, mit der bekannten Frequenz f dann c.", { fs: 22 }],
      ["beispiel", "Bei f = 1,70 kHz liegen benachbarte Häufchen 10,0 cm auseinander.", ["λ = 2 · 10,0 cm = 0,200 m", "c = λ · f = 0,200 m · 1700 Hz = 340 m/s"]],
      ["achtung", "Miss über mehrere Häufchen: Zwischen n + 1 Häufchen liegen n Abstände von je λ/2."]
    ]},
    { titel: "Klang und Instrumente", inhalt: [
      ["merke", "Die <b>Tonhöhe</b> bestimmt die Grundfrequenz f<sub>0</sub>. Die <b>Klangfarbe</b> bestimmt die Mischung der Oberschwingungen."],
      ["skizze", "spektrum", "Spektrum einer gezupften Saite: Anteile der Schwingungen mit f<sub>0</sub>, 2f<sub>0</sub>, 3f<sub>0</sub>, …"],
      ["text", "Die Stellschrauben stecken in f<sub>0</sub> = {c|2ℓ}: Kürzere Saite (Bund) oder straffere Saite (größeres c) ergibt einen höheren Ton, eine schwerere Saite (kleineres c) einen tieferen."],
      ["achtung", "Beim <b>Flageolett</b> berührst du die Saite bei ℓ/2: Dort entsteht ein Knoten, es bleiben nur 2f<sub>0</sub>, 4f<sub>0</sub>, … und die Oktave klingt."]
    ]},
    { titel: "Schwebung", tief: true, inhalt: [
      ["text", "Zwei Töne mit fast gleicher Frequenz überlagern sich. Du hörst die mittlere Frequenz, deren Lautstärke an- und abschwillt."],
      ["skizze", "schwebung", "Überlagerung zweier fast gleicher Töne: Die Hüllkurve schwillt mit der Schwebungsfrequenz an und ab."],
      ["nebenformel", "f<sub>S</sub> = |f<sub>1</sub> − f<sub>2</sub>|     T<sub>S</sub> = {1|f<sub>S</sub>}", "für zwei Töne mit den Frequenzen f<sub>1</sub> und f<sub>2</sub>."],
      ["beispiel", "Zwei Stimmgabeln mit 440 Hz und 443 Hz klingen zusammen.", ["f<sub>S</sub> = 443 Hz − 440 Hz = 3 Hz, also drei Lautstärkemaxima pro Sekunde."]]
    ]}
  ],
  karten: [
    { id: "k4-saite", v: "Welche Frequenzen kann eine Saite der Länge ℓ haben?", r: "f<sub>k</sub> = (k + 1) · {c|2ℓ} mit k = 0 (Grundschwingung), 1, 2, …", s: "saite" },
    { id: "k4-rohr", v: "Welche Eigenfrequenzen hat ein gedacktes Rohr?", r: "f<sub>k</sub> = (2k + 1) · {c|4ℓ}: nur die ungeraden Vielfachen von f<sub>0</sub> = {c|4ℓ}.", s: "rohr" },
    { id: "k4-offen-gedackt", v: "Ein offenes Rohr wird an einem Ende verschlossen. Was passiert mit dem Grundton?", r: "Er sinkt um eine Oktave: λ<sub>0</sub> wird von 2ℓ zu 4ℓ, f<sub>0</sub> halbiert sich." },
    { id: "k4-kundt", v: "Was misst du am Kundt'schen Rohr, und wie kommst du zu c?", r: "Den Abstand benachbarter Häufchen: λ/2. Dann c = λ · f (Formelsammlung S. 22).", s: "kundt" },
    { id: "k4-klang", v: "Was bestimmt die Tonhöhe, was die Klangfarbe?", r: "Tonhöhe: Grundfrequenz f<sub>0</sub>. Klangfarbe: Mischung der Oberschwingungen.", s: "spektrum" },
    { id: "k4-schwebung", v: "Zwei Töne mit 440 Hz und 444 Hz klingen zusammen. Was hörst du?", r: "Einen Ton von 442 Hz, dessen Lautstärke 4-mal pro Sekunde an- und abschwillt: f<sub>S</sub> = |f<sub>1</sub> − f<sub>2</sub>| = 4 Hz." }
  ]},

  /* ================================ Kapitel 5 ================================ */
  { kap: "k5",
  /* Ich-kann-Liste: kurze Sätze nach „Ich kann …“; {t:"…", tief:true} = Vertiefung (grau) */
  ichkann: [
    "mit dem Huygens'schen Prinzip neue Wellenfronten konstruieren.",
    "Reflexion und Brechung mit Lot, α = α′ und dem Brechungsgesetz beschreiben.",
    "vorhersagen, wann eine Welle an einem Spalt stark gebeugt wird.",
    "im Feld zweier Erreger die Zahl der Knotenlinien vorhersagen und λ messen."
  ],
  abschnitte: [
    { titel: "Wellenfronten und Wellenstrahlen", inhalt: [
      ["merke", "Linien, auf denen alle Teilchen im gleichen Schwingungszustand sind (zum Beispiel alle Wellenberge), heißen <b>Wellenfronten</b>. <b>Wellenstrahlen</b> zeigen die Ausbreitungsrichtung. Sie stehen senkrecht auf den Wellenfronten."],
      ["skizze", "wellenfront", "Kreiswelle eines punktförmigen Erregers und gerade Welle: Fronten (blau) im Abstand λ, Strahlen (orange) senkrecht dazu."],
      ["text", "In der Wellenwanne erzeugt ein punktförmiger Erreger Kreiswellen, ein gerader Erreger (zum Beispiel ein Lineal) gerade Wellen."]
    ]},
    { titel: "Huygens'sches Prinzip", inhalt: [
      ["merke", "Jeder Punkt einer Wellenfront ist Ausgangspunkt einer Kreiswelle, der <b>Elementarwelle</b>. Sie hat dieselbe Frequenz und dieselbe Ausbreitungsgeschwindigkeit c wie die Welle. Die <b>Einhüllende</b> aller Elementarwellen ist die neue Wellenfront."],
      ["skizze", "huygens", "Links: Nach der Zeit Δt haben alle Elementarwellen den Radius c · Δt, ihre Einhüllende ist wieder eine Gerade. Rechts: Hinter einem Spalt entstehen an den Rändern Kreisbögen."],
      ["achtung", "Die einzelnen Elementarwellen sieht man nicht, sichtbar ist nur ihre Überlagerung. Rückwärts laufende Elementarwellen lässt man in der Konstruktion weg."]
    ]},
    { titel: "Reflexion", inhalt: [
      ["merke", "Trifft eine Welle auf eine Wand, wird jeder getroffene Punkt der Wand Zentrum einer Elementarwelle. Ihre Einhüllende ist die reflektierte Welle."],
      ["formel", "α = α′", "Reflexionsgesetz: Einfallswinkel α = Reflexionswinkel α′, beide zum Lot gemessen.", { fs: 34 }],
      ["skizze", "reflexwand", "Reflexion an einer Wand: einfallender und reflektierter Strahl mit Lot."],
      ["achtung", "Winkel werden zum Lot gemessen, nicht zur Wand. Bildet der Strahl mit der Wand 30°, ist α = 60°."]
    ]},
    { titel: "Brechung", inhalt: [
      ["merke", "Läuft eine Welle schräg in ein Medium mit anderer Ausbreitungsgeschwindigkeit, ändert sie ihre Richtung: <b>Brechung</b>. Ins langsamere Medium wird sie zum Lot hin gebrochen, ins schnellere vom Lot weg."],
      ["formel", "{sin α|sin β} = {c<sub>1</sub>|c<sub>2</sub>}", "Brechungsgesetz; α: Einfallswinkel, β: Brechungswinkel, beide zum Lot gemessen.", { fs: 34 }],
      ["skizze", "brechung", "Brechung beim Übergang ins flache Wasser: Die Elementarwellen sind dort kleiner, die Front knickt ab, λ wird kleiner."],
      ["beispiel", "Eine Wasserwelle läuft unter α = 40° aus tiefem Wasser (c<sub>1</sub> = 30 cm/s) in flaches Wasser (c<sub>2</sub> = 18 cm/s).", ["sin β = {c<sub>2</sub>|c<sub>1</sub>} · sin α = {18|30} · sin 40° ≈ 0,39", "β ≈ 23°: Die Welle wird zum Lot hin gebrochen."]],
      ["achtung", "Die Frequenz f bleibt an der Grenze gleich. Mit c ändert sich deshalb λ: λ<sub>2</sub> = λ<sub>1</sub> · {c<sub>2</sub>|c<sub>1</sub>}."]
    ]},
    { titel: "Beugung", inhalt: [
      ["merke", "Hinter einem Spalt oder an einer Kante läuft eine Welle auch in den geometrischen Schattenraum: <b>Beugung</b>. Sie ist stark, wenn die Spaltbreite d etwa so groß wie λ oder kleiner ist."],
      ["skizze", "beugung", "Links: enger Spalt (d < λ), dahinter läuft fast eine Kreiswelle. Rechts: breiter Spalt (d ≫ λ), die Welle läuft fast geradeaus, gebeugt wird nur am Rand."],
      ["beispiel", "Eine Hafeneinfahrt ist 20 m breit, die Wellen haben λ = 40 m.", ["{d|λ} = {20 m|40 m} = 0,5", "Die Öffnung ist kleiner als λ: Im Hafen breiten sich die Wellen fast als Kreiswellen aus."]],
      ["achtung", "Es kommt auf d im Vergleich zu λ an. Schall (λ von Zentimetern bis Metern) wird an einer Tür stark gebeugt, Licht praktisch nicht."]
    ]},
    { titel: "Interferenz zweier Kreiswellen", inhalt: [
      ["merke", "Zwei Erreger im Gleichtakt im Abstand g erzeugen Kreiswellen, die sich überlagern. Wo Berg auf Tal trifft, bleibt das Wasser in Ruhe. Diese Orte bilden ein Muster aus <b>Knotenlinien</b> (Hyperbeln). Weit weg verlaufen sie fast gerade vom Mittelpunkt aus, dort gilt Δs ≈ g · sin α."],
      ["formel", "Δs = (2k − 1) · {λ|2}", "Auslöschung (Knotenlinie), k = 1, 2, 3, … mit dem Gangunterschied Δs = |s<sub>1</sub> − s<sub>2</sub>|.", { fs: "35 (Doppelspalt)" }],
      ["nebenformel", "Δs = k · λ", "Verstärkung, k = 0, 1, 2, …"],
      ["formel", "g · sin α<sub>k</sub> = (2k − 1) · {λ|2}", "Richtung der k. Knotenlinie in großer Entfernung; α<sub>k</sub> wird zur Mittelsenkrechten gemessen.", { fs: "35 (Doppelspalt)" }],
      ["text", "Weil Δs nie größer als g werden kann, gibt es nur so viele Knotenlinien, wie Werte (2k − 1) · {λ|2} kleiner als g sind, jede oberhalb und unterhalb der Mittelsenkrechten."],
      ["skizze", "kreisinterferenz", "Zwei Erreger im Gleichtakt: Wellenberge als Kreise, Knotenlinien gestrichelt."],
      ["beispiel", "Zwei Erreger im Gleichtakt sind g = 5,0 cm voneinander entfernt. Die 2. Knotenlinie liegt unter α<sub>2</sub> = 37°.", ["λ = {2 · g · sin α<sub>2</sub>|3} = {2 · 5,0 cm · sin 37°|3} ≈ 2,0 cm", "Knotenlinien: {λ|2} = 1,0 cm, {3λ|2} = 3,0 cm sind kleiner als g, {5λ|2} = 5,0 cm nicht mehr: 4 Knotenlinien."]],
      ["achtung", "Auf der Mittelsenkrechten zwischen den Erregern ist Δs = 0. Dort ist Verstärkung, keine Knotenlinie."]
    ]}
  ],
  karten: [
    { id: "k5-huygens", v: "Was sagt das Huygens'sche Prinzip?", r: "Jeder Punkt einer Wellenfront ist Zentrum einer Elementarwelle. Die Einhüllende aller Elementarwellen ist die neue Wellenfront.", s: "huygens" },
    { id: "k5-reflexion", v: "Wie lautet das Reflexionsgesetz, und wie misst man die Winkel?", r: "α = α′, beide Winkel zum Lot gemessen (Formelsammlung S. 34).", s: "reflexwand" },
    { id: "k5-brechung", v: "Eine Welle läuft schräg in ein langsameres Medium. Wie wird sie gebrochen, und was bleibt gleich?", r: "Zum Lot hin: {sin α|sin β} = {c<sub>1</sub>|c<sub>2</sub>} (Formelsammlung S. 34). f bleibt gleich, λ wird kleiner.", s: "brechung" },
    { id: "k5-beugung", v: "Wann wird eine Welle an einem Spalt stark gebeugt?", r: "Wenn die Spaltbreite d etwa so groß wie λ oder kleiner ist. Dann läuft dahinter fast eine Kreiswelle.", s: "beugung" },
    { id: "k5-knoten", v: "Zwei Erreger schwingen im Gleichtakt. Wo bleibt das Wasser in Ruhe?", r: "Auf Knotenlinien mit Δs = (2k − 1) · {λ|2}, k = 1, 2, 3, …", s: "kreisinterferenz" },
    { id: "k5-winkel", v: "Wie bestimmst du λ aus dem Muster zweier Erreger im Abstand g?", r: "Winkel α<sub>k</sub> der k. Knotenlinie zur Mittelsenkrechten messen, dann g · sin α<sub>k</sub> = (2k − 1) · {λ|2} (Formelsammlung S. 35)." }
  ]},

  /* ================================ Kapitel 6 ================================ */
  { kap: "k6",
  ichkann: [
    "den Schwingkreis erklären und mit T = 2π · √(L · C) rechnen.",
    "erklären, wie aus dem Schwingkreis der Hertz'sche Dipol wird.",
    "Strom und Ladung im Dipol beschreiben und ℓ = λ/2 anwenden.",
    "die EM-Welle beschreiben: E ⟂ B ⟂ Ausbreitung, kein Medium nötig.",
    "Strahlung im elektromagnetischen Spektrum mit f und λ einordnen."
  ],
  abschnitte: [
    { titel: "Der elektromagnetische Schwingkreis", inhalt: [
      ["merke", "Ein Kondensator (Kapazität C) und eine Spule (Induktivität L) bilden einen <b>Schwingkreis</b>. Der geladene Kondensator entlädt sich über die Spule. Die Energie pendelt zwischen dem <b>elektrischen Feld</b> im Kondensator und dem <b>magnetischen Feld</b> in der Spule hin und her."],
      ["skizze", "schwingkreis", "Links der Schwingkreis. Rechts vier Momente einer Periode: Die Energie steckt abwechselnd im elektrischen Feld (E) und im magnetischen Feld (B)."],
      ["formel", "T = 2π · √(L · C)", "für die ungedämpfte Schwingung eines Schwingkreises (Thomson'sche Schwingungsgleichung).", { fs: 32 }],
      ["nebenformel", "f = {1|2π · √(L · C)}", "für dieselbe Schwingung, wegen f = {1|T}."],
      ["groessen", [["L", "Induktivität der Spule", "H (Henry)"], ["C", "Kapazität des Kondensators", "F (Farad)"], ["T", "Periodendauer", "s"], ["f", "Frequenz", "Hz"]]],
      ["text", "Wie beim Federpendel: Die Ladung Q auf dem Kondensator entspricht der Auslenkung s, die Stromstärke I der Geschwindigkeit. Die Energie im elektrischen Feld entspricht der Spannenergie der Feder, die Energie im magnetischen Feld der Bewegungsenergie."],
      ["beispiel", "Ein UKW-Radio hat eine Spule mit L = 0,10 µH. Welche Kapazität braucht der Drehkondensator, damit der Schwingkreis auf f = 100 MHz abgestimmt ist?", ["f = {1|2π · √(L · C)} nach C umstellen: C = {1|4π² · f² · L}", "C = {1|4π² · (100 · 10<sup>6</sup> Hz)² · 0,10 · 10<sup>−6</sup> H} ≈ 2,5 · 10<sup>−11</sup> F = 25 pF"]],
      ["achtung", "Wegen der Wurzel: Wird C vervierfacht, verdoppelt sich T, und f halbiert sich. Wird C verdoppelt, wächst T nur um den Faktor √2 ≈ 1,4."]
    ]},
    { titel: "Vom Schwingkreis zum Dipol", inhalt: [
      ["merke", "Ein geschlossener Schwingkreis strahlt fast keine Energie ab: Das elektrische Feld bleibt zwischen den Platten, das magnetische in der Spule, und das Bauteil ist winzig im Vergleich zu λ. Für eine hohe Frequenz müssen L und C klein werden. Am Ende bleibt nur ein gerader Stab, dessen Felder weit in den Raum greifen: der <b>Hertz'sche Dipol</b>."],
      ["skizze", "aufbiegen", "Die Bauteile schrumpfen, der Kondensator wird aufgebogen. Beim Dipol reichen die elektrischen Feldlinien weit in den Raum."],
      ["groessen", [["1,0 H · 10 µF", "Spule mit Eisenkern und Elko; Netzfrequenz; λ = 6000 km", "≈ 50 Hz"], ["1,0 mH · 10 nF", "flache Spule im Induktionskochfeld; λ = 6 km", "≈ 50 kHz"], ["1,0 µH · 1,0 nF", "Spule aus wenigen Windungen, etwa am Rand einer NFC-Karte; λ = 60 m", "≈ 5 MHz"], ["10 nH · 10 pF", "nur noch Draht (1 cm Draht hat etwa 10 nH); λ = 60 cm", "≈ 500 MHz"]]],
      ["text", "Von oben nach unten steigt f um den Faktor 10<sup>7</sup>. Weil f ~ {1|√(L · C)} ist, muss L · C dafür um den Faktor (10<sup>7</sup>)² = 10<sup>14</sup> kleiner werden."],
      ["text", "Die Zeilen zeigen Größenordnungen. Eine NFC-Karte arbeitet zum Beispiel mit 13,56 MHz, also in derselben Größenordnung wie die dritte Zeile."]
    ]},
    { titel: "Der Hertz'sche Dipol", inhalt: [
      ["merke", "Im Dipol pendeln die Elektronen zwischen den Enden hin und her. An den Enden kann kein Strom weiterfließen: Dort hat der Strom einen <b>Knoten</b>, dort sammelt sich abwechselnd positive und negative Ladung. In der Mitte hat der Strom einen <b>Bauch</b>. Das ist eine stehende Welle auf dem Stab. Bei der Grundschwingung ist der Stab eine halbe Wellenlänge lang."],
      ["skizze", "dipol", "Amplitude des Stroms (blau) und der Ladung (orange) längs des Dipols bei der Grundschwingung."],
      ["formel", "f = {c|2ℓ}", "für die Grundschwingung eines Dipols der Länge ℓ; gleichbedeutend mit ℓ = {λ|2}.", { fs: 33 }],
      ["text", "Das ist dieselbe Bedingung wie bei der Grundschwingung einer Saite mit zwei festen Enden (Kapitel 4). Ein Sender regt den Dipol zur Resonanz an, wenn er mit dessen Eigenfrequenz schwingt. Eine Empfangsantenne funktioniert umgekehrt: Die ankommende Welle regt die Elektronen im Stab zum Schwingen an."],
      ["beispiel", "Eine Funk-Türklingel sendet mit f = 433 MHz. Wie lang muss ihr Dipol sein?", ["λ = {c|f} = {3,00 · 10<sup>8</sup> m/s|433 · 10<sup>6</sup> Hz} ≈ 0,69 m", "ℓ = {λ|2} ≈ 0,35 m = 35 cm"]],
      ["achtung", "Der Dipol ist eine <b>halbe</b> Wellenlänge lang, nicht eine ganze."]
    ]},
    { titel: "Das Feld löst sich ab", inhalt: [
      ["merke", "Zwischen den geladenen Enden des Dipols entsteht ein elektrisches Feld, um den Strom ein magnetisches Feld. Ein Feld breitet sich nur mit der Geschwindigkeit c aus. Wenn die Ladungen umpolen, kann das weiter entfernte Feld nicht mehr zurück: Die Feldlinien schnüren sich ab, schließen sich zu Ringen und laufen als <b>elektromagnetische Welle</b> fort."],
      ["skizze", "abloesung", "Elektrische Feldlinien eines senkrechten Dipols in drei Momenten einer halben Periode."],
      ["text", "Ein Dipol strahlt am stärksten senkrecht zu seinem Stab ab. In Richtung seiner Achse strahlt er nicht."],
      ["achtung", "Die Elektronen verlassen den Stab nicht. Sie pendeln nur im Stab hin und her. Was sich ablöst und fortläuft, ist das Feld, und mit ihm die Energie."]
    ]},
    { titel: "Nahfeld und Fernfeld", inhalt: [
      ["merke", "<b>Nahfeld</b> (Abstand viel kleiner als λ): Das elektrische Feld kommt von der Ladung an den Enden, das magnetische vom Strom im Stab. Ladung und Strom sind wie im Schwingkreis um T/4 verschoben, also auch E und B. Die Energie pendelt zwischen Dipol und Umgebung hin und her.<br><b>Fernfeld</b> (ab etwa λ/2): E und B schwingen im Gleichtakt. Die Welle trägt Energie fort."],
      ["skizze", "nahfern", "E und B an einem festen Ort: links nahe am Dipol, rechts weit weg."],
      ["text", "Warum verschwindet die Verschiebung? Die Feldanteile, die direkt an Ladung und Strom hängen, werden nach außen sehr schnell schwächer. Übrig bleibt der Anteil, in dem sich die Felder gegenseitig erzeugen. Seine beiden Felder haben dieselbe Ursache und kommen deshalb im Gleichtakt an. Bei λ/20 Abstand beträgt die Verschiebung noch fast T/4 (88°), bei λ/2 nur noch 2°."]
    ]},
    { titel: "Die elektromagnetische Welle", inhalt: [
      ["merke", "In einer elektromagnetischen Welle schwingen ein elektrisches und ein magnetisches Feld. Im Fernfeld gilt: E ⟂ B, beide stehen senkrecht zur Ausbreitungsrichtung, sie schwingen im Gleichtakt. Die Welle ist eine <b>Querwelle</b> und braucht <b>kein Medium</b>: Sie läuft auch durch das Vakuum."],
      ["skizze", "emwelle", "Momentbild einer elektromagnetischen Welle: E (blau) und B (orange) stehen senkrecht aufeinander und senkrecht zur Ausbreitungsrichtung."],
      ["text", "Wie schnell läuft die Welle? Ein sich änderndes elektrisches Feld erzeugt ein magnetisches Feld, ein sich änderndes magnetisches Feld ein elektrisches. So erzeugen sich die beiden Felder gegenseitig immer weiter. Wie stark das geschieht, legen zwei Naturkonstanten fest, die du aus der Elektrizitätslehre kennst: die <b>elektrische Feldkonstante</b> ε<sub>0</sub> (sie steckt zum Beispiel in der Kapazität eines Plattenkondensators, C = ε<sub>0</sub> · {A|d}) und die <b>magnetische Feldkonstante</b> μ<sub>0</sub> (sie steckt in der Flussdichte einer langen Spule, B = μ<sub>0</sub> · {N · I|ℓ}). Aus ihnen allein folgt die Geschwindigkeit der Welle:"],
      ["formel", "c = {1|√(ε<sub>0</sub> · μ<sub>0</sub>)}", "für elektromagnetische Wellen im Vakuum. c hängt weder von der Frequenz noch von der Amplitude ab, nur von den beiden Feldkonstanten.", { fs: 33 }],
      ["groessen", [["c", "Ausbreitungsgeschwindigkeit im Vakuum", "m/s"], ["ε<sub>0</sub>", "elektrische Feldkonstante, 8,854 · 10<sup>−12</sup>", "A s / (V m)"], ["μ<sub>0</sub>", "magnetische Feldkonstante, 1,257 · 10<sup>−6</sup>", "V s / (A m)"]]],
      ["merke", "James Clerk Maxwell sagte 1864 aus der Theorie der Felder elektromagnetische Wellen voraus und berechnete ihre Geschwindigkeit aus ε<sub>0</sub> und μ<sub>0</sub>. Heraus kam genau die gemessene Lichtgeschwindigkeit. Daraus schloss er: <b>Licht ist eine elektromagnetische Welle.</b> Heinrich Hertz wies die Wellen 1886 mit seinem Dipol nach."],
      ["beispiel", "Berechne c aus den Feldkonstanten ε<sub>0</sub> = 8,854 · 10<sup>−12</sup> {A s|V m} und μ<sub>0</sub> = 1,257 · 10<sup>−6</sup> {V s|A m}.", ["c = {1|√(8,854 · 10<sup>−12</sup> · 1,257 · 10<sup>−6</sup>)} {m|s} ≈ 3,00 · 10<sup>8</sup> {m|s}"]],
      ["merke", "Die Vakuumlichtgeschwindigkeit c ≈ 3,00 · 10<sup>8</sup> m/s ist eine <b>Grenzgeschwindigkeit</b>: Kein Körper und kein Signal ist schneller."],
      ["formel", "c = λ · f", "für elektromagnetische Wellen genauso wie für mechanische. Im Vakuum ist c für alle Frequenzen gleich.", { fs: 22 }],
      ["text", "Das elektrische Feld schwingt parallel zum Sendedipol: Die Welle ist <b>linear polarisiert</b>. Eine Empfangsantenne empfängt am besten, wenn sie parallel zum elektrischen Feld steht, steht sie senkrecht dazu, empfängt sie nichts."]
    ]},
    { titel: "Das elektromagnetische Spektrum", inhalt: [
      ["merke", "Radiowellen, Mikrowellen, Infrarot, sichtbares Licht, Ultraviolett, Röntgen- und Gammastrahlung sind <b>elektromagnetische Wellen</b>. Sie unterscheiden sich nur in Frequenz und Wellenlänge. Je größer f, desto kleiner λ."],
      ["skizze", "emspektrum", "Das elektromagnetische Spektrum, logarithmisch: Jeder Teilstrich ist ein Faktor 10. Sichtbares Licht ist nur ein schmaler Bereich."],
      ["groessen", [["Netz", "Stromnetz; λ = 6000 km", "50 Hz"], ["Funkuhr", "Langwellensender bei Frankfurt; λ ≈ 3,9 km", "77,5 kHz"], ["UKW", "Radio; λ = 3,0 m", "100 MHz"], ["WLAN", "auch Mikrowellenherd (2,45 GHz); λ ≈ 12 cm", "2,4 GHz"], ["Licht", "von rot (780 nm) bis violett (380 nm)", "4 bis 8 · 10<sup>14</sup> Hz"], ["Röntgen", "λ ≈ 0,1 nm", "≈ 3 · 10<sup>18</sup> Hz"]]],
      ["beispiel", "Ein roter Laserpointer leuchtet mit λ = 650 nm. Welche Frequenz hat das Licht?", ["f = {c|λ} = {3,00 · 10<sup>8</sup> m/s|650 · 10<sup>−9</sup> m} ≈ 4,6 · 10<sup>14</sup> Hz"]],
      ["achtung", "Eine höhere Frequenz bedeutet nicht, dass die Welle schneller ist. Im Vakuum laufen alle elektromagnetischen Wellen mit c."]
    ]}
  ],
  karten: [
    { id: "k6-schwingkreis", v: "Was passiert mit der Energie in einem elektromagnetischen Schwingkreis?", r: "Sie pendelt zwischen dem elektrischen Feld im Kondensator und dem magnetischen Feld in der Spule.", s: "schwingkreis" },
    { id: "k6-thomson", v: "Wie hängt die Periodendauer eines Schwingkreises von L und C ab?", r: "T = 2π · √(L · C) (Formelsammlung S. 32). Vierfaches C ergibt doppeltes T." },
    { id: "k6-aufbiegen", v: "Wie wird aus einem Schwingkreis ein Hertz'scher Dipol?", r: "Für hohe f werden L und C kleiner: weniger Windungen, kleinere Platten, der Kondensator wird aufgebogen. Am Ende bleibt ein gerader Stab.", s: "aufbiegen" },
    { id: "k6-dipol", v: "Wo hat der Strom im Dipol Knoten und Bauch, und wie lang ist der Dipol?", r: "Knoten an den Enden, Bauch in der Mitte. Grundschwingung: ℓ = {λ|2}, also f = {c|2ℓ} (Formelsammlung S. 33).", s: "dipol" },
    { id: "k6-abloesung", v: "Was löst sich vom Dipol ab und läuft fort?", r: "Das elektromagnetische Feld (mit seiner Energie). Die Elektronen bleiben im Stab.", s: "abloesung" },
    { id: "k6-welle", v: "Wie stehen E, B und die Ausbreitungsrichtung in einer elektromagnetischen Welle?", r: "Alle drei senkrecht zueinander. E und B schwingen im Gleichtakt. Querwelle, kein Medium nötig.", s: "emwelle" },
    { id: "k6-c", v: "Wie groß ist c im Vakuum, und was ist daran besonders?", r: "c = {1|√(ε<sub>0</sub> · μ<sub>0</sub>)} ≈ 3,00 · 10<sup>8</sup> m/s (Formelsammlung S. 33). Gleich für alle Frequenzen, und nichts ist schneller." },
    { id: "k6-spektrum", v: "Was unterscheidet Radiowellen, Licht und Röntgenstrahlung?", r: "Nur Frequenz und Wellenlänge. Alle sind elektromagnetische Wellen mit c = λ · f.", s: "emspektrum" }
  ]},

  /* ================================ Kapitel 7 ================================ */
  { kap: "k7",
  ichkann: [
    "erklären, warum Interferenz zeigt, dass Licht eine Welle ist.",
    "λ am Doppelspalt mit tan αₖ = aₖ/e und g · sin αₖ = k · λ bestimmen.",
    "Doppelspalt und Gitter vergleichen und die höchste Ordnung berechnen.",
    "das Spektrum am Gitter und Polarisation mit I = I₀ · cos² φ erklären."
  ],
  abschnitte: [
    { titel: "Licht ist eine Welle", inhalt: [
      ["merke", "Fällt Laserlicht auf zwei schmale Spalte, erscheint auf einem Schirm ein Muster aus hellen und dunklen Streifen. Dunkel wird es dort, wo Licht aus beiden Spalten ankommt und sich auslöscht. Auslöschen können sich nur Wellen: Licht ist eine <b>Welle</b>, genauer eine elektromagnetische Welle (Kapitel 6)."],
      ["text", "Wie bei zwei Erregern in der Wellenwanne (Kapitel 5) braucht man dafür zwei Quellen, die im Gleichtakt schwingen. Eine Glühlampe sendet Licht vieler Wellenlängen aus, und ihre Atome strahlen unabhängig voneinander. Ein <b>Laser</b> sendet Licht einer einzigen Wellenlänge, dessen Wellenzüge lange im Gleichtakt bleiben. Fällt es auf zwei Spalte, werden diese zu zwei Quellen im Gleichtakt."],
      ["achtung", "Nie in einen Laserstrahl blicken, auch nicht über einen Spiegel."]
    ]},
    { titel: "Interferenz am Doppelspalt", inhalt: [
      ["merke", "Von jedem Spalt geht eine Elementarwelle aus. Auf dem Schirm ist es hell, wo die beiden Wellen mit dem Gangunterschied Δs = k · λ ankommen: Berg trifft auf Berg. Diese hellen Streifen heißen <b>Maxima</b>, k ist ihre <b>Ordnung</b>. Das Maximum 0. Ordnung liegt in der Mitte."],
      ["skizze", "dspaltaufbau", "Laser, Doppelspalt mit Spaltabstand g, Schirm im Abstand e. Das k. Maximum liegt im Abstand aₖ vom Maximum 0. Ordnung."],
      ["formel", "Δs = k · λ", "für helle Streifen (Maxima), k = 0, 1, 2, … (wie in Kapitel 3).", { fs: "35 (Doppelspalt)" }],
      ["formel", "tan α<sub>k</sub> = {a<sub>k</sub>|e}", "für den Winkel zum k. Maximum, aus a<sub>k</sub> und e am Schirm gemessen. Das ist der 1. Schritt.", { fs: "35 (Doppelspalt)" }],
      ["formel", "g · sin α<sub>k</sub> = k · λ", "für die Maxima am Doppelspalt und am Gitter. Das ist der 2. Schritt: λ aus dem Winkel.", { fs: "35 (Doppelspalt)" }],
      ["groessen", [["g", "Spaltabstand (Mitte zu Mitte)", "m"], ["e", "Abstand Doppelspalt – Schirm", "m"], ["a<sub>k</sub>", "Abstand des k. Maximums vom Maximum 0. Ordnung", "m"], ["α<sub>k</sub>", "Winkel zum k. Maximum, zur Mittelsenkrechten gemessen", "°"], ["k", "Ordnung", "–"]]],
      ["beispiel", "Ein roter Laser beleuchtet einen Doppelspalt mit g = 0,20 mm. Auf dem Schirm in e = 2,50 m Entfernung liegt das 1. Maximum a<sub>1</sub> = 8,1 mm neben der Mitte.", ["tan α<sub>1</sub> = {8,1 mm|2500 mm} ⇒ α<sub>1</sub> ≈ 0,186°", "λ = g · sin α<sub>1</sub> = 0,20 mm · sin 0,186° ≈ 6,5 · 10<sup>−7</sup> m = 650 nm"]],
      ["achtung", "a<sub>k</sub> wird von der Mitte aus gemessen. Misst du vom 1. Maximum links bis zum 1. Maximum rechts, hast du 2 · a<sub>1</sub>."]
    ]},
    { titel: "Das optische Gitter", inhalt: [
      ["merke", "Ein <b>optisches Gitter</b> hat sehr viele Spalte im gleichen Abstand g, der <b>Gitterkonstante</b>. Die Maxima liegen an denselben Stellen wie beim Doppelspalt mit demselben g. Sie sind aber viel heller und schärfer, dazwischen ist es fast überall dunkel. So lassen sich die Maxima genau ausmessen."],
      ["skizze", "gittervergleich", "Helligkeit auf dem Schirm: oben Doppelspalt, unten Gitter mit gleichem g. Die Maxima liegen an denselben Stellen."],
      ["nebenformel", "g = {1 mm|N}", "für ein Gitter mit N Spalten (Linien) pro Millimeter, wie es auf dem Gitter steht."],
      ["text", "Es gilt dieselbe Formel g · sin α<sub>k</sub> = k · λ. Weil sin α<sub>k</sub> nicht größer als 1 werden kann, gibt es nur Ordnungen mit k ≤ {g|λ}."],
      ["beispiel", "Ein grüner Laser (λ = 532 nm) fällt auf ein Gitter mit 600 Linien pro Millimeter. Der Schirm steht e = 1,00 m entfernt.", ["g = {1 mm|600} ≈ 1,667 µm", "sin α<sub>1</sub> = {λ|g} = {0,532 µm|1,667 µm} ≈ 0,319 ⇒ α<sub>1</sub> ≈ 18,6°", "a<sub>1</sub> = e · tan α<sub>1</sub> = 1,00 m · tan 18,6° ≈ 0,337 m", "höchste Ordnung: k ≤ {g|λ} ≈ 3,1, also k = 3"]],
      ["achtung", "Beim Gitter sind die Winkel groß. Dann ist sin α ≠ tan α. Setzt du {a<sub>1</sub>|e} direkt für sin α ein, erhältst du im Beispiel 561 nm statt 532 nm. Deshalb immer erst α<sub>k</sub> über tan α<sub>k</sub> = {a<sub>k</sub>|e} bestimmen."]
    ]},
    { titel: "Weißes Licht am Gitter", inhalt: [
      ["merke", "Weißes Licht enthält alle Wellenlängen von etwa 380 nm (violett) bis 780 nm (rot). Am Gitter hat jede Wellenlänge ihr eigenes Maximum: Je größer λ, desto größer α<sub>k</sub>. Jede Ordnung wird zu einem <b>Spektrum</b>, rot liegt außen, violett innen. Nur das Maximum 0. Ordnung bleibt weiß."],
      ["skizze", "gitterweiss", "Weißes Licht am Gitter: In der Mitte weiß, daneben die Spektren 1. Ordnung, rot außen."],
      ["beispiel", "Wie breit ist das Spektrum 1. Ordnung bei einem Gitter mit 600 Linien pro Millimeter?", ["violett: sin α = {0,380 µm|1,667 µm} ⇒ α ≈ 13,2°", "rot: sin α = {0,780 µm|1,667 µm} ⇒ α ≈ 27,9°"]],
      ["text", "Eine CD zeigt Regenbogenfarben, weil ihre Spuren im Abstand von 1,6 µm wie ein Gitter wirken. Das Licht wird dort nicht durchgelassen, sondern zurückgeworfen, die Formel ist dieselbe."]
    ]},
    { titel: "Licht ist eine Querwelle", inhalt: [
      ["merke", "Ein <b>Polarisationsfilter</b> lässt nur Licht durch, dessen elektrisches Feld in einer bestimmten Richtung schwingt. Dahinter ist das Licht <b>linear polarisiert</b>. Ein zweiter Filter, um den Winkel φ gedreht, lässt davon nur noch einen Teil durch. Bei φ = 90° bleibt es dunkel. Nur Querwellen lassen sich polarisieren (Kapitel 2): Licht ist eine <b>Querwelle</b>."],
      ["skizze", "zweifilter", "Unpolarisiertes Licht, erster Filter, polarisiertes Licht, zweiter Filter um φ gedreht."],
      ["formel", "I = I<sub>0</sub> · cos² φ", "für linear polarisiertes Licht der Intensität I<sub>0</sub> hinter einem Filter, der um φ gegen die Schwingungsrichtung gedreht ist.", { fs: 36 }],
      ["beispiel", "Der zweite Filter ist um φ = 60° gegen den ersten gedreht. Welcher Anteil kommt durch?", ["I = I<sub>0</sub> · cos² 60° = I<sub>0</sub> · 0,5² = 0,25 · I<sub>0</sub>, also 25 %"]],
      ["text", "Das passt zu Kapitel 6: In der elektromagnetischen Welle schwingt das elektrische Feld senkrecht zur Ausbreitungsrichtung. Sonnenbrillen mit Polarisationsfilter schlucken das Licht, das von Wasser oder nasser Straße gespiegelt wird, denn es ist überwiegend waagerecht polarisiert."],
      ["achtung", "cos², nicht cos: Bei φ = 45° kommt die Hälfte durch, nicht 71 %."]
    ]},
    { titel: "Licht im Überblick: Strahl oder Welle?", inhalt: [
      ["merke", "Im <b>Strahlenmodell</b> läuft Licht auf geraden Linien. Damit lassen sich Schatten, Reflexion und Brechung beschreiben, Beugung, Interferenz und Polarisation aber nicht. Das <b>Wellenmodell</b> erklärt alle fünf Eigenschaften. In der Tabelle steht rechts, welches Modell die Eigenschaft erfasst."],
      ["groessen", [["Reflexion", "am Spiegel: Einfallswinkel = Reflexionswinkel", "Strahl und Welle"], ["Brechung", "schräg in Wasser oder Glas: Licht knickt zum Lot hin ab", "Strahl und Welle"], ["Beugung", "hinter einem sehr engen Spalt: Licht läuft in den Schattenraum", "nur Welle"], ["Interferenz", "Doppelspalt und Gitter: helle und dunkle Streifen", "nur Welle"], ["Polarisation", "zwei um 90° gedrehte Filter: dunkel", "nur Querwelle"]]],
      ["text", "Dunkle Streifen am Doppelspalt entstehen dort, wo Licht aus beiden Spalten ankommt. Zwei Strahlen können sich nicht auslöschen, zwei Wellen schon (Abschnitt 7.1). Dass gekreuzte Filter alles Licht sperren, geht nur, wenn Licht quer zur Laufrichtung schwingt (Abschnitt 7.5)."],
      ["text", "Reflexion und Brechung erklärt das Wellenmodell mit Elementarwellen, genau wie bei der Wasserwelle in Kapitel 5. Dort gehört zur Brechung zum Lot hin eine kleinere Ausbreitungsgeschwindigkeit. Das Wellenmodell sagt also voraus: In Wasser und Glas ist Licht langsamer als in Luft. Messungen bestätigen das, in Wasser ist c ≈ 2,25 · 10<sup>8</sup> m/s."],
      ["achtung", "Das Strahlenmodell ist nicht falsch, sondern eine Vereinfachung. Es passt, solange Öffnungen und Hindernisse viel größer als die Wellenlänge sind, etwa bei Spiegeln, Linsen und Schatten. Weil λ bei Licht nur 380 nm bis 780 nm beträgt, zeigt sich die Welle erst an sehr engen Spalten und feinen Gittern."]
    ]}
  ],
  karten: [
    { id: "k7-welle", v: "Warum zeigt der Doppelspalt-Versuch, dass Licht eine Welle ist?", r: "Es gibt dunkle Stellen, an denen Licht aus beiden Spalten ankommt und sich auslöscht. Auslöschen können sich nur Wellen." },
    { id: "k7-laser", v: "Warum nimmt man für den Doppelspalt einen Laser?", r: "Laserlicht hat eine einzige Wellenlänge, und seine Wellenzüge bleiben lange im Gleichtakt. So werden die beiden Spalte zu Quellen im Gleichtakt." },
    { id: "k7-maxima", v: "Wie bestimmst du λ aus dem Muster eines Doppelspalts?", r: "Erst tan α<sub>k</sub> = {a<sub>k</sub>|e} (Winkel aus der Messung), dann g · sin α<sub>k</sub> = k · λ (Formelsammlung S. 35).", s: "dspaltaufbau" },
    { id: "k7-gitter", v: "Was ändert sich, wenn du den Doppelspalt durch ein Gitter mit gleichem g ersetzt?", r: "Die Maxima bleiben an denselben Stellen, werden aber heller und viel schärfer. Dazwischen ist es fast dunkel.", s: "gittervergleich" },
    { id: "k7-ordnung", v: "Wie viele Ordnungen kann ein Gitter höchstens zeigen?", r: "sin α<sub>k</sub> ≤ 1, also k ≤ {g|λ}. Die größte ganze Zahl darunter ist die höchste Ordnung." },
    { id: "k7-weiss", v: "Was siehst du, wenn weißes Licht auf ein Gitter fällt?", r: "In der Mitte weiß (0. Ordnung), daneben Spektren: violett innen, rot außen, weil größeres λ einen größeren Winkel gibt.", s: "gitterweiss" },
    { id: "k7-polar", v: "Zwei Polarisationsfilter sind um φ gegeneinander gedreht. Wie viel Licht kommt durch?", r: "I = I<sub>0</sub> · cos² φ (Formelsammlung S. 36): bei 0° alles, bei 45° die Hälfte, bei 90° nichts. Das zeigt: Licht ist eine Querwelle.", s: "zweifilter" },
    { id: "k7-modell", v: "Welche Eigenschaften des Lichts erklärt erst das Wellenmodell, nicht schon das Strahlenmodell?", r: "Beugung, Interferenz (dunkle Streifen am Doppelspalt und Gitter) und Polarisation (Licht ist eine Querwelle). Reflexion und Brechung beschreibt schon das Strahlenmodell." }
  ]}
];
