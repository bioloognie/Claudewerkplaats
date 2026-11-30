// Uitleg (basiskennis) voor try-out 1: afweer, virussen, bacteriën en antibiotica, thermoregulatie.
// Opbouw per thema: blokken (kop, tekst, lijst, stappen of tabel) en checkvragen.
// niveaus: ["havo","vwo"] (standaard) of ["vwo"] voor verdieping. **vet** wordt vet weergegeven.
(function () {
  const set = window.OEFENSETS.find((s) => s.id === "tryout1");
  set.uitleg = [
    // =====================================================================
    {
      id: "afweer", titel: "Afweer", icoon: "🛡️", binas: "Binas 84I t/m 84M", eindterm: "ET16",
      intro: "Je lichaam verdedigt zich in drie linies. De 1e linie (barrières) en de 2e linie (aangeboren afweersysteem) zijn binnen 0 tot 12 uur actief. De 3e linie (verworven afweersysteem) heeft 1 tot 7 dagen nodig, maar valt gericht aan en onthoudt de ziekteverwekker.",
      blokken: [
        { kop: "Drie afweerlinies", tekst: ["Klik op een onderdeel in het schema om naar de uitleg te gaan."], schema: {
          tijd: [{ tekst: "actief binnen 0 tot 12 uur", span: 2 }, { tekst: "actief binnen 1 tot 7 dagen", span: 1 }],
          waar: [{ tekst: "uitwendig", span: 1 }, { tekst: "inwendig", span: 2 }],
          kolommen: [
            { titel: "1e linie", sub: "passieve barrières", icoon: "🧱", tijd: "0–12 uur", waar: "uitwendig", eig: ["houdt alles tegen", "blijft gelijk bij herhaling"],
              items: [{ t: "huid", naar: "barriere", zoek: "Huid" }, { t: "slijmvliezen", naar: "barriere", zoek: "Slijmvliezen" }, { t: "speeksel, talg, tranen, zweet, urine", naar: "barriere", zoek: "Uitscheidingsproducten" }, { t: "maagzuur", naar: "barriere", zoek: "maagzuur" }, { t: "neushaar en trilharen", naar: "barriere", zoek: "Neushaar" }] },
            { titel: "2e linie", sub: "aangeboren afweersysteem", icoon: "🔥", tijd: "0–12 uur", waar: "inwendig", eig: ["valt meerdere typen aan", "blijft gelijk bij herhaling"],
              items: [{ t: "fagocytose: macrofagen, granulocyten, dendritische cellen", naar: "aangeboren", zoek: "Fagocytose" }, { t: "antigeen presenteren", naar: "aangeboren", zoek: "presenteren" }, { t: "NK-cellen", naar: "aangeboren", zoek: "Natural killer" }, { t: "mestcellen", naar: "aangeboren", zoek: "Mestcellen" }, { t: "complementeiwitten en interferonen", naar: "aangeboren", zoek: "Antimicrobiële" }, { t: "ontsteking", naar: "aangeboren", zoek: "Ontstekingsreactie" }, { t: "koorts", naar: "aangeboren", zoek: "Koorts" }] },
            { titel: "3e linie", sub: "verworven afweersysteem", icoon: "🎯", tijd: "1–7 dagen", waar: "inwendig", eig: ["valt één type aan", "neemt toe bij herhaling"],
              groepen: [
                { titel: "cellulaire afweer", items: [{ t: "T-helpercellen", naar: "verworven", zoek: "T-helpercel met" }, { t: "cytotoxische T-cellen", naar: "verworven", zoek: "cytotoxische T-cellen" }, { t: "T-geheugencellen", naar: "verworven", zoek: "Ook T-helpercellen" }] },
                { titel: "humorale afweer", items: [{ t: "B-cellen", naar: "verworven", zoek: "activeren B-cellen" }, { t: "plasmacellen en antistoffen", naar: "verworven", zoek: "Antistoffen" }, { t: "B-geheugencellen", naar: "verworven", zoek: "B-geheugencellen" }] },
              ],
              voet: { t: "tweede keer: sneller en sterker", naar: "tweede" } },
          ] } },
        { kop: "1e linie: barrières (uitwendig)", anker: "barriere", lijst: [
          "**Huid**: de dode hoornlaag sluit goed af; ziekteverwekkers komen er niet doorheen zolang de huid heel is.",
          "**Slijmvliezen** van luchtwegen, spijsverteringskanaal, urinewegen en vagina: slijm vangt ziekteverwekkers en stof.",
          "**Uitscheidingsproducten**: speeksel, talg, tranen, transpiratie en urine spoelen weg of bevatten stoffen die bacteriën aantasten; **maagzuur** doodt de meeste ziekteverwekkers in voedsel door de lage pH.",
          "**Neushaar** filtert de lucht; **trilharen** in de luchtwegen voeren slijm met ziekteverwekkers af naar de keel.",
        ] },
        { kop: "2e linie: aangeboren afweersysteem (inwendig)", anker: "aangeboren", lijst: [
          "**Fagocytose**: macrofagen, granulocyten en dendritische cellen herkennen lichaamsvreemde cellen, schimmels, bacteriën en virussen, nemen ze op en breken ze af met enzymen uit lysosomen.",
          "Macrofagen (en dendritische cellen) **presenteren** daarna stukjes van de ziekteverwekker, de **antigenen**, aan T-helpercellen. Zo start de 3e linie.",
          "**Natural killer-cellen (NK-cellen)** doden geïnfecteerde lichaamscellen en kankercellen. **Mestcellen** geven bij een ontsteking stoffen zoals histamine af.",
          "**Antimicrobiële eiwitten**: **complementeiwitten** in het bloed markeren ziekteverwekkers, trekken fagocyten aan en maken gaten in het membraan van bacteriën. **Interferonen** worden afgegeven door met een virus geïnfecteerde cellen en maken buurcellen beter bestand tegen het virus.",
          "**Ontstekingsreactie**: bloedvaten op de plek verwijden en worden doorlaatbaarder. Gevolg: rood, warm, zwelling en pijn, en er komen meer afweercellen naar de plek.",
          "**Koorts**: stoffen van afweercellen zetten de normwaarde in de hypothalamus hoger. Het lichaam warmt op tot die nieuwe normwaarde (zie thermoregulatie).",
        ] },
        { kop: "Extra voor vwo: van de 2e naar de 3e linie", niveaus: ["vwo"], lijst: [
          "**Macrofagen en dendritische cellen** breken de ziekteverwekker af in lysosomen en presenteren de peptide-antigenen op **MHC-II**.",
          "De **lymfe** vervoert deze antigeen-presenterende cellen en ziekteverwekkers naar de **lymfeknopen**. Daar worden passende T-helpercellen geactiveerd.",
        ] },
        { kop: "3e linie: verworven afweer stap voor stap", anker: "verworven", tekst: ["De 3e linie bestaat uit de **cellulaire afweer** (T-cellen die zelf aanvallen) en de **humorale afweer** (B-cellen en de antistoffen in het bloed)."], stappen: [
          "Een macrofaag presenteert een antigeen. Alleen de **T-helpercel met een passende receptor** wordt geactiveerd en gaat delen.",
          "T-helpercellen activeren **B-cellen** die hetzelfde antigeen herkennen. Die delen en worden deels **plasmacellen** (maken antistoffen) en deels **B-geheugencellen**.",
          "T-helpercellen activeren ook **cytotoxische T-cellen** (Tc-cellen). Die doden geïnfecteerde of afwijkende lichaamscellen.",
          "**Antistoffen** binden aan de antigenen. Ziekteverwekkers klonteren samen of worden onschadelijk, en macrofagen ruimen ze op.",
          "Ook T-helpercellen en Tc-cellen vormen **geheugencellen**. Die blijven jarenlang in het lichaam.",
        ] },
        { kop: "Extra voor vwo: hoe de cellen elkaar herkennen", niveaus: ["vwo"], lijst: [
          "Een T-helpercel herkent het antigeen alleen als het op **MHC-II** wordt gepresenteerd (door macrofagen, dendritische cellen en B-cellen).",
          "Een B-cel bindt het antigeen met haar receptor, neemt het op en presenteert het op MHC-II. Een passende, geactiveerde T-helpercel zet de B-cel met **cytokinen** aan tot delen en differentiëren.",
          "Een cytotoxische T-cel herkent een geïnfecteerde cel aan het antigeen op **MHC-I** en laat die cel kapotgaan (lyseren). Elke lichaamscel met een kern heeft MHC-I.",
          "Antistoffen (immunoglobulinen) markeren antigenen, zodat macrofagen ze beter herkennen en opruimen.",
        ] },
        { kop: "Tweede keer: sneller en sterker", anker: "tweede", tekst: [
          "Bij de **primaire reactie** (eerste contact) duurt het enkele dagen tot een week voordat de 3e linie goed op gang is. In die tijd word je vaak ziek.",
          "Bij de **secundaire reactie** (tweede contact) zijn er al geheugencellen. Die reageren **sneller en sterker**: er komen binnen enkele dagen veel meer antistoffen. Vaak merk je niets van de infectie. Je bent **immuun**.",
        ] },
        { kop: "Immunisatie", tabel: { kolommen: ["", "Actieve immunisatie", "Passieve immunisatie"], rijen: [
          ["Wat krijg je?", "antigenen (vaccin: verzwakte of dode ziekteverwekker, of een deel ervan)", "kant-en-klare antistoffen"],
          ["Wat doet je lichaam?", "zelf een afweerreactie, met plasmacellen en geheugencellen", "niets: de antistoffen komen van buiten"],
          ["Beschermd vanaf", "na enkele weken", "meteen"],
          ["Hoe lang?", "lang (geheugencellen)", "kort: de antistoffen worden afgebroken, geen geheugen"],
        ] } },
        { kop: "Als de afweer een probleem wordt", lijst: [
          "**Allergie**: de afweer reageert op een onschuldige stof (allergeen), zoals pollen of pinda.",
          "**Auto-immuunziekte**: de afweer reageert op eigen lichaamscellen.",
          "**Orgaantransplantatie**: de cellen van de donor hebben lichaamsvreemde eiwitten op hun membraan. De afweer van de ontvanger valt het orgaan aan (afstoting). Daarom zoekt men een donor die zoveel mogelijk lijkt en krijgt de ontvanger medicijnen die de afweer onderdrukken.",
          "**Bloedtransfusie**: in je bloedplasma zitten antistoffen tegen de AB0-antigenen die je zelf niet hebt (bloedgroep A heeft anti-B). Krijg je bloed met het verkeerde antigeen, dan klonteren de rode bloedcellen samen. Antistoffen tegen de resusfactor (anti-D) ontstaan pas na contact met resus-positief bloed.",
        ] },
      ],
      check: [
        { vraag: "Welke afweer werkt meteen bij de eerste besmetting, binnen 0 tot 12 uur?", opties: ["De 1e en 2e linie: barrières en aangeboren afweersysteem", "De 3e linie: het verworven afweersysteem", "De geheugencellen", "De plasmacellen"], goed: 0,
          waarom: [null, "De 3e linie heeft de eerste keer 1 tot 7 dagen nodig.", "Geheugencellen zijn er pas na een eerste besmetting.", "Plasmacellen ontstaan pas na activatie van B-cellen."] },
        { vraag: "Tot welke afweerlinie hoort maagzuur?", opties: ["1e linie", "2e linie", "3e linie", "Geen: maagzuur is alleen voor de vertering"], goed: 0,
          waarom: [null, "De 2e linie is inwendig: cellen en stoffen in het lichaam. Maagzuur is een uitscheidingsproduct, een barrière.", "De 3e linie is gericht tegen één antigeen. Maagzuur werkt tegen alles.", "Maagzuur helpt bij de vertering, maar doodt ook ziekteverwekkers: een barrière."] },
        { vraag: "Wat is het verschil tussen de 2e en de 3e linie bij een tweede infectie met dezelfde bacterie?", opties: ["De 2e linie reageert even sterk als de eerste keer, de 3e linie sneller en sterker.", "Beide linies reageren sneller en sterker.", "De 2e linie reageert sterker, de 3e linie even sterk.", "Beide linies reageren even sterk als de eerste keer."], goed: 0,
          waarom: [null, "De 2e linie heeft geen geheugen: die blijft gelijk.", "Het is andersom: alleen de 3e linie heeft geheugencellen.", "De 3e linie heeft geheugencellen en reageert dus wel sterker."] },
        { vraag: "Welke cel maakt antistoffen?", opties: ["Plasmacel", "T-helpercel", "Macrofaag", "Cytotoxische T-cel"], goed: 0,
          waarom: [null, "T-helpercellen activeren andere cellen, ze maken geen antistoffen.", "Een macrofaag neemt ziekteverwekkers op en presenteert antigenen.", "Een Tc-cel doodt geïnfecteerde cellen."] },
        { vraag: "Waarom word je bij een tweede besmetting met hetzelfde virus meestal niet ziek?", opties: ["Geheugencellen zorgen voor een snellere en sterkere afweerreactie.", "De antistoffen van de eerste keer zitten nog in grote hoeveelheden in je bloed.", "Het virus is na de eerste keer verzwakt.", "Macrofagen hebben het virus onthouden."], goed: 0,
          waarom: [null, "Antistoffen worden na een tijd afgebroken. Het geheugen zit in geheugencellen.", "Het virus zelf is niet veranderd.", "Macrofagen zijn aangeboren afweer en hebben geen geheugen."] },
        { vraag: "Een patiënt met een slangenbeet krijgt antistoffen tegen het gif. Wat klopt?", opties: ["Passieve immunisatie: meteen beschermd, maar niet langdurig.", "Actieve immunisatie: meteen beschermd en langdurig.", "Passieve immunisatie: na enkele weken beschermd, en langdurig.", "Actieve immunisatie: het lichaam maakt zelf geheugencellen."], goed: 0,
          waarom: [null, "Er worden antistoffen gegeven, geen antigenen: dat is passief.", "Bij passief ontstaan geen geheugencellen, dus de bescherming is kort.", "Bij toedienen van antistoffen maakt het lichaam geen eigen afweerreactie en geen geheugencellen."] },
        { vraag: "Wat doen cytotoxische T-cellen?", opties: ["Ze doden geïnfecteerde lichaamscellen.", "Ze maken antistoffen.", "Ze nemen bacteriën op en verteren ze.", "Ze presenteren antigenen aan B-cellen."], goed: 0,
          waarom: [null, "Dat doen plasmacellen.", "Dat doen fagocyten zoals macrofagen.", "Antigeenpresentatie aan T-helpercellen doen macrofagen."] },
        { niveaus: ["vwo"], vraag: "Waarop herkent een cytotoxische T-cel een met een virus geïnfecteerde cel?", opties: ["Op een virusantigeen dat op MHC-I wordt gepresenteerd", "Op een virusantigeen dat op MHC-II wordt gepresenteerd", "Op antistoffen die aan de cel gebonden zijn", "Op het ontbreken van een celkern"], goed: 0,
          waarom: [null, "MHC-II zit op antigeen-presenterende cellen en wordt herkend door T-helpercellen.", "Antistoffen markeren vooral voor fagocyten en het complementsysteem.", "Geïnfecteerde cellen hebben gewoon een kern."] },
      ],
    },
    // =====================================================================
    {
      id: "virus", titel: "Virussen", icoon: "🦠", binas: "Binas 77", eindterm: "ET12",
      intro: "Een virus is geen cel. Het kan zich alleen vermenigvuldigen met de onderdelen van een gastheercel.",
      blokken: [
        { kop: "Bouw", lijst: [
          "**Erfelijk materiaal**: DNA of RNA.",
          "**Eiwitmantel** (capside) eromheen.",
          "Sommige virussen hebben een **envelop**: een stukje membraan van de vorige gastheercel, met eiwitten van het virus.",
          "**Geen** cytoplasma, ribosomen, mitochondriën of eigen stofwisseling.",
          "Veel kleiner dan een bacterie: ongeveer 20 tot 300 nm, een bacterie is ongeveer 1 tot 5 µm.",
        ] },
        { kop: "Vermenigvuldiging in zes stappen", stappen: [
          "**Hechten**: eiwitten van het virus passen op receptoren van de gastheercel. Daardoor infecteert een virus alleen bepaalde celtypen.",
          "**Binnendringen**: het erfelijk materiaal (of het hele virus) komt de cel in.",
          "**Kopiëren**: het erfelijk materiaal van het virus wordt vermeerderd met bouwstenen en enzymen van de gastheer.",
          "**Eiwitten maken**: de ribosomen van de gastheer maken viruseiwitten.",
          "**Samenstellen**: nieuwe virusdeeltjes worden in elkaar gezet.",
          "**Vrijkomen**: de cel barst open, of de virussen snoeren af met een stukje celmembraan. Nieuwe cellen worden geïnfecteerd.",
        ] },
        { kop: "Extra voor vwo: retrovirussen en bacteriofagen", niveaus: ["vwo"], lijst: [
          "Een **retrovirus** (zoals hiv) heeft RNA. Het enzym **reverse transcriptase** maakt daar DNA van, dat in het DNA van de gastheercel wordt ingebouwd. Zo kan het virus lang onopgemerkt in de cel blijven.",
          "Een **bacteriofaag** is een virus dat bacteriën infecteert. Bij de **lytische cyclus** worden meteen nieuwe virussen gemaakt en barst de bacterie open. Bij de **lysogene cyclus** wordt het virus-DNA eerst ingebouwd en bij elke deling doorgegeven.",
          "Bij het kopiëren ontstaan fouten (**mutaties**). Vooral RNA-virussen veranderen daardoor snel: een nieuwe variant wordt soms niet meer herkend door geheugencellen.",
        ] },
        { kop: "Leeft een virus?", tekst: [
          "Een virus heeft erfelijk materiaal, kan zich vermenigvuldigen en evolueert. Maar het heeft geen eigen stofwisseling en kan zich buiten een cel niet vermenigvuldigen. Daarom is het een discussiepunt of een virus leeft.",
        ] },
        { kop: "Virus en afweer", lijst: [
          "**Antistoffen** binden aan virusdeeltjes buiten de cel, zodat die geen nieuwe cellen kunnen binnendringen.",
          "Virussen **in** een cel zijn onbereikbaar voor antistoffen. Daar zijn **cytotoxische T-cellen** nodig, die de geïnfecteerde cel doden.",
          "**Antibiotica werken niet tegen virussen**: een virus heeft geen celwand en geen eigen ribosomen. Er bestaan wel antivirale middelen, die bijvoorbeeld het kopiëren remmen.",
        ] },
      ],
      check: [
        { vraag: "Waarom kan een virus zich niet buiten een cel vermenigvuldigen?", opties: ["Het heeft geen eigen ribosomen en geen eigen stofwisseling.", "Het heeft geen erfelijk materiaal.", "Het is te klein om te delen.", "Het wordt buiten de cel meteen door antistoffen gedood."], goed: 0,
          waarom: [null, "Een virus heeft wel erfelijk materiaal: DNA of RNA.", "Virussen delen niet, ook niet in een cel. Ze worden door de gastheercel gemaakt.", "Ook zonder antistoffen vermenigvuldigt een virus zich niet buiten een cel."] },
        { vraag: "Waarom infecteert een griepvirus wel cellen van je luchtwegen, maar niet je huidcellen?", opties: ["De eiwitten van het virus passen alleen op receptoren van luchtwegcellen.", "Huidcellen hebben geen ribosomen.", "In de huid zitten meer antistoffen.", "Luchtwegcellen hebben geen celmembraan."], goed: 0,
          waarom: [null, "Huidcellen hebben gewoon ribosomen.", "Het verschil zit in het hechten aan de cel, niet in antistoffen.", "Alle cellen hebben een celmembraan."] },
        { vraag: "Welke stap komt direct na het binnendringen van het virus-DNA?", opties: ["Het virus-DNA wordt gekopieerd met bouwstenen en enzymen van de gastheer.", "De nieuwe virussen komen vrij.", "Het virus hecht aan een receptor.", "Nieuwe virusdeeltjes worden samengesteld."], goed: 0,
          waarom: [null, "Vrijkomen is de laatste stap.", "Hechten gebeurt vóór binnendringen.", "Samenstellen kan pas als er kopieën en eiwitten zijn."] },
        { vraag: "Iemand met griep vraagt de huisarts om antibiotica. Waarom krijgt hij die niet?", opties: ["Antibiotica werken op onderdelen die bacteriën wel hebben en virussen niet.", "Antibiotica werken pas na een week.", "Griep is een bacteriële infectie.", "Antibiotica maken het virus juist sterker."], goed: 0,
          waarom: [null, "Het probleem is niet de snelheid: ze werken helemaal niet tegen virussen.", "Griep wordt door een virus veroorzaakt.", "Antibiotica hebben geen effect op virussen; wel kunnen bacteriën resistent worden."] },
        { niveaus: ["vwo"], vraag: "Wat doet reverse transcriptase bij hiv?", opties: ["Het maakt DNA op basis van het RNA van het virus.", "Het maakt RNA op basis van het DNA van de gastheer.", "Het knipt het virus-DNA uit het DNA van de gastheer.", "Het maakt de eiwitmantel van het virus."], goed: 0,
          waarom: [null, "Dat is gewone transcriptie in de gastheercel.", "Het virus-DNA wordt juist ingebouwd.", "Eiwitten worden door ribosomen van de gastheer gemaakt."] },
      ],
    },
    // =====================================================================
    {
      id: "bacterie", titel: "Bacteriën en antibiotica", icoon: "🧫", binas: "Binas 79", eindterm: "ET12",
      intro: "Een bacterie is een complete cel zonder kern. Onder gunstige omstandigheden deelt ze heel snel. Antibiotica grijpen aan op wat bacteriën anders hebben dan onze cellen.",
      blokken: [
        { kop: "Bouw van een bacterie (prokaryoot)", lijst: [
          "**Geen kern**: één rond (circulair) DNA-molecuul ligt los in het cytoplasma.",
          "Vaak ook kleine ringvormige stukjes DNA: **plasmiden**. Daarop liggen vaak genen voor resistentie.",
          "**Ribosomen**, kleiner en anders gebouwd dan die van menselijke cellen.",
          "**Celmembraan** met daaromheen een **celwand**; soms een slijmkapsel en een of meer zweepharen.",
          "**Geen** mitochondriën, ER of Golgi-systeem.",
        ] },
        { kop: "Vermenigvuldiging: deling", stappen: [
          "Het DNA wordt verdubbeld.",
          "De cel groeit en de twee DNA-moleculen gaan elk naar een kant.",
          "De cel snoert in het midden in en deelt in twee **genetisch identieke** cellen: **klonen**. Dit is ongeslachtelijke voortplanting.",
        ] },
        { kop: "Snelle groei", tekst: [
          "Onder gunstige omstandigheden (voedsel, temperatuur, vocht) delen sommige bacteriën elke 20 à 30 minuten. Het aantal **verdubbelt** dan steeds: 1 → 2 → 4 → 8 … Na 10 verdubbelingen zijn het er al 2¹⁰ = 1024.",
          "In een afgesloten ruimte stopt de groei als voedsel opraakt of afvalstoffen zich ophopen. De groeicurve wordt dan **S-vormig**.",
        ] },
        { kop: "Extra voor vwo: variatie zonder seks", niveaus: ["vwo"], lijst: [
          "Bij deling ontstaan klonen, maar door **mutaties** bij het kopiëren van het DNA ontstaat toch variatie. Door de enorme aantallen gebeurt dat vaak.",
          "Bacteriën kunnen **plasmiden** aan elkaar doorgeven (conjugatie), ook aan andere soorten. Zo verspreidt een resistentiegen zich snel.",
        ] },
        { kop: "Antibiotica", lijst: [
          "Antibiotica zijn stoffen die bacteriën **doden of hun groei remmen**.",
          "Ze werken **selectief**: ze grijpen aan op onderdelen die bacteriën wel hebben en menselijke cellen niet, of anders gebouwd. Bijvoorbeeld de opbouw van de **celwand** (penicilline) of de **bacteriële ribosomen** (bijvoorbeeld tetracycline).",
          "Antibiotica werken **niet tegen virussen**.",
        ] },
        { kop: "Resistentie: natuurlijke selectie in actie", stappen: [
          "In een grote populatie bacteriën is door **mutatie** (of een plasmide) een enkele bacterie ongevoelig voor het antibioticum.",
          "Het antibioticum doodt de **gevoelige** bacteriën.",
          "De **resistente** bacterie overleeft, deelt en geeft het resistentiegen door. Na een tijd is de hele populatie resistent.",
        ] },
        { kop: "Let op de redenering", tekst: [
          "Een bacterie **wordt niet** resistent doordat ze aan het antibioticum went. De resistentie was er al (door toeval) en wordt **geselecteerd**. Hoe vaker antibiotica worden gebruikt, ook onnodig of in de veehouderij, hoe sterker die selectie.",
        ] },
      ],
      check: [
        { vraag: "Welk onderdeel heeft een bacterie niet?", opties: ["Kern", "Ribosomen", "Celwand", "Celmembraan"], goed: 0,
          waarom: [null, "Bacteriën hebben ribosomen, wel kleiner dan de onze.", "Bacteriën hebben een celwand; daar werkt penicilline op.", "Elke cel heeft een celmembraan."] },
        { vraag: "Een bacterie deelt elke 20 minuten. Hoeveel bacteriën zijn er na 1 uur uit één bacterie ontstaan?", opties: ["8", "3", "6", "60"], goed: 0,
          waarom: [null, "In 1 uur zijn er 3 delingen, maar elke deling verdubbelt het aantal: 2 × 2 × 2 = 8.", "6 = 3 × 2. Maar het aantal wordt bij elke deling verdubbeld: 1 → 2 → 4 → 8.", "60 is het aantal minuten, niet het aantal bacteriën."] },
        { vraag: "Waarom schaadt een antibioticum dat op bacteriële ribosomen werkt de cellen van de patiënt niet?", opties: ["De ribosomen van bacteriën zijn anders gebouwd dan die van menselijke cellen.", "Menselijke cellen hebben geen ribosomen.", "Het antibioticum komt niet in het bloed.", "Menselijke cellen maken geen eiwitten."], goed: 0,
          waarom: [null, "Menselijke cellen hebben wel ribosomen.", "Antibiotica worden juist via het bloed verspreid.", "Menselijke cellen maken wel eiwitten, met hun eigen ribosomen."] },
        { vraag: "Welke uitspraak over antibioticaresistentie is juist?", opties: ["Resistente bacteriën waren al aanwezig en blijven over na gebruik van het antibioticum.", "Bacteriën worden resistent doordat ze aan het antibioticum wennen.", "Het antibioticum veroorzaakt de mutatie die resistentie geeft.", "De patiënt wordt resistent tegen het antibioticum."], goed: 0,
          waarom: [null, "Bacteriën wennen niet: het is selectie van bacteriën die al resistent waren.", "Mutaties ontstaan door toeval; het antibioticum selecteert alleen.", "Niet de patiënt, maar de bacteriepopulatie wordt resistent."] },
        { niveaus: ["vwo"], vraag: "Hoe kan een resistentiegen in korte tijd in een andere bacteriesoort terechtkomen?", opties: ["Door overdracht van een plasmide tussen bacteriën", "Door deling", "Doordat de andere soort het antibioticum afbreekt", "Doordat antistoffen het gen overbrengen"], goed: 0,
          waarom: [null, "Bij deling gaat het gen alleen naar de nakomelingen van dezelfde bacterie.", "Afbreken van het antibioticum verklaart niet hoe het gen in de andere soort komt.", "Antistoffen dragen geen genen over."] },
      ],
    },
    // =====================================================================
    {
      id: "thermo", titel: "Thermoregulatie", icoon: "🌡️", binas: "", eindterm: "ET18.3",
      intro: "Je lichaamstemperatuur blijft rond 37 °C. Dat lukt met een regelkring met negatieve terugkoppeling.",
      blokken: [
        { kop: "De regelkring", stappen: [
          "**Sensoren**: warmte- en koudezintuigen in de huid, en temperatuurgevoelige zenuwcellen in de hypothalamus die de bloedtemperatuur meten.",
          "**Regelcentrum**: de **hypothalamus** vergelijkt de gemeten temperatuur met de **normwaarde** (ongeveer 37 °C).",
          "**Effectoren**: bloedvaten in de huid, zweetklieren en skeletspieren. Ze krijgen impulsen via het (autonome) zenuwstelsel. Ook je gedrag past zich aan.",
          "**Negatieve terugkoppeling**: komt de temperatuur weer bij de normwaarde, dan nemen de correcties af.",
        ] },
        { kop: "Te koud of te warm?", tabel: { kolommen: ["", "Te koud", "Te warm"], rijen: [
          ["Bloedvaten in de huid", "vernauwen: minder warm bloed naar de huid, minder warmteafgifte", "verwijden: meer warm bloed naar de huid, meer warmteafgifte"],
          ["Zweetklieren", "geen zweet", "zweten: bij verdampen onttrekt zweet warmte aan de huid"],
          ["Skeletspieren", "rillen: spieren trekken kort samen en produceren warmte", "geen rillen"],
          ["Gedrag", "warme kleren, bewegen, opzoeken van warmte", "dunne kleren, schaduw, minder bewegen"],
        ] } },
        { kop: "Hoe raak je warmte kwijt?", lijst: [
          "**Straling**: warmte gaat van je huid naar een koudere omgeving.",
          "**Geleiding**: bij direct contact, bijvoorbeeld met koud water of een koude grond.",
          "**Stroming**: langsstromende lucht of water voert warmte af (wind!).",
          "**Verdamping**: van zweet en via je adem. Bij hoge luchtvochtigheid verdampt zweet slecht.",
        ] },
        { kop: "Zenuwstelsel", lijst: [
          "Het **orthosympathisch zenuwstelsel** (autonoom) stuurt het vernauwen van de huidvaten en de zweetklieren aan. Zweetklieren zijn **exocriene klieren**: ze geven hun product af via een afvoerbuis.",
          "Rillen gebeurt in **skeletspieren**, die via motorische zenuwen worden aangestuurd, maar zonder dat je er bewust voor kiest.",
        ] },
        { kop: "Koorts", stappen: [
          "Bij een infectie geven afweercellen stoffen af die de **normwaarde** in de hypothalamus hoger zetten, bijvoorbeeld op 39 °C.",
          "Je lichaam is nu 'te koud' ten opzichte van de nieuwe normwaarde: je voelt je koud, je huidvaten vernauwen en je rilt (koude rillingen).",
          "De temperatuur stijgt tot de nieuwe normwaarde.",
          "Is de infectie voorbij, dan zakt de normwaarde weer naar 37 °C. Nu ben je 'te warm': je huidvaten verwijden en je zweet.",
        ] },
        { kop: "Extra voor vwo: denken in organisatieniveaus", niveaus: ["vwo"], lijst: [
          "**Organisme**: de lichaamstemperatuur blijft rond 37 °C.",
          "**Orgaan**: hypothalamus, huid en skeletspieren werken samen in de regelkring.",
          "**Weefsel en cel**: spierweefsel produceert warmte; gladde spiercellen in de wand van de huidvaten trekken samen of ontspannen.",
          "**Molecuul**: neurotransmitters brengen de impuls over naar de effectoren; enzymen werken het best rond 37 °C.",
        ] },
      ],
      check: [
        { vraag: "Wat is het regelcentrum van de temperatuurregeling?", opties: ["De hypothalamus", "De huid", "De kleine hersenen", "De zweetklieren"], goed: 0,
          waarom: [null, "In de huid zitten sensoren en effectoren, niet het regelcentrum.", "De kleine hersenen coördineren bewegingen.", "Zweetklieren zijn effectoren."] },
        { vraag: "Wat gebeurt er met de bloedvaten in de huid als je het koud hebt?", opties: ["Ze vernauwen, zodat je minder warmte verliest.", "Ze verwijden, zodat je huid warmer wordt.", "Ze vernauwen, zodat je meer warmte produceert.", "Er verandert niets; alleen rillen helpt."], goed: 0,
          waarom: [null, "Verwijden geeft juist meer warmteafgifte.", "Vernauwen beperkt warmteverlies; het produceert geen warmte.", "Vaatvernauwing is een belangrijke reactie op kou."] },
        { vraag: "Waarom koelt zweten minder goed af in een vochtige, tropische omgeving?", opties: ["Het zweet verdampt slecht, en juist verdamping onttrekt warmte.", "In vochtige lucht maak je geen zweet.", "Vochtige lucht is altijd warmer.", "Zweet isoleert de huid."], goed: 0,
          waarom: [null, "Je maakt wel zweet, maar het verdampt slecht.", "Het gaat om de verdamping, niet om de temperatuur van de lucht.", "Zweet isoleert niet; het koelt door te verdampen."] },
        { vraag: "Iemand krijgt koorts. Waarom krijgt hij eerst koude rillingen?", opties: ["De normwaarde is verhoogd; zijn temperatuur ligt daar nog onder.", "Zijn temperatuur is gedaald door de infectie.", "De ziekteverwekker produceert kou.", "De zweetklieren werken niet meer."], goed: 0,
          waarom: [null, "De temperatuur daalt niet; de normwaarde gaat omhoog.", "Ziekteverwekkers produceren geen kou.", "De zweetklieren werken wel; ze worden alleen niet aangezet."] },
        { vraag: "Waarom is dit een regelkring met negatieve terugkoppeling?", opties: ["Het effect (temperatuur terug naar 37 °C) remt de correctie.", "De temperatuur blijft steeds verder stijgen.", "De sensoren werken alleen als het koud is.", "De normwaarde verandert steeds."], goed: 0,
          waarom: [null, "Steeds verder stijgen is positieve terugkoppeling.", "Er zijn sensoren voor warmte én kou.", "De normwaarde blijft normaal gelijk; alleen bij koorts verandert hij."] },
      ],
    },
  ];
})();
