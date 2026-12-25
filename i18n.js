(function () {
  const SUPPORTED = ['nl', 'en', 'de', 'fr', 'es'];
  const STORAGE_KEY = 'smart_dac_432_lang';

  const TRANSLATIONS = {
    nl: {
      brand_name: '432 Hz Analoog Geluidslab',
      page_title_home: '432 Hz Analoog Geluidslab v10 — Zuivere 432 Hz Studio & Downloads',
      page_title_guide: 'Uitgebreide Uitleg — 432 Hz Analoog Geluidslab v10, Voorbeeld-afbeelding & DAC-dongle',
      nav_home: '🏠 Start & Downloads',
      nav_app: '🎵 Start App',
      nav_guide: '📖 Uitgebreide Uitleg',
      btn_translate: '🌍 Vertaal',
      tr_title: '🌍 Vertalen naar elke taal wereldwijd',
      tr_desc: 'Kies bovenin direct 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES of 🇳🇱 NL (100% offline). Spreek je een andere taal (bijv. Italiaans, Portugees, Pools, Arabisch, Japans)? Gebruik dan de knop hieronder:',
      tr_btn_web: '🌐 Open deze pagina in mijn eigen taal (Google Translate)',
      tr_local_note: '💡 Tip: zodra deze pagina op een webadres staat, vertaalt deze knop de hele site in 1 klik naar elke taal ter wereld. Op elke PC of telefoon kun je ook altijd rechtsklikken → "Vertalen" gebruiken in Firefox, Chrome, Edge of Safari.',

      hero_badge: '✨ Versie 10 • Zuivere 432 Hz Editie • 100% Offline & Gratis',
      motto_main: 'In den Beginne was er Klank',
      motto_sub: 'Oerenergie van Alle Manifestatie',
      motto_gif_alt: 'Holografische gouden klankmandala in beweging',
      hero_title: '432 Hz Analoog Geluidslab',
      hero_lead:
        'Stem 440Hz af naar 432Hz en laat 432Hz-opnames onaangeroerd — met slimme frequentiedetectie! Verander kille digitale audio in warm, levend en analoog klinkend geluid dankzij de ingebouwde Analoge Klankmotor (Buizen-/Bandwarmte met 4× oversampling, Zacht Hoog-filter & Koptelefoon-Crossfeed), Boventonen-Schermpje, Zuivere WAV-Recorder en Cymatics-Weergave.',

      concise_title: 'Wat deze app doet:',
      concise_more_link: '📖 Lees de uitgebreide toelichting bij alle 20 functies →',
      feat_all_title: 'Wat deze app doet — alle 20 functies op een rij',
      feat_all_intro: 'De <strong>432 Hz Analoog Geluidslab</strong> is veel meer dan een muziekspeler. De app combineert vier werelden in één gratis, 100% offline studio:',
      feat_p1: '<strong>Luisteren:</strong> 440 Hz zuiver afstemmen op 432 Hz (of 1:1 onaangeroerd laten) met de ingebouwde Analoge Klankmotor.',
      feat_p2: '<strong>Zien &amp; vergelijken:</strong> 9 live schermen — van Chladni-zand &amp; Water-Cymatics tot het live contrast tussen losse digitale blauwe puntjes en de vloeiend gevulde analoge klankgolf.',
      feat_p3: '<strong>Harmonie &amp; stemmen:</strong> volg live de 12 noten op het Harmonie- &amp; Notenwiel en oefen of stem met de 432/440 Hz Toonhoogtemeter.',
      feat_p4: '<strong>Maken &amp; opnemen:</strong> ontwerp eigen boventonen met de Synthesizer, vergelijk natuurzuivere akkoorden en neem 100% ongecomprimeerd op in 24-bit WAV.',
      c1_title: '🤖 432 Hz Omvormer & Direct 1:1 (met Bron/Output-meter)',
      c1_desc: 'Meet stil en grondig of een opname op 440 Hz of al op 432 Hz staat, met een live Echte bron-input & Output meter. Muziek in 440 Hz wordt zuiver naar 432 Hz gestemd; 432 Hz, helende klanken en spraak blijven 100% onaangeroerd (Direct 1:1).',
      c2_title: '🔥 Analoge Klankmotor (Buizen, Band, NOS & Crossfeed)',
      c2_desc: 'Verwarm digitale muziek met Buizen- of Studio-bandverzadiging (met 4× oversampling), een Zacht Hoog-filter (NOS) en Natuurlijk Luisteren (koptelefoon-crossfeed) — of schakel alles uit voor een pure 1:1 hardware-route.',
      c3_title: '🌀 Chladni-Zand & Water-Cymatics (4-kant & Rond)',
      c3_desc: 'Zie geluidsgolven en resonanties live tot leven komen op een 4-kantige of ronde trilplaat — als klassiek natuurzand, in meerkleurige paletten of als Water-Cymascoop, inclusief groot scherm en 20 Hz → 2 kHz zand-sweep.',
      c4_title: '🌊 Digitaal vs. Analoog (Voor/Na & Samples → Analoog)',
      c4_desc: 'Vergelijk live ruw (blauw) en analoog (goud) direct over elkaar, schakel naar echte DAC Sinc-reconstructie met losse blauwe puntjes onderin voor contrast, en lees live 3 echte meetbalkjes af (Piek-afronding, Warme boventonen & Hoog-verzachting).',
      c5_title: '🌈 Live Spectrogram (Watervaldiagram)',
      c5_desc: 'Volg alle frequenties (40 Hz – 16 kHz) schuivend door de tijd als kleurkaart met een vaste referentielijn op 432 Hz, 3 kleurpaletten, pauze- en wisknop.',
      c6_title: '🧭 Harmonie- & Notenwiel (12-Tonen)',
      c6_desc: 'Zie live op een 12-tonen cirkel (Chromagram) welke noten en toonsoort er klinken, vrij schakelbaar tussen A4 = 432 Hz en A4 = 440 Hz.',
      c7_title: '📡 Stereoscoop / Fasescoop',
      c7_desc: 'Bekijk live de stereobreedte, links/rechts-balans en fase-correlatie (-1 tot +1) als vloeiende Lissajous-weergave — ook beeldvullend te bekijken.',
      c8_title: '🎤 Zang- & Toonhoogtemeter (432 / 440 Hz)',
      c8_desc: 'Zie direct welke noot en exacte frequentie (Hz) je zingt of speelt met een schuivende cents-meter, vrij schakelbaar tussen 432 Hz en 440 Hz referentie.',
      c9_title: '🎼 Boventonen-Schermpje & Zuivere WAV-Recorder',
      c9_desc: 'Bekijk het volledige boventonen-spectrum (20 Hz – 22+ kHz) van muziek of microfoon en neem 100% ongecomprimeerd op in 24-bit of 16-bit WAV zonder spraakfilters.',
      c10_title: '🎹 Interactieve Boventoon-Synthesizer (f1–8f)',
      c10_desc: 'Speel zelf met een zuivere grondtoon (zoals 108, 216, 432, 440 of 528 Hz) en 8 boventonen, inclusief klankpresets en mono/breed-stereo — direct gekoppeld aan alle live schermen.',
      c11_title: '🎞 Totaal-Golfvorm van de hele track (met afspeellijn)',
      c11_desc: 'Bekijk de volledige golfvorm van het hele muziekbestand in één overzicht en klik ergens op de golf om direct naar dat moment te spoelen.',
      c12_title: '📈 Live Dynamiekmeter (Ademruimte / Crest dB)',
      c12_desc: 'Zie direct onder de Analoge Klankmotor hoe vrij en levendig je muziek ademt (Crest-factor in dB over 3 seconden) — van platgewalst (<7 dB) tot open en levendig (14+ dB).',
      c13_title: '⚡ Directe A/B-Schakelaar (Origineel 440 Hz ↔ 432 Hz)',
      c13_desc: 'Schakel tijdens het luisteren naadloos heen en weer tussen het ongewijzigde origineel (optioneel ook zonder Analoge Motor & EQ) en de 432 Hz-weergave.',
      c14_title: '🖥️ Live PC-Geluid (YouTube / Spotify / PC)',
      c14_desc: 'Stuur live geluid van YouTube, Spotify of je hele computer rechtstreeks door de 432 Hz Analoge Klankmotor, de 10-bands EQ en alle 9 live schermen.',
      c15_title: '💾 432 Hz WAV-Export (omzetten & opslaan)',
      c15_desc: 'Zet je eigen muziekbestanden 100% offline om naar een zuiver, ongecomprimeerd 432 Hz WAV-bestand (16-bit of 24-bit), optioneel inclusief Analoge Klankmotor & EQ.',
      c16_title: '🎧 Binaurale Beats & Warme Ruimtegalm',
      c16_desc: 'Stel in de Synthesizer een binauraal links/rechts frequentieverschil in (Delta, Theta, Alpha, Beta) en voeg natuurlijke akoestische ruimtegalm toe (Studio, Houten Zaal of Kathedraal).',
      c17_title: '⚖️ Natuurzuiver vs. Modern Akkoord-vergelijker',
      c17_desc: 'Hoor en vergelijk met één klik het verschil tussen natuurzuivere intervallen (Just Intonation) en moderne gelijkzwevende stemming op 432 Hz.',
      c18_title: '🎚️ 10-Bands Equalizer (Klassiek & 432 Hz Octaven)',
      c18_desc: 'Volle-breedte 10-bands studio-equalizer met keuze tussen de klassieke ISO-schaal (31 Hz – 16 kHz) en de zuivere 432 Hz-octaafschaal (27 Hz – 13,8 kHz), 6 presets en één-tik 1:1 hardware-bypass.',
      c19_title: '📺 Live 432 Hz Browser-Extensie (YouTube e.a.)',
      c19_desc: 'Luister ook rechtstreeks in je browser op YouTube, SoundCloud, Bandcamp en Vimeo op 432 Hz via het lichte uitbreidingsscript of de browser-extensie.',
      c20_title: '🔒 100% Offline, Privé, 8 Testtracks & 5 Talen',
      c20_desc: 'Geen account, geen tracking en geen internet nodig. Inclusief 8 ingebouwde testtracks, eigen afspeellijsten, web-app én los offline bestand in 5 talen (NL, EN, DE, FR, ES).',
      f9_title: '✨ 432 Hz en de \'Factor 9\'-harmonie',
      f9_desc: 'Waar het 432 Hz \'Factor 9\'-raster zuivere hele getallen, vloeiende octaafverdubbelingen en ononderbroken wiskundige harmonie laat zien (elk getal is precies deelbaar door 9 met cijfersom 9), toont het standaard 440 Hz-raster ongelijke decimalen, verbroken patronen en wiskundige dissonantie — een helder visueel beeld van waarom zoveel luisteraars 432 Hz als rustiger, warmer en samenhangender ervaren.',
      f9_alt: 'Gecorrigeerd 432 Hz Factor 9 raster vergeleken met het standaard 440 Hz raster',
      f9_caption: '<strong>Links (432 Hz Factor 9):</strong> elke stap en octaafverdubbeling blijft een heel getal met cijfersom 9 (inclusief de wiskundige correcties <strong>504</strong>, <strong>648</strong> i.p.v. 643, <strong>468</strong> i.p.v. 456 en <strong>3744</strong> i.p.v. 3755). <strong>Rechts (440 Hz 12-TET):</strong> onregelmatige decimalen zonder Factor 9-symmetrie.',

      cta_open_app: '▶ Open & Installeer 432 Hz App (v10)',
      cta_read_guide: '📖 Uitgebreide uitleg, voorbeeld-afbeelding & DAC-info',
      cta_downloads: '⬇️ Bekijk de 2 download-opties',

      teaser_title: '✨ Uitgelicht: Waarom standaard digitaal geluid vaak "kil en gevoelloos" klinkt',
      teaser_desc:
        'Veel gevoelige luisteraars merken dat moderne digitale muziek vermoeiend, scherp of levenloos aanvoelt — zelfs via goede apparatuur. Bekijk onze uitgebreide uitleg (inclusief duidelijke voorbeeld-afbeelding én antwoord op de vraag of je een DAC-dongle nodig hebt).',
      teaser_btn: 'Bekijk uitleg + voorbeeld-afbeelding →',

      dl_heading: '⬇️ Kies jouw gewenste vorm (2 opties)',
      dl_sub:
        'Beide opties bevatten exact dezelfde v10.8 geluidskwaliteit — inclusief stille meting, Meerkleurig Cymatics-scherm, Boventonen-schermpje (20 Hz–22+ kHz), Zuivere WAV-Recorder, 8 testtracks, eigen afspeellijsten, 10-bands Equalizer en 5 talen.',

      card1_tag: 'Aanbevolen • Android, iPhone & iPad',
      card1_title: '1. Direct als App installeren (Web-App)',
      card1_desc:
        'De makkelijkste en beste keuze voor smartphone en tablet (werkt ook op computer). Eén tik om toe te voegen aan je startscherm — daarna werkt hij 100% offline met eigen icoon.',
      card1_li1: 'Android (Firefox / Chrome): tik op ⋮ → App installeren',
      card1_li2: 'iPhone / iPad (Safari): tik op Delen → Zet op beginscherm',
      card1_li3: 'Slaat eigen afspeellijsten betrouwbaar op, Cymatics, WAV-recorder & 100% offline',
      card1_btn: '🚀 Open & Installeer App (v10.8)',

      card2_tag: 'Computer & Delen • Windows, Mac & Linux',
      card2_title: '2. Los Offline Bestand (.html)',
      card2_desc:
        'De volledige speler + Analoge Klankmotor + 9 live schermen + Zuivere WAV-Recorder in één zelfstandig bestand (~775 KB) met 100% ongewijzigde geluidskwaliteit. Ideaal voor computer of om door te sturen.',
      card2_li1: 'Windows, Mac & Linux: gewoon dubbelklikken — opent direct in je browser',
      card2_li2: '100% zelfstandig — geen internet, geen uitpakken en geen installatie nodig',
      card2_li3: 'Volledige geluidskwaliteit, 8 testtracks (incl. 3 Cymatics), 10-bands EQ & 5 talen',
      card2_btn: '⬇️ Download 432Hz_Smart_DAC_v10_Offline.html',
      dl_extras_hint: 'Op zoek naar extra opties (Linux PC-pakket of Firefox Android YouTube-script)?',
      dl_extras_link: 'Bekijk ze onderaan 📖 Uitgebreide Uitleg →',

      bf_title: '🌐 Verschillen tussen browsers & samen verbeteren',
      bf_intro: 'Omdat elke browser en elk apparaat audio op zijn eigen manier verwerkt, kunnen er kleine verschillen in weergave zijn:',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android):</strong> ondersteunen de volledige app, de 8 ingebouwde testtracks, de 10-bands Equalizer en vloeiende 1.0x 432 Hz WAV-weergave.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac):</strong> op iPhone en iPad blijft het volume altijd gekoppeld aan de fysieke volumeknoppen aan de zijkant van het toestel. Soms vraagt Safari na de korte meting om nog één tik op Afspelen.',
      bf_li3: '<strong>Oudere apparaten of andere browsers:</strong> luister je naar heel grote MP3-bestanden of gebruik je een andere browser en valt je iets op in de klank of vloeiendheid?',
      bf_invite: '🤝 <strong>Help ons de app ook voor jouw browser perfect te maken!</strong> Merk je op jouw telefoon, computer of browser een verschil of heb je een vraag? Plaats gerust een berichtje hieronder bij de reacties (vermeld liefst even welk apparaat en welke browser je gebruikt) — dan kijk ik er samen met mijn AI-assistent naar om het ook voor jou te verbeteren!',
      cmt_title: '💬 Reacties, vragen & verbeterpunten',
      cmt_desc: 'Deel hieronder gerust je luisterervaring, vragen of suggesties in je eigen taal — elk bericht helpt ons om de app voor jouw apparaat en browser nog beter te maken.',

      footer_text: '432 Hz Analoog Geluidslab v10 • Vrij, 100% offline en zonder advertenties of dataverzameling.',
      footer_collab: '✨ Met zorg ontstaan in samenwerking met <strong>Antigravity AI</strong>, gekoppeld aan andere slimme AI-applicaties — samen gebouwd om digitale muziek weer warm, zuiver en levend te laten klinken.',

      // ===== UITLEGPAGINA =====
      guide_badge: '📖 Achtergronden, Voorbeeld-afbeelding, DAC-dongle & Handleiding',
      guide_title: 'Alles over de 432 Hz Analoog Geluidslab (v10)',
      guide_lead:
        'Waarom klinkt muziek soms warm, ruimtelijk en ontspannend — en op andere momenten hard, vlak of vermoeiend? Op deze pagina leggen we alle muzikale en technische aspecten in begrijpelijke taal uit, met een duidelijke voorbeeld-afbeelding.',

      hl_badge: '✨ Belangrijkste inzicht • Uitgelicht',
      hl_title: 'Waarom standaard digitaal geluid vaak "kil en gevoelloos" klinkt',
      hl_intro:
        'Veel muzikanten, klanktherapeuten en gevoelige luisteraars merken direct verschil tussen een levend instrument (of een warme analoge opname) en doorsnee digitaal geluid uit een telefoon of computer. Dat is geen inbeelding — kijk maar naar het verschil in de afbeelding hieronder en de vier concrete oorzaken:',
      visual_alt: 'Visuele vergelijking tussen kil afgeplat digitaal geluid en warm vloeiend 432 Hz geluid',
      legend_cold: '<strong>🔴 Boven — Standaard digitaal geluid:</strong> hoekige trapjes, platgesneden toppen tegen het plafond (clipping) en weggeknipte boventonen zorgen voor hardheid en luistermoeheid.',
      legend_warm: '<strong>🟢 Onder — Zuiver 432 Hz Analoog Geluidslab geluid:</strong> vloeiende, organische golven met intacte warme boventonen en vrije ademruimte onder het plafond.',
      hl_p1_title: '1. Weggeknipte boventonen (MP3 & streaming)',
      hl_p1_desc:
        'Om bestanden klein te maken gooien compressieformaten zoals MP3 en streamingdiensten de allerzachtste boventonen, lucht en natuurlijke nagalm weg. Juist die fijne micro-details geven stemmen, snaren en klankschalen hun emotionele warmte en diepte.',
      hl_p2_title: '2. Platgewalste dynamiek & digitaal vastlopen (clipping)',
      hl_p2_desc:
        'In moderne opnames wordt het volume vaak zó hard opgedraaid (de "Loudness War") dat de ademruimte tussen zacht en luid verdwijnt en de golftoppen letterlijk worden afgesneden. Dat veroorzaakt onnatuurlijke, scherpe bijtonen die je zenuwstelsel ongemerkt vermoeien.',
      hl_p3_title: '3. Ruwe software-mixers & slordige omzetting',
      hl_p3_desc:
        'Standaard apps en besturingssystemen persen muziek vaak door meerdere software-stappen en goedkope resamplers heen. Daardoor vervagen subtiele fase-relaties: de klank verliest zijn natuurlijke ronding en gaat vlak en "blikkerig" klinken.',
      hl_p4_title: '4. De gespannen 440 Hz-norm vs. de rust van 432 Hz',
      hl_p4_desc:
        'De moderne concertstemming A4 = 440 Hz ligt iets hoger (31,77 cents) dan A4 = 432 Hz. Veel luisteraars ervaren 440 Hz op den duur als net wat scherper en rustelozer, terwijl 432 Hz warmer, zachter en organischer in het lichaam en gehoor valt.',

      sec1_title: '🎵 1. Hoe werkt 440 Hz ↔ 432 Hz — en waarom blijft 432 Hz altijd 1-op-1?',
      sec1_p1:
        'De meeste pop-, film- en klassieke opnames zijn gestemd op A4 = 440 Hz. Om ze zuiver naar A4 = 432 Hz te brengen, verlaagt de speler de weergavesnelheid exact met de wiskundige verhouding 432 / 440 (0,981818..., oftewel -31,77 cents), zónder kunstmatige "pitch-shift" knip-en-plak effecten. Dat werkt precies zoals een langspeelplaat iets rustiger draaien: vloeiend, organisch en zonder digitale bijgeluiden.',
      sec1_p2:
        'Minstens zo belangrijk: heb je muziek die al op 432 Hz is opgenomen, of speciale helende frequenties (zoals solfeggio, klankschalen, binaural beats) of gesproken woord? Dan laat de automatische detector die 100% met rust (Direct 1:1), zodat een 432 Hz-opname nóóit per ongeluk omlaag wordt getrokken naar 424 Hz!',

      sec2_title: '🛡️ 2. De techniek achter v10 (grondige meting & zuivere route)',
      sec2_li1:
        '<strong>Grondige stille achtergrond-meting over meerdere punten:</strong> Zodra je een nummer kiest, analyseert v10 stil op de achtergrond een langer stuk én meerdere meetpunten vanaf het begin van het nummer (tot 18 krachtige 16.384-punts metingen met meerderheidsstemming). Daardoor wordt een kort zacht intro niet verkeerd ingeschat en klopt de keuze tussen 440 Hz en 432 Hz meteen — zonder het geluid ooit te onderbreken.',
      sec2_li2:
        '<strong>Directe Hardware-Route bij EQ Uit:</strong> Wanneer de 10-bands Equalizer uit staat, gaat het geluid op je telefoon rechtstreeks via het zuivere hardware-pad naar je DAC of koptelefoon — zonder overbodige software-omwegen.',
      sec2_li4:
        '<strong>8 Ingebouwde Testtracks & Boventoon-Synthesizer:</strong> Test direct op het gehoor én zichtbaar op de schermen hoe een 440 Hz-klankschaal automatisch naar 432 Hz zakt, een 432 Hz-opname 1:1 blijft, en hoe 20 Hz → 2 kHz Chladni-zandpatronen ontstaan.',

      dac_title: '🔌 3. Heb je een aparte DAC-dongle nodig?',
      dac_lead:
        '<strong>Kort antwoord: Nee, het is niet verplicht!</strong> Het 432 Hz Analoog Geluidslab werkt direct uit de doos op elke smartphone, tablet of computer — met ingebouwde luidsprekers, gewone oordopjes, een koptelefoon of Bluetooth.',
      dac_li1:
        '<strong>Wanneer is een USB-C DAC-dongle wél een mooie plus?</strong> Veel nieuwere telefoons hebben geen 3,5 mm koptelefoonaansluiting meer. Met een kleine, betaalbare <strong>USB-C naar 3,5 mm DAC-dongle</strong> (al vanaf ca. €10–€35) sluit je een goede bedrade koptelefoon aan en omzeil je de extra compressie van Bluetooth.',
      dac_li2:
        '<strong>Voor fijnproevers & klanktherapie:</strong> Luister je vaak naar verliesvrije opnames (FLAC / WAV), klankschalen of subtiele boventonen? Dan geeft een goede externe USB-DAC (of een telefoon met ingebouwde Hi-Fi / Quad DAC) vaak een nog stillere achtergrond en merkbaar meer rust en ruimtelijkheid.',
      dac_li3:
        '<strong>Op laptop of PC:</strong> De gewone koptelefoon- of lijnuitgang van je computer werkt meestal al heel goed; alleen als je lichte ruis uit de computer zelf hoort bij gevoelige koptelefoons, brengt een externe USB-DAC extra stilte.',
      dac_analog_note:
        '✨ <strong>Over digitaal vs. echt analoog:</strong> Hoewel een DAC in de kern een substituut blijft voor echt analoog geluid, is een zuivere, goed afgestemde weergave zó natuurlijk en vloeiend dat dit verschil zelfs door zeer fijnhorende mensen niet wordt opgemerkt.',

      sec3_title: '🎧 4. Praktische tips voor het warmste, meest levende geluid',
      sec3_li1:
        '<strong>Kies bij voorkeur FLAC of WAV boven lage-bitrate MP3:</strong> Ongecomprimeerde of verliesvrije opnames behouden alle fijne boventonen en ruimtelijkheid.',
      sec3_li2:
        '<strong>Gebruik waar mogelijk een kabel boven Bluetooth:</strong> Bluetooth comprimeert het geluid onderweg opnieuw. Een goede bedrade koptelefoon laat de warmte het allermooist horen.',
      sec3_li3:
        '<strong>Let op te hard opgenomen bronbestanden:</strong> Als een originele opname zelf al hard is overstuurd (geclipt), kan geen enkele speler dat volledig ongedaan maken — maar v10 zorgt er wel voor dat er geen extra vervorming bijkomt.',
      sec3_li4:
        '<strong>Gebruik de 10-bands Equalizer subtiel:</strong> Kleine aanpassingen (bijv. stand "Warm" of -1 tot +3 dB) klinken het natuurlijkst. Zet de EQ uit voor de puurste 1-op-1 weergave.',

      sec4_title: '🔒 5. Volledige vrijheid & privacy',
      sec4_p1:
        'Het 432 Hz Analoog Geluidslab v10 draait 100% lokaal op jouw eigen apparaat. Er worden geen bestanden geüpload, er zijn geen accounts, geen advertenties en geen trackers. Na installatie werkt de app zelfs in vliegtuigstand.',

      yt_title: '📺 Live 432 Hz op YouTube, SoundCloud, Bandcamp & Vimeo (Browser-extensie & Uitbreidingsscript)',
      yt_intro:
        'De <strong>online web-app</strong> (en het losse offline <code>.html</code>-bestand) is gemaakt voor je <strong>eigen audiobestanden</strong> op je telefoon of computer. Wil je daarnaast muziek rechtstreeks op <strong>YouTube, SoundCloud, Bandcamp en Vimeo</strong> op 432 Hz beluisteren zonder iets te hoeven downloaden? Gebruik dan het <strong>kleine uitbreidingsscript</strong> of onze <strong>browser-extensie</strong>:',
      yt_feat2:
        '<strong>Reclame-slim &amp; eenvoudig bedienen:</strong> wacht bij YouTube-reclames netjes tot de echte video begint. Via het subtiele zwevende knopje <strong>🎵 432 Hz</strong> (of het werkbalk-icoontje) kies je altijd tussen <em>Automatisch</em>, <em>Altijd 440 → 432 Hz</em> of <em>Direct 1:1</em>.',
      yt_compat_ok_title: '✅ Ondersteunde browsers',
      yt_compat_ok_1:
        '<strong>PC / Laptop (Windows, Mac &amp; Linux):</strong> Chrome, Edge, Brave, Opera, Vivaldi én Firefox.',
      yt_compat_ok_2:
        '<strong>Telefoon / Tablet (Android):</strong> <strong>Firefox voor Android</strong> (gratis in de Play Store).',
      yt_compat_warn_title: '⚠️ Uitzonderingen',
      yt_compat_warn_1:
        '<strong>Chrome op telefoon (Android &amp; iPhone):</strong> mobiele Chrome blokkeert browser-extensies en scripts. <em>Oplossing op Android:</em> installeer de gratis <strong>Firefox</strong>-browser en open YouTube daar.',
      yt_compat_warn_2:
        '<strong>Safari (Mac, iPhone &amp; iPad):</strong> Apple ondersteunt deze standaard browser-extensies en scripts niet in Safari. <em>(De 432 Hz Analoog Geluidslab Web-App voor eigen audiobestanden werkt uiteraard wél op Safari!)</em>',
      yt_opt_a_title: '📜 Optie A — Klein uitbreidingsscript (.user.js) — Ideaal voor Firefox (PC & Android)',
      yt_opt_a_desc:
        'De makkelijkste blijvende manier op Firefox Android (en werkt ook op Firefox, Chrome, Edge, Brave, Opera en Vivaldi op PC):',
      yt_opt_a_s1:
        'Installeer éénmalig de gratis add-on <strong>Violentmonkey</strong> (of <strong>Tampermonkey</strong>) in Firefox (PC of Android) of in je pc-browser.',
      yt_opt_a_s2:
        'Klik hieronder op <strong>Download Uitbreidingsscript (.user.js)</strong>.',
      yt_opt_a_s3:
        'Open het gedownloade bestand met Violentmonkey/Tampermonkey (of klik in Violentmonkey op <strong>+ → Nieuw script / Importeren</strong>) en bevestig met <strong>Installeren</strong>.',
      yt_opt_a_s4:
        'Open YouTube, SoundCloud, Bandcamp of Vimeo — rechtsonder verschijnt direct het <strong>🎵 432 Hz</strong>-knopje en de slimme detectie werkt automatisch!',
      yt_btn_script: '⬇️ Download Uitbreidingsscript (.user.js)',
      yt_opt_b_title: '🧩 Optie B — Browser-extensie (Chrome, Edge, Brave, Opera, Vivaldi op PC & Firefox PC)',
      yt_opt_b_desc:
        'Met werkbalk-icoontje én zwevend 432 Hz-knopje. Werkt direct op YouTube, SoundCloud, Bandcamp en Vimeo:',
      yt_opt_b_s1:
        'Download het zip-bestand hieronder en <strong>pak het uit</strong> naar een vaste map op je computer.',
      yt_opt_b_s2:
        '<strong>Chrome / Brave / Opera / Vivaldi:</strong> open <code>chrome://extensions</code> (in <strong>Edge</strong>: <code>edge://extensions</code>) en zet rechtsboven <strong>Ontwikkelaarsmodus</strong> aan.',
      yt_opt_b_s3:
        'Klik op <strong>Uitgepakte extensie laden</strong> en kies de uitgepakte map. <em>(In Firefox PC: open <code>about:debugging#/runtime/this-firefox</code> → <strong>Tijdelijke add-on laden</strong> → kies <code>manifest.json</code>.)</em>',
      yt_opt_b_s4:
        'Open YouTube, SoundCloud, Bandcamp of Vimeo en start een nummer — je ziet direct het <strong>🎵 432 Hz</strong>-knopje werken!',
      yt_btn_ext: '⬇️ Download Browser-Extensie (.zip)',
      yt_store_note:
        '🚀 <strong>Binnenkort met één klik "Toevoegen aan browser":</strong> het extensiepakket is al volledig klaar voor de officiële Firefox Add-ons winkel (PC + Android) en Chrome Web Store / Edge Add-ons. Tot die winkelknop live staat kun je het uitbreidingsscript en de extensie hierboven al direct gebruiken.',

      extras_title: '⚙️ Extra’s voor gevorderden (optioneel)',
      extras_desc:
        'Voor bijna iedereen zijn de 2 opties op de startpagina alles wat je nodig hebt. Gebruik je Linux Mint/Ubuntu of wil je YouTube in Firefox Android op 432 Hz luisteren? Dan vind je hieronder twee kleine extra’s:',
      extras_btn_lin: '🐧 Linux PC Pakket (.zip) — Desktop-app & PipeWire DAC',
      extras_btn_yt: '📺 YouTube 432 Hz Script (.user.js) — Firefox Android',

      guide_cta_app: '▶ Open de 432 Hz Analoog Geluidslab (v10)',
      guide_cta_home: '← Terug naar Start & Downloads'
    },

    en: {
      brand_name: '432 Hz Analog Audio Lab',
      page_title_home: '432 Hz Analog Audio Lab v10 — Pure 432 Hz Studio & Downloads',
      page_title_guide: 'In-Depth Guide — 432 Hz Analog Audio Lab v10, Visual Example & DAC Dongle Info',
      nav_home: '🏠 Home & Downloads',
      nav_app: '🎵 Launch App',
      nav_guide: '📖 In-Depth Guide',
      btn_translate: '🌍 Translate',
      tr_title: '🌍 Translate to any language worldwide',
      tr_desc: 'Switch directly to 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES, or 🇳🇱 NL above (100% offline). Reading from another country or language (Italian, Portuguese, Polish, Arabic, Japanese, etc.)? Use the button below:',
      tr_btn_web: '🌐 Open this page in my language (Google Translate)',
      tr_local_note: '💡 Tip: once published online, this button translates the entire site into any language worldwide in 1 click. On any PC or phone you can also right-click → "Translate" in Firefox, Chrome, Edge, or Safari.',

      hero_badge: '✨ Version 10 • Pure 432 Hz Edition • 100% Offline & Free',
      motto_main: 'In the Beginning was Sound',
      motto_sub: 'Foundational Energy of All Manifestation',
      motto_gif_alt: 'Holographic golden sound mandala in motion',
      hero_title: '432 Hz Analog Audio Lab',
      hero_lead:
        'Drop 440Hz to 432Hz, leave 432Hz tracks untouched — with smart frequency detection! Transform cold digital audio into warm, living, analog-sounding playback with the built-in Analog Sound Engine (Tube/Tape warmth with 4× oversampling, Soft High Filter & Headphone Crossfeed), Harmonics Analyzer, Pure WAV Recorder, and Cymatics Display.',

      concise_title: 'What this app does:',
      concise_more_link: '📖 Read the full explanation of all 20 features →',
      feat_all_title: 'What this app does — all 20 features explained',
      feat_all_intro: 'The <strong>432 Hz Analog Audio Lab</strong> is much more than a music player. It brings four worlds together in one free, 100% offline studio:',
      feat_p1: '<strong>Listen:</strong> smoothly tune 440 Hz to 432 Hz (or pass 432 Hz &amp; healing tones 1:1 untouched) with the built-in Analog Sound Engine.',
      feat_p2: '<strong>See &amp; compare:</strong> 9 live screens — from Chladni Sand &amp; Water Cymatics to the live contrast between discrete digital blue dots and the smoothly filled analog wave.',
      feat_p3: '<strong>Harmony &amp; tuning:</strong> follow all 12 notes live on the Harmony &amp; Note Wheel and practice or tune with the 432/440 Hz Pitch Tuner.',
      feat_p4: '<strong>Create &amp; record:</strong> shape custom overtones with the Synthesizer, compare Just vs. Equal chords, and record 100% uncompressed 24-bit WAV.',
      c1_title: '🤖 432 Hz Converter & Direct 1:1 (with Raw/Output Meter)',
      c1_desc: 'Silently analyzes whether a recording is tuned to 440 Hz or already in 432 Hz, shown on a live Raw Input & Output meter. Tunes 440 Hz music cleanly to 432 Hz without artificial pitch-shifting, while leaving 432 Hz, healing frequencies, and speech 100% untouched (Direct 1:1).',
      c2_title: '🔥 Analog Sound Engine (Tube, Tape, NOS & Crossfeed)',
      c2_desc: 'Warm up digital audio with Tube or Studio Tape saturation (4× oversampling), a Soft High Filter (NOS), and Natural Listening (headphone crossfeed) — or switch everything off for a pure 1:1 hardware path.',
      c3_title: '🌀 Chladni Sand & Water Cymatics (4-Sided & Round)',
      c3_desc: 'Watch sound waves and resonances form live on a 4-sided or round vibrating plate — as classic natural sand, multi-color palettes, or Water CymaScope, with fullscreen mode and a 20 Hz → 2 kHz sand sweep.',
      c4_title: '🌊 Digital vs. Analog (Before/After & Samples → Analog)',
      c4_desc: 'Compare raw (blue) and analog (gold) overlaid live, switch to true DAC Sinc reconstruction with isolated blue digital dots below for contrast, and watch 3 real live meters (Peak Softening, Warm Harmonics & High Softening).',
      c5_title: '🌈 Live Spectrogram (Waterfall Display)',
      c5_desc: 'Watch the full frequency spectrum (40 Hz – 16 kHz) scroll live over time as a color heatmap with a 432 Hz reference guide, 3 color palettes, pause, and clear controls.',
      c6_title: '🧭 Harmony & Note Wheel (12-Tone)',
      c6_desc: 'See which musical notes and key are sounding live on a 12-tone Chromagram wheel, switchable between A4 = 432 Hz and A4 = 440 Hz.',
      c7_title: '📡 Stereoscope / Phase Scope',
      c7_desc: 'Inspect live stereo width, left/right balance, and phase correlation (-1 to +1) in a smooth Lissajous vectorscope — including its own fullscreen view.',
      c8_title: '🎤 Vocal & Pitch Tuner (432 / 440 Hz)',
      c8_desc: 'See the exact musical note, frequency (Hz), and cents offset of your voice or instrument live on a smooth tuner bar, switchable between 432 Hz and 440 Hz reference.',
      c9_title: '🎼 Harmonics Analyzer & Pure WAV Recorder',
      c9_desc: 'Inspect the full overtone spectrum (20 Hz – 22+ kHz) from music or microphone, and record 100% uncompressed 24-bit or 16-bit WAV with all voice filters disabled.',
      c10_title: '🎹 Interactive Harmonic Synthesizer (f1–8f)',
      c10_desc: 'Explore a pure fundamental (108, 216, 432, 440, 528 Hz or custom) plus 8 overtone sliders, sound presets, and mono/wide stereo — driving every live visualizer in real time.',
      c11_title: '🎞 Full Track Waveform Overview (with playhead)',
      c11_desc: 'View the entire waveform of your track in one overview and click anywhere to jump straight to that moment.',
      c12_title: '📈 Live Dynamics Meter (Breathing Room / Crest dB)',
      c12_desc: 'See directly below the Analog Sound Engine how openly your music breathes (3-second Crest factor in dB) — from crushed (<7 dB) to open and alive (14+ dB).',
      c13_title: '⚡ Instant A/B Switch (Original 440 Hz ↔ 432 Hz)',
      c13_desc: 'Flip seamlessly back and forth between the unchanged original (optionally bypassing Analog Engine & EQ too) and 432 Hz playback while listening.',
      c14_title: '🖥️ Live PC Audio (YouTube / Spotify / PC)',
      c14_desc: 'Route live audio from YouTube, Spotify, or your computer straight through the 432 Hz Analog Sound Engine, 10-band EQ, and all 9 live screens.',
      c15_title: '💾 432 Hz WAV Export (Convert & Save)',
      c15_desc: 'Convert your own tracks 100% offline into pure, uncompressed 432 Hz WAV files (16-bit or 24-bit), optionally including Analog Sound Engine & EQ.',
      c16_title: '🎧 Binaural Beats & Warm Room Reverb',
      c16_desc: 'Dial in a binaural left/right frequency offset in the Synthesizer (Delta, Theta, Alpha, Beta) and add natural acoustic room reverb (Studio, Wood Hall, or Cathedral).',
      c17_title: '⚖️ Just Intonation vs. Equal Temperament Comparator',
      c17_desc: 'Compare pure harmonic intervals (Just Intonation) against modern equal temperament at 432 Hz in one click so you can hear the beating disappear.',
      c18_title: '🎚️ 10-Band Equalizer (Classic & 432 Hz Octaves)',
      c18_desc: 'Full-width 10-band studio equalizer switchable between the classic ISO scale (31 Hz – 16 kHz) and pure 432 Hz Factor-9 octaves (27 Hz – 13.8 kHz), with 6 presets and one-tap 1:1 hardware bypass.',
      c19_title: '📺 Live 432 Hz Browser Extension (YouTube & more)',
      c19_desc: 'Listen directly in 432 Hz on YouTube, SoundCloud, Bandcamp, and Vimeo using our lightweight userscript or browser extension.',
      c20_title: '🔒 100% Offline, Private, 8 Test Tracks & 5 Languages',
      c20_desc: 'No accounts, no tracking, and no internet required. Includes 8 built-in test tracks, custom playlists, web app & single offline file in 5 languages (EN, NL, DE, FR, ES).',
      f9_title: '✨ 432Hz and \'the Factor 9\' harmony',
      f9_desc: 'Where the 432 Hz \'Factor 9\' grid reveals pure whole numbers, clean octave doublings, and unbroken mathematical harmony (every value divides cleanly by 9 with a digit sum of 9), the 440 Hz grid produces irregular decimals, fragmented patterns, and mathematical dissonance — a clear visual reflection of why so many listeners experience 432 Hz as calmer, warmer, and more cohesive.',
      f9_alt: 'Corrected 432 Hz Factor 9 Grid compared with the standard 440 Hz grid',
      f9_caption: '<strong>Left (432 Hz Factor 9):</strong> every step and octave doubling remains a clean whole number with digit sum 9 (including the corrected values <strong>504</strong>, <strong>648</strong> instead of 643, <strong>468</strong> instead of 456, and <strong>3744</strong> instead of 3755). <strong>Right (440 Hz 12-TET):</strong> uneven decimals with no Factor 9 symmetry.',

      cta_open_app: '▶ Open & Install 432 Hz App (v10)',
      cta_read_guide: '📖 In-depth guide, visual example & DAC dongle info',
      cta_downloads: '⬇️ See the 2 download options',

      teaser_title: '✨ Highlight: Why standard digital audio often sounds "cold and lifeless"',
      teaser_desc:
        'Many sensitive listeners and musicians feel that everyday digital audio sounds harsh, flat, or fatiguing — even on good speakers or headphones. Explore our in-depth guide, including a clear visual waveform comparison and whether or not you need a DAC dongle.',
      teaser_btn: 'View guide + visual example →',

      dl_heading: '⬇️ Choose your preferred format (2 options)',
      dl_sub:
        'Both options deliver the exact same v10.8 audio quality — with silent analysis, Multi-Color Cymatics Screen, Harmonics Analyzer (20 Hz–22+ kHz), Pure WAV Recorder, 8 test tracks, custom playlists, 10-band EQ, and 5 languages.',

      card1_tag: 'Recommended • Android, iPhone & iPad',
      card1_title: '1. Install directly as an App (Web App)',
      card1_desc:
        'The easiest and best choice for phones and tablets (works on computers too). One tap adds it to your home screen — after that it runs 100% offline with its own icon.',
      card1_li1: 'Android (Firefox / Chrome): tap ⋮ → Install App / Add to Home Screen',
      card1_li2: 'iPhone / iPad (Safari): tap Share → Add to Home Screen',
      card1_li3: 'Reliably saves playlists, Multi-Color Cymatics, Pure WAV Recorder & 100% offline',
      card1_btn: '🚀 Open & Install App (v10.8)',

      card2_tag: 'Desktop & Sharing • Windows, Mac & Linux',
      card2_title: '2. Single Offline File (.html)',
      card2_desc:
        'The complete player + Analog Sound Engine + 9 live screens + Pure WAV Recorder inside one self-contained file (~775 KB) with 100% full audio quality. Ideal for computers or sharing.',
      card2_li1: 'Windows, Mac & Linux: simply double-click — opens right in your browser',
      card2_li2: '100% standalone — no internet, no unzipping, and no installation needed',
      card2_li3: 'Full sound quality, 8 test tracks (incl. 3 Cymatics), 10-band EQ & 5 languages',
      card2_btn: '⬇️ Download 432Hz_Smart_DAC_v10_Offline.html',
      dl_extras_hint: 'Looking for advanced extras (Linux PC package or Firefox Android YouTube script)?',
      dl_extras_link: 'Find them at the bottom of 📖 In-Depth Guide →',

      bf_title: '🌐 Differences between browsers & improving together',
      bf_intro: 'Because every browser and device handles audio slightly differently, you may notice small differences in playback:',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android):</strong> full support for the app, the 8 built-in test tracks, the 10-band Equalizer, and smooth 1.0x 432 Hz WAV playback.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac):</strong> on iPhone and iPad, Apple keeps master volume tied to the physical side buttons. Occasionally Safari may ask for one extra tap on Play after a quick silent analysis.',
      bf_li3: '<strong>Older devices or other browsers:</strong> listening to very large MP3 files or using another browser and noticing any difference in clarity or smoothness?',
      bf_invite: '🤝 <strong>Help us make the app great on your browser too!</strong> If you notice anything unusual on your phone, computer, or browser — or have a suggestion — feel free to leave a comment below (mentioning your device and browser helps a lot), and I will gladly work with my AI assistant to improve it for your setup!',
      cmt_title: '💬 Comments, questions & feedback',
      cmt_desc: 'Feel free to share your listening impressions, questions, or suggestions below in your own language — every message helps us improve the app for your device and browser.',

      footer_text: '432 Hz Analog Audio Lab v10 • Free, 100% offline, with zero ads or data collection.',
      footer_collab: '✨ Crafted in collaboration with <strong>Antigravity AI</strong>, connected with other smart AI applications — created together to bring warmth, clarity, and life back to digital music.',

      guide_badge: '📖 Background, Visual Comparison, DAC Dongle & Listening Guide',
      guide_title: 'Everything about the 432 Hz Analog Audio Lab (v10)',
      guide_lead:
        'Why does music sometimes feel warm, spacious, and deeply restorative — while at other times digital playback feels sterile, harsh, or tiring? Here we explain every musical and technical aspect clearly, with a visual waveform comparison.',

      hl_badge: '✨ Key Insight • Highlight',
      hl_title: 'Why standard digital audio often sounds "cold and lifeless"',
      hl_intro:
        'Musicians, sound healers, and attentive listeners immediately notice the difference between a living acoustic instrument (or a well-crafted analog recording) and typical digital playback from a phone or computer. That feeling is very real — see the visual comparison below and the four concrete causes:',
      visual_alt: 'Visual comparison between harsh clipped digital audio and warm smooth 432 Hz audio',
      legend_cold: '<strong>🔴 Top — Standard digital playback:</strong> stepped edges, flat-clipped peaks slamming into the digital ceiling, and stripped harmonics create harshness and listener fatigue.',
      legend_warm: '<strong>🟢 Bottom — Pure 432 Hz Analog Audio Lab sound:</strong> smooth organic waves with intact warm overtones and generous breathing room below the ceiling.',
      hl_p1_title: '1. Stripped-away overtones (MP3 & streaming compression)',
      hl_p1_desc:
        'To shrink file sizes, lossy formats like MP3 and streaming services discard delicate upper harmonics, air, and natural room decay. Yet those subtle micro-details are precisely what give voices, strings, and singing bowls their living warmth and emotional resonance.',
      hl_p2_title: '2. Crushed dynamics & digital clipping',
      hl_p2_desc:
        'Many modern recordings are pushed so loud (the "Loudness War") that natural breathing room disappears and wave peaks are literally chopped flat at 0 dBFS. Those clipped edges generate unnatural, brittle high-frequency harmonics that quietly fatigue the ear and nervous system.',
      hl_p3_title: '3. Rough software mixers & sloppy resampling',
      hl_p3_desc:
        'Everyday operating systems and browser players routinely pass audio through multiple software mixers and low-precision resamplers. This smears subtle phase relationships between harmonics, leaving the sound flat, glassy, and emotionally distant.',
      hl_p4_title: '4. The brighter 440 Hz standard vs. the warmth of 432 Hz',
      hl_p4_desc:
        'Modern concert pitch A4 = 440 Hz sits slightly higher (31.77 cents) than A4 = 432 Hz. Many listeners perceive 440 Hz as slightly more tense or edgy over long sessions, whereas 432 Hz feels calmer, fuller, and more organically grounded.',

      sec1_title: '🎵 1. How 440 Hz ↔ 432 Hz works — and why 432 Hz always stays 1:1',
      sec1_p1:
        'Most commercial music is tuned to A4 = 440 Hz. To bring it accurately to A4 = 432 Hz, the player lowers playback speed by the exact mathematical ratio 432 / 440 (0.981818..., or -31.77 cents) without artificial time-stretching or granular pitch-shift artifacts. It behaves just like gently slowing an analog tape or vinyl record: completely fluid, coherent, and organic.',
      sec1_p2:
        'Equally important: if you play music that is already tuned to 432 Hz, specialized sound-healing frequencies (solfeggio, crystal bowls, binaural tones), or spoken voice, the automatic detector leaves it 100% untouched (Direct 1:1) — so a true 432 Hz recording is never accidentally shifted down to 424 Hz.',

      sec2_title: '🛡️ 2. Inside v10 (deeper multi-point analysis & pure hardware route)',
      sec2_li1:
        '<strong>Longer, multi-point silent background analysis:</strong> When you load a track, v10 silently analyzes a longer window across multiple points from the start of the file (up to 18 high-resolution 16,384-point FFT frames with consensus voting). That prevents a brief quiet intro from being misread and locks accurately between 440 Hz and 432 Hz — without ever interrupting playback.',
      sec2_li2:
        '<strong>Direct Hardware Route when EQ is Off:</strong> With the 10-band Equalizer turned off, mobile playback takes the clean direct hardware path to your phone DAC or headphones — zero unnecessary WebAudio processing.',
      sec2_li4:
        '<strong>8 Built-in Test Tracks & Harmonic Synthesizer:</strong> Verify live by ear and on the visualizers how a 440 Hz singing bowl tunes cleanly down to 432 Hz, a 432 Hz track stays 1:1, and how 20 Hz → 2 kHz Chladni sand patterns form.',

      dac_title: '🔌 3. Do you need a separate DAC dongle?',
      dac_lead:
        '<strong>Short answer: No, it is not required!</strong> The 432 Hz Analog Audio Lab works straight out of the box on any smartphone, tablet, or computer — with built-in speakers, regular earbuds, wired headphones, or Bluetooth.',
      dac_li1:
        '<strong>When is a USB-C DAC dongle a worthwhile upgrade?</strong> Many newer phones no longer have a 3.5 mm headphone jack. A compact, affordable <strong>USB-C to 3.5 mm DAC dongle</strong> (starting around $10–$35) lets you plug in quality wired headphones and bypass Bluetooth re-compression.',
      dac_li2:
        '<strong>For discerning ears & sound healing:</strong> When listening to lossless recordings (FLAC / WAV), singing bowls, or delicate overtones, a clean external USB DAC (or a phone with a built-in Hi-Fi / Quad DAC) often delivers a noticeably quieter background, richer warmth, and deeper spaciousness.',
      dac_li3:
        '<strong>On a laptop or desktop PC:</strong> Your computer’s built-in headphone or line output already works well; an external USB DAC is mainly helpful if you notice faint electronic background hiss with sensitive headphones.',
      dac_analog_note:
        '✨ <strong>Digital vs. true analog:</strong> Although a DAC is technically a substitute for true analog sound, clean and well-crafted playback is so natural and fluid that even people with exceptionally sensitive hearing do not notice the difference.',

      sec3_title: '🎧 4. Practical listening tips for the richest, warmest sound',
      sec3_li1:
        '<strong>Prefer FLAC or WAV over low-bitrate MP3:</strong> Lossless files preserve subtle harmonics, ambience, and natural timbre.',
      sec3_li2:
        '<strong>Choose wired headphones over Bluetooth when possible:</strong> Bluetooth re-compresses audio over the air. A clean wired connection reveals the full warmth and clarity.',
      sec3_li3:
        '<strong>Be aware of already-clipped source recordings:</strong> If a recording was pushed past 0 dBFS during original mastering, no player can completely erase baked-in clipping — though v10 guarantees no extra distortion is ever added on top.',
      sec3_li4:
        '<strong>Use the 10-band Equalizer gently:</strong> Subtle adjustments (such as the "Warm" preset or ±1 to 3 dB) sound most natural. Switch EQ off for the purest 1:1 hardware path.',

      sec4_title: '🔒 5. Complete freedom & privacy',
      sec4_p1:
        '432 Hz Analog Audio Lab v10 runs 100% locally on your own device. No audio is ever uploaded, and there are no accounts, ads, or trackers. Once installed, it even works in airplane mode.',

      yt_title: '📺 Live 432 Hz on YouTube, SoundCloud, Bandcamp & Vimeo (Browser Extension & Userscript)',
      yt_intro:
        'The <strong>online web app</strong> (and standalone offline <code>.html</code> file) is built for your <strong>own audio files</strong> on your phone or computer. Want to listen in 432 Hz directly on <strong>YouTube, SoundCloud, Bandcamp, and Vimeo</strong> without downloading tracks? Use our lightweight <strong>userscript</strong> or <strong>browser extension</strong>:',
      yt_feat2:
        '<strong>Ad-smart &amp; effortless control:</strong> waits politely during YouTube ads until the actual video begins. Use the subtle floating <strong>🎵 432 Hz</strong> button (or toolbar icon) to switch between <em>Auto</em>, <em>Always 440 → 432 Hz</em>, or <em>Direct 1:1</em>.',
      yt_compat_ok_title: '✅ Supported browsers',
      yt_compat_ok_1:
        '<strong>PC / Laptop (Windows, Mac &amp; Linux):</strong> Chrome, Edge, Brave, Opera, Vivaldi, and Firefox.',
      yt_compat_ok_2:
        '<strong>Phone / Tablet (Android):</strong> <strong>Firefox for Android</strong> (free on Google Play).',
      yt_compat_warn_title: '⚠️ Exceptions',
      yt_compat_warn_1:
        '<strong>Chrome on mobile phones (Android &amp; iPhone):</strong> mobile Chrome blocks browser extensions and userscripts. <em>Android tip:</em> install the free <strong>Firefox</strong> app and open YouTube there.',
      yt_compat_warn_2:
        '<strong>Safari (Mac, iPhone &amp; iPad):</strong> Apple does not support standard Chrome/Firefox extensions or userscripts in Safari. <em>(The 432 Hz Analog Audio Lab Web App for your own audio files works great on Safari!)</em>',
      yt_opt_a_title: '📜 Option A — Lightweight Userscript (.user.js) — Best for Firefox (PC & Android)',
      yt_opt_a_desc:
        'The easiest permanent method on Firefox Android (and also works on Firefox, Chrome, Edge, Brave, Opera, and Vivaldi on PC):',
      yt_opt_a_s1:
        'Install the free <strong>Violentmonkey</strong> (or <strong>Tampermonkey</strong>) add-on once in Firefox (PC or Android) or your desktop browser.',
      yt_opt_a_s2:
        'Click <strong>Download Userscript (.user.js)</strong> below.',
      yt_opt_a_s3:
        'Open the file with Violentmonkey/Tampermonkey (or import it in Violentmonkey via <strong>+ → New / Import</strong>) and click <strong>Install</strong>.',
      yt_opt_a_s4:
        'Open YouTube, SoundCloud, Bandcamp, or Vimeo — the floating <strong>🎵 432 Hz</strong> button appears automatically with smart frequency detection!',
      yt_btn_script: '⬇️ Download Userscript (.user.js)',
      yt_opt_b_title: '🧩 Option B — Browser Extension (Chrome, Edge, Brave, Opera, Vivaldi on PC & Firefox PC)',
      yt_opt_b_desc:
        'Includes toolbar popup + floating 432 Hz button. Works live on YouTube, SoundCloud, Bandcamp, and Vimeo:',
      yt_opt_b_s1:
        'Download the zip package below and <strong>unzip it</strong> into a permanent folder on your computer.',
      yt_opt_b_s2:
        '<strong>Chrome / Brave / Opera / Vivaldi:</strong> open <code>chrome://extensions</code> (in <strong>Edge</strong>: <code>edge://extensions</code>) and enable <strong>Developer mode</strong> in the top-right corner.',
      yt_opt_b_s3:
        'Click <strong>Load unpacked</strong> and select the unzipped folder. <em>(In Firefox PC: open <code>about:debugging#/runtime/this-firefox</code> → <strong>Load Temporary Add-on</strong> → select <code>manifest.json</code>.)</em>',
      yt_opt_b_s4:
        'Open YouTube, SoundCloud, Bandcamp, or Vimeo and play a track — the <strong>🎵 432 Hz</strong> button activates automatically!',
      yt_btn_ext: '⬇️ Download Browser Extension (.zip)',
      yt_store_note:
        '🚀 <strong>One-click "Add to browser" coming soon:</strong> the extension packages are ready for the official Firefox Add-ons store (PC + Android) and Chrome Web Store / Edge Add-ons. Until the store listings go live, you can already use both options above right away.',

      extras_title: '⚙️ Advanced extras (optional)',
      extras_desc:
        'For almost everyone, the 2 options on the home page are all you need. If you run Linux Mint/Ubuntu or want 432 Hz for YouTube in Firefox Android (Violentmonkey), here are two small optional extras:',
      extras_btn_lin: '🐧 Linux PC Package (.zip) — Desktop App & PipeWire DAC',
      extras_btn_yt: '📺 YouTube 432 Hz Script (.user.js) — Firefox Android',

      guide_cta_app: '▶ Open the 432 Hz Analog Audio Lab (v10)',
      guide_cta_home: '← Back to Home & Downloads'
    },

    de: {
      brand_name: '432 Hz Analoges Audiolabor',
      page_title_home: '432 Hz Analoges Audiolabor v10 — Reines 432 Hz Studio & Downloads',
      page_title_guide: 'Ausführliche Erklärung — 432 Hz Analoges Audiolabor v10, Beispielbild & DAC-Dongle',
      nav_home: '🏠 Start & Downloads',
      nav_app: '🎵 App starten',
      nav_guide: '📖 Ausführliche Erklärung',
      btn_translate: '🌍 Übersetzen',
      tr_title: '🌍 In jede Sprache weltweit übersetzen',
      tr_desc: 'Wähle oben direkt 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES oder 🇳🇱 NL (100% offline). Für jede andere Sprache (Italienisch, Portugiesisch, Polnisch, Arabisch, Japanisch usw.) nutze den Knopf unten:',
      tr_btn_web: '🌐 Diese Seite in meiner Sprache öffnen (Google Translate)',
      tr_local_note: '💡 Tipp: Sobald die Seite online ist, übersetzt dieser Knopf die gesamte Seite mit 1 Klick in jede Sprache. Im Browser funktioniert auch immer Rechtsklick → „Übersetzen“.',

      hero_badge: '✨ Version 10 • Reine 432 Hz Edition • 100% Offline & Kostenlos',
      motto_main: 'Im Anfang war der Klang',
      motto_sub: 'Urenergie aller Manifestation',
      motto_gif_alt: 'Holografisches goldenes Klangmandala in Bewegung',
      hero_title: '432 Hz Analoges Audiolabor',
      hero_lead:
        'Stimme 440Hz auf 432Hz ab und lasse 432Hz-Aufnahmen unangetastet — mit smarter Frequenzerkennung! Verwandle kaltes digitales Audio in warmen, lebendigen, analog klingenden Sound dank der eingebauten Analog-Klang-Engine (Röhren-/Bandwärme mit 4× Oversampling, sanftem Höhenfilter & Kopfhörer-Crossfeed), Oberton-Analyzer, reinem WAV-Recorder und Cymatics-Anzeige.',

      concise_title: 'Was diese App macht:',
      concise_more_link: '📖 Ausführliche Erklärung zu allen 20 Funktionen lesen →',
      feat_all_title: 'Was diese App macht — alle 20 Funktionen im Überblick',
      feat_all_intro: 'Das <strong>432 Hz Analoge Audiolabor</strong> ist weit mehr als ein Musikplayer. Es vereint vier Welten in einem kostenlosen, 100% offline laufenden Studio:',
      feat_p1: '<strong>Hören:</strong> 440 Hz sauber auf 432 Hz abstimmen (oder 1:1 unverändert abspielen) mit der eingebauten Analog-Klang-Engine.',
      feat_p2: '<strong>Sehen &amp; vergleichen:</strong> 9 Live-Ansichten — von Chladni-Sand &amp; Wasser-Cymatics bis zum Live-Kontrast zwischen losen blauen Digital-Punkten und fließend gefüllter Analogwelle.',
      feat_p3: '<strong>Harmonie &amp; Stimmen:</strong> verfolge live alle 12 Noten im Harmonie- &amp; Notenrad und übe oder stimme mit dem 432/440-Hz-Stimmgerät.',
      feat_p4: '<strong>Gestalten &amp; aufnehmen:</strong> eigene Obertöne im Synthesizer formen, Natur- vs. moderne Akkorde vergleichen und 100% unkomprimiert als 24-bit WAV aufnehmen.',
      c1_title: '🤖 432 Hz Umwandler & Direct 1:1 (mit Quell-/Ausgangsanzeige)',
      c1_desc: 'Misst still und gründlich, ob Musik in 440 Hz oder bereits in 432 Hz gestimmt ist, mit Live-Quell- und Ausgangsanzeige. Stimmt 440 Hz organisch auf 432 Hz ab und lässt 432 Hz, Heilfrequenzen und Sprache 100% unverändert (Direct 1:1).',
      c2_title: '🔥 Analog-Klang-Engine (Röhre, Band, NOS & Crossfeed)',
      c2_desc: 'Wärme digitale Musik mit Röhren- oder Studio-Bandsättigung (4× Oversampling), sanftem Höhenfilter (NOS) und Kopfhörer-Crossfeed — oder schalte alles aus für den reinen 1:1 Hardware-Pfad.',
      c3_title: '🌀 Chladni-Sand & Wasser-Cymatics (4-eckig & Rund)',
      c3_desc: 'Erlebe Klangresonanzen live auf einer 4-eckigen oder runden Platte — als klassischer Natursand, in Farbpaletten oder als Wasser-Cymaskop, inklusive Vollbild und 20 Hz → 2 kHz Sand-Sweep.',
      c4_title: '🌊 Digital vs. Analog (Vorher/Nachher & Samples → Analog)',
      c4_desc: 'Vergleiche roh (blau) und analog (gold) direkt übereinander, wechsle zur echten DAC Sinc-Rekonstruktion mit losen blauen Punkten unten als Kontrast, und sieh 3 echte Live-Messbalken (Spitzen-Rundung, Warme Obertöne & Höhen-Sanftheit).',
      c5_title: '🌈 Live-Spektrogramm (Wasserfalldiagramm)',
      c5_desc: 'Verfolge alle Frequenzen (40 Hz – 16 kHz) live im Zeitverlauf als Farbkarte mit 432-Hz-Referenzlinie, 3 Farbpaletten sowie Pause- und Leeren-Taste.',
      c6_title: '🧭 Harmonie- & Notenrad (12-Ton)',
      c6_desc: 'Sieh live auf einem 12-Ton-Kreis (Chromagramm), welche Noten und Tonart klingen — frei umschaltbar zwischen A4 = 432 Hz und A4 = 440 Hz.',
      c7_title: '📡 Stereoskop / Phasenskop',
      c7_desc: 'Beobachte Stereobreite, Links/Rechts-Balance und Phasenkorrelation (-1 bis +1) live als flüssige Lissajous-Darstellung — auch im Vollbildmodus.',
      c8_title: '🎤 Gesangs- & Stimmgerät (432 / 440 Hz)',
      c8_desc: 'Zeigt live die gesungene oder gespielte Note, exakte Frequenz (Hz) und Cent-Abweichung auf einer feinen Anzeige — umschaltbar zwischen 432 Hz und 440 Hz.',
      c9_title: '🎼 Oberton-Anzeige & Reiner WAV-Recorder',
      c9_desc: 'Sieh das volle Obertonspektrum (20 Hz – 22+ kHz) von Musik oder Mikrofon und nimm 100% unkomprimiert als 24-bit oder 16-bit WAV ohne Sprachfilter auf.',
      c10_title: '🎹 Interaktiver Oberton-Synthesizer (f1–8f)',
      c10_desc: 'Experimentiere mit einem reinen Grundton (108, 216, 432, 440, 528 Hz oder frei wählbar), 8 Obertonreglern, Klangpresets und Mono/Breit-Stereo — live verknüpft mit allen Anzeigen.',
      c11_title: '🎞 Gesamt-Wellenform des Titels (mit Abspiellinie)',
      c11_desc: 'Sieh die komplette Wellenform des gesamten Titels auf einen Blick und klicke an jede Stelle, um direkt dorthin zu springen.',
      c12_title: '📈 Live-Dynamikmesser (Atemraum / Crest dB)',
      c12_desc: 'Sieh direkt unter der Analog-Klang-Engine, wie frei deine Musik atmet (3-Sekunden-Crest-Faktor in dB) — von flach (<7 dB) bis offen und lebendig (14+ dB).',
      c13_title: '⚡ Direkter A/B-Schalter (Original 440 Hz ↔ 432 Hz)',
      c13_desc: 'Schalte beim Hören nahtlos zwischen dem unveränderten Original (optional auch ohne Analog-Engine & EQ) und 432 Hz hin und her.',
      c14_title: '🖥️ Live PC-Audio (YouTube / Spotify / PC)',
      c14_desc: 'Leite Live-Audio von YouTube, Spotify oder deinem Computer direkt durch die 432-Hz Analog-Klang-Engine, den 10-Band-EQ und alle 9 Live-Ansichten.',
      c15_title: '💾 432 Hz WAV-Export (umwandeln & speichern)',
      c15_desc: 'Wandelt eigene Titel 100% offline in reine, unkomprimierte 432-Hz-WAV-Dateien (16-bit oder 24-bit) um — optional inklusive Analog-Klang-Engine & EQ.',
      c16_title: '🎧 Binaurale Beats & Warmer Raumhall',
      c16_desc: 'Stelle im Synthesizer einen binauralen Links/Rechts-Abstand ein (Delta, Theta, Alpha, Beta) und wähle natürlichen Raumhall (Studio, Holzsaal oder Kathedrale).',
      c17_title: '⚖️ Naturrein vs. Modern Akkord-Vergleicher',
      c17_desc: 'Vergleiche per Klick den Unterschied zwischen naturreinen Intervallen (Just Intonation) und moderner gleichstufiger Stimmung bei 432 Hz.',
      c18_title: '🎚️ 10-Band Equalizer (Klassisch & 432 Hz Oktaven)',
      c18_desc: 'Vollbreiter 10-Band Studio-Equalizer mit Wahl zwischen klassischer ISO-Skala (31 Hz – 16 kHz) und reinen 432-Hz-Oktaven (27 Hz – 13,8 kHz), 6 Presets und 1:1 Hardware-Bypass.',
      c19_title: '📺 Live 432 Hz Browser-Erweiterung (YouTube u. a.)',
      c19_desc: 'Höre auch direkt im Browser auf YouTube, SoundCloud, Bandcamp und Vimeo in 432 Hz dank leichtem Benutzerskript oder Browser-Erweiterung.',
      c20_title: '🔒 100% Offline, Privat, 8 Testtracks & 5 Sprachen',
      c20_desc: 'Kein Konto, kein Tracking und kein Internet nötig. Mit 8 eingebauten Testtracks, Playlists, Web-App & einzelner Offline-Datei in 5 Sprachen (DE, EN, NL, FR, ES).',
      f9_title: '✨ 432 Hz und die „Faktor 9“-Harmonie',
      f9_desc: 'Während das 432-Hz-„Faktor 9“-Raster reine ganze Zahlen, saubere Oktavverdopplungen und ungebrochene mathematische Harmonie zeigt (jeder Wert ist exakt durch 9 teilbar mit Quersumme 9), erzeugt das 440-Hz-Raster unregelmäßige Dezimalzahlen, gebrochene Muster und mathematische Dissonanz — ein klares visuelles Bild dafür, warum viele Hörer 432 Hz als ruhiger, wärmer und stimmiger erleben.',
      f9_alt: 'Korrigiertes 432-Hz-Faktor-9-Raster im Vergleich zum Standard-440-Hz-Raster',
      f9_caption: '<strong>Links (432 Hz Faktor 9):</strong> jeder Schritt und jede Oktavverdopplung bleibt eine ganze Zahl mit Quersumme 9 (inklusive der Korrekturen <strong>504</strong>, <strong>648</strong> statt 643, <strong>468</strong> statt 456 und <strong>3744</strong> statt 3755). <strong>Rechts (440 Hz 12-TET):</strong> ungerade Dezimalwerte ohne Faktor-9-Symmetrie.',

      cta_open_app: '▶ 432 Hz App öffnen & installieren (v10)',
      cta_read_guide: '📖 Ausführliche Erklärung, Beispielbild & DAC-Info',
      cta_downloads: '⬇️ Die 2 Download-Optionen ansehen',

      teaser_title: '✨ Highlight: Warum gewöhnlicher digitaler Klang oft „kühl und leblos“ wirkt',
      teaser_desc:
        'Viele feinhörige Menschen spüren, dass digitale Standardmusik ermüdend, hart oder emotionslos klingt. Lies unsere Erklärung inklusive anschaulichem Beispielbild und Infos zum Thema DAC-Dongle.',
      teaser_btn: 'Erklärung + Beispielbild ansehen →',

      dl_heading: '⬇️ Wähle dein gewünschtes Format (2 Optionen)',
      dl_sub:
        'Beide Optionen bieten exakt dieselbe v10.8 Klangqualität — mit stiller Messung, mehrfarbigem Cymatics-Bildschirm, Oberton-Anzeige (20 Hz–22+ kHz), reinem WAV-Recorder, 8 Testtracks, Playlists, 10-Band EQ und 5 Sprachen.',

      card1_tag: 'Empfohlen • Android, iPhone & iPad',
      card1_title: '1. Direkt als App installieren (Web-App)',
      card1_desc: 'Der einfachste und beste Weg für Smartphone und Tablet (läuft auch am Computer). Mit einem Tipp auf dem Startbildschirm — danach 100% offline mit eigenem Symbol.',
      card1_li1: 'Android (Firefox / Chrome): tippe auf ⋮ → App installieren',
      card1_li2: 'iPhone / iPad (Safari): tippe auf Teilen → Zum Home-Bildschirm',
      card1_li3: 'Speichert Playlists zuverlässig, Cymatics, WAV-Recorder & 100% offline',
      card1_btn: '🚀 App öffnen & installieren (v10.8)',

      card2_tag: 'Computer & Teilen • Windows, Mac & Linux',
      card2_title: '2. Einzelne Offline-Datei (.html)',
      card2_desc: 'Der komplette Player + Analog-Klang-Engine + 9 Live-Ansichten + WAV-Recorder in einer einzigen eigenständigen Datei (~775 KB) mit 100% voller Klangqualität. Ideal für Computer oder zum Weitergeben.',
      card2_li1: 'Windows, Mac & Linux: einfach doppelklicken — öffnet direkt im Browser',
      card2_li2: '100% eigenständig — kein Internet, kein Entpacken und keine Installation nötig',
      card2_li3: 'Volle Klangqualität, 8 Testtracks (inkl. 3 Cymatics), 10-Band EQ & 5 Sprachen',
      card2_btn: '⬇️ 432Hz_Smart_DAC_v10_Offline.html herunterladen',
      dl_extras_hint: 'Suchst du weitere Optionen (Linux-PC-Paket oder Firefox Android YouTube-Skript)?',
      dl_extras_link: 'Unten auf 📖 Ausführliche Erklärung ansehen →',

      bf_title: '🌐 Unterschiede zwischen Browsern & gemeinsam verbessern',
      bf_intro: 'Da jeder Browser und jedes Gerät Audio etwas anders verarbeitet, kann es kleine Unterschiede bei der Wiedergabe geben:',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android):</strong> volle Unterstützung für die App, die 8 eingebauten Testtracks, den 10-Band Equalizer und geschmeidige 1.0x 432 Hz WAV-Wiedergabe.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac):</strong> auf iPhone/iPad steuert Apple die Lautstärke immer über die seitlichen Hardware-Tasten.',
      bf_li3: '<strong>Ältere Geräte oder andere Browser:</strong> fällt dir auf deinem Gerät oder Browser etwas beim Klang auf?',
      bf_invite: '🤝 <strong>Hilf uns, die App auch für deinen Browser zu optimieren!</strong> Schreib einfach unten einen Kommentar (gerne mit Gerät und Browser) — ich schaue es mir mit meinem KI-Assistenten an und verbessere es gerne für dich!',
      cmt_title: '💬 Kommentare, Fragen & Feedback',
      cmt_desc: 'Teile unten gerne deine Höreindrücke, Fragen oder Vorschläge in deiner eigenen Sprache — jede Nachricht hilft uns, die App für dein Gerät und deinen Browser weiter zu verbessern.',

      footer_text: '432 Hz Analoges Audiolabor v10 • Frei, 100% offline und ohne Werbung oder Datensammlung.',
      footer_collab: '✨ Mit Sorgfalt entstanden in Zusammenarbeit mit <strong>Antigravity AI</strong>, verbunden mit weiteren intelligenten KI-Anwendungen — gemeinsam entwickelt, um digitaler Musik wieder Wärme, Reinheit und Lebendigkeit zu schenken.',

      guide_badge: '📖 Hintergründe, Beispielbild, DAC-Dongle & Hör-Tipps',
      guide_title: 'Alles über das 432 Hz Analoge Audiolabor (v10)',
      guide_lead: 'Warum klingt Musik manchmal warm, räumlich und wohltuend — und ein anderes Mal hart, flach oder anstrengend? Hier erklären wir alle Zusammenhänge verständlich mit einem Beispielbild.',

      hl_badge: '✨ Kernerkenntnis • Highlight',
      hl_title: 'Warum gewöhnlicher digitaler Klang oft „kühl und leblos“ klingt',
      hl_intro: 'Musiker, Klangtherapeuten und aufmerksame Hörer bemerken sofort den Unterschied zwischen einem lebendigen Instrument und alltäglicher digitaler Wiedergabe. Sieh dir den visuellen Vergleich unten an:',
      visual_alt: 'Visueller Vergleich zwischen kühlem übersteuertem Digitalklang und warmem fließendem 432 Hz Klang',
      legend_cold: '<strong>🔴 Oben — Standard-Digitalklang:</strong> kantige Stufen, abgeschnittene Spitzen (Clipping) und fehlende Obertöne sorgen für Härte und Hörermüdung.',
      legend_warm: '<strong>🟢 Unten — Reiner 432 Hz Analoges Audiolabor Klang:</strong> geschmeidige, organische Wellen mit intakten Obertönen und freiem Raum unter dem Limit.',
      hl_p1_title: '1. Abgeschnittene Obertöne (MP3 & Streaming)',
      hl_p1_desc: 'Um Dateien klein zu halten, entfernen MP3 und Streamingdienste feinste Obertöne und natürlichen Raumklang.',
      hl_p2_title: '2. Plattgedrückte Dynamik & digitales Clipping',
      hl_p2_desc: 'Viele moderne Aufnahmen sind so extrem laut gemastert („Loudness War“), dass Spitzen bei 0 dBFS hart abgeschnitten werden und das Gehör ermüden.',
      hl_p3_title: '3. Grobe Software-Mixer & ungenaues Resampling',
      hl_p3_desc: 'Standard-Betriebssysteme leiten Audio oft durch mehrere Software-Stufen, wodurch feine Phasenbeziehungen verschmieren.',
      hl_p4_title: '4. Die hellere 440 Hz Norm vs. die Ruhe von 432 Hz',
      hl_p4_desc: 'A4 = 440 Hz liegt 31,77 Cent höher als A4 = 432 Hz. Viele Hörer empfinden 432 Hz als ruhiger, voller und organischer.',

      sec1_title: '🎵 1. Wie 440 Hz ↔ 432 Hz funktioniert — und warum 432 Hz immer 1:1 bleibt',
      sec1_p1: 'Musik in 440 Hz wird exakt im mathematischen Verhältnis 432 / 440 (-31,77 Cent) ohne künstliches Pitch-Shifting abgespielt — organisch und frei von digitalen Artefakten.',
      sec1_p2: 'Aufnahmen in 432 Hz, Klangschalen, Solfeggio-Frequenzen oder Sprache bleiben automatisch 100% unverändert (Direct 1:1).',

      sec2_title: '🛡️ 2. Die Technik von v10 (tiefere Mehrfach-Messung & reiner Pfad)',
      sec2_li1: '<strong>Längere, mehrstufige stille Hintergrund-Messung:</strong> v10 analysiert ein längeres Zeitfenster über mehrere Stellen ab Titelbeginn (bis zu 18 16.384-Punkt-Messungen mit Mehrheitsentscheid), damit ein kurzes Intro nicht fehlgedeutet wird.',
      sec2_li2: '<strong>Direkter Hardware-Pfad bei EQ Aus:</strong> Keine unnötige Software-Zwischenstufe auf dem Smartphone.',
      sec2_li4: '<strong>8 Eingebaute Testtracks & Oberton-Synthesizer:</strong> Überprüfe live mit eigenen Ohren und Augen, wie 440 Hz sauber auf 432 Hz abgestimmt wird, 432 Hz 1:1 bleibt und 20 Hz → 2 kHz Chladni-Muster entstehen.',

      dac_title: '🔌 3. Braucht man einen extra DAC-Dongle?',
      dac_lead: '<strong>Kurze Antwort: Nein, das ist nicht nötig!</strong> Das 432 Hz Analoge Audiolabor funktioniert sofort auf jedem Smartphone, Tablet oder Computer — über Lautsprecher, normale Kopfhörer oder Bluetooth.',
      dac_li1: '<strong>Wann lohnt sich ein USB-C DAC-Dongle?</strong> Viele neue Smartphones haben keinen 3,5-mm-Anschluss mehr. Mit einem kompakten <strong>USB-C auf 3,5 mm DAC-Dongle</strong> (ab ca. 10–35 €) nutzt du Kabelkopfhörer ohne Bluetooth-Kompression.',
      dac_li2: '<strong>Für Feinhörer & Klangarbeit:</strong> Bei FLAC/WAV-Dateien und Klangschalen sorgt ein guter USB-DAC (oder ein Smartphone mit integriertem Hi-Fi / Quad DAC) für einen noch ruhigeren Hintergrund und feinere Raumtiefe.',
      dac_li3: '<strong>Am PC oder Laptop:</strong> Der eingebaute Kopfhörerausgang reicht meist völlig aus; ein USB-DAC hilft vor allem, wenn empfindliche Kopfhörer leichtes Grundrauschen vom PC hörbar machen.',
      dac_analog_note: '✨ <strong>Digital vs. echtes Analog:</strong> Obwohl ein DAC im Kern ein Ersatz für echtes Analog bleibt, ist eine reine, gut abgestimmte Wiedergabe so natürlich und fließend, dass selbst sehr feinhörige Menschen keinen Unterschied bemerken.',

      sec3_title: '🎧 4. Praktische Tipps für den wärmsten Klang',
      sec3_li1: '<strong>FLAC oder WAV statt niedriger MP3-Bitrate:</strong> Verlustfreie Dateien bewahren alle Obertöne.',
      sec3_li2: '<strong>Kabelkopfhörer statt Bluetooth nutzen:</strong> Bluetooth komprimiert den Klang erneut.',
      sec3_li3: '<strong>Übersteuerte Quelldateien beachten:</strong> Bereits in der Aufnahme abgeschnittene Spitzen lassen sich nicht völlig rückgängig machen, aber v10 fügt keine neue Verzerrung hinzu.',
      sec3_li4: '<strong>Den 10-Band EQ dezent einsetzen:</strong> Kleine Korrekturen klingen am natürlichsten; EQ Aus bietet den reinsten 1:1 Pfad.',

      sec4_title: '🔒 5. Volle Freiheit & Privatsphäre',
      sec4_p1: 'Das 432 Hz Analoge Audiolabor v10 läuft 100% lokal auf deinem Gerät — ohne Konten, Werbung oder Tracker, sogar im Flugmodus.',

      yt_title: '📺 Live 432 Hz auf YouTube, SoundCloud, Bandcamp & Vimeo (Browser-Erweiterung & Skript)',
      yt_intro:
        'Die <strong>Online-Web-App</strong> (und die einzelne Offline-<code>.html</code>-Datei) ist für deine <strong>eigenen Audiodateien</strong> gedacht. Möchtest du Musik direkt auf <strong>YouTube, SoundCloud, Bandcamp und Vimeo</strong> in 432 Hz hören, ohne etwas herunterzuladen? Nutze unser <strong>kleines Erweiterungsskript</strong> oder unsere <strong>Browser-Erweiterung</strong>:',
      yt_feat2:
        '<strong>Werbe-smart &amp; einfach bedienbar:</strong> wartet bei YouTube-Werbung ab, bis das eigentliche Video startet. Über den schwebenden Knopf <strong>🎵 432 Hz</strong> (oder das Symbolleisten-Icon) wählst du jederzeit <em>Automatisch</em>, <em>Immer 440 → 432 Hz</em> oder <em>Direkt 1:1</em>.',
      yt_compat_ok_title: '✅ Unterstützte Browser',
      yt_compat_ok_1:
        '<strong>PC / Laptop (Windows, Mac &amp; Linux):</strong> Chrome, Edge, Brave, Opera, Vivaldi und Firefox.',
      yt_compat_ok_2:
        '<strong>Smartphone / Tablet (Android):</strong> <strong>Firefox für Android</strong> (kostenlos im Play Store).',
      yt_compat_warn_title: '⚠️ Ausnahmen',
      yt_compat_warn_1:
        '<strong>Chrome auf dem Smartphone (Android &amp; iPhone):</strong> mobiles Chrome blockiert Browser-Erweiterungen. <em>Android-Tipp:</em> Installiere die kostenlose <strong>Firefox</strong>-App und öffne YouTube dort.',
      yt_compat_warn_2:
        '<strong>Safari (Mac, iPhone &amp; iPad):</strong> Apple unterstützt diese Standard-Erweiterungen und Skripte nicht in Safari. <em>(Die 432 Hz Analoges Audiolabor Web-App für eigene Audiodateien funktioniert natürlich in Safari!)</em>',
      yt_opt_a_title: '📜 Option A — Kleines Erweiterungsskript (.user.js) — Ideal für Firefox (PC & Android)',
      yt_opt_a_desc:
        'Der einfachste dauerhafte Weg auf Firefox Android (funktioniert auch in Firefox, Chrome, Edge, Brave, Opera und Vivaldi am PC):',
      yt_opt_a_s1:
        'Installiere einmalig das kostenlose Add-on <strong>Violentmonkey</strong> (oder <strong>Tampermonkey</strong>) in Firefox (PC oder Android) oder deinem PC-Browser.',
      yt_opt_a_s2:
        'Klicke unten auf <strong>Erweiterungsskript herunterladen (.user.js)</strong>.',
      yt_opt_a_s3:
        'Öffne die Datei mit Violentmonkey/Tampermonkey (oder importiere sie in Violentmonkey über <strong>+ → Neu / Importieren</strong>) und bestätige mit <strong>Installieren</strong>.',
      yt_opt_a_s4:
        'Öffne YouTube, SoundCloud, Bandcamp oder Vimeo — unten rechts erscheint sofort der <strong>🎵 432 Hz</strong>-Knopf!',
      yt_btn_script: '⬇️ Erweiterungsskript herunterladen (.user.js)',
      yt_opt_b_title: '🧩 Option B — Browser-Erweiterung (Chrome, Edge, Brave, Opera, Vivaldi am PC & Firefox PC)',
      yt_opt_b_desc:
        'Mit Symbolleisten-Menü und schwebendem 432 Hz-Knopf. Funktioniert direkt auf YouTube, SoundCloud, Bandcamp und Vimeo:',
      yt_opt_b_s1:
        'Lade die Zip-Datei unten herunter und <strong>entpacke sie</strong> in einen festen Ordner auf deinem Computer.',
      yt_opt_b_s2:
        '<strong>Chrome / Brave / Opera / Vivaldi:</strong> öffne <code>chrome://extensions</code> (in <strong>Edge</strong>: <code>edge://extensions</code>) und aktiviere oben rechts den <strong>Entwicklermodus</strong>.',
      yt_opt_b_s3:
        'Klicke auf <strong>Entpackte Erweiterung laden</strong> und wähle den entpackten Ordner. <em>(In Firefox PC: öffne <code>about:debugging#/runtime/this-firefox</code> → <strong>Temporäres Add-on laden</strong> → wähle <code>manifest.json</code>.)</em>',
      yt_opt_b_s4:
        'Öffne YouTube, SoundCloud, Bandcamp oder Vimeo und starte ein Lied — der <strong>🎵 432 Hz</strong>-Knopf ist sofort aktiv!',
      yt_btn_ext: '⬇️ Browser-Erweiterung herunterladen (.zip)',
      yt_store_note:
        '🚀 <strong>Bald mit 1 Klick „Zum Browser hinzufügen“:</strong> die Erweiterungspakete sind bereits fertig für Firefox Add-ons (PC + Android) und den Chrome Web Store / Edge Add-ons. Bis zur Store-Freigabe kannst du beide Optionen oben sofort nutzen.',

      extras_title: '⚙️ Extras für Fortgeschrittene (optional)',
      extras_desc: 'Für fast alle reichen die 2 Optionen auf der Startseite völlig aus. Für Linux Mint/Ubuntu oder YouTube in Firefox Android (Violentmonkey) gibt es hier zwei kleine Extras:',
      extras_btn_lin: '🐧 Linux PC Paket (.zip) — Desktop-App & PipeWire DAC',
      extras_btn_yt: '📺 YouTube 432 Hz Skript (.user.js) — Firefox Android',

      guide_cta_app: '▶ 432 Hz Analoges Audiolabor (v10) öffnen',
      guide_cta_home: '← Zurück zu Start & Downloads'
    },

    fr: {
      brand_name: 'Laboratoire Audio Analogique 432 Hz',
      page_title_home: 'Laboratoire Audio Analogique 432 Hz v10 — Studio 432 Hz Pur & Téléchargements',
      page_title_guide: 'Guide Complet — Laboratoire Audio Analogique 432 Hz v10, Image d’Exemple & Dongle DAC',
      nav_home: '🏠 Accueil & Téléchargements',
      nav_app: '🎵 Lancer l’App',
      nav_guide: '📖 Guide Complet',
      btn_translate: '🌍 Traduire',
      tr_title: '🌍 Traduire dans toutes les langues du monde',
      tr_desc: 'Choisissez 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES ou 🇳🇱 NL ci-dessus (100% hors-ligne). Pour toute autre langue (italien, portugais, polonais, arabe, japonais…), utilisez le bouton ci-dessous :',
      tr_btn_web: '🌐 Ouvrir cette page dans ma langue (Google Translate)',
      tr_local_note: '💡 Astuce : une fois en ligne, ce bouton traduit tout le site en 1 clic dans n’importe quelle langue. Sur ordinateur ou téléphone, vous pouvez aussi utiliser Clic droit → « Traduire ».',

      hero_badge: '✨ Version 10 • Édition 432 Hz Pure • 100% Hors-ligne & Gratuit',
      motto_main: 'Au Commencement était le Son',
      motto_sub: 'Énergie Fondamentale de Toute Manifestation',
      motto_gif_alt: 'Mandala sonore holographique doré en mouvement',
      hero_title: 'Laboratoire Audio Analogique 432 Hz',
      hero_lead:
        'Accordez le 440Hz en 432Hz tout en laissant les pistes déjà en 432Hz intactes — grâce à la détection intelligente de fréquence ! Transformez l’audio numérique froid en un son chaud, vivant et de style analogique grâce au Moteur Sonore Analogique intégré (chaleur Lampes/Bande avec suréchantillonnage 4×, Filtre Aigus Doux & Crossfeed Casque), Analyseur d’Harmoniques, Enregistreur WAV Pur et Écran Cymatique.',

      concise_title: 'Ce que fait cette app :',
      concise_more_link: '📖 Lire l’explication détaillée des 20 fonctionnalités →',
      feat_all_title: 'Ce que fait cette app — les 20 fonctionnalités en détail',
      feat_all_intro: 'Le <strong>Laboratoire Audio Analogique 432 Hz</strong> est bien plus qu’un lecteur de musique. Il réunit quatre univers dans un seul studio gratuit et 100% hors-ligne :',
      feat_p1: '<strong>Écouter :</strong> accorder le 440 Hz en 432 Hz (ou laisser en 1:1 intact) avec le Moteur Sonore Analogique intégré.',
      feat_p2: '<strong>Voir &amp; comparer :</strong> 9 écrans en direct — du Sable Chladni &amp; Cymatique Eau au contraste en direct entre points numériques bleus isolés et onde analogique fluide.',
      feat_p3: '<strong>Harmonie &amp; accord :</strong> suivez les 12 notes en direct sur la Roue des Notes et accordez avec l’Accordeur 432/440 Hz.',
      feat_p4: '<strong>Créer &amp; enregistrer :</strong> façonnez vos harmoniques au Synthétiseur, comparez les accords naturels et enregistrez en WAV 24-bit 100% non compressé.',
      c1_title: '🤖 Convertisseur 432 Hz & Direct 1:1 (avec mesure Entrée/Sortie)',
      c1_desc: 'Analyse silencieusement si un morceau est en 440 Hz ou déjà en 432 Hz, avec mesure directe Entrée & Sortie. Accorde le 440 Hz en 432 Hz sans pitch-shift artificiel et laisse le 432 Hz, les fréquences harmoniques et la voix 100% intacts (Direct 1:1).',
      c2_title: '🔥 Moteur Sonore Analogique (Lampes, Bande, NOS & Crossfeed)',
      c2_desc: 'Réchauffez le son numérique avec la saturation Lampes ou Bande Studio (suréchantillonnage 4×), le Filtre Aigus Doux (NOS) et le Crossfeed Casque — ou coupez tout pour un chemin matériel pur 1:1.',
      c3_title: '🌀 Sable Chladni & Cymatique Eau (4 côtés & Rond)',
      c3_desc: 'Observez les résonances en direct sur une plaque carrée ou ronde — en sable naturel classique, en palettes multicolores ou Cymascope Eau, avec plein écran et balayage 20 Hz → 2 kHz.',
      c4_title: '🌊 Numérique vs. Analogique (Avant/Après & Samples → Analog.)',
      c4_desc: 'Superposez en direct le brut (bleu) et l’analogique (or), passez à la vraie reconstruction DAC Sinc avec points bleus isolés en bas par contraste, et lisez 3 vraies mesures en direct (Arrondi des pics, Harmoniques chaudes & Douceur aigus).',
      c5_title: '🌈 Spectrogramme Live (Cascade de fréquences)',
      c5_desc: 'Visualisez le spectre complet (40 Hz – 16 kHz) défiler en direct sous forme de carte thermique avec repère 432 Hz, 3 palettes, pause et effacement.',
      c6_title: '🧭 Roue des Notes & Harmonie (12 Tons)',
      c6_desc: 'Voyez en direct sur une roue de 12 notes (Chromagramme) quelles notes et quelle tonalité résonnent, commutable entre A4 = 432 Hz et A4 = 440 Hz.',
      c7_title: '📡 Stéréoscope / Phase',
      c7_desc: 'Contrôlez en direct la largeur stéréo, l’équilibre gauche/droite et la corrélation de phase (-1 à +1) en courbe de Lissajous — avec mode plein écran.',
      c8_title: '🎤 Accordeur Vocal & Hauteur (432 / 440 Hz)',
      c8_desc: 'Affiche la note, la fréquence exacte (Hz) et l’écart en cents de votre voix ou instrument, commutable entre référence 432 Hz et 440 Hz.',
      c9_title: '🎼 Écran Harmoniques & Enregistreur WAV Pur',
      c9_desc: 'Visualisez tout le spectre harmonique (20 Hz – 22+ kHz) de vos pistes ou du micro, et enregistrez en WAV 24-bit ou 16-bit 100% non compressé sans filtres vocaux.',
      c10_title: '🎹 Synthétiseur d’Harmoniques Interactif (f1–8f)',
      c10_desc: 'Explorez une fondamentale pure (108, 216, 432, 440, 528 Hz ou libre) et 8 harmoniques réglables avec préréglages et stéréo large — relié en direct à tous les écrans.',
      c11_title: '🎞 Forme d’onde complète de la piste (avec curseur)',
      c11_desc: 'Visualisez toute la forme d’onde du morceau d’un coup d’œil et cliquez n’importe où pour sauter directement à ce moment.',
      c12_title: '📈 Indicateur de Dynamique Live (Air / Crest dB)',
      c12_desc: 'Observez juste sous le Moteur Sonore Analogique l’espace de respiration de votre musique (facteur de crête sur 3 secondes en dB) — de compressé (<7 dB) à vivant (14+ dB).',
      c13_title: '⚡ Commutateur A/B Direct (Original 440 Hz ↔ 432 Hz)',
      c13_desc: 'Basculez sans coupure entre l’original (avec option de contourner aussi le Moteur Analogique & l’EQ) et le 432 Hz pendant l’écoute.',
      c14_title: '🖥️ Audio PC en Direct (YouTube / Spotify / PC)',
      c14_desc: 'Faites passer l’audio en direct de YouTube, Spotify ou de votre ordinateur à travers le Moteur Analogique 432 Hz, l’EQ 10 bandes et les 9 écrans.',
      c15_title: '💾 Export WAV 432 Hz (convertir & sauvegarder)',
      c15_desc: 'Convertissez vos propres pistes 100% hors-ligne en fichiers WAV 432 Hz non compressés (16 ou 24 bits), avec option d’inclure le Moteur Analogique & l’EQ.',
      c16_title: '🎧 Battements Binauraux & Réverbération Chaleureuse',
      c16_desc: 'Réglez un écart binaural gauche/droite dans le Synthétiseur (Delta, Thêta, Alpha, Bêta) et ajoutez une réverbération naturelle (Studio, Salle Bois ou Cathédrale).',
      c17_title: '⚖️ Comparateur d’Accords Naturel vs. Moderne',
      c17_desc: 'Comparez en un clic des intervalles purs (Intonation Juste) avec le tempérament égal moderne à 432 Hz pour entendre la différence immédiatement.',
      c18_title: '🎚️ Égaliseur 10 Bandes (Classique & Octaves 432 Hz)',
      c18_desc: 'Égaliseur studio 10 bandes pleine largeur avec choix entre l’échelle ISO classique (31 Hz – 16 kHz) et les octaves pures 432 Hz (27 Hz – 13,8 kHz), 6 préréglages et bypass matériel 1:1.',
      c19_title: '📺 Extension Navigateur 432 Hz Live (YouTube, etc.)',
      c19_desc: 'Écoutez directement en 432 Hz sur YouTube, SoundCloud, Bandcamp et Vimeo grâce au script léger ou à l’extension de navigateur.',
      c20_title: '🔒 100% Hors-ligne, Privé, 8 Pistes Test & 5 Langues',
      c20_desc: 'Aucun compte, aucun pistage ni internet requis. Inclut 8 pistes de test intégrées, listes personnalisées, app web & fichier autonome en 5 langues (FR, EN, NL, DE, ES).',
      f9_title: '✨ Le 432 Hz et l’harmonie du « Facteur 9 »',
      f9_desc: 'Là où la grille 432 Hz « Facteur 9 » révèle des nombres entiers purs, des doublements d’octave nets et une harmonie mathématique continue (chaque valeur est divisible par 9 avec une somme numérique de 9), la grille 440 Hz produit des décimales irrégulières, des motifs brisés et une dissonance mathématique — illustrant visuellement pourquoi tant d’auditeurs perçoivent le 432 Hz comme plus calme, chaleureux et cohérent.',
      f9_alt: 'Grille 432 Hz Facteur 9 corrigée comparée à la grille standard 440 Hz',
      f9_caption: '<strong>À gauche (432 Hz Facteur 9) :</strong> chaque pas et octave reste un entier parfait de somme 9 (avec les valeurs corrigées <strong>504</strong>, <strong>648</strong> au lieu de 643, <strong>468</strong> au lieu de 456 et <strong>3744</strong> au lieu de 3755). <strong>À droite (440 Hz 12-TET) :</strong> décimales irrégulières sans symétrie Facteur 9.',

      cta_open_app: '▶ Ouvrir & Installer l’App 432 Hz (v10)',
      cta_read_guide: '📖 Guide complet, image d’exemple & info dongle DAC',
      cta_downloads: '⬇️ Voir les 2 options de téléchargement',

      teaser_title: '✨ À la une : Pourquoi l’audio numérique standard paraît souvent « froid et sans âme »',
      teaser_desc:
        'De nombreux musiciens et auditeurs sensibles trouvent le son numérique courant fatigant, dur ou plat. Découvrez notre guide complet avec une image comparative claire et tout savoir sur l’utilité d’un dongle DAC.',
      teaser_btn: 'Voir le guide + l’image d’exemple →',

      dl_heading: '⬇️ Choisissez votre format (2 options)',
      dl_sub: 'Les deux options offrent exactement la même qualité audio v10.8 : analyse silencieuse, Écran Cymatique multicolore, Harmoniques (20 Hz–22+ kHz), Enregistreur WAV pur, 8 pistes de test, listes, EQ 10 bandes et 5 langues.',

      card1_tag: 'Recommandé • Android, iPhone & iPad',
      card1_title: '1. Installer directement en tant qu’App (Web-App)',
      card1_desc: 'Le choix le plus simple et le plus fiable sur smartphone et tablette (fonctionne aussi sur ordinateur). Un clic l’ajoute à votre écran d’accueil — ensuite 100% hors-ligne avec sa propre icône.',
      card1_li1: 'Android (Firefox / Chrome) : appuyez sur ⋮ → Installer l’application',
      card1_li2: 'iPhone / iPad (Safari) : appuyez sur Partager → Sur l’écran d’accueil',
      card1_li3: 'Sauvegarde fiable des listes, Cymatique multicolore, WAV pur & 100% hors-ligne',
      card1_btn: '🚀 Ouvrir & Installer l’App (v10.8)',

      card2_tag: 'Ordinateur & Partage • Windows, Mac & Linux',
      card2_title: '2. Fichier Unique Hors-ligne (.html)',
      card2_desc: 'Tout le lecteur + Moteur Analogique + 9 écrans en direct + Enregistreur WAV pur dans un seul fichier autonome (~775 Ko) avec 100% de la qualité audio. Idéal sur ordinateur ou à partager.',
      card2_li1: 'Windows, Mac & Linux : double-cliquez simplement — s’ouvre dans votre navigateur',
      card2_li2: '100% autonome — sans internet, sans décompression ni installation',
      card2_li3: 'Qualité sonore intégrale, 8 pistes de test (dont 3 Cymatiques), EQ 10 bandes & 5 langues',
      card2_btn: '⬇️ Télécharger 432Hz_Smart_DAC_v10_Offline.html',
      dl_extras_hint: 'Besoin d’options avancées (pack PC Linux ou script YouTube Firefox Android) ?',
      dl_extras_link: 'Voir en bas du 📖 Guide Complet →',

      bf_title: '🌐 Différences entre navigateurs & amélioration ensemble',
      bf_intro: 'Chaque navigateur et appareil traitant le son légèrement différemment, de petites nuances de lecture peuvent apparaître :',
      bf_li1: '<strong>Firefox, Chrome, Edge & Brave (PC & Android) :</strong> prise en charge complète de l’app, des 8 pistes de test intégrées, de l’égaliseur 10 bandes et de la lecture WAV 432 Hz fluide à 1.0x.',
      bf_li2: '<strong>Safari (iPhone, iPad & Mac) :</strong> sur iPhone/iPad, le volume reste toujours contrôlé par les boutons latéraux de l’appareil.',
      bf_li3: '<strong>Appareils plus anciens ou autres navigateurs :</strong> remarquez-vous quelque chose d’inhabituel sur votre navigateur ?',
      bf_invite: '🤝 <strong>Aidez-nous à améliorer l’app pour votre navigateur !</strong> Laissez un commentaire ci-dessous (en précisant votre appareil et navigateur) — je travaillerai volontiers avec mon assistant IA pour l’améliorer pour vous !',
      cmt_title: '💬 Commentaires, questions & retours',
      cmt_desc: 'N’hésitez pas à partager vos impressions d’écoute, questions ou suggestions ci-dessous dans votre propre langue — chaque message nous aide à améliorer l’app pour votre appareil et votre navigateur.',

      footer_text: 'Laboratoire Audio Analogique 432 Hz v10 • Libre, 100% hors-ligne, sans publicité ni collecte de données.',
      footer_collab: '✨ Créé avec soin en collaboration avec <strong>Antigravity AI</strong>, associé à d’autres applications d’IA intelligentes — conçu ensemble pour redonner chaleur, pureté et vie à la musique numérique.',

      guide_badge: '📖 Comprendre le Son, Image d’Exemple & Dongle DAC',
      guide_title: 'Tout savoir sur le Laboratoire Audio Analogique 432 Hz (v10)',
      guide_lead: 'Pourquoi la musique paraît-elle parfois chaleureuse et vivante — et d’autres fois dure ou fatigante ? Voici tous les aspects expliqués simplement avec une comparaison visuelle.',

      hl_badge: '✨ Point Essentiel • À la une',
      hl_title: 'Pourquoi l’audio numérique standard paraît souvent « froid et sans émotion »',
      hl_intro: 'Les musiciens, praticiens sonores et auditeurs attentifs ressentent immédiatement la différence entre un instrument vivant et une lecture numérique ordinaire. Voyez la différence ci-dessous :',
      visual_alt: 'Comparaison visuelle entre un son numérique écrêté et un son 432 Hz fluide et chaleureux',
      legend_cold: '<strong>🔴 Haut — Audio numérique standard :</strong> marches abruptes, crêtes coupées (écrêtage) et harmoniques absentes créent dureté et fatigue auditive.',
      legend_warm: '<strong>🟢 Bas — Son pur Laboratoire Audio Analogique 432 Hz :</strong> ondes fluides et organiques avec harmoniques préservées et espace libre sous le plafond.',
      hl_p1_title: '1. Harmoniques supprimées (MP3 & streaming)',
      hl_p1_desc: 'Pour réduire la taille des fichiers, le MP3 et le streaming éliminent les harmoniques les plus fines et la réverbération naturelle.',
      hl_p2_title: '2. Dynamique écrasée & écrêtage numérique (clipping)',
      hl_p2_desc: 'De nombreux enregistrements modernes sont poussés si fort que les crêtes sont coupées à 0 dBFS, produisant une dureté qui fatigue l’oreille.',
      hl_p3_title: '3. Mixeurs logiciels grossiers & rééchantillonnage',
      hl_p3_desc: 'Les systèmes et navigateurs font souvent passer le son par plusieurs couches peu précises, brouillant les relations de phase.',
      hl_p4_title: '4. La norme 440 Hz plus tendue face au naturel du 432 Hz',
      hl_p4_desc: 'Le La 440 Hz est légèrement plus haut (31,77 cents) que le La 432 Hz, souvent ressenti comme plus rond et apaisant.',

      sec1_title: '🎵 1. Comment fonctionne le 440 Hz ↔ 432 Hz — et pourquoi le 432 Hz reste 1:1',
      sec1_p1: 'La musique en 440 Hz est ajustée selon le rapport mathématique exact 432 / 440 (-31,77 cents), de manière fluide et organique.',
      sec1_p2: 'Les enregistrements déjà en 432 Hz, bols chantants, fréquences solfeggio ou voix parlées restent automatiquement 100% intacts (Direct 1:1).',

      sec2_title: '🛡️ 2. Au cœur de la v10 (analyse multi-points & chemin matériel pur)',
      sec2_li1: '<strong>Analyse silencieuse approfondie sur plusieurs points :</strong> v10 examine une fenêtre plus longue sur plusieurs segments dès le début du morceau (jusqu’à 18 mesures FFT 16 384 points par consensus) pour éviter toute erreur sur une intro douce.',
      sec2_li2: '<strong>Chemin matériel direct quand l’EQ est coupé :</strong> Aucun traitement superflu sur smartphone.',
      sec2_li4: '<strong>8 Pistes de Test Intégrées & Synthétiseur :</strong> Vérifiez en direct à l’oreille et à l’écran comment le 440 Hz descend à 432 Hz, le 432 Hz reste 1:1 et comment naissent les motifs Chladni 20 Hz → 2 kHz.',

      dac_title: '🔌 3. Faut-il un dongle DAC externe ?',
      dac_lead: '<strong>Réponse courte : Non, ce n’est pas obligatoire !</strong> Le Laboratoire Audio Analogique 432 Hz fonctionne immédiatement sur tout téléphone, tablette ou ordinateur — haut-parleurs, écouteurs ou Bluetooth.',
      dac_li1: '<strong>Quand un dongle DAC USB-C est-il un vrai plus ?</strong> Beaucoup de téléphones récents n’ont plus de prise jack 3,5 mm. Un petit <strong>dongle DAC USB-C vers 3,5 mm</strong> (dès ~10–35 €) permet un casque filaire sans recompression Bluetooth.',
      dac_li2: '<strong>Pour les oreilles exigeantes :</strong> Avec des fichiers FLAC/WAV ou des bols chantants, un bon DAC USB externe (ou un téléphone avec DAC Hi-Fi intégré) offre un silence de fond et une chaleur remarquables.',
      dac_li3: '<strong>Sur ordinateur :</strong> La sortie casque intégrée suffit généralement très bien ; un DAC USB aide surtout si vous entendez un léger souffle avec un casque sensible.',
      dac_analog_note: '✨ <strong>Numérique vs analogique pur :</strong> Bien qu’un DAC reste sur le plan technique un substitut à l’analogique pur, une restitution propre et soignée est si naturelle et fluide que même les personnes à l’ouïe très fine ne remarquent aucune différence.',

      sec3_title: '🎧 4. Conseils pratiques pour une écoute chaleureuse',
      sec3_li1: '<strong>Privilégiez le FLAC ou le WAV plutôt que les MP3 compressés :</strong> Toutes les harmoniques subtiles sont préservées.',
      sec3_li2: '<strong>Préférez un casque filaire au Bluetooth :</strong> Le Bluetooth recompresse le signal audio.',
      sec3_li3: '<strong>Attention aux fichiers déjà saturés :</strong> Si la source originale est déjà écrêtée, aucun lecteur ne peut effacer entièrement le défaut, mais la v10 n’ajoute aucune distorsion supplémentaire.',
      sec3_li4: '<strong>Utilisez l’EQ 10 bandes avec finesse :</strong> De légers réglages offrent le rendu le plus naturel ; coupez l’EQ pour la pureté 1:1.',

      sec4_title: '🔒 5. Liberté totale & vie privée',
      sec4_p1: 'Le Laboratoire Audio Analogique 432 Hz v10 fonctionne 100% localement sur votre appareil — sans compte, publicité ni pistage, même en mode avion.',

      yt_title: '📺 432 Hz en direct sur YouTube, SoundCloud, Bandcamp & Vimeo (Extension & Script)',
      yt_intro:
        'La <strong>web-app en ligne</strong> (et le fichier autonome hors-ligne <code>.html</code>) est conçue pour vos <strong>propres fichiers audio</strong>. Vous souhaitez aussi écouter directement <strong>YouTube, SoundCloud, Bandcamp et Vimeo</strong> en 432 Hz sans rien télécharger ? Utilisez notre <strong>petit script d’extension</strong> ou notre <strong>extension navigateur</strong> :',
      yt_feat2:
        '<strong>Intelligent face aux pubs &amp; simple à contrôler :</strong> attend la fin des publicités YouTube avant d’analyser la vraie vidéo. Le discret bouton flottant <strong>🎵 432 Hz</strong> (ou l’icône de barre d’outils) permet de choisir <em>Auto</em>, <em>Toujours 440 → 432 Hz</em> ou <em>Direct 1:1</em>.',
      yt_compat_ok_title: '✅ Navigateurs pris en charge',
      yt_compat_ok_1:
        '<strong>PC / Ordinateur (Windows, Mac &amp; Linux) :</strong> Chrome, Edge, Brave, Opera, Vivaldi et Firefox.',
      yt_compat_ok_2:
        '<strong>Téléphone / Tablette (Android) :</strong> <strong>Firefox pour Android</strong> (gratuit sur le Play Store).',
      yt_compat_warn_title: '⚠️ Exceptions',
      yt_compat_warn_1:
        '<strong>Chrome sur téléphone (Android &amp; iPhone) :</strong> Chrome mobile bloque les extensions. <em>Astuce Android :</em> installez l’application gratuite <strong>Firefox</strong> et ouvrez YouTube dedans.',
      yt_compat_warn_2:
        '<strong>Safari (Mac, iPhone &amp; iPad) :</strong> Apple ne prend pas en charge ces extensions et scripts standard dans Safari. <em>(La Web-App Laboratoire Audio Analogique 432 Hz pour vos propres fichiers audio fonctionne bien sûr sur Safari !)</em>',
      yt_opt_a_title: '📜 Option A — Petit script d’extension (.user.js) — Idéal pour Firefox (PC & Android)',
      yt_opt_a_desc:
        'La solution permanente la plus simple sur Firefox Android (fonctionne aussi sur Firefox, Chrome, Edge, Brave, Opera et Vivaldi sur PC) :',
      yt_opt_a_s1:
        'Installez une fois l’extension gratuite <strong>Violentmonkey</strong> (ou <strong>Tampermonkey</strong>) dans Firefox (PC ou Android) ou votre navigateur PC.',
      yt_opt_a_s2:
        'Cliquez ci-dessous sur <strong>Télécharger le script d’extension (.user.js)</strong>.',
      yt_opt_a_s3:
        'Ouvrez le fichier avec Violentmonkey/Tampermonkey (ou importez-le via <strong>+ → Nouveau / Importer</strong>) puis confirmez <strong>Installer</strong>.',
      yt_opt_a_s4:
        'Ouvrez YouTube, SoundCloud, Bandcamp ou Vimeo — le bouton flottant <strong>🎵 432 Hz</strong> apparaît automatiquement !',
      yt_btn_script: '⬇️ Télécharger le script d’extension (.user.js)',
      yt_opt_b_title: '🧩 Option B — Extension navigateur (Chrome, Edge, Brave, Opera, Vivaldi sur PC & Firefox PC)',
      yt_opt_b_desc:
        'Avec icône dans la barre d’outils et bouton flottant 432 Hz. Fonctionne en direct sur YouTube, SoundCloud, Bandcamp et Vimeo :',
      yt_opt_b_s1:
        'Téléchargez le fichier zip ci-dessous et <strong>décompressez-le</strong> dans un dossier fixe sur votre ordinateur.',
      yt_opt_b_s2:
        '<strong>Chrome / Brave / Opera / Vivaldi :</strong> ouvrez <code>chrome://extensions</code> (sur <strong>Edge</strong> : <code>edge://extensions</code>) et activez le <strong>Mode développeur</strong> en haut à droite.',
      yt_opt_b_s3:
        'Cliquez sur <strong>Charger l’extension non empaquetée</strong> et choisissez le dossier décompressé. <em>(Sur Firefox PC : ouvrez <code>about:debugging#/runtime/this-firefox</code> → <strong>Charger un module temporaire</strong> → choisissez <code>manifest.json</code>.)</em>',
      yt_opt_b_s4:
        'Ouvrez YouTube, SoundCloud, Bandcamp ou Vimeo et lancez un morceau — le bouton <strong>🎵 432 Hz</strong> fonctionne aussitôt !',
      yt_btn_ext: '⬇️ Télécharger l’Extension Navigateur (.zip)',
      yt_store_note:
        '🚀 <strong>Bientôt en 1 clic « Ajouter au navigateur » :</strong> les paquets d’extension sont déjà prêts pour Firefox Add-ons (PC + Android) et Chrome Web Store / Edge Add-ons. En attendant la mise en ligne en boutique, les deux options ci-dessus fonctionnent déjà immédiatement.',

      extras_title: '⚙️ Extras avancés (optionnel)',
      extras_desc: 'Pour la grande majorité, les 2 options de la page d’accueil suffisent. Pour Linux Mint/Ubuntu ou YouTube sur Firefox Android (Violentmonkey), voici deux petits compléments :',
      extras_btn_lin: '🐧 Pack PC Linux (.zip) — App Bureau & DAC PipeWire',
      extras_btn_yt: '📺 Script YouTube 432 Hz (.user.js) — Firefox Android',

      guide_cta_app: '▶ Ouvrir le Laboratoire Audio Analogique 432 Hz (v10)',
      guide_cta_home: '← Retour à l’Accueil & Téléchargements'
    },

    es: {
      brand_name: 'Laboratorio de Audio Analógico 432 Hz',
      page_title_home: 'Laboratorio de Audio Analógico 432 Hz v10 — Estudio 432 Hz Puro y Descargas',
      page_title_guide: 'Guía Completa — Laboratorio de Audio Analógico 432 Hz v10, Imagen de Ejemplo y Dongle DAC',
      nav_home: '🏠 Inicio y Descargas',
      nav_app: '🎵 Abrir App',
      nav_guide: '📖 Guía Completa',
      btn_translate: '🌍 Traducir',
      tr_title: '🌍 Traducir a cualquier idioma del mundo',
      tr_desc: 'Elige 🇬🇧 EN, 🇩🇪 DE, 🇫🇷 FR, 🇪🇸 ES o 🇳🇱 NL arriba (100% sin conexión). ¿Hablas otro idioma (italiano, portugués, polaco, árabe, japonés…)? Usa el botón de abajo:',
      tr_btn_web: '🌐 Abrir esta página en mi idioma (Google Translate)',
      tr_local_note: '💡 Consejo: una vez publicada en internet, este botón traduce todo el sitio con 1 clic a cualquier idioma. En cualquier PC o móvil también puedes hacer clic derecho → «Traducir».',

      hero_badge: '✨ Versión 10 • Edición 432 Hz Pura • 100% Sin Conexión y Gratis',
      motto_main: 'En el Principio era el Sonido',
      motto_sub: 'Energía Fundamental de Toda Manifestación',
      motto_gif_alt: 'Mandala sonoro holográfico dorado en movimiento',
      hero_title: 'Laboratorio de Audio Analógico 432 Hz',
      hero_lead:
        'Baja 440Hz a 432Hz y deja intactas las pistas que ya están en 432Hz — ¡con detección inteligente de frecuencia! Convierte el audio digital frío en un sonido cálido, vivo y de estilo analógico gracias al Motor Analógico integrado (calidez de Válvulas/Cinta con sobremuestreo 4×, Filtro Suave de Agudos y Crossfeed para Auriculares), Analizador de Armónicos, Grabadora WAV Pura y Pantalla Cimática.',

      concise_title: 'Qué hace esta app:',
      concise_more_link: '📖 Leer la explicación completa de las 20 funciones →',
      feat_all_title: 'Qué hace esta app — las 20 funciones al detalle',
      feat_all_intro: 'El <strong>Laboratorio de Audio Analógico 432 Hz</strong> es mucho más que un reproductor de música. Reúne cuatro mundos en un solo estudio gratuito y 100% sin conexión:',
      feat_p1: '<strong>Escuchar:</strong> afinar el 440 Hz a 432 Hz con pureza (o dejarlo 1:1 intacto) con el Motor Analógico integrado.',
      feat_p2: '<strong>Ver y comparar:</strong> 9 pantallas en vivo — desde Arena Chladni y Cimática de Agua hasta el contraste en directo entre puntos digitales azules sueltos y la onda analógica fluida.',
      feat_p3: '<strong>Armonía y afinación:</strong> sigue las 12 notas en vivo en la Rueda Armónica y afina con el Afinador 432/440 Hz.',
      feat_p4: '<strong>Crear y grabar:</strong> diseña tus propios armónicos en el Sintetizador, compara acordes naturales y graba en WAV de 24 bits 100% sin compresión.',
      c1_title: '🤖 Conversor 432 Hz y Directo 1:1 (con medidor Entrada/Salida)',
      c1_desc: 'Analiza en silencio si una grabación está en 440 Hz o ya en 432 Hz, con medidor en vivo de Entrada y Salida. Afina el 440 Hz a 432 Hz sin pitch-shift artificial y deja el 432 Hz, frecuencias sanadoras y voz 100% intactos (Directo 1:1).',
      c2_title: '🔥 Motor Analógico (Válvulas, Cinta, NOS y Crossfeed)',
      c2_desc: 'Aporta calidez al audio digital con saturación de Válvulas o Cinta de Estudio (sobremuestreo 4×), Filtro Suave de Agudos (NOS) y Crossfeed para Auriculares — o apágalo todo para una ruta directa 1:1.',
      c3_title: '🌀 Arena Chladni y Cimática de Agua (4 lados y Redonda)',
      c3_desc: 'Observa las resonancias en vivo sobre una placa cuadrada o redonda — como arena natural clásica, en paletas de color o Cimascopio Agua, con pantalla completa y barrido 20 Hz → 2 kHz.',
      c4_title: '🌊 Digital vs. Analógico (Antes/Después y Muestras → Análogo)',
      c4_desc: 'Compara en vivo crudo (azul) y analógico (oro) superpuestos, cambia a la reconstrucción DAC Sinc con puntos azules sueltos abajo por contraste, y observa 3 medidores reales en vivo (Suavizado picos, Armónicos cálidos y Suavidad agudos).',
      c5_title: '🌈 Espectrograma en Vivo (Cascada)',
      c5_desc: 'Observa el espectro completo (40 Hz – 16 kHz) desplazarse en tiempo real como mapa de color con línea guía en 432 Hz, 3 paletas, pausa y borrado.',
      c6_title: '🧭 Rueda Armónica y de Notas (12 Tonos)',
      c6_desc: 'Observa en vivo sobre un círculo de 12 notas (Cromagrama) qué notas y tonalidad suenan, conmutable entre A4 = 432 Hz y A4 = 440 Hz.',
      c7_title: '📡 Estereoscopio / Fase',
      c7_desc: 'Visualiza en vivo la amplitud estéreo, balance izquierdo/derecho y correlación de fase (-1 a +1) en formato Lissajous — con su propia pantalla completa.',
      c8_title: '🎤 Afinador Vocal y de Tono (432 / 440 Hz)',
      c8_desc: 'Muestra en directo la nota, frecuencia exacta (Hz) y desviación en cents de tu voz o instrumento, conmutable entre referencia 432 Hz y 440 Hz.',
      c9_title: '🎼 Visor de Armónicos y Grabadora WAV Pura',
      c9_desc: 'Inspecciona el espectro completo de armónicos (20 Hz – 22+ kHz) de tu música o micrófono, y graba en WAV de 24 o 16 bits 100% sin compresión ni filtros de voz.',
      c10_title: '🎹 Sintetizador Interactivo de Armónicos (f1–8f)',
      c10_desc: 'Explora una fundamental pura (108, 216, 432, 440, 528 Hz o libre) y 8 armónicos ajustables con perfiles sonoros y estéreo amplio — conectado en vivo a todas las pantallas.',
      c11_title: '🎞 Onda Completa de la Pista (con cursor)',
      c11_desc: 'Visualiza la forma de onda completa de toda la pista de un vistazo y haz clic en cualquier punto para saltar al instante.',
      c12_title: '📈 Medidor de Dinámica en Vivo (Aire / Crest dB)',
      c12_desc: 'Observa justo debajo del Motor Analógico cuánto respira tu música (factor de cresta en 3 segundos en dB) — de aplastada (<7 dB) a viva y abierta (14+ dB).',
      c13_title: '⚡ Selector A/B Directo (Original 440 Hz ↔ 432 Hz)',
      c13_desc: 'Alterna sin interrupciones entre el original (con opción de desactivar también Motor Analógico y EQ) y el 432 Hz mientras escuchas.',
      c14_title: '🖥️ Audio de PC en Vivo (YouTube / Spotify / PC)',
      c14_desc: 'Envía el audio en directo de YouTube, Spotify o tu ordenador a través del Motor Analógico 432 Hz, el EQ de 10 bandas y las 9 pantallas.',
      c15_title: '💾 Exportar a WAV 432 Hz (convertir y guardar)',
      c15_desc: 'Convierte tus pistas 100% sin conexión en archivos WAV 432 Hz sin compresión (16 o 24 bits), con opción de incluir Motor Analógico y EQ.',
      c16_title: '🎧 Ritmos Binaurales y Reverberación Cálida',
      c16_desc: 'Ajusta un desplazamiento binaural izquierda/derecha en el Sintetizador (Delta, Theta, Alfa, Beta) y añade reverberación acústica natural (Estudio, Sala Madera o Catedral).',
      c17_title: '⚖️ Comparador de Acordes Natural vs. Moderno',
      c17_desc: 'Compara con un clic intervalos puros (Entonación Justa) frente al temperamento igual moderno en 432 Hz para escuchar la diferencia al instante.',
      c18_title: '🎚️ Ecualizador de 10 Bandas (Clásico y Octavas 432 Hz)',
      c18_desc: 'Ecualizador de estudio de 10 bandas a ancho completo con elección entre escala ISO clásica (31 Hz – 16 kHz) y octavas puras de 432 Hz (27 Hz – 13,8 kHz), 6 perfiles y bypass 1:1.',
      c19_title: '📺 Extensión 432 Hz en Vivo (YouTube y más)',
      c19_desc: 'Escucha también directamente en 432 Hz en YouTube, SoundCloud, Bandcamp y Vimeo mediante nuestro script ligero o la extensión de navegador.',
      c20_title: '🔒 100% Sin Conexión, Privado, 8 Pistas de Prueba y 5 Idiomas',
      c20_desc: 'Sin cuentas, sin rastreo y sin internet. Incluye 8 pistas de prueba integradas, listas propias, app web y archivo independiente en 5 idiomas (ES, EN, NL, DE, FR).',
      f9_title: '✨ 432 Hz y la armonía del «Factor 9»',
      f9_desc: 'Mientras la tabla de 432 Hz «Factor 9» revela números enteros puros, duplicaciones limpias de octava y una armonía matemática continua (cada valor es divisible exactamente por 9 con suma digital 9), la tabla de 440 Hz genera decimales irregulares, patrones rotos y disonancia matemática — un reflejo visual claro de por qué tantos oyentes sienten el 432 Hz más sereno, cálido y coherente.',
      f9_alt: 'Tabla corregida 432 Hz Factor 9 comparada con la tabla estándar 440 Hz',
      f9_caption: '<strong>Izquierda (432 Hz Factor 9):</strong> cada paso y octava sigue siendo un entero exacto con suma 9 (incluyendo las correcciones <strong>504</strong>, <strong>648</strong> en lugar de 643, <strong>468</strong> en lugar de 456 y <strong>3744</strong> en lugar de 3755). <strong>Derecha (440 Hz 12-TET):</strong> decimales desiguales sin simetría Factor 9.',

      cta_open_app: '▶ Abrir e Instalar App 432 Hz (v10)',
      cta_read_guide: '📖 Guía completa, imagen de ejemplo e info sobre dongle DAC',
      cta_downloads: '⬇️ Ver las 2 opciones de descarga',

      teaser_title: '✨ Destacado: Por qué el audio digital común suele sonar «frío y sin vida»',
      teaser_desc:
        'Muchos músicos y oyentes sensibles notan que el sonido digital cotidiano resulta áspero, plano o agotador. Consulta nuestra guía completa con una clara imagen de ejemplo y explicación sobre si necesitas o no un dongle DAC.',
      teaser_btn: 'Ver guía + imagen de ejemplo →',

      dl_heading: '⬇️ Elige tu formato preferido (2 opciones)',
      dl_sub: 'Ambas opciones ofrecen exactamente la misma calidad de sonido v10.8: análisis silencioso, Pantalla Cimática multicolor, Visor de Armónicos (20 Hz–22+ kHz), Grabadora WAV pura, 8 pistas de prueba, listas, EQ 10 bandas y 5 idiomas.',

      card1_tag: 'Recomendado • Android, iPhone y iPad',
      card1_title: '1. Instalar directamente como App (Web-App)',
      card1_desc: 'La opción más sencilla y fiable para móvil y tablet (también funciona en ordenador). Con un toque se añade a tu pantalla de inicio y funciona 100% sin conexión con su propio icono.',
      card1_li1: 'Android (Firefox / Chrome): toca ⋮ → Instalar aplicación',
      card1_li2: 'iPhone / iPad (Safari): toca Compartir → Añadir a pantalla de inicio',
      card1_li3: 'Guarda listas de forma fiable, Cimática multicolor, WAV pura y 100% sin conexión',
      card1_btn: '🚀 Abrir e Instalar App (v10.8)',

      card2_tag: 'Ordenador y Compartir • Windows, Mac y Linux',
      card2_title: '2. Archivo Único Sin Conexión (.html)',
      card2_desc: 'El reproductor completo + Motor Analógico + 9 pantallas en vivo + Grabadora WAV pura en un solo archivo independiente (~775 KB) con 100% de calidad de sonido. Ideal para ordenador o para compartir.',
      card2_li1: 'Windows, Mac y Linux: haz doble clic — se abre al instante en tu navegador',
      card2_li2: '100% independiente — sin internet, sin descomprimir ni instalar nada',
      card2_li3: 'Máxima calidad de sonido, 8 pistas de prueba (3 Cimáticas), EQ 10 bandas y 5 idiomas',
      card2_btn: '⬇️ Descargar 432Hz_Smart_DAC_v10_Offline.html',
      dl_extras_hint: '¿Buscas opciones avanzadas (paquete PC Linux o script YouTube para Firefox Android)?',
      dl_extras_link: 'Ver al final de 📖 Guía Completa →',

      bf_title: '🌐 Diferencias entre navegadores y mejora continua',
      bf_intro: 'Como cada navegador y dispositivo procesa el audio de forma ligeramente distinta, puede haber pequeñas diferencias en la reproducción:',
      bf_li1: '<strong>Firefox, Chrome, Edge y Brave (PC y Android):</strong> soporte completo para la app, las 8 pistas de prueba integradas, el ecualizador de 10 bandas y la reproducción WAV 432 Hz fluida a 1.0x.',
      bf_li2: '<strong>Safari (iPhone, iPad y Mac):</strong> en iPhone y iPad el volumen siempre se regula con los botones físicos laterales del dispositivo.',
      bf_li3: '<strong>Dispositivos antiguos u otros navegadores:</strong> ¿notas alguna diferencia en tu navegador o equipo?',
      bf_invite: '🤝 <strong>¡Ayúdanos a mejorar la app también para tu navegador!</strong> Deja un comentario abajo (indicando tu dispositivo y navegador) y con mucho gusto lo revisaré junto a mi asistente de IA para mejorarlo para ti.',
      cmt_title: '💬 Comentarios, preguntas y sugerencias',
      cmt_desc: 'Comparte abajo tus impresiones de escucha, preguntas o sugerencias en tu propio idioma — cada mensaje nos ayuda a mejorar la app para tu dispositivo y navegador.',

      footer_text: 'Laboratorio de Audio Analógico 432 Hz v10 • Libre, 100% sin conexión y sin anuncios ni rastreo.',
      footer_collab: '✨ Creado con esmero en colaboración con <strong>Antigravity AI</strong>, conectado con otras aplicaciones inteligentes de IA — desarrollado juntos para devolver calidez, pureza y vida a la música digital.',

      guide_badge: '📖 Fundamentos, Imagen de Ejemplo y Dongle DAC',
      guide_title: 'Todo sobre el Laboratorio de Audio Analógico 432 Hz (v10)',
      guide_lead: '¿Por qué la música a veces se siente cálida y viva — y otras veces dura o agotadora? Aquí explicamos cada aspecto con una imagen comparativa clara.',

      hl_badge: '✨ Punto Clave • Destacado',
      hl_title: 'Por qué el audio digital estándar suele sonar «frío y sin sentimiento»',
      hl_intro: 'Músicos, terapeutas de sonido y oyentes atentos notan enseguida la diferencia entre un instrumento vivo y una reproducción digital corriente. Observa la comparación visual:',
      visual_alt: 'Comparación visual entre audio digital recortado y sonido 432 Hz cálido y fluido',
      legend_cold: '<strong>🔴 Arriba — Audio digital estándar:</strong> escalones bruscos, picos recortados contra el techo (clipping) y armónicos perdidos generan dureza y fatiga.',
      legend_warm: '<strong>🟢 Abajo — Sonido puro Laboratorio de Audio Analógico 432 Hz:</strong> ondas orgánicas fluidas con armónicos intactos y margen libre bajo el techo.',
      hl_p1_title: '1. Armónicos recortados (MP3 y streaming)',
      hl_p1_desc: 'Para reducir el tamaño, el MP3 y el streaming eliminan los armónicos más sutiles y la reverberación natural.',
      hl_p2_title: '2. Dinámica aplastada y recorte digital (clipping)',
      hl_p2_desc: 'Muchas grabaciones modernas se masterizan tan fuerte que las crestas se cortan en 0 dBFS, generando dureza y fatiga auditiva.',
      hl_p3_title: '3. Mezcladores de software bruscos y remuestreo',
      hl_p3_desc: 'Los sistemas y navegadores pasan el audio por múltiples etapas de baja precisión que apagan la calidez natural.',
      hl_p4_title: '4. La norma 440 Hz más tensa frente a la calma de 432 Hz',
      hl_p4_desc: 'La afinación A4 = 440 Hz es ligeramente más alta (31,77 cents) que A4 = 432 Hz, percibido como más cálido y orgánico.',

      sec1_title: '🎵 1. Cómo funciona 440 Hz ↔ 432 Hz — y por qué 432 Hz siempre queda 1:1',
      sec1_p1: 'La música en 440 Hz se ajusta con la proporción exacta 432 / 440 (-31,77 cents), de forma fluida y orgánica.',
      sec1_p2: 'Las grabaciones que ya están en 432 Hz, cuencos, frecuencias solfeggio o voz hablada se mantienen 100% intactas (Directo 1:1).',

      sec2_title: '🛡️ 2. Por dentro de la v10 (análisis multipunto y ruta pura)',
      sec2_li1: '<strong>Análisis silencioso más largo en varios puntos:</strong> v10 analiza una ventana más amplia desde el inicio en hasta 18 segmentos FFT de 16.384 puntos con votación por consenso, evitando errores en intros suaves.',
      sec2_li2: '<strong>Ruta de hardware directa con EQ apagado:</strong> Sin procesamiento innecesario en el teléfono.',
      sec2_li4: '<strong>8 Pistas de Prueba Integradas y Sintetizador:</strong> Comprueba en vivo con tus oídos y pantallas cómo 440 Hz baja a 432 Hz, 432 Hz queda 1:1 y se forman los patrones Chladni de 20 Hz → 2 kHz.',

      dac_title: '🔌 3. ¿Necesitas un dongle DAC externo?',
      dac_lead: '<strong>Respuesta corta: ¡No es obligatorio!</strong> El Laboratorio de Audio Analógico 432 Hz funciona al instante en cualquier móvil, tablet u ordenador — con altavoces, auriculares normales o Bluetooth.',
      dac_li1: '<strong>¿Cuándo merece la pena un dongle DAC USB-C?</strong> Muchos móviles nuevos ya no tienen conector de 3,5 mm. Un pequeño <strong>dongle DAC USB-C a 3,5 mm</strong> (desde ~10–35 €) permite usar auriculares con cable evitando la compresión Bluetooth.',
      dac_li2: '<strong>Para oídos exigentes y sonoterapia:</strong> Con archivos FLAC/WAV o cuencos tibetanos, un buen DAC USB externo (o un móvil con DAC Hi-Fi integrado) ofrece un fondo más silencioso y mayor calidez.',
      dac_li3: '<strong>En ordenador o portátil:</strong> La salida de auriculares integrada suele bastar; un DAC USB ayuda sobre todo si notas un leve siseo eléctrico con auriculares sensibles.',
      dac_analog_note: '✨ <strong>Digital frente a analógico puro:</strong> Aunque un DAC es en esencia un sustituto del sonido analógico puro, una reproducción limpia y cuidada resulta tan natural y fluida que incluso personas con un oído muy fino no notan la diferencia.',

      sec3_title: '🎧 4. Consejos prácticos para el sonido más cálido',
      sec3_li1: '<strong>Elige FLAC o WAV frente a MP3 muy comprimido:</strong> Conservan todos los armónicos naturales.',
      sec3_li2: '<strong>Usa auriculares con cable frente a Bluetooth si puedes:</strong> Bluetooth vuelve a comprimir el audio.',
      sec3_li3: '<strong>Cuidado con grabaciones ya saturadas de origen:</strong> Si el archivo original ya viene recortado, ningún reproductor puede borrarlo del todo, pero v10 garantiza no añadir distorsión extra.',
      sec3_li4: '<strong>Usa el EQ de 10 bandas con suavidad:</strong> Pequeños ajustes suenan más naturales; apaga el EQ para la pureza 1:1.',

      sec4_title: '🔒 5. Libertad total y privacidad',
      sec4_p1: 'El Laboratorio de Audio Analógico 432 Hz v10 funciona 100% en tu propio dispositivo — sin cuentas, anuncios ni rastreadores, incluso en modo avión.',

      yt_title: '📺 432 Hz en vivo en YouTube, SoundCloud, Bandcamp y Vimeo (Extensión y Script)',
      yt_intro:
        'La <strong>web-app en línea</strong> (y el archivo único sin conexión <code>.html</code>) está pensada para tus <strong>propios archivos de audio</strong>. ¿Quieres escuchar también <strong>YouTube, SoundCloud, Bandcamp y Vimeo</strong> directamente en 432 Hz sin descargar nada? Utiliza nuestro <strong>pequeño script de extensión</strong> o nuestra <strong>extensión de navegador</strong>:',
      yt_feat2:
        '<strong>Inteligente ante anuncios y control sencillo:</strong> espera en los anuncios de YouTube hasta que empieza el vídeo real. Con el botón flotante <strong>🎵 432 Hz</strong> (o el icono de la barra) eliges siempre entre <em>Automático</em>, <em>Siempre 440 → 432 Hz</em> o <em>Directo 1:1</em>.',
      yt_compat_ok_title: '✅ Navegadores compatibles',
      yt_compat_ok_1:
        '<strong>PC / Portátil (Windows, Mac y Linux):</strong> Chrome, Edge, Brave, Opera, Vivaldi y Firefox.',
      yt_compat_ok_2:
        '<strong>Móvil / Tablet (Android):</strong> <strong>Firefox para Android</strong> (gratis en Play Store).',
      yt_compat_warn_title: '⚠️ Excepciones',
      yt_compat_warn_1:
        '<strong>Chrome en móvil (Android y iPhone):</strong> Chrome móvil bloquea las extensiones. <em>Consejo Android:</em> instala la app gratuita <strong>Firefox</strong> y abre YouTube allí.',
      yt_compat_warn_2:
        '<strong>Safari (Mac, iPhone y iPad):</strong> Apple no admite estas extensiones y scripts estándar en Safari. <em>(¡La Web-App Laboratorio de Audio Analógico 432 Hz para tus propios archivos de audio sí funciona en Safari!)</em>',
      yt_opt_a_title: '📜 Opción A — Pequeño script (.user.js) — Ideal para Firefox (PC y Android)',
      yt_opt_a_desc:
        'La forma permanente más sencilla en Firefox Android (también funciona en Firefox, Chrome, Edge, Brave, Opera y Vivaldi en PC):',
      yt_opt_a_s1:
        'Instala una sola vez el complemento gratuito <strong>Violentmonkey</strong> (o <strong>Tampermonkey</strong>) en Firefox (PC o Android) o en tu navegador de PC.',
      yt_opt_a_s2:
        'Haz clic abajo en <strong>Descargar script (.user.js)</strong>.',
      yt_opt_a_s3:
        'Abre el archivo con Violentmonkey/Tampermonkey (o impórtalo en Violentmonkey en <strong>+ → Nuevo / Importar</strong>) y pulsa <strong>Instalar</strong>.',
      yt_opt_a_s4:
        'Abre YouTube, SoundCloud, Bandcamp o Vimeo — ¡el botón flotante <strong>🎵 432 Hz</strong> aparece automáticamente!',
      yt_btn_script: '⬇️ Descargar Script (.user.js)',
      yt_opt_b_title: '🧩 Opción B — Extensión de navegador (Chrome, Edge, Brave, Opera, Vivaldi en PC y Firefox PC)',
      yt_opt_b_desc:
        'Con icono en la barra de herramientas y botón flotante 432 Hz. Funciona en directo en YouTube, SoundCloud, Bandcamp y Vimeo:',
      yt_opt_b_s1:
        'Descarga el archivo zip de abajo y <strong>descomprímelo</strong> en una carpeta fija de tu ordenador.',
      yt_opt_b_s2:
        '<strong>Chrome / Brave / Opera / Vivaldi:</strong> abre <code>chrome://extensions</code> (en <strong>Edge</strong>: <code>edge://extensions</code>) y activa el <strong>Modo de desarrollador</strong> arriba a la derecha.',
      yt_opt_b_s3:
        'Haz clic en <strong>Cargar descomprimida</strong> y elige la carpeta descomprimida. <em>(En Firefox PC: abre <code>about:debugging#/runtime/this-firefox</code> → <strong>Cargar complemento temporal</strong> → elige <code>manifest.json</code>.)</em>',
      yt_opt_b_s4:
        'Abre YouTube, SoundCloud, Bandcamp o Vimeo y reproduce un tema — ¡el botón <strong>🎵 432 Hz</strong> funciona al instante!',
      yt_btn_ext: '⬇️ Descargar Extensión de Navegador (.zip)',
      yt_store_note:
        '🚀 <strong>Pronto con 1 clic «Añadir al navegador»:</strong> los paquetes de extensión ya están listos para Firefox Add-ons (PC + Android) y Chrome Web Store / Edge Add-ons. Hasta que las tiendas los publiquen, ya puedes usar ambas opciones de arriba hoy mismo.',

      extras_title: '⚙️ Extras avanzados (opcional)',
      extras_desc: 'Para casi todos, las 2 opciones de la página principal son más que suficientes. Si usas Linux Mint/Ubuntu o quieres 432 Hz para YouTube en Firefox Android (Violentmonkey), aquí tienes dos pequeños extras:',
      extras_btn_lin: '🐧 Paquete PC Linux (.zip) — App de Escritorio y DAC PipeWire',
      extras_btn_yt: '📺 Script YouTube 432 Hz (.user.js) — Firefox Android',

      guide_cta_app: '▶ Abrir el Laboratorio de Audio Analógico 432 Hz (v10)',
      guide_cta_home: '← Volver a Inicio y Descargas'
    }
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase().slice(0, 2);
      if (SUPPORTED.includes(qLang)) {
        try { localStorage.setItem(STORAGE_KEY, qLang); } catch (e) {}
        return qLang;
      }
    } catch (e) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (e) {}
    const nav = (navigator.language || 'en').toLowerCase().slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : 'en';
  }

  let currentLang = detectInitialLang();

  function updateTranslateLink() {
    const webBtn = document.getElementById('globalTranslateWebBtn');
    const localNote = document.getElementById('globalTranslateLocalNote');
    if (!webBtn) return;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    const isLocalHost = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    if (isHttp && !isLocalHost) {
      webBtn.href = 'https://translate.google.com/translate?sl=auto&tl=auto&u=' + encodeURIComponent(window.location.href);
      webBtn.style.display = 'inline-flex';
      if (localNote) localNote.style.display = 'none';
    } else {
      webBtn.style.display = 'none';
      if (localNote) localNote.style.display = 'block';
    }
  }

  let giscusMounted = false;

  function syncGiscusLanguage(lang) {
    const slot = document.getElementById('giscus-comments-slot');
    if (!slot) return;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    if (!isHttp) {
      if (!giscusMounted) {
        giscusMounted = true;
        slot.innerHTML =
          '<div style="padding:12px 14px;border-radius:10px;background:rgba(15,23,42,0.75);border:1px dashed #334155;color:#94a3b8;font-size:0.86rem;">' +
          '💬 Het live Giscus-reactieveld (<strong>432-Hz-Analog-Audio-Lab/432-Hz-Analog-Audio-Lab</strong>) wordt automatisch geladen zodra de pagina online staat op GitHub Pages of Netlify.' +
          '</div>';
      }
      return;
    }

    if (!giscusMounted) {
      giscusMounted = true;
      const script = document.createElement('script');
      script.src = 'https://giscus.app/client.js';
      script.setAttribute('data-repo', '432-Hz-Analog-Audio-Lab/432-Hz-Analog-Audio-Lab');
      script.setAttribute('data-repo-id', 'R_kgDOWDaxsw');
      script.setAttribute('data-category', 'General');
      script.setAttribute('data-category-id', 'DIC_kwDOWDaxs84DMcAt');
      script.setAttribute('data-mapping', 'specific');
      script.setAttribute('data-term', '432hz-smart-dac-reacties');
      script.setAttribute('data-strict', '0');
      script.setAttribute('data-reactions-enabled', '1');
      script.setAttribute('data-emit-metadata', '0');
      script.setAttribute('data-input-position', 'bottom');
      script.setAttribute('data-theme', 'dark');
      script.setAttribute('data-lang', lang || 'en');
      script.setAttribute('crossorigin', 'anonymous');
      script.async = true;
      slot.innerHTML = '';
      slot.appendChild(script);
      return;
    }

    const iframe = slot.querySelector('iframe.giscus-frame');
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage(
          { giscus: { setConfig: { lang: lang || 'en' } } },
          'https://giscus.app'
        );
      } catch (e) {}
    }
  }

  function applyLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const titleKey = document.body.getAttribute('data-title-key');
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const k = el.getAttribute('data-i18n-alt');
      if (dict[k] !== undefined) el.setAttribute('alt', dict[k]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    updateTranslateLink();
    syncGiscusLanguage(lang);
  }

  window.setSiteLanguage = applyLanguage;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });
    const trBtn = document.getElementById('translateToggleBtn');
    const trPop = document.getElementById('translatePopover');
    if (trBtn && trPop) {
      trBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        trPop.classList.toggle('open');
      });
      document.addEventListener('click', (e) => {
        if (!trPop.contains(e.target) && e.target !== trBtn) {
          trPop.classList.remove('open');
        }
      });
    }
    applyLanguage(currentLang);
  });
})();
