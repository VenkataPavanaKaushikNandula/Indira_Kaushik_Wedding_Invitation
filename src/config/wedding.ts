/**
 * ============================================================
 *  WEDDING CONFIGURATION — edit this one file to change the site
 * ============================================================
 *
 *  • Every text on the invitation comes from here.
 *  • Each English line has a Telugu twin (…Telugu). The English / తెలుగు
 *    tabs at the top of the page switch between them.
 *  • Leave any value as an empty string ''  to HIDE it on the site.
 *    (Nothing like "Bride Name" is ever shown to guests.)
 *  • Telugu text: type or paste it directly between the quotes.
 *  • Images: put files in the /public/images folder and write the
 *    file name, e.g. 'images/couple.jpg'. Leave '' for no image.
 *
 *  After editing, commit & push — the site rebuilds automatically.
 */

export const wedding = {
  /* ---------------------------------------------------------- */
  /*  SITE                                                       */
  /* ---------------------------------------------------------- */
  site: {
    /** Browser tab title + WhatsApp preview title */
    title: 'Kaushik & Indira Wedding Invitation',
    /** WhatsApp / social preview description */
    description:
      'With the blessings of our elders, we invite you to the wedding of Kaushik and Indira · Friday, February 12, 2027 · Milpitas, California',
    /** Language of the page */
    lang: 'en',
    /** Where the site lives on GitHub Pages (used for the WhatsApp preview image) */
    url: 'https://venkatapavanakaushiknandula.github.io/wedding/',
  },

  /* ---------------------------------------------------------- */
  /*  GROOM  (వరుడు)                                             */
  /* ---------------------------------------------------------- */
  groom: {
    fullName: 'Venkata Pavana Kaushik Nandula',
    fullNameTelugu: 'వెంకట పవన కౌశిక్ నందుల',
    /** Short name used on the cover & monogram */
    displayName: 'Venkata Pavana Kaushik',
    displayNameTelugu: 'వెంకట పవన కౌశిక్',
    familyName: 'Nandula',
    /** e.g. 'images/groom.jpg' — '' for none */
    photo: '',
  },

  /* ---------------------------------------------------------- */
  /*  BRIDE  (వధువు)                                             */
  /* ---------------------------------------------------------- */
  bride: {
    fullName: 'Kuppa Lakshmi Indira',
    fullNameTelugu: 'కుప్ప లక్ష్మీ ఇందిర',
    displayName: 'Lakshmi Indira',
    displayNameTelugu: 'లక్ష్మీ ఇందిర',
    familyName: 'Kuppa',
    photo: '',
  },

  /** Which name appears first everywhere: 'groom' or 'bride' */
  nameOrder: 'groom' as 'groom' | 'bride',

  /** Monogram initials shown on the cover medallion ('' to hide) */
  monogram: { left: 'K', right: 'I' },

  /* ---------------------------------------------------------- */
  /*  WEDDING CEREMONY                                           */
  /* ---------------------------------------------------------- */
  ceremony: {
    /** Event name (also written to the RSVP sheet) */
    eventName: 'Wedding Ceremony',
    eventNameTelugu: 'శుభ వివాహము',

    /**
     * Muhurtham date & time with its UTC offset (ISO format).
     * Pacific Standard Time in February = -08:00.
     * Used for the countdown and calendar buttons.
     */
    muhurthamISO: '2027-02-12T10:30:00-08:00',
    /** The wedding event runs 9:00 AM – 1:00 PM (calendar invites + RSVP) */
    startISO: '2027-02-12T09:00:00-08:00',
    endISO: '2027-02-12T13:00:00-08:00',
    eventHours: 'Friday, February 12, 2027 · 9:00 AM – 1:00 PM',
    eventHoursTelugu: 'శుక్రవారం, 12 ఫిబ్రవరి 2027 · ఉదయం 9:00 – మధ్యాహ్నం 1:00',
    timeZoneName: 'Pacific Time',
    timeZoneNameTelugu: 'పసిఫిక్ సమయం',

    /** How the date is printed (written by hand so it is always exact) */
    dateDisplay: 'Friday, February 12, 2027',
    dateDisplayTelugu: 'శుక్రవారం, 12 ఫిబ్రవరి 2027',

    muhurthamTime: '10:30 AM',
    muhurthamTimeTelugu: 'ఉదయం 10:30 గంటలకు',

    /** Lunch after the muhurtham ('' to hide) */
    lunchLine: 'Lunch from 12:00 Noon',
    lunchLineTelugu: 'మధ్యాహ్నం 12:00 గంటల నుండి భోజనం',

    /**
     * Panchangam from the priest, shown line by line at the start of the
     * Telugu శుభపత్రిక. The first and last lines are shown larger. [] to hide.
     */
    panchangamTelugu: [
      'స్వస్తి శ్రీ',
      'శ్రీ పరాభవ నామ సంవత్సరే',
      'ఉత్తరాయణే • శిశిర ఋతౌ',
      'మాఘ మాసే • శుక్ల పక్షే',
      'షష్ఠీ తిథౌ • శుక్రవాసరే',
      'అశ్విని నక్షత్రే • మేష లగ్నే',
    ],
  },

  /* ---------------------------------------------------------- */
  /*  VENUE                                                      */
  /* ---------------------------------------------------------- */
  venue: {
    name: 'Sri Satya Narayana Swamy Devasthanam – VEDA Temple',
    nameTelugu: 'శ్రీ సత్యనారాయణ స్వామి దేవస్థానం – వేద దేవాలయం',
    addressLines: ['475 Los Coches Street', 'Milpitas, California 95035', 'United States'],
    addressLinesTelugu: ['475 లాస్ కోచెస్ స్ట్రీట్', 'మిల్పిటాస్, కాలిఫోర్నియా – 95035', 'అమెరికా'],
    city: 'Milpitas',
    /** Short place line under the names in Telugu */
    placeTelugu: 'మిల్పిటాస్, కాలిఫోర్నియా',
    state: 'California',
    /** Opens the venue in Google Maps */
    mapsUrl: 'https://www.google.com/maps/search/475+Los+Coches+St,+Milpitas,+CA+95035',
    /** Opens turn-by-turn directions */
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=475+Los+Coches+St,+Milpitas,+CA+95035',
  },

  /* ---------------------------------------------------------- */
  /*  RECEPTION  (second event — its own RSVP, map & calendar)   */
  /* ---------------------------------------------------------- */
  reception: {
    enabled: true,
    eventName: 'Wedding Reception',
    eventNameTelugu: 'వివాహ రిసెప్షన్',
    /** Short line under the heading */
    tagline: 'An evening of dinner, music & blessings',
    taglineTelugu: 'విందు, సంగీతం, ఆశీస్సులతో ఒక ఆత్మీయ సాయంత్రం',

    startISO: '2027-02-13T18:30:00-08:00',
    endISO: '2027-02-13T22:00:00-08:00',
    dateDisplay: 'Saturday, February 13, 2027',
    dateDisplayTelugu: 'శనివారం, 13 ఫిబ్రవరి 2027',
    timeDisplay: '6:30 PM – 10:00 PM',
    timeDisplayTelugu: 'సాయంత్రం 6:30 నుండి రాత్రి 10:00 వరకు',
    /** Food served during the reception ('' to hide) */
    food: 'Dinner from 7:15 PM onwards',
    foodTelugu: 'రాత్రి 7:15 నుండి విందు భోజనం',

    venueName: 'Shubham Convention',
    venueNameTelugu: 'శుభం కన్వెన్షన్',
    /** The hall inside the venue ('' to hide) */
    hall: 'The Courtyard Hall',
    hallTelugu: 'ది కోర్ట్‌యార్డ్ హాల్',
    addressLines: ['1214 Apollo Way, Suite 404-2', 'Sunnyvale, California 94085', 'United States'],
    addressLinesTelugu: ['1214 అపోలో వే, సూట్ 404-2', 'సన్నీవేల్, కాలిఫోర్నియా – 94085', 'అమెరికా'],
    /** How to find the entrance once there ('' to hide) */
    arrivalNote: 'Navigate to 1214 Apollo Way and follow the on-site signs for Suite 404-2 and the Courtyard Hall entrance.',
    arrivalNoteTelugu: '1214 అపోలో వే కు చేరుకుని, అక్కడ ఉన్న సూచికల ప్రకారం సూట్ 404-2 లోని కోర్ట్‌యార్డ్ హాల్ ప్రవేశ ద్వారానికి రండి.',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=1214+Apollo+Way,+Suite+404-2,+Sunnyvale,+CA+94085',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1214+Apollo+Way,+Suite+404-2,+Sunnyvale,+CA+94085',
    /** Optional picture/GIF instead of the animated illustration ('' = illustration) */
    image: 'images/reception-couple.webp',
  },

  /* ---------------------------------------------------------- */
  /*  INVITATION WORDING                                         */
  /* ---------------------------------------------------------- */
  text: {
    /** Auspicious line over the picture at the top */
    auspicious: 'Srirasthu · Subhamasthu · Avighnamasthu',
    auspiciousTelugu: 'శ్రీరస్తు  ·  శుభమస్తు  ·  అవిఘ్నమస్తు',
    heading: 'Wedding Invitation',
    headingTelugu: 'వివాహ మహోత్సవ ఆహ్వాన శుభపత్రిక',

    /** Cover button */
    openButton: 'Tap to Open',
    openButtonTelugu: 'ఆహ్వానం తెరవండి',

    /**
     * Mantram at the start. Each shloka is written in Telugu script, and in
     * English letters for the English page.
     */
    shlokas: [
      {
        telugu: ['శ్లో|| వక్రతుండ మహాకాయ ! కోటిసూర్య సమప్రభ ||', 'నిర్విఘ్నం కురుమేదేవ ! సర్వకార్యేషు సర్వదా ||'],
        english: ['Vakratunda Mahakaya Koti Surya Samaprabha |', 'Nirvighnam Kuru Me Deva Sarva Karyeshu Sarvada ||'],
      },
      {
        telugu: [
          'శ్లో|| జానక్యాః కమలాంజలి పుటే యాః పద్మరాగాయితాః',
          'న్యస్తా రాఘవ మస్తకే చ విలసత్కుంద ప్రసూనాయితాః',
          'స్రస్తాః శ్యామల కాయకాంతి కలితా యా ఇంద్రనీలాయితాః',
          'ముక్తాస్తా శ్శుభదా భవంతు భవతాం శ్రీరామ వైవాహికాః',
        ],
        english: [
          'Jaanakyaah Kamalaanjali Pute Yaah Padmaraagaayitaah',
          'Nyastaa Raaghava Mastake Cha Vilasat Kunda Prasoonaayitaah',
          'Srastaah Shyaamala Kaaya Kaanti Kalitaa Yaa Indraneelaayitaah',
          'Muktaastaa Shubhadaa Bhavantu Bhavataam Shreeraama Vaivaahikaah ||',
        ],
      },
    ],

    /**
     * The invitation letter. The Telugu wording is shown exactly as written
     * here, in one block; the English is its matching translation.
     */
    invocation: '॥ Sri Ganeshaya Namaha ॥',
    invocationTelugu: '॥ శ్రీ గణేశాయ నమః ॥',
    /**
     * The letter, line by line — a joint invitation from both families.
     *   p      — a sentence         strong — a bold line
     *   name   — a name in bold, with small words before / after it
     *   lines  — a short block of lines, the first one bold
     *   hosts  — the closing: the couple and both sets of parents
     */
    letter: [
      {
        kind: 'p',
        en: 'With the grace of Sri Satyanarayana Swamy, the Nandula and Kuppa families joyfully invite you to the wedding of',
        te: 'శ్రీ సత్యనారాయణ స్వామివారి కృపాకటాక్షములతో, నారాయణపురం వాస్తవ్యులైన శ్రీ నందుల నాగభూషణం – శ్రీమతి నందుల నిత్య విజయ దంపతుల కుమారుడు',
      },
      {
        kind: 'name',
        en: { before: 'Chi.', name: 'Venkata Pavana Kaushik Nandula', after: '' },
        te: { before: 'చిరంజీవి', name: 'నందుల వెంకట పవన కౌశిక్', after: 'కు' },
      },
      {
        kind: 'p',
        en: 'son of Sri Nandula Nagabhushanam & Smt. Nandula Nitya Vijaya of Narayanapuram',
        te: 'హైదరాబాద్ వాస్తవ్యులైన శ్రీ కుప్ప శ్రీనివాస మూర్తి – శ్రీమతి కుప్ప శ్రీ వల్లి దంపతుల కుమార్తె',
      },
      {
        kind: 'name',
        en: { before: 'with Chi. La. Sow.', name: 'Lakshmi Indira Kuppa', after: '' },
        te: { before: 'చి॥ సౌ॥', name: 'కుప్ప లక్ష్మీ ఇందిర', after: 'తో' },
      },
      {
        kind: 'p',
        en: 'daughter of Sri Kuppa Srinivas Murthy & Smt. Kuppa Sri Valli of Hyderabad.',
        te: 'శుభ వివాహము జరిపించుటకు దైవజ్ఞులచే సుముహూర్తము నిశ్చయించబడినది.',
      },
      {
        kind: 'lines',
        en: ['Wedding Muhurtham', 'Friday, 12 February 2027', 'at 10:30 in the morning', 'Mesha Lagnam • Aswini Nakshatram'],
        te: ['వివాహ శుభ ముహూర్తము', 'శుక్రవారం, 12 ఫిబ్రవరి 2027', 'ఉదయం 10 గంటల 30 నిమిషాలకు', 'మేష లగ్నము • అశ్విని నక్షత్రము'],
      },
      {
        kind: 'lines',
        en: ['Venue', 'Sri Satya Narayana Swamy Devasthanam – VEDA Temple, Milpitas, California', 'followed by Lunch from 12:00 Noon'],
        te: ['వేదిక', 'శ్రీ సత్యనారాయణ స్వామి దేవస్థానం – వేద దేవాలయం, మిల్పిటాస్, కాలిఫోర్నియా', 'అనంతరం మధ్యాహ్నం 12:00 గంటల నుండి భోజనం'],
      },
      {
        kind: 'lines',
        en: ['Followed by the Reception', 'Saturday, 13 February 2027, from 6:30 PM', 'Shubham Convention, Sunnyvale, California', 'with Dinner from 7:15 PM onwards'],
        te: ['అనంతరం రిసెప్షన్', 'శనివారం, 13 ఫిబ్రవరి 2027, సాయంత్రం 6:30 నుండి', 'శుభం కన్వెన్షన్, సన్నీవేల్, కాలిఫోర్నియా', 'రాత్రి 7:15 నుండి విందు భోజనం'],
      },
      {
        kind: 'p',
        en: 'On behalf of both our families, we warmly request you and your family to join us, bless the couple, and wish them a life filled with happiness, long life, good health and prosperity.',
        te: 'కావున తామెల్లరు బంధుమిత్ర సపరివార సమేతంగా విచ్చేసి, నూతన వధూవరులను ఆశీర్వదించి, వారి నూతన జీవితము సుఖసంతోషాలతో, ఆయురారోగ్య ఐశ్వర్యాలతో వర్ధిల్లునట్లు మీ దీవెనలు అందించవలసిందిగా ఇరు కుటుంబముల పక్షాన సాదరముగా ఆహ్వానిస్తున్నాము.',
      },
      {
        kind: 'hosts',
        en: {
          lead: 'With warm regards,',
          couple: 'Venkata Pavana Kaushik & Lakshmi Indira',
          groups: [
            { label: 'Bride’s Parents', names: ['Sri Kuppa Srinivas Murthy', 'Smt. Kuppa Sri Valli'] },
            { label: 'Groom’s Parents', names: ['Sri Nandula Nagabhushanam', 'Smt. Nandula Nitya Vijaya'] },
          ],
        },
        te: {
          lead: 'ఇట్లు, మీ ఆగమనాభిలాషులు',
          couple: 'వెంకట పవన కౌశిక్ & లక్ష్మీ ఇందిర',
          groups: [
            { label: 'వధువు తల్లిదండ్రులు', names: ['శ్రీ కుప్ప శ్రీనివాస మూర్తి', 'శ్రీమతి కుప్ప శ్రీ వల్లి'] },
            { label: 'వరుని తల్లిదండ్రులు', names: ['శ్రీ నందుల నాగభూషణం', 'శ్రీమతి నందుల నిత్య విజయ'] },
          ],
        },
      },
    ] as LetterLine[],
    closingBlessing: 'Sarve Jana Sukhino Bhavantu',
    closingBlessingTelugu: 'సర్వేజనా సుఖినోభవంతు',

    /** Final message at the very end of the invitation */
    finalLines: ["We can't wait to celebrate with you!"],
    finalLinesTelugu: ['మీతో కలిసి ఈ వేడుక జరుపుకోవాలని ఎదురుచూస్తున్నాము!'],
    /** Signed at the very end */
    fromLabel: 'With love, from',
    fromLabelTelugu: 'ప్రేమతో,',
    fromFamilies: 'The Nandula, Kuppa & Gunturi Families',
    fromFamiliesTelugu: 'నందుల, కుప్ప & గుంటూరి కుటుంబాలు',
  },

  /* ---------------------------------------------------------- */
  /*  SAPTAPADI — the seven sacred steps                        */
  /*  'mantra' is the opening phrase of each step's verse in the */
  /*  Apastamba Grihya Sutra; the meanings are interpretations.  */
  /* ---------------------------------------------------------- */
  saptapadi: {
    title: 'Saptapadi',
    titleTelugu: 'సప్తపది – ఏడు అడుగులు, ఏడడుగుల అనుబంధం',
    subtitle: 'The Seven Sacred Steps – Seven Promises for a Lifetime Together',
    subtitleTelugu: 'The Seven Sacred Steps – Seven Promises for a Lifetime Together',
    intro:
      'In the Hindu wedding tradition, Saptapadi is the most sacred moment. The seven steps the bride and groom take together around the sacred fire stand for seven solemn resolutions: to remain each other’s companion for life, in a marriage of love, trust, respect and shared responsibility.',
    introTelugu:
      'హిందూ వివాహ సంప్రదాయంలో సప్తపది అత్యంత పవిత్రమైన ఘట్టం. వధూవరులు కలిసి వేసే ఈ ఏడు అడుగులు, జీవితాంతం ఒకరికొకరు తోడుగా నిలుస్తూ, ప్రేమ, నమ్మకం, గౌరవం, బాధ్యతలతో కూడిన దాంపత్య జీవితాన్ని కొనసాగిస్తామని చేసే ఏడు పవిత్రమైన సంకల్పాలకు ప్రతీకలు.',
    steps: [
      {
        ordinal: 'Step 1', ordinalTelugu: 'మొదటి అడుగు',
        heading: 'Nourishment', headingTelugu: 'అన్నం మరియు పోషణ',
        mantra: 'Iṣa ekapadī bhava', mantraTelugu: 'ఇష ఏకపదీ భవ',
        text: 'A promise to provide nourishment, food, and well-being for the family.',
        textTelugu: 'మన కుటుంబానికి కావలసిన ఆహారం, పోషణ సమృద్ధిగా ఉండేలా కలిసి కృషి చేద్దామని సంకల్పం.',
      },
      {
        ordinal: 'Step 2', ordinalTelugu: 'రెండవ అడుగు',
        heading: 'Strength & Health', headingTelugu: 'బలం మరియు ఆరోగ్యం',
        mantra: 'Ūrje dvipadī bhava', mantraTelugu: 'ఊర్జే ద్విపదీ భవ',
        text: "A promise to support each other's strength, health, and well-being.",
        textTelugu: 'శారీరక, మానసిక బలాన్ని పెంపొందించుకుంటూ, ఆరోగ్యంగా ఒకరికొకరు అండగా నిలుద్దామని సంకల్పం.',
      },
      {
        ordinal: 'Step 3', ordinalTelugu: 'మూడవ అడుగు',
        heading: 'Prosperity', headingTelugu: 'సంపద మరియు శ్రేయస్సు',
        mantra: 'Rāyaspoṣāya tripadī bhava', mantraTelugu: 'రాయస్పోషాయ త్రిపదీ భవ',
        text: 'A promise to work together toward prosperity, stability, and a fulfilling life.',
        textTelugu: 'కుటుంబ అభివృద్ధి, సంపద, శ్రేయస్సు కోసం ధర్మబద్ధంగా కలిసి కృషి చేద్దామని సంకల్పం.',
      },
      {
        ordinal: 'Step 4', ordinalTelugu: 'నాలుగవ అడుగు',
        heading: 'Love & Happiness', headingTelugu: 'ప్రేమ మరియు ఆనందం',
        mantra: 'Māyobhavyāya catuṣpadī bhava', mantraTelugu: 'మాయోభవ్యాయ చతుష్పదీ భవ',
        text: 'A promise to nurture love, happiness, mutual respect, and understanding.',
        textTelugu: 'పరస్పర ప్రేమ, గౌరవం, నమ్మకంతో జీవితాన్ని ఆనందమయం చేసుకుందామని సంకల్పం.',
      },
      {
        ordinal: 'Step 5', ordinalTelugu: 'ఐదవ అడుగు',
        heading: 'Children & Responsibility', headingTelugu: 'సంతానం మరియు బాధ్యత',
        mantra: 'Prajābhyaḥ pañcapadī bhava', mantraTelugu: 'ప్రజాభ్యః పంచపదీ భవ',
        text: 'A promise to nurture the next generation and share family responsibilities with care.',
        textTelugu: 'కుటుంబ భవిష్యత్తు, సంతాన శ్రేయస్సు మరియు వారి సత్ప్రవర్తన కోసం కలిసి బాధ్యత వహిద్దామని సంకల్పం.',
      },
      {
        ordinal: 'Step 6', ordinalTelugu: 'ఆరవ అడుగు',
        heading: 'Every Season of Life', headingTelugu: 'ఆరోగ్యం మరియు ఋతుసామరస్యం',
        mantra: 'Ṛtubhyaḥ ṣaṭpadī bhava', mantraTelugu: 'ఋతుభ్యః షట్పదీ భవ',
        text: 'A promise to stand together through every season of life, in happiness and hardship.',
        textTelugu: 'జీవితంలోని ప్రతి దశలో, సుఖదుఃఖాలలో, ఒకరికొకరు తోడుగా ఉంటూ ఆరోగ్యకరమైన జీవనాన్ని కొనసాగిద్దామని సంకల్పం.',
      },
      {
        ordinal: 'Step 7', ordinalTelugu: 'ఏడవ అడుగు',
        heading: 'Lifelong Friendship', headingTelugu: 'స్నేహం మరియు జీవితకాల బంధం',
        mantra: 'Sakhā saptapadī bhava', mantraTelugu: 'సఖా సప్తపదీ భవ',
        text: 'A promise of lifelong friendship, loyalty, companionship, and togetherness.',
        textTelugu: 'జీవితాంతం మంచి స్నేహితులుగా, నమ్మకమైన భాగస్వాములుగా, ప్రేమానురాగాలతో కలిసి జీవిద్దామని సంకల్పం.',
      },
    ],
    closing: 'With these seven sacred steps begins a lifelong journey of love, friendship, trust, respect, and togetherness.',
    closingTelugu:
      'ఏడు అడుగులతో ప్రారంభమయ్యే ఈ పవిత్ర బంధం, జీవితాంతం ప్రేమానురాగాలతో, పరస్పర విశ్వాసంతో, ఆనందంతో కొనసాగాలని మనస్ఫూర్తిగా కోరుకుంటున్నాము.',
    note: 'The short phrase on each step opens that step’s verse in the traditional Saptapadi mantras; the meanings beneath are interpretations, not translations.',
    noteTelugu: 'ప్రతి అడుగుపై ఉన్న చిన్న వాక్యం సంప్రదాయ సప్తపది మంత్రంలోని ఆ అడుగు ప్రారంభ పదాలు; క్రింది వివరణలు వాటి భావార్థాలు మాత్రమే.',
  },

  /* ---------------------------------------------------------- */
  /*  WEDDING RITUALS — shown after the RSVP                     */
  /* ---------------------------------------------------------- */
  rituals: {
    title: 'Wedding Rituals',
    titleTelugu: 'వివాహ ఘట్టాలు',
    subtitle: 'The meaning of each step of a Telugu wedding',
    subtitleTelugu: 'తెలుగు వివాహంలోని ప్రతి ఘట్టం విశిష్టత',
    poemImage: 'images/rituals/feet.jpg',
    poemTelugu: [
      'భగవంతుడా చరణాల సాక్షిగా',
      'కంటి చూపులతో కలిసిపోయి',
      'మాటల ముచ్చట్లతో మురిసిపోయి',
      'మూడు ముళ్ళతో ముడివడిపోయి',
      'ఏడడుగులతో ఏకమై',
      'మనసులు మమేకమై',
      'హృదయాలు ఒక్కటవ్వాలని',
      'ఈ చిన్నారి జంటను',
      'ఆశీర్వాదాలతో ఆనందింపచేయ మనవి',
    ],
    poem: [
      'With the Lord’s feet as our witness —',
      'joined by a glance,',
      'delighted in conversation,',
      'bound by the three sacred knots,',
      'made one in seven steps,',
      'two minds becoming one —',
      'we pray you bless this young couple',
      'so that their hearts may become one.',
    ],
    steps: [
      {
        name: 'Kanyadanam',
        nameTelugu: 'కన్యాదానం',
        image: 'images/rituals/kanyadanam.jpg',
        meaningTelugu: 'సువర్ణ సంపద కన్యకు విష్ణు స్వరూపుడగు నీకు ఇచ్చుచున్నాను.',
        meaning: 'The bride’s parents give their daughter, with her golden wealth, to the groom, seen as the form of Lord Vishnu.',
      },
      {
        name: 'Jeelakarra Bellam',
        nameTelugu: 'జీలకర్ర బెల్లం',
        image: 'images/rituals/jeelakarra.jpg',
        meaningTelugu: 'భార్యాభర్తల వృద్ధి, సంతాన సంపదలు, అన్యోన్యత కలుగుగాక.',
        meaning: 'Cumin and jaggery on each other’s heads: may husband and wife grow together, with children, prosperity and deep affection.',
      },
      {
        name: 'Mangalya Dharana',
        nameTelugu: 'మంగళసూత్రధారణ',
        image: 'images/rituals/mangalyam.jpg',
        meaningTelugu: 'జీవనము హేతువైన ఈ మాంగల్యమును కంఠమున కట్టుచున్నాను. నీవు నూరేండ్లు జీవింపుము.',
        meaning: '“I tie this sacred mangalyam, the reason for our life together, around your neck. May you live a hundred years.”',
      },
      {
        name: 'Talambralu',
        nameTelugu: 'తలంబ్రాలు',
        image: 'images/rituals/talambralu.jpg',
        meaningTelugu: 'సంతానము, పాడిపంటలు, త్యాగం, ధనం సమృద్ధిగా నుండు గాక.',
        meaning: 'Showering rice on each other: may children, harvests, generosity and wealth be abundant.',
      },
      {
        name: 'Saptapadi',
        nameTelugu: 'సప్తపది',
        image: 'images/rituals/saptapadi.jpg',
        meaningTelugu: 'ఏడడుగులతో, ఏడు జన్మల అనుబంధానికి పునాది.',
        meaning: 'Seven steps around the sacred fire lay the foundation of a bond for seven lifetimes.',
      },
      {
        name: 'Arundhati Darshanam',
        nameTelugu: 'అరుంధతి',
        image: 'images/rituals/arundhati.jpg',
        meaningTelugu: 'అతివల ఆరాధ్యమూర్తి మహా పతివ్రత అరుంధతి చెంత ఈ వధువునకు స్థానము లభించుగాక.',
        meaning: 'The couple is shown the star Arundhati: may the bride earn a place beside her, the most revered and devoted of wives.',
      },
    ],
    feature: {
      image: 'images/rituals/sita-rama-talambralu.jpg',
      title: 'Muthyala Talambralu',
      titleTelugu: 'ముత్యాల తలంబ్రాలు',
      linesTelugu: ['ఇరువురి తలల నుండి', 'జాలువారినట్లు ఆ జంటకి', 'సిరి సంపదలు పొంగిపొర్లాలని', 'తలంబ్రాలు పోస్తారు'],
      lines: ['Pearl-white rice is showered', 'over each other’s heads,', 'so that wealth and abundance', 'may overflow for the couple.'],
    },
  },

  /* ---------------------------------------------------------- */
  /*  CONTACT — shown next to the RSVP, each with a Call button   */
  /* ---------------------------------------------------------- */
  contacts: [
    { name: 'Kaushik', nameTelugu: 'కౌశిక్', phone: '+1 (669) 306-2675' },
    { name: 'Indira', nameTelugu: 'ఇందిర', phone: '+1 (571) 567-0003' },
  ],

  /* ---------------------------------------------------------- */
  /*  GIFTS                                                      */
  /* ---------------------------------------------------------- */
  gifts: {
    enabled: true,
    eyebrow: 'With Love',
    eyebrowTelugu: 'ప్రేమతో',
    title: 'Gifts',
    titleTelugu: 'కానుకలు',
    text: 'Your presence is the greatest gift. If you would like to give something, a gift card is always welcome.',
    textTelugu: 'మీ రాకే మాకు అతి పెద్ద కానుక. ఏదైనా ఇవ్వాలనుకుంటే, గిఫ్ట్ కార్డ్ ఎప్పుడూ స్వాగతమే.',
    buttonLabel: 'Buy Gift Card',
    buttonLabelTelugu: 'గిఫ్ట్ కార్డ్ కొనండి',
    /** Where the button goes */
    buttonUrl: 'https://www.amazon.com/gift-cards/b?node=2238192011',
    emailNote: 'Sending an eGift card? Please send it to',
    emailNoteTelugu: 'ఈ-గిఫ్ట్ కార్డ్ పంపుతున్నారా? దయచేసి ఈ ఇమెయిల్‌కు పంపండి',
    email: 'kaushiknandula@gmail.com',
  },

  /* ---------------------------------------------------------- */
  /*  RSVP                                                       */
  /* ---------------------------------------------------------- */
  rsvp: {
    enabled: true,
    /**
     * Paste your Google Apps Script Web App URL here
     * (ends in /exec). See "RSVP sheet" in README.md.
     * While empty, the form shows but explains RSVP isn't open yet.
     */
    endpoint: 'https://script.google.com/macros/s/AKfycbxzG0X9PRHS-sdfKS4PwWF1IiFSUt4mhSaC-9BnxK3-R1GJfTIAV4mSC7RxLjQ5HC-TfQ/exec',
    /** ISO date. After this date the form closes. '' = never closes */
    deadlineISO: '',
    /** Printed deadline, e.g. 'January 15, 2027' ('' to hide) */
    deadlineDisplay: '',
    maxGuests: 10,
    askDietary: true,
    /** Questions about the RSVP — '' to hide */
    contactName: '',
    contactPhone: '',
    /** Digits with country code, no + or spaces, e.g. '14085551234' */
    whatsappNumber: '',
  },

  /* ---------------------------------------------------------- */
  /*  IMAGES  ('' = not used; ornaments are drawn in code)       */
  /* ---------------------------------------------------------- */
  images: {
    /** Tap-to-open first screen (tall artwork, about 9:16). '' = plain cream screen */
    intro: 'images/intro-hands.jpg',
    /** The couple walking around the sacred fire, under the names (background faded away) */
    hero: 'images/homam-couple-full.jpg',
    /** Blessings section (a transparent PNG / WebP looks best) */
    kalasam: 'images/kalasam.webp',
    /** Flower garland for the two top corners of the invitation letter (mirrored on the right) */
    floralCorner: 'images/decor/floral-corner.webp',
    /** Lord Ganesha, right after the top picture (above the shlokas) */
    ganesha: 'images/ganesha.webp',
    /** Top of the Saptapadi section: the couple's feet, tied together */
    saptapadiHero: 'images/decor/saptapadi-feet.jpg',
    /** The sacred fire picture at the end of the Saptapadi steps */
    homa: 'images/decor/homa-kundam.png',
    /** Save the Date: Sita & Rama (transparent picture), standing on the gold kolam */
    saveTheDateCouple: 'images/sita-rama.webp',
    kolam: 'images/kolam-gold.png',
    /** Very top of the invitation: Sri Rama parivaram (swings in) */
    banner: 'images/rama-parivaram.jpg',
    /** Softly blurred behind the page on laptops */
    backdrop: 'images/top-mandapam.jpg',
    /** Venue section */
    venue: 'images/temple.jpg',
    couplePhoto: '',
  },

  /* ---------------------------------------------------------- */
  /*  FEATURES  (true / false)                                   */
  /* ---------------------------------------------------------- */
  features: {
    countdown: true,
    addToCalendar: true,
    whatsappShare: true,
    qrCode: true,
    downloadPdf: true,
    /** Rose-petal shower as the invitation fades in */
    floatingPetals: true,
  },
}

type Name = { before: string; name: string; after: string }
export type LetterLine =
  | { kind: 'p' | 'strong'; en: string; te: string }
  | { kind: 'name'; en: Name; te: Name }
  | { kind: 'lines'; en: string[]; te: string[]; signature?: boolean }
  | { kind: 'hosts'; en: Hosts; te: Hosts }
type Hosts = { lead: string; couple: string; groups: { label: string; names: string[] }[] }

export type WeddingConfig = typeof wedding
