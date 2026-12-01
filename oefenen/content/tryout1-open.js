// Open oefeningen voor try-out 1: invullen (gatentekst) en uitleggen (rubriek).
// Invullen: [[antwoord|variant|variant]] in de tekst. Kleine typfouten worden goed gerekend.
// Uitleggen: elk punt heeft 'zoek': een lijst groepen; in het antwoord moet uit elke groep
// minstens één woord(deel) staan. 'hint' ziet de leerling als iets ontbreekt; 't' en 'model' pas daarna.
(function () {
  const set = window.OEFENSETS.find((s) => s.id === "tryout1");
  const B = (n) => ["havo", "vwo"]; // beide niveaus
  const bank = (lijst) => { const f = (r) => r.kies(lijst); f.bank = lijst; return f; };

  // ===================================================================
  // 1. Checkvragen bij de uitleg (Uitleg: de basis)
  // ===================================================================
  const extra = {
    afweer: [
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "De huid en het maagzuur horen bij de [[1e|eerste]] afweerlinie. Bij fagocytose nemen [[macrofagen|macrofaag|fagocyten|granulocyten|witte bloedcellen]] ziekteverwekkers op. Antistoffen worden gemaakt door [[plasmacellen|plasmacel]]. Bij een tweede infectie zorgen [[geheugencellen|geheugencel|b-geheugencellen|t-geheugencellen]] voor een snelle reactie.",
        uitleg: "1e linie: barrières. Fagocytose: macrofagen, granulocyten en dendritische cellen. Antistoffen: plasmacellen. Snelle tweede reactie: geheugencellen." },
      { soort: "invul", vraag: "Vul in: actief of passief?",
        tekst: "Bij een vaccinatie krijg je antigenen ingespoten: dat is [[actieve|actief]] immunisatie. Krijg je kant-en-klare antistoffen, dan is het [[passieve|passief]] immunisatie. Alleen bij de eerste ontstaan [[geheugencellen|geheugencel]].",
        uitleg: "Actief: je lichaam maakt zelf de afweerreactie en dus geheugencellen. Passief: de antistoffen komen van buiten." },
      { soort: "open", vraag: "Na een vaccinatie tegen mazelen ben je jarenlang beschermd. Na een injectie met antistoffen maar een paar weken. Leg dit verschil uit.",
        punten: [
          { hint: "wat het vaccin bevat en wat je lichaam daarmee doet", t: "Een vaccin bevat antigenen; je lichaam maakt zelf een afweerreactie.", zoek: [["antigeen", "antigenen", "verzwakt", "dode ziekteverwekker", "gedood", "onschadelijk gemaakt"]] },
          { hint: "welke cellen voor de lange bescherming zorgen", t: "Daarbij ontstaan geheugencellen, die jarenlang blijven.", zoek: [["geheugencel", "geheugen cel", "geheugen b", "geheugen t"]] },
          { hint: "wat er met ingespoten antistoffen gebeurt", t: "Ingespoten antistoffen worden na een tijd afgebroken en er ontstaan geen geheugencellen.", zoek: [["afgebroken", "afbreken", "breken af", "verdwijnen", "verdwenen", "opgeruimd", "geen geheugen", "niet zelf", "niet blijven", "blijven niet", "tijdelijk"]] },
        ],
        model: "Een vaccin bevat antigenen (een verzwakte of dode ziekteverwekker). Je lichaam maakt zelf een afweerreactie, waarbij geheugencellen ontstaan die jarenlang blijven. Bij een injectie met antistoffen maakt je lichaam zelf niets: de antistoffen worden na een paar weken afgebroken en er zijn geen geheugencellen." },
      { soort: "open", vraag: "Leg uit waarom de 3e afweerlinie bij een tweede infectie met dezelfde ziekteverwekker sneller werkt, en de 2e linie niet.",
        punten: [
          { hint: "wat de 2e linie mist", t: "De 2e linie (aangeboren afweer) heeft geen geheugen: ze reageert elke keer even sterk.", zoek: [["geen geheugen", "niet specifiek", "niet-specifiek", "aspecifiek", "onthoudt niet", "onthouden niet", "blijft gelijk", "even snel", "even sterk", "elke keer hetzelfde", "algemeen"]] },
          { hint: "welke cellen de 3e linie sneller maken", t: "De 3e linie heeft na de eerste infectie geheugencellen.", zoek: [["geheugencel", "geheugen cel"]] },
        ],
        model: "De 2e linie is aangeboren en niet specifiek: ze heeft geen geheugen en reageert elke keer even snel en sterk. Bij de eerste infectie zijn in de 3e linie geheugencellen ontstaan. Die herkennen dezelfde ziekteverwekker meteen, waardoor de reactie sneller en sterker is." },
      { soort: "open", niveaus: ["vwo"], vraag: "Leg uit waarom een cytotoxische T-cel een virus dat in een lichaamscel zit wel kan uitschakelen, en een antistof niet.",
        punten: [
          { hint: "waar antistoffen wel en niet bij kunnen", t: "Antistoffen werken buiten cellen en kunnen het virus in de cel niet bereiken.", zoek: [["antistof"], ["in de cel", "in een cel", "binnen", "intracellulair", "bereik", "niet bij", "buiten de cel", "buiten cellen", "niet in"]] },
          { hint: "hoe de T-cel de geïnfecteerde cel herkent", t: "De geïnfecteerde cel presenteert virusantigenen op MHC-I; de Tc-cel herkent die.", zoek: [["mhc"]] },
          { hint: "wat de T-cel met de cel doet", t: "De Tc-cel doodt de geïnfecteerde cel, en daarmee de virussen erin.", zoek: [["dood", "gedood", "kapot", "lyse", "lyseer", "vernietig", "opgeruimd", "breekt"]] },
        ],
        model: "Antistoffen werken in het bloed en weefselvocht, buiten de cellen; een virus in een cel kunnen ze niet bereiken. Een geïnfecteerde cel presenteert stukjes viruseiwit op MHC-I. Een cytotoxische T-cel herkent dat antigeen en doodt de cel, waardoor ook de virussen erin worden opgeruimd." },
    ],
    virus: [
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Een virus bestaat uit DNA of [[RNA]] met een [[eiwitmantel|eiwit mantel|capside|mantel van eiwit|eiwitlaag]] eromheen. De viruseiwitten worden gemaakt door de [[ribosomen|ribosoom]] van de gastheercel. Een virus kan alleen cellen infecteren die een passende [[receptor|receptoren]] hebben.",
        uitleg: "Een virus heeft geen eigen ribosomen: de gastheercel maakt de viruseiwitten." },
      { soort: "invul", vraag: "Vul de stappen van de vermenigvuldiging aan.",
        tekst: "Hechten → [[binnendringen|indringen|naar binnen gaan]] → erfelijk materiaal kopiëren → viruseiwitten maken → [[samenstellen|assembleren|in elkaar zetten|samenvoegen]] → [[vrijkomen|vrijlaten|naar buiten gaan|uittreden|afsnoeren]].",
        uitleg: "Hechten, binnendringen, kopiëren, eiwitten maken, samenstellen, vrijkomen." },
      { soort: "open", vraag: "Een leerling met griep vraagt om antibiotica. Leg uit waarom die niet helpen.",
        punten: [
          { hint: "waarop antibiotica aangrijpen", t: "Antibiotica grijpen aan op onderdelen van bacteriën, zoals de celwand of bacteriële ribosomen.", zoek: [["celwand", "ribosom", "bacterie"]] },
          { hint: "wat een virus anders heeft", t: "Een virus heeft geen celwand en geen eigen ribosomen: het gebruikt de gastheercel.", zoek: [["geen celwand", "geen eigen ribosom", "geen ribosom", "geen cel", "geen eigen", "gastheer", "geen stofwisseling", "niet levend", "geen bacterie", "is geen", "heeft geen"]] },
        ],
        model: "Griep wordt veroorzaakt door een virus. Antibiotica grijpen aan op onderdelen die bacteriën hebben, zoals de celwand of de bacteriële ribosomen. Een virus heeft geen celwand en geen eigen ribosomen; het laat zich maken door de gastheercel. Antibiotica hebben daarom geen effect op het virus." },
      { soort: "open", vraag: "Leg uit waarom een griepvirus wel cellen in je luchtwegen infecteert, maar niet je spiercellen.",
        punten: [
          { hint: "hoe een virus aan een cel vastzit", t: "Een virus hecht met zijn eiwitten aan receptoren op het celmembraan.", zoek: [["receptor"]] },
          { hint: "het verschil tussen de celtypen", t: "Alleen luchtwegcellen hebben een receptor waar het griepvirus op past.", zoek: [["past", "passen", "passend", "alleen", "specifiek", "juiste", "niet op spier", "spiercellen hebben", "geen passende"]] },
        ],
        model: "Een virus kan een cel alleen binnendringen als het eerst hecht: eiwitten van het virus moeten passen op receptoren op het celmembraan. Cellen in de luchtwegen hebben een receptor waar het griepvirus op past; spiercellen hebben die niet." },
      { soort: "open", niveaus: ["vwo"], vraag: "Leg uit hoe hiv jarenlang in het lichaam aanwezig kan zijn zonder dat er nieuwe virussen worden gemaakt.",
        punten: [
          { hint: "wat er met het RNA van hiv gebeurt", t: "Reverse transcriptase maakt DNA van het RNA van het virus.", zoek: [["reverse transcriptase", "omgekeerde transcript", "rna naar dna", "rna in dna", "rna omgezet", "dna gemaakt", "dna maken", "maakt dna", "dna van het rna"]] },
          { hint: "waar dat DNA terechtkomt", t: "Dat DNA wordt ingebouwd in het DNA van de gastheercel.", zoek: [["ingebouwd", "inbouw", "integr", "in het dna van", "in het dna gezet", "opgenomen in"]] },
          { hint: "waarom er geen nieuwe virussen ontstaan", t: "Het ingebouwde DNA kan lang niet worden afgelezen (inactief).", zoek: [["inactief", "niet actief", "slapend", "niet afgelezen", "rust", "latent", "uitgeschakeld", "niet gebruikt", "niets doen", "doet niets"]] },
        ],
        model: "Hiv is een retrovirus. Het enzym reverse transcriptase maakt DNA van het virus-RNA. Dat DNA wordt ingebouwd in het DNA van de gastheercel en kan daar jarenlang inactief blijven: het wordt niet afgelezen, dus er worden geen nieuwe virussen gemaakt. Bij elke celdeling gaat het mee." },
    ],
    bacterie: [
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Een bacterie heeft geen [[kern|celkern]]. Het DNA is [[circulair|rond|ringvormig|cirkelvormig]]. Kleine extra ringen DNA heten [[plasmiden|plasmide]]. Bacteriën vermenigvuldigen zich door [[deling|delen|celdeling]]; daarbij ontstaan [[klonen|kloon|identieke cellen|genetisch identieke cellen]].",
        uitleg: "Prokaryoot: geen kern, circulair DNA, plasmiden. Deling levert klonen." },
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Penicilline remt de opbouw van de [[celwand]] van bacteriën. Menselijke cellen hebben die niet, daarom werkt penicilline [[selectief|alleen op bacterien]]. Tegen virussen werken antibiotica [[niet|nooit]].",
        uitleg: "Antibiotica grijpen aan op wat bacteriën wel hebben en onze cellen niet." },
      { soort: "open", vraag: "In een ziekenhuis wordt jarenlang veel van één antibioticum gebruikt. Daarna is een bacterie daar resistent tegen. Leg uit hoe dat komt.",
        punten: [
          { hint: "hoe de eerste resistente bacteriën ontstaan", t: "Door toevallige mutaties (of een plasmide) waren er al enkele resistente bacteriën.", zoek: [["mutatie", "gemuteerd", "muteren", "toeval", "al resistent", "enkele", "sommige", "plasmide", "een paar"]] },
          { hint: "wat het antibioticum met de gevoelige bacteriën doet", t: "Het antibioticum doodt de gevoelige bacteriën.", zoek: [["dood", "sterven", "sterft", "gedood", "overleven niet", "verdwijnen", "uitgeschakeld"]] },
          { hint: "wat de resistente bacteriën daarna doen", t: "De resistente bacteriën overleven, delen en worden steeds talrijker.", zoek: [["overleef", "overleven", "blijven over", "overblijven", "blijft over"], ["deel", "delen", "deling", "vermenigvuldig", "voortplant", "nakomeling", "klonen", "meer", "talrijk", "groeien"]] },
        ],
        model: "In een grote bacteriepopulatie zijn door toevallige mutaties (of via een plasmide) een paar bacteriën resistent. Het antibioticum doodt de gevoelige bacteriën. De resistente bacteriën overleven, delen en geven het resistentiegen door. Zo wordt de populatie steeds resistenter: natuurlijke selectie." },
      { soort: "open", vraag: "Leg uit waarom een bacterie stopt met groeien als een antibioticum haar ribosomen remt.",
        punten: [
          { hint: "wat ribosomen maken", t: "Ribosomen maken eiwitten.", zoek: [["eiwit"]] },
          { hint: "waarvoor de bacterie die nodig heeft", t: "Zonder nieuwe eiwitten (zoals enzymen) kan de bacterie niet groeien en delen.", zoek: [["groei", "groeien", "delen", "deling", "vermenigvuldig", "enzym", "functioneren", "stofwisseling", "overleven"]] },
        ],
        model: "Ribosomen maken eiwitten. Een bacterie heeft steeds nieuwe eiwitten nodig, bijvoorbeeld enzymen voor de stofwisseling en bouwstoffen om te groeien. Worden de ribosomen geremd, dan kan de bacterie niet meer groeien en delen." },
      { soort: "open", niveaus: ["vwo"], vraag: "Leg uit hoe een resistentiegen in korte tijd in een andere bacteriesoort terecht kan komen.",
        punten: [
          { hint: "waar het gen op ligt", t: "Het resistentiegen ligt op een plasmide.", zoek: [["plasmide"]] },
          { hint: "hoe het naar een andere bacterie gaat", t: "Plasmiden worden tussen bacteriën doorgegeven, ook tussen soorten (conjugatie).", zoek: [["overdr", "doorgeven", "doorgegeven", "geven door", "uitwissel", "conjugatie", "overgedragen", "uitgewisseld", "overgebracht", "overgaan", "gaat over"]] },
        ],
        model: "Resistentiegenen liggen vaak op plasmiden. Bacteriën kunnen plasmiden aan elkaar doorgeven (conjugatie), ook aan andere soorten. Zo krijgt een andere soort het gen in één keer, zonder dat het zelf door mutatie hoeft te ontstaan." },
    ],
    thermo: [
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Het regelcentrum van de temperatuur is de [[hypothalamus]]. Die vergelijkt de temperatuur met de [[normwaarde|norm|streefwaarde|setpoint]]. Bij kou [[vernauwen|vernauwen zich|vernauwd|worden nauwer]] de bloedvaten in de huid en ga je [[rillen|bibberen]].",
        uitleg: "Hypothalamus, normwaarde, vaatvernauwing in de huid, rillen." },
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Zweet koelt de huid af doordat het [[verdampt|verdamping|verdampen]]. De temperatuurregeling is een regelkring met [[negatieve|negatief]] terugkoppeling: als de temperatuur weer normaal is, [[stoppen|nemen af|stopt|verminderen]] de correcties.",
        uitleg: "Verdampen kost warmte. Negatieve terugkoppeling: het effect remt de correctie." },
      { soort: "open", vraag: "Leg uit waarom je bij het begin van koorts koude rillingen krijgt.",
        punten: [
          { hint: "wat er in de hypothalamus verandert", t: "De normwaarde in de hypothalamus wordt hoger gezet.", zoek: [["normwaarde", "norm", "streefwaarde", "setpoint", "ingestelde", "insteltemperatuur"], ["hoger", "verhoogd", "omhoog", "hoog", "stijgt", "verhogen"]] },
          { hint: "hoe je temperatuur zich verhoudt tot die nieuwe waarde", t: "Je lichaamstemperatuur ligt dan onder de nieuwe normwaarde: je lichaam is 'te koud'.", zoek: [["lager", "onder", "te koud", "kouder", "nog niet"]] },
          { hint: "wat rillen oplevert", t: "Rillen produceert warmte, zodat je temperatuur stijgt.", zoek: [["warmte", "opwarm", "warmer", "temperatuur stijgt", "temperatuur omhoog", "verhoogt de temperatuur", "temperatuur te verhogen"]] },
        ],
        model: "Stoffen van afweercellen zetten de normwaarde in de hypothalamus hoger, bijvoorbeeld op 39 °C. Je lichaamstemperatuur van 37 °C ligt daar nu onder: je lichaam reageert alsof het te koud is. Je huidvaten vernauwen en je rilt; de spieren produceren warmte tot je temperatuur de nieuwe normwaarde bereikt." },
      { soort: "open", vraag: "Leg uit hoe het vernauwen van de bloedvaten in de huid helpt als je het koud hebt.",
        punten: [
          { hint: "wat er met de bloedstroom gebeurt", t: "Er stroomt minder (warm) bloed door de huid.", zoek: [["minder bloed", "minder warm bloed", "bloed minder", "minder doorbloed", "minder doorstroming", "minder bloedtoevoer", "minder bloed naar"]] },
          { hint: "het gevolg voor de warmte", t: "Daardoor verlies je minder warmte via de huid.", zoek: [["minder warmte", "warmteverlies", "warmte verlies", "warmteafgifte", "warmte afgifte", "verliest minder", "minder af", "blijft warmte", "warmte blijft", "minder verlies"]] },
        ],
        model: "Als de huidvaten vernauwen, stroomt er minder warm bloed door de huid. De huid wordt kouder en geeft minder warmte af aan de omgeving. Zo verlies je minder warmte en blijft je kerntemperatuur op peil." },
      { soort: "open", vraag: "Leg uit waarom zweten in een warm, vochtig tropisch klimaat minder goed afkoelt dan in warme, droge lucht.",
        punten: [
          { hint: "waardoor zweet afkoelt", t: "Zweet koelt af doordat het verdampt; verdampen onttrekt warmte.", zoek: [["verdamp"]] },
          { hint: "wat vochtige lucht daarmee doet", t: "In vochtige lucht verdampt zweet slecht.", zoek: [["vocht", "verzadig"], ["minder", "slecht", "niet goed", "nauwelijks", "langzaam", "moeilijk", "niet"]] },
        ],
        model: "Zweet koelt de huid af doordat het verdampt: daarvoor is warmte nodig, die aan de huid wordt onttrokken. In vochtige lucht zit al veel waterdamp, waardoor zweet slecht verdampt. Het zweet druipt eraf en er wordt weinig warmte afgevoerd." },
    ],
  };
  // Uitgebreide antwoorden: zelf nakijken met een beoordelingsmodel (zoals in de toets)
  const Z = (o) => Object.assign({ soort: "zelf" }, o);
  extra.afweer.push(Z({ vraag: "Via een wondje komt een bacterie het lichaam binnen. Beschrijf wat er gebeurt vanaf dat moment tot er antistoffen tegen deze bacterie in het bloed zijn.",
    criteria: [
      { t: "De bacterie komt door de 1e linie (huid) en wordt in de 2e linie door macrofagen opgenomen (fagocytose) en afgebroken.", punten: 1 },
      { t: "Een macrofaag presenteert antigenen van de bacterie aan een T-helpercel met een passende receptor; die wordt geactiveerd.", punten: 1 },
      { t: "De T-helpercel activeert B-cellen die hetzelfde antigeen herkennen.", punten: 1 },
      { t: "Die B-cellen delen en worden plasmacellen, die de antistoffen maken (en B-geheugencellen).", punten: 1 },
    ],
    model: "Door het wondje is de huid (1e linie) niet meer gesloten. In het weefsel nemen macrofagen de bacterie op en breken haar af. De macrofaag presenteert antigenen van de bacterie aan een T-helpercel met een passende receptor; deze wordt geactiveerd en deelt. De T-helpercel activeert B-cellen die hetzelfde antigeen herkennen. Die B-cellen delen; een deel wordt plasmacel en maakt antistoffen, een deel wordt B-geheugencel." }));
  extra.virus.push(Z({ vraag: "Beschrijf hoe een virus een lichaamscel binnendringt en zich daarin vermenigvuldigt.",
    criteria: [
      { t: "Het virus hecht met zijn eiwitten aan een passende receptor op het celmembraan, en het erfelijk materiaal komt de cel in.", punten: 1 },
      { t: "De gastheercel kopieert het erfelijk materiaal van het virus en maakt met haar eigen ribosomen de viruseiwitten.", punten: 1 },
      { t: "Nieuwe virusdeeltjes worden samengesteld en komen vrij (de cel barst open of de virussen snoeren af).", punten: 1 },
    ],
    model: "Het virus hecht met eiwitten aan een receptor op het celmembraan waar het precies op past. Het erfelijk materiaal komt de cel binnen. Met bouwstenen en enzymen van de gastheer wordt het virus-DNA of -RNA gekopieerd, en de ribosomen van de gastheercel maken viruseiwitten. Daarvan worden nieuwe virusdeeltjes samengesteld, die vrijkomen doordat de cel openbarst of doordat ze afsnoeren met een stukje celmembraan." }));
  extra.bacterie.push(Z({ vraag: "Een arts schrijft vaak antibiotica voor, ook bij verkoudheid. Leg uit welk risico dat heeft voor de samenleving.",
    criteria: [
      { t: "Verkoudheid wordt door een virus veroorzaakt: het antibioticum helpt niet tegen de ziekte.", punten: 1 },
      { t: "In bacteriepopulaties zijn (door mutatie) enkele resistente bacteriën; het antibioticum doodt de gevoelige, de resistente blijven over en vermenigvuldigen zich.", punten: 1 },
      { t: "Daardoor komen er steeds meer resistente bacteriën, en werken antibiotica niet meer als ze echt nodig zijn.", punten: 1 },
    ],
    model: "Verkoudheid wordt veroorzaakt door een virus, dus het antibioticum helpt niet. Wel komt het antibioticum in aanraking met de bacteriën in en op het lichaam. Daartussen zitten door mutatie enkele resistente bacteriën. De gevoelige bacteriën worden gedood, de resistente blijven over en vermenigvuldigen zich. Zo verspreiden resistente bacteriën zich, en werken antibiotica niet meer bij een bacteriële infectie waarvoor ze wel nodig zijn." }));
  extra.thermo.push(Z({ vraag: "Iemand gaat op een warme dag hardlopen. Beschrijf aan de hand van de regelkring hoe zijn lichaamstemperatuur rond 37 °C blijft.",
    criteria: [
      { t: "Sensoren (warmtezintuigen in de huid, temperatuurgevoelige cellen in de hypothalamus) registreren de stijging.", punten: 1 },
      { t: "De hypothalamus (regelcentrum) vergelijkt de temperatuur met de normwaarde en stuurt de effectoren aan.", punten: 1 },
      { t: "Effectoren: de huidvaten verwijden (meer warmteafgifte) en de zweetklieren maken zweet dat verdampt.", punten: 1 },
      { t: "Daalt de temperatuur weer naar de normwaarde, dan nemen de correcties af: negatieve terugkoppeling.", punten: 1 },
    ],
    model: "Door het hardlopen en de warmte stijgt de temperatuur. Warmtezintuigen in de huid en temperatuurgevoelige cellen in de hypothalamus registreren dat. De hypothalamus vergelijkt de temperatuur met de normwaarde van 37 °C en stuurt via het zenuwstelsel de effectoren aan: de huidvaten verwijden, zodat meer warm bloed door de huid stroomt en er meer warmte wordt afgegeven, en de zweetklieren maken zweet dat bij verdampen warmte onttrekt. Komt de temperatuur weer bij de normwaarde, dan nemen deze correcties af: negatieve terugkoppeling." }));
  (set.uitleg || []).forEach((t) => { if (extra[t.id]) t.check = t.check.concat(extra[t.id]); });

  // ===================================================================
  // 2. Nieuw onderdeel: Leg het uit (C21 · C23 · C26 · C27 · E41)
  // ===================================================================
  const L = (o) => Object.assign({ soort: "open" }, o);
  set.leguit = [
    { id: "o-ontsteking", niveaus: B(), titel: "Een rode, warme wond", denkwijze: "C21",
      maak: () => L({ context: "In een schaafwond komen bacteriën. Een paar uur later is de plek rood, warm en gezwollen.",
        vraag: "Leg in stappen uit hoe het komt dat de plek rood en warm wordt.",
        punten: [
          { hint: "wat de bloedvaten op die plek doen", t: "De bloedvaten op de plek verwijden.", zoek: [["verwijd", "wijder", "groter", "breder", "uitzetten", "zetten uit"]] },
          { hint: "het gevolg voor de hoeveelheid bloed", t: "Er stroomt meer (warm) bloed naar de plek.", zoek: [["meer bloed", "bloed", "doorbloed"]] },
          { hint: "wat de ontstekingsreactie in gang zet", t: "Afweercellen (zoals mestcellen) geven stoffen af die dit veroorzaken.", zoek: [["afweercel", "mestcel", "histamine", "stoffen", "macrofa", "witte bloed", "ontsteking", "afweer"]] },
        ],
        model: "Afweercellen op de plek, zoals mestcellen, geven stoffen af (onder andere histamine). Daardoor verwijden de bloedvaten en worden ze doorlaatbaarder. Er stroomt meer warm bloed naar de plek: die wordt rood en warm. Vocht en afweercellen komen het weefsel in, waardoor het opzwelt." }) },
    { id: "o-rillen", niveaus: B(), titel: "Warm worden door rillen", denkwijze: "C21 · C24",
      maak: () => L({ context: "Je staat in de kou op de bus te wachten en begint te rillen.",
        vraag: "Leg uit hoe rillen ervoor zorgt dat je hele lichaam warmer wordt.",
        punten: [
          { hint: "wat je spieren doen", t: "De skeletspieren trekken snel achter elkaar samen.", zoek: [["spier"], ["samen", "trekken", "contract", "aanspan", "span"]] },
          { hint: "welke energieomzetting er plaatsvindt", t: "Daarbij wordt chemische energie omgezet in warmte.", zoek: [["warmte"]] },
          { hint: "hoe de warmte overal komt", t: "Het bloed verspreidt de warmte door het lichaam.", zoek: [["bloed"]] },
        ],
        model: "De hypothalamus stuurt de skeletspieren aan: die trekken snel achter elkaar samen zonder dat er iets beweegt. De spiercellen zetten daarbij chemische energie uit voedingsstoffen vrijwel helemaal om in warmte. Het bloed neemt die warmte op en verspreidt haar door het lichaam." }) },
    { id: "o-plasmacel", niveaus: B(), titel: "Een plasmacel zonder energie", denkwijze: "C23",
      maak: () => L({ context: "Een giftige stof remt de mitochondriën in plasmacellen.",
        vraag: "Leg uit welk gevolg dit heeft voor de afweer tegen een bacterie.",
        punten: [
          { hint: "wat er gebeurt met de energie in de cel", t: "De plasmacel krijgt minder energie.", zoek: [["energie"]] },
          { hint: "wat de plasmacel dan minder doet", t: "Er worden minder antistoffen gemaakt en afgegeven.", zoek: [["antistof"], ["minder", "geen", "niet", "daalt", "afname", "nauwelijks", "stopt"]] },
          { hint: "het gevolg voor de bacterie en voor jou", t: "De bacterie wordt minder goed bestreden: de afweer is zwakker.", zoek: [["afweer", "immuun", "ziek", "infectie", "bestreden", "opgeruimd", "bacterie"]] },
        ],
        model: "Mitochondriën leveren de energie in de cel. Als ze geremd worden, heeft de plasmacel te weinig energie om antistoffen (eiwitten) te maken en af te geven. Er komen minder antistoffen in het bloed, dus de bacteriën worden minder goed gemarkeerd en opgeruimd: de afweer is zwakker en je wordt eerder of langer ziek." }) },
    { id: "o-terugkoppeling", niveaus: B(), titel: "Stoppen met zweten", denkwijze: "C26",
      maak: () => L({ context: "Na een uur sporten ga je zitten. Je temperatuur daalt weer naar 37 °C en je stopt met zweten.",
        vraag: "Leg uit waarom dit een voorbeeld is van negatieve terugkoppeling.",
        punten: [
          { hint: "wat het effect van het zweten is", t: "Door het zweten daalt de temperatuur terug naar de normwaarde.", zoek: [["daal", "lager", "omlaag", "normwaarde", "37", "normaal", "afkoel", "koeler"]] },
          { hint: "wat dat effect doet met de correctie", t: "Daardoor neemt de correctie (zweten) af of stopt: het effect remt de oorzaak.", zoek: [["stop", "neemt af", "minder", "remt", "vermindert", "houdt op", "afgeremd", "niet meer"]] },
        ],
        model: "De afwijking (te hoge temperatuur) zet het zweten in gang. Door het zweten daalt de temperatuur weer naar de normwaarde. Dat effect remt de correctie: de hypothalamus stuurt de zweetklieren niet meer aan en het zweten stopt. Het effect werkt de oorzaak tegen: negatieve terugkoppeling." }) },
    { id: "o-griepvaccin", niveaus: B(), titel: "Elk jaar een nieuw griepvaccin", denkwijze: "C27 · C21",
      maak: () => L({ context: "Tegen mazelen ben je na een vaccinatie levenslang beschermd. Voor griep wordt elk jaar een nieuw vaccin gemaakt.",
        vraag: "Leg uit waarom er elk jaar een nieuw griepvaccin nodig is.",
        punten: [
          { hint: "wat er met het griepvirus gebeurt", t: "Het griepvirus muteert snel: de antigenen veranderen.", zoek: [["muta", "muteert", "veranderd", "verander", "nieuwe variant", "andere variant", "nieuwe stam", "andere stam", "nieuwe versie", "anders"]] },
          { hint: "het gevolg voor je geheugencellen", t: "Geheugencellen en antistoffen van vorig jaar herkennen het nieuwe virus niet (goed).", zoek: [["herken", "passen niet", "past niet", "werkt niet", "werken niet"]] },
        ],
        model: "Het griepvirus muteert snel, waardoor zijn eiwitten (antigenen) aan de buitenkant veranderen. De geheugencellen en antistoffen van een eerdere vaccinatie passen dan niet meer op de nieuwe variant en herkennen die niet. Daarom wordt het vaccin elk jaar aangepast aan de varianten die rondgaan." }) },
    { id: "o-mhc", niveaus: ["vwo"], titel: "Zonder MHC-I", denkwijze: "C23 · C21",
      maak: () => L({ context: "Sommige virussen zorgen ervoor dat een geïnfecteerde cel geen MHC-I meer op haar celmembraan zet.",
        vraag: "Leg uit waarom cytotoxische T-cellen zo'n geïnfecteerde cel niet meer opruimen.",
        punten: [
          { hint: "hoe een Tc-cel een geïnfecteerde cel normaal herkent", t: "Een Tc-cel herkent virusantigeen dat op MHC-I wordt gepresenteerd.", zoek: [["mhc"], ["herken", "presen", "gebonden", "tonen", "laten zien", "laat zien", "toont"]] },
          { hint: "wat er zonder MHC-I gebeurt", t: "Zonder MHC-I wordt het antigeen niet gepresenteerd, dus de Tc-cel herkent de cel niet en doodt haar niet.", zoek: [["niet", "geen"], ["herken", "gedood", "dood", "opgeruimd", "aangevallen", "presen"]] },
        ],
        model: "Een cytotoxische T-cel herkent een geïnfecteerde cel aan het virusantigeen dat op MHC-I wordt gepresenteerd. Zonder MHC-I wordt er geen antigeen gepresenteerd: de Tc-cel herkent de cel niet en doodt haar niet. (Extra: NK-cellen doden juist cellen zonder MHC-I. Zo vangt de 2e linie dit op.)" }) },
    { id: "z-thelper", niveaus: B(), titel: "Zonder T-helpercellen", denkwijze: "C23 · C21",
      maak: () => ({ soort: "zelf", context: "Hiv infecteert en doodt T-helpercellen. Na een aantal jaren zijn er bijna geen T-helpercellen meer.",
        vraag: "Leg uit waarom dan zowel de humorale als de cellulaire afweer slecht werkt, en wat het gevolg is.",
        criteria: [
          { t: "Humoraal: T-helpercellen activeren B-cellen; zonder T-helpercellen ontstaan er (vrijwel) geen plasmacellen en antistoffen.", punten: 1 },
          { t: "Cellulair: T-helpercellen activeren cytotoxische T-cellen; zonder T-helpercellen worden geïnfecteerde cellen niet opgeruimd.", punten: 1 },
          { t: "Gevolg: ziekteverwekkers (ook die normaal onschuldig zijn) kunnen infecties veroorzaken.", punten: 1 },
        ],
        model: "T-helpercellen zijn de schakel in de 3e linie. Ze activeren B-cellen, die daarna delen en plasmacellen worden die antistoffen maken; zonder T-helpercellen gebeurt dat nauwelijks, dus de humorale afweer werkt slecht. Ze activeren ook cytotoxische T-cellen; zonder T-helpercellen worden met virus geïnfecteerde cellen niet opgeruimd, dus ook de cellulaire afweer werkt slecht. Daardoor kunnen ziekteverwekkers die normaal makkelijk worden bestreden ernstige infecties veroorzaken." }) },
    { id: "z-muis", niveaus: B(), titel: "Muis en olifant", denkwijze: "C22 · C24",
      maak: () => ({ soort: "zelf", context: "Een muis eet per dag ongeveer de helft van haar eigen lichaamsgewicht. Een olifant eet per dag maar een paar procent van zijn lichaamsgewicht.",
        vraag: "Leg met de verhouding tussen oppervlak en inhoud uit waarom een muis per gram lichaamsgewicht veel meer moet eten om op temperatuur te blijven.",
        criteria: [
          { t: "Een klein dier heeft een groot oppervlak in verhouding tot zijn inhoud.", punten: 1 },
          { t: "Warmte wordt via het (huid)oppervlak afgegeven, dus een muis verliest per gram lichaam relatief veel warmte.", punten: 1 },
          { t: "Om dat aan te vullen moet ze per gram meer warmte produceren, dus meer energie uit voedsel halen.", punten: 1 },
        ],
        model: "Hoe kleiner een dier, hoe groter het oppervlak in verhouding tot de inhoud. Warmte wordt via het lichaamsoppervlak aan de omgeving afgegeven, terwijl de warmte in het hele lichaam (de inhoud) wordt geproduceerd. Een muis verliest daardoor per gram lichaam veel meer warmte dan een olifant. Om op temperatuur te blijven moet ze per gram meer warmte produceren en dus naar verhouding meer voedsel eten." }) },
    { id: "z-donor", niveaus: ["vwo"], titel: "Een passende donornier", denkwijze: "C21 · C25",
      maak: () => ({ soort: "zelf", context: "Bij een niertransplantatie zoekt men een donor bij wie de MHC-eiwitten zo veel mogelijk lijken op die van de ontvanger. Toch krijgt de ontvanger daarna medicijnen die de afweer onderdrukken.",
        vraag: "Leg uit waarom een donor met vergelijkbare MHC-eiwitten belangrijk is, en waarom er toch afweeronderdrukkende medicijnen nodig zijn.",
        criteria: [
          { t: "De cellen van de donornier hebben MHC-eiwitten op hun membraan; afwijkende MHC-eiwitten worden door de afweer als lichaamsvreemd herkend.", punten: 1 },
          { t: "T-cellen (en antistoffen) vallen de cellen met vreemde MHC aan: afstoting. Hoe meer de MHC lijkt, hoe zwakker die reactie.", punten: 1 },
          { t: "MHC is (behalve bij een eeneiige tweeling) nooit helemaal gelijk, dus de afweer moet worden onderdrukt.", punten: 1 },
        ],
        model: "Alle cellen met een kern dragen MHC-eiwitten op hun membraan. MHC-eiwitten van een ander worden door de afweer herkend als lichaamsvreemd: T-cellen en antistoffen vallen de cellen van de donornier aan, en het orgaan wordt afgestoten. Hoe meer de MHC-eiwitten van donor en ontvanger op elkaar lijken, hoe zwakker die reactie. Behalve bij een eeneiige tweeling zijn ze nooit helemaal gelijk, daarom wordt de afweer met medicijnen onderdrukt." }) },
  ];

  // ===================================================================
  // 3. Extra bij Structuur, functie en verklaringen (C25)
  // ===================================================================
  set.structuur.push(
    { id: "s-open-bouw", niveaus: B(), titel: "Bouw en functie: leg uit", denkwijze: "C25 · E41",
      maak: bank([
        L({ context: "Een plasmacel heeft veel ruw endoplasmatisch reticulum en een groot Golgi-systeem.", vraag: "Leg uit hoe deze bouw past bij de functie van een plasmacel.",
          punten: [
            { hint: "wat een plasmacel maakt", t: "Een plasmacel maakt grote hoeveelheden antistoffen (eiwitten).", zoek: [["antistof", "eiwit"]] },
            { hint: "de rol van het ruw ER", t: "Aan het ruw ER zitten ribosomen die die eiwitten maken.", zoek: [["ribosom"]] },
            { hint: "de rol van het Golgi-systeem", t: "Het Golgi-systeem verpakt de antistoffen in blaasjes die worden afgegeven.", zoek: [["golgi", "afgeven", "afgifte", "uitscheid", "exocytose", "blaasje", "naar buiten"]] },
          ],
          model: "Een plasmacel maakt in korte tijd heel veel antistoffen; dat zijn eiwitten. Aan het ruw ER zitten ribosomen die deze eiwitten maken. Het Golgi-systeem verpakt de antistoffen in blaasjes, die met het celmembraan versmelten zodat de antistoffen worden afgegeven." }),
        L({ context: "Een macrofaag bevat veel lysosomen.", vraag: "Leg uit waarom een macrofaag veel lysosomen nodig heeft.",
          punten: [
            { hint: "wat een macrofaag doet", t: "Een macrofaag neemt ziekteverwekkers op (fagocytose).", zoek: [["fagocyt", "neemt op", "opnemen", "opgenomen", "opeten", "eet", "omsluit", "insluit"]] },
            { hint: "wat er in lysosomen zit", t: "Lysosomen bevatten enzymen.", zoek: [["enzym"]] },
            { hint: "wat die enzymen doen", t: "De enzymen breken de opgenomen ziekteverwekkers af.", zoek: [["afbre", "breken", "verteren", "vertering", "afgebroken", "kapot", "vernietig"]] },
          ],
          model: "Een macrofaag neemt veel ziekteverwekkers op door fagocytose. Lysosomen bevatten verteringsenzymen. Ze versmelten met het blaasje waarin de ziekteverwekker zit, en de enzymen breken die af. Hoe meer ziekteverwekkers de cel opneemt, hoe meer lysosomen ze nodig heeft." }),
        L({ context: "De huid bestaat aan de buitenkant uit een hoornlaag van dode, platte cellen die stevig aan elkaar vastzitten.", vraag: "Leg uit hoe deze bouw helpt bij de afweer.",
          punten: [
            { hint: "wat voor laag het is", t: "De hoornlaag bestaat uit dode cellen, die zelf niet geïnfecteerd kunnen worden.", zoek: [["dood", "dode"]] },
            { hint: "waarom ziekteverwekkers er niet door komen", t: "De cellen sluiten aaneen zodat er geen openingen zijn: een barrière (1e linie).", zoek: [["dicht", "aaneen", "sluit", "geen opening", "tegen elkaar", "barriere", "aan elkaar", "geen gaten", "niet door", "niet tussen"]] },
          ],
          model: "De hoornlaag bestaat uit dode cellen: daarin kunnen virussen zich niet vermenigvuldigen en bacteriën vinden er weinig voedsel. Omdat de cellen stevig aaneensluiten, zijn er geen openingen waardoor ziekteverwekkers naar binnen kunnen. Zo vormt de huid een barrière: de 1e afweerlinie." }),
        L({ context: "Een antistof bindt alleen aan één bepaald antigeen.", vraag: "Leg uit hoe de bouw van een antistof dat mogelijk maakt.",
          punten: [
            { hint: "het deel dat bindt", t: "Een antistof heeft bindingsplaatsen met een bepaalde vorm.", zoek: [["vorm", "bindingsplaats", "bindplaats", "uiteinde", "armen", "variabel", "top"]] },
            { hint: "waarom maar één antigeen", t: "Alleen een antigeen met een passende vorm past erop (sleutel-slot).", zoek: [["past", "passen", "passend", "complementair", "sleutel", "alleen", "precies"]] },
          ],
          model: "Een antistof is een Y-vormig eiwit met aan de uiteinden twee bindingsplaatsen. De vorm van die bindingsplaats past precies op één antigeen, zoals een sleutel op een slot. Een antigeen met een andere vorm past niet en wordt dus niet gebonden." }),
      ]) },
    { id: "s-open-bruinvet", niveaus: ["vwo"], titel: "Bruin vet: leg uit", denkwijze: "C25 · C24",
      maak: () => L({ context: "Pasgeboren baby's hebben veel bruin vet. Bruin vet bevat veel mitochondriën met het eiwit UCP1. Baby's kunnen nog nauwelijks rillen.",
        vraag: "Leg uit waarom bruin vet belangrijk is voor de temperatuurregeling van een baby.",
        punten: [
          { hint: "wat bruin vet bijzonder maakt", t: "Bruin vet heeft veel mitochondriën met UCP1.", zoek: [["mitochondri", "ucp"]] },
          { hint: "wat er met de energie gebeurt", t: "De energie uit voedingsstoffen komt daardoor direct vrij als warmte.", zoek: [["warmte"]] },
          { hint: "waarom een baby dit nodig heeft", t: "Een baby kan nog nauwelijks rillen, dus heeft een andere warmtebron nodig.", zoek: [["ril"]] },
        ],
        model: "Bruin vet bevat veel mitochondriën met UCP1. Daardoor komt de energie uit voedingsstoffen direct vrij als warmte. Een baby kan nog nauwelijks rillen; bruin vet is dan de belangrijkste manier om warmte te produceren." }) },
  );

  // ===================================================================
  // 4. Extra bij Grafieken: beschrijf het verloop (C20 · E39)
  // ===================================================================
  const reeks = (a, b, stap, f) => { const p = []; for (let x = a; x <= b + 1e-9; x += stap) p.push([x, f(x)]); return p; };
  set.grafieken.push({
    id: "g-beschrijf", niveaus: B(), titel: "Beschrijf het verloop", denkwijze: "C20 · E39",
    maak(r) {
      const type = r.kies(["s", "exp", "daling"]);
      if (type === "s") {
        const K = r.kies([600, 800, 1000]), N0 = r.kies([4, 5, 8]), k = r.kies([0.45, 0.5, 0.55]);
        const f = (t) => K / (1 + ((K - N0) / N0) * Math.exp(-k * t));
        return L({ context: "Bacteriën groeien 24 uur in een afgesloten buisje met voedingsoplossing.",
          grafiek: { x: { min: 0, max: 24, stap: 4, label: "tijd (uur)" }, y: { min: 0, max: 1200, stap: 200, label: "aantal (× 1 000)" }, series: [{ punten: reeks(0, 24, 0.5, f) }] },
          vraag: "Beschrijf het verloop van de grafiek en verklaar het laatste deel.",
          punten: [
            { hint: "het begin", t: "Eerst neemt het aantal langzaam toe.", zoek: [["langzaam", "weinig", "nauwelijks", "eerst", "begin", "traag"]] },
            { hint: "het middendeel", t: "Daarna neemt het aantal snel toe (steil).", zoek: [["snel", "steil", "sterk", "veel"]] },
            { hint: "het laatste deel", t: "Aan het eind vlakt de grafiek af tot een constant aantal.", zoek: [["afvlak", "vlakt", "vlak", "constant", "gelijk", "maximum", "stabiel", "niet meer", "stopt", "blijft"]] },
            { hint: "de oorzaak van het laatste deel", t: "Oorzaak: voedingsstoffen raken op en/of afvalstoffen hopen zich op.", zoek: [["voedsel", "voeding", "afval", "ruimte", "op raakt", "opraken", "opgebruikt", "giftig"]] },
          ],
          model: "Eerst neemt het aantal bacteriën langzaam toe, daarna steeds sneller (de grafiek loopt steil). Aan het eind vlakt de grafiek af en blijft het aantal ongeveer gelijk: S-vormige groei. Dat komt doordat de voedingsstoffen opraken en afvalstoffen zich ophopen." });
      }
      if (type === "exp") {
        const td = r.kies([20, 30, 40]);
        const f = (t) => 1000 * Math.pow(2, t / td);
        const max = 6 * td;
        return L({ context: `Een bacteriekolonie groeit onder ideale omstandigheden. De verdubbelingstijd is ${td} minuten.`,
          grafiek: { x: { min: 0, max, stap: td, label: "tijd (min)" }, y: { min: 0, max: 70000, stap: 10000, label: "aantal bacteriën" }, series: [{ punten: reeks(0, max, td / 4, f) }] },
          vraag: "Beschrijf het verloop van de grafiek en leg uit waarom de grafiek deze vorm heeft.",
          punten: [
            { hint: "de richting", t: "Het aantal neemt steeds toe.", zoek: [["stijg", "neemt toe", "toename", "groei", "omhoog", "meer", "toenemen", "neemt het aantal toe"]] },
            { hint: "de vorm", t: "Steeds sneller: de grafiek wordt steeds steiler (exponentieel).", zoek: [["sneller", "exponenti", "steeds steiler", "steiler", "versnel", "harder"]] },
            { hint: "de oorzaak", t: "Elke verdubbelingstijd verdubbelt het aantal: hoe meer bacteriën, hoe meer er per minuut bijkomen.", zoek: [["verdubbel", "keer 2", "x 2", "twee keer", "2 keer", "delen", "deling", "hoe meer"]] },
          ],
          model: `Het aantal bacteriën neemt toe, en steeds sneller: de grafiek wordt steeds steiler (exponentiële groei). Elke ${td} minuten verdubbelt het aantal. Hoe meer bacteriën er zijn, hoe meer er per minuut bij komen.` });
      }
      const th = r.kies([3, 4]);
      const f = (t) => 100 * Math.pow(0.5, t / th);
      return L({ context: "Na een injectie met antistoffen (passieve immunisatie) wordt de hoeveelheid antistoffen in het bloed gemeten.",
        grafiek: { x: { min: 0, max: 16, stap: 2, label: "tijd (weken)" }, y: { min: 0, max: 100, stap: 20, label: "antistoffen (% van de start)" }, series: [{ punten: reeks(0, 16, 0.25, f) }] },
        vraag: "Beschrijf het verloop van de grafiek en verklaar waarom de hoeveelheid niet weer stijgt.",
        punten: [
          { hint: "de richting en de vorm", t: "De hoeveelheid daalt, eerst snel en daarna steeds langzamer.", zoek: [["daal", "neemt af", "afname", "minder", "omlaag", "lager"]] },
          { hint: "het patroon", t: "Steeds na dezelfde tijd halveert de hoeveelheid (halfwaardetijd).", zoek: [["halv", "helft", "halfwaarde", "steeds langzamer", "langzamer", "minder snel", "afvlak", "vlakt"]] },
          { hint: "waarom er niets bij komt", t: "De antistoffen worden afgebroken en het lichaam maakt ze zelf niet bij: er zijn geen plasmacellen of geheugencellen.", zoek: [["afgebroken", "afbreken", "breken af", "niet zelf", "geen plasmacel", "geen geheugen", "maakt geen", "worden niet gemaakt", "niet aangemaakt", "niet bij", "passie"]] },
        ],
        model: `De hoeveelheid antistoffen daalt: eerst snel, daarna steeds langzamer. Ongeveer elke ${th} weken halveert de hoeveelheid. De ingespoten antistoffen worden afgebroken, en omdat het om passieve immunisatie gaat, maakt het lichaam zelf geen antistoffen bij: er zijn geen plasmacellen of geheugencellen gevormd.` });
    },
  });
})();
