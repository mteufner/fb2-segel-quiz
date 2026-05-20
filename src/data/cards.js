/**
 * Karteikarten-Daten für KVR – Lichter, Signalkörper & Seezeichen
 *
 * Konzept:
 *   Vorderseite: Bild (Silhouette mit Lichtern / Seezeichen-Icon) → Identifikationsfrage
 *   Rückseite:   Name + vollständige Erklärung
 */

export const categories = [
  { id: 'seezeichen',        label: 'Seezeichen' },
  { id: 'tagzeichen',        label: 'Tagzeichen' },
  //{ id: 'grundlichter',      label: 'Grundlichter' },
  { id: 'beleuchtung',       label: 'Beleuchtung' },
]

export const cards = [

  // ═══════════════════════════════════════════════════════
  //  TAGZEICHEN
  // ═══════════════════════════════════════════════════════
  {
      id: 'tz-motorkegel',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-motorkegel.jpg',
      title: 'Motorkegel',
      answer: 'Segler unter Maschine',
  },
  {
      id: 'tz-manoevrierunfaehig',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-manoevrierunfaehig.jpg',
      title: 'Manövrierunfähig',
      answer: '',
  },
  {
      id: 'tz-manoevrierbehindert',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-manoevrierbehindert.jpg',
      title: 'Manövrierbehindert',
      answer: '',
  },
  {
      id: 'tz-tiefgangbehindert',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-tiefgangbehindert.jpg',
      title: 'Tiefgangbehindert',
      answer: 'Tiefgangbehindertes Fahrzeug',
  },
  {
      id: 'tz-fischer',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-fischer.jpg',
      title: 'Fischer',
      answer: 'Fischer mit oder ohne Trawler',
  },
  {
      id: 'tz-minenraeumer',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-minenraeumer.jpg',
      title: 'Minenräumer',
      answer: '',
  },
  {
      id: 'tz-schleppverband',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-schleppverband.jpg',
      title: 'Schleppverband',
      answer: 'Deoppelkegel auf Schlepper und jedem Anhang',
  },
  {
    id: 'tz-ankern',
    category: 'tagzeichen',
    question: 'Was bedeutet dieses Tagsignal?',
    image: '/images/cards/tz-ankern.jpg',
    title: 'Ankerball',
    answer: 'Schiff liegt vor Anker',
  },
  {
      id: 'tz-grundsitzer',
      category: 'tagzeichen',
      question: 'Was bedeutet dieses Tagsignal?',
      image: '/images/cards/tz-grundsitzer.jpg',
      title: 'Grundsitzer',
      answer: '',
  },

  // ═══════════════════════════════════════════════════════
  //  GRUNDLICHTER
  // ═══════════════════════════════════════════════════════
/*
  {
    id: 'gl-topplicht',
    category: 'grundlichter',
    question: 'Welche Farbe und welchen Abstrahlwinkel hat das Topplicht?',
    image: '/images/cards/grundlicht-topplicht.jpg',
    title: 'Topplicht (Dampferlicht)',
    answer: 'Farbe: Weiß\nWinkel: 225° (vorausstrahlend)\n\nNur Maschinenfahrzeuge führen Topplichter.\n< 50 m: 1 Topplicht  |  ≥ 50 m: 2 Topplichter',
  },
  {
    id: 'gl-seitenlicht-stb',
    category: 'grundlichter',
    question: 'Welche Farbe hat das Steuerbord-Seitenlicht und welchen Winkel?',
    image: '/images/cards/grundlicht-seitenlichter.jpg',
    title: 'Seitenlicht Steuerbord',
    answer: 'Farbe: Grün\nWinkel: 112,5°\nRichtung: Voraus bis 22,5° hinter querab',
  },
  {
    id: 'gl-seitenlicht-bb',
    category: 'grundlichter',
    question: 'Welche Farbe hat das Backbord-Seitenlicht und welchen Winkel?',
    image: '/images/cards/grundlicht-seitenlichter.jpg',
    title: 'Seitenlicht Backbord',
    answer: 'Farbe: Rot\nWinkel: 112,5°\nRichtung: Voraus bis 22,5° hinter querab',
  },
  {
    id: 'gl-hecklicht',
    category: 'grundlichter',
    question: 'Welche Farbe und welchen Abstrahlwinkel hat das Hecklicht?',
    image: '/images/cards/grundlicht-hecklicht.jpg',
    title: 'Hecklicht',
    answer: 'Farbe: Weiß\nWinkel: 135° (achterausstrahlend)',
  },
  {
    id: 'gl-rundumlicht',
    category: 'grundlichter',
    question: 'Was ist ein Rundumlicht — Winkel und typische Verwendung?',
    image: null,
    title: 'Rundumlicht',
    answer: 'Winkel: 360°\n\nFarben und Bedeutung:\n• Weiß → Vor Anker\n• Rot → Manövrierunfähig (2×)\n• Weiß+Rot → Lotse\n• Grün+Weiß → Trawler\n• Weiß+Blau → Einsatzfahrzeug',
  },
*/
  // ═══════════════════════════════════════════════════════
  //  BELEUCHTUNG
  // ═══════════════════════════════════════════════════════

  {
    id: 'beleuchtung-mfz-unter50',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-mfz-unter50m.jpg',
    title: 'Maschinenfahrzeug < 50 m (Fahrt)',
    answer: '• 1 Topplicht (weiß, 225°)\n• Seitenlichter (grün STB / rot BB)\n• Hecklicht (weiß, 135°)',
  },
  {
    id: 'beleuchtung-mfz-ueber50',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-mfz-ueber50m.jpg',
    title: 'Maschinenfahrzeug ≥ 50 m (Fahrt)',
    answer: '• 2 Topplichter (vorderes tiefer als hinteres)\n• Seitenlichter (grün STB / rot BB)\n• Hecklicht (weiß)',
  },
  {
      id: 'beleuchtung-manoevrierunfaehig',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-manoevrierunfaehig.jpg',
      title: 'Manövrierunfähig',
      answer: '• 2 rote Rundumlichter übereinander\n\nTopplicht ist aus!',
  },
  {
      id: 'beleuchtung-manoevrierunfaehig',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-manoevrierunfaehig-fahrt.jpg',
      title: 'Manövrierunfähig in Fahrt',
      answer: '• 2 rote Rundumlichter übereinander\n• zusätzlich Seiten- und Hecklicht\n\nTopplicht ist aus!',
  },
  {
      id: 'beleuchtung-manoevrierbehindert',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-manoevrierbehindert.jpg',
      title: 'Manövrierbehindert',
      answer: 'Rundumlichter übereinander:\n• Rot (oben)\n• Weiß (mitte)\n• Rot (unten)',
  },
  {
      id: 'beleuchtung-manoevrierbehindert-bagger',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-manoevrierbehindert-bagger.jpg',
      title: 'Manövrierbehindert (Bagger)',
      answer: 'Rundumlichter übereinander:\n• Rot (oben)\n• Weiß (mitte)\n• Rot (unten)\n\nPassierbare Seite: 2x Grün\n Gegenseite: 2x Rot\n',
  },
  {
      id: 'beleuchtung-tiefgang',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-tiefgang.jpg',
      title: 'Tiefgangbehindert',
      answer: '3 rote Rundumlichter übereinander',
  },
  {
      id: 'beleuchtung-fischer',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-fischer.jpg',
      title: 'Fischer ohne Trawler',
      answer: 'Rot über Weiß (Rundumlichter)',
  },
  {
      id: 'beleuchtung-trawler',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-fischer-trawler.jpg',
      title: 'Fischer mit Trawler',
      answer: 'Grün über Weiß (Rundumlichter)',
  },
  {
      id: 'beleuchtung-anker-klein',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-anker-unter50m.jpg',
      title: 'Vor Anker (< 50 m)',
      answer: '1 weißes Rundumlicht vorne',
  },
  {
      id: 'beleuchtung-anker-gross',
      category: 'beleuchtung',
      question: 'Welches Fahrzeug zeigt diese Lichtführung?',
      image: '/images/cards/beleuchtung-anker-ueber50m.jpg',
      title: 'Vor Anker (≥ 50 m)',
      answer: '2 weiße Topplichter, hinten erhöht',
  },
  {
    id: 'beleuchtung-lotse',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-lotse.jpg',
    title: 'Lotse im Dienst',
    answer: 'Rundumlichter:\n• Weiß (oben)\n• Rot (unten)',
  },
  {
    id: 'beleuchtung-minensucher',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-minensucher.jpg',
    title: 'Minensucher',
    answer: '3 grüne Rundumlichter\n(gilt als manövrierbehindert)',
  },
  {
    id: 'beleuchtung-schlepp-kurz',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-schleppverband-unter200m.jpg',
    title: 'Schleppverband – Anhang < 200 m',
    answer: '• 2 weiße Topplichter übereinander\n• Hecklicht: gelb über weiß',
  },
  {
    id: 'beleuchtung-schlepp-lang',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-schleppverband-ueber200m.jpg',
    title: 'Schleppverband – Anhang ≥ 200 m',
    answer: '• 3 weiße Topplichter übereinander\n• Hecklicht: gelb über weiß',
  },
  {
    id: 'beleuchtung-einsatz',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-einsatz.jpg',
    title: 'Einsatzfahrzeug',
    answer: 'Rundumlichter:\n• Weiß (oben)\n• Blau (unten)',
  },
  {
    id: 'beleuchtung-grundsitzer',
    category: 'beleuchtung',
    question: 'Welches Fahrzeug zeigt diese Lichtführung?',
    image: '/images/cards/beleuchtung-grundsitzer.jpg',
    title: 'Grundsitzer',
    answer: '2 rote Rundumlichter übereinander',
  },

  // ═══════════════════════════════════════════════════════
  //  SEEZEICHEN
  // ═══════════════════════════════════════════════════════

  {
    id: 'seez-lateral-bb',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-lateral-backbord.jpg',
    title: 'Lateralzeichen – Backbordseite',
    answer: 'Farbe: Rot\nForm: Stumpftonne oder Spierentonne\nopt. Befeuerung\n\nMarkiert die Backbordseite des Fahrwassers (von See kommend).',
  },
  {
    id: 'seez-lateral-stb',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-lateral-steuerbord.jpg',
    title: 'Lateralzeichen – Steuerbordseite',
    answer: 'Farbe: Grün\nForm: Spitztonne oder Stange mit Kegel\nopt. Befeuerung\n\nMarkiert die Steuerbordseite des Fahrwassers (von See kommend).',
  },
  {
    id: 'seez-ansteuerung',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-ansteuerung.jpg',
    title: 'Ansteuerungstonne / Fahrwassermitte',
    answer: 'Farbe: Rot-Weiße Längsstreifen\nTopzeichen: 1 Kugel\nopt. Befeuerung\n\nMarkiert die Mitte des Fahrwassers oder die Ansteuerung.',
  },
  {
    id: 'seez-neue-gefahr',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-neue-gefahr.jpg',
    title: 'Besonderes Gebiet oder neue Gefahr',
    answer: 'Farbe: Gelb (evtl. mit gelbem oder rotem Kreuz)\nBefeuerung: Gelb Fl/Blz, Oc(2)/Ubr. oder Oc(3)/Ubr.(3)\n\n"Neue Gefahren" = noch nicht in nautischen Warnungen veröffentlicht.',
  },
  {
    id: 'seez-nord',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-nord.jpg',
    title: 'Kardinales Nordzeichen',
    answer: 'Farbe: Schwarz oben, Gelb unten\nTopzeichen: 2 Kegel Spitzen OBEN ↑↑\nBefeuerung: Q oder VQ (schnelles Blitzen)\n\nPassiere auf der NORDSEITE.',
  },
  {
    id: 'seez-ost',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-ost.jpg',
    title: 'Kardinales Ostzeichen',
    answer: 'Farbe: Schwarz oben & unten, Gelb mitte\nTopzeichen: 2 Kegel Spitzen AUSEINANDER ↑↓\nBefeuerung: Q(3) oder VQ(3) – 3 Blitze\n\nPassiere auf der OSTSEITE.',
  },
  {
    id: 'seez-sued',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-sued.jpg',
    title: 'Kardinales Südzeichen',
    answer: 'Farbe: Gelb oben, Schwarz unten\nTopzeichen: 2 Kegel Spitzen UNTEN ↓↓\nBefeuerung: Q(6)+LFl oder VQ(6)+LFl – 6 Blitze + langer\n\nPassiere auf der SÜDSEITE.',
  },
  {
    id: 'seez-west',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-west.jpg',
    title: 'Kardinales Westzeichen',
    answer: 'Farbe: Gelb oben & unten, Schwarz mitte\nTopzeichen: 2 Kegel Spitzen ZUSAMMEN ↓↑ (Sanduhr)\nBefeuerung: Q(9) oder VQ(9) – 9 Blitze\n\nPassiere auf der WESTSEITE.',
  },
  {
    id: 'seez-einzelgefahr',
    category: 'seezeichen',
    question: 'Was bedeutet dieses Seezeichen?',
    image: '/images/cards/seez-einzelgefahr.jpg',
    title: 'Einzelgefahrenzeichen',
    answer: 'Farbe: Schwarz mit roten Horizontalstreifen\nTopzeichen: 2 schwarze Kugeln übereinander\nBefeuerung: Fl(2) – 2 Blitze\n\nMarkiert eine einzelne Gefahr. Rundum passierbar.',
  },
]
