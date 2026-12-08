// Afweer op het verkeerde doel (ET16.3): allergische reactie, bloedtransfusie (AB0 en resus), orgaantransplantatie.
// Verbreding (geen toetsstof volgens de syllabus): doorschietende afweer (COVID-19), auto-immuunziekte, R0 en groepsimmuniteit.
// Voegt toe: een uitlegonderwerp, ketens (havo en vwo) en een rekenopgave (vwo).
(function () {
  const set = window.OEFENSETS.find((s) => s.id === "tryout1");
  const B = ["havo", "vwo"];

  // ===================================================================
  // 1. Uitleg
  // ===================================================================
  const thema = {
    id: "verkeerd", titel: "Afweer op het verkeerde doel", icoon: "⚠️", binas: "Binas 84M", eindterm: "ET16.3",
    intro: "De afweer herkent lichaamsvreemde antigenen en ruimt ze op. Soms richt die afweer zich op het verkeerde doel. En soms is de reactie terecht, maar medisch ongewenst. Bij elke situatie stel je een **oorzaak-gevolgketen** op.",
    blokken: [
      { kop: "Vier situaties", tabel: { kolommen: ["", "Waar richt de afweer zich op?", "Voorbeeld"], rijen: [
        ["A", "het juiste doel, maar de reactie is te sterk", "ernstige COVID-19 (verbreding)"],
        ["B", "iets lichaamsvreemds dat onschuldig is", "**allergie**"],
        ["C", "iets lichaamseigens", "auto-immuunziekte (verbreding)"],
        ["D", "iets lichaamsvreemds, terecht herkend, maar medisch ongewenst", "**bloedtransfusie**, **orgaantransplantatie**"],
      ] } },
      { kop: "Allergie: het eerste contact (sensibilisatie)", tekst: ["Een **allergeen** is een onschuldig lichaamsvreemd antigeen, bijvoorbeeld een eiwit uit graspollen of wespengif."], stappen: [
        "Het allergeen komt via een slijmvlies (neus, ogen) of de huid binnen.",
        "Een antigeenpresenterende cel presenteert het allergeen aan **T-helpercellen**.",
        "T-helpercellen activeren B-cellen. Plasmacellen maken een speciaal type antistof, **IgE**, en er ontstaan **geheugencellen**.",
        "IgE bindt met zijn staartdeel aan **mestcellen** in slijmvliezen en huid.",
        "Gevolg: nog **geen klachten**. Maar het lichaam is nu gevoelig gemaakt: **gesensibiliseerd**.",
      ] },
      { kop: "Allergie: het tweede contact", stappen: [
        "Het allergeen bindt aan het IgE dat al op de mestcellen zit.",
        "De mestcellen geven **histamine** af.",
        "Histamine laat bloedvaten **verwijden** en de wand **doorlaatbaarder** worden; slijmklieren maken meer slijm.",
        "Gevolg: zwelling, roodheid, jeuk, niezen, een loopneus. Een ontstekingsreactie tegen iets onschuldigs.",
      ] },
      { kop: "Waarom is het tweede contact zo heftig?", lijst: [
        "Het **IgE zit al klaar** op de mestcellen: de mestcellen reageren meteen.",
        "Er zijn **geheugencellen**, dus er komt ook snel meer IgE bij.",
        "**Anafylaxie**: de reactie verloopt in het hele lichaam. Veel bloedvaten verwijden tegelijk en de bloeddruk daalt: levensgevaarlijk. Daarom wacht je na een vaccinatie 15 minuten.",
        "Een **antihistaminicum** blokkeert de receptoren voor histamine. Histamine wordt nog wel afgegeven, maar kan niet binden: de bloedvaten verwijden niet.",
      ] },
      { kop: "Bloedtransfusie: het AB0-systeem", tabel: { kolommen: ["Bloedgroep", "Antigeen op de rode bloedcel", "Antistoffen in het plasma"], rijen: [
        ["A", "A", "anti-B"], ["B", "B", "anti-A"], ["AB", "A en B", "geen"], ["O", "geen", "anti-A en anti-B"],
      ] }, tekst: ["Let op: de antistoffen tegen A en B heb je al vanaf jonge leeftijd, **zonder** eerder contact met vreemd bloed. Een verkeerde transfusie geeft daarom **meteen** een reactie."] },
      { kop: "De resusfactor", lijst: [
        "**Rh⁺**: antigeen D op de rode bloedcellen. **Rh⁻**: geen antigeen D.",
        "Iemand met Rh⁻ heeft van nature **geen anti-D**. Die maakt hij pas na contact met Rh⁺-bloed.",
        "Dat eerste contact is **sensibilisatie**, net als bij allergie: het geeft geen directe reactie. Bij een volgend contact reageren de geheugencellen snel en volgt wel een reactie.",
      ] },
      { kop: "Verkeerd bloed: de oorzaak-gevolgketen", tekst: ["Voorbeeld: patiënt met bloedgroep A krijgt per ongeluk bloed van groep B."], stappen: [
        "Anti-B in het plasma van de **ontvanger** bindt aan antigeen B op de rode bloedcellen van de **donor**.",
        "De donorcellen **klonteren** samen (agglutinatie) en worden **afgebroken** (hemolyse).",
        "Klonten verstoppen kleine bloedvaten; vrijgekomen hemoglobine beschadigt de nieren.",
        "Minder zuurstoftransport, koorts en een dalende bloeddruk: levensgevaarlijk.",
      ] },
      { kop: "Welk donorbloed is veilig?", lijst: [
        "Kijk naar de **antigenen op de donorcellen** en de **antistoffen van de ontvanger** (nu of later).",
        "De donorcellen mogen geen antigeen hebben waartegen de ontvanger antistoffen heeft of kan maken.",
        "Voorbeeld: ontvanger A Rh⁻ → donor A Rh⁻ of O Rh⁻ (geen antigeen B en geen antigeen D).",
      ] },
      { kop: "Extra voor vwo: van allel tot organisme", niveaus: ["vwo"], lijst: [
        "**Gen**: allel Iᴬ of Iᴮ codeert voor een enzym dat een bepaalde suikergroep aan het membraan koppelt; allel i voor een niet-werkend enzym.",
        "**Molecuul**: antigeen A of B is een suikerketen op het membraan van de rode bloedcel.",
        "**Cel**: de rode bloedcel draagt dus antigeen A, B, beide of geen van beide.",
        "**Organisme**: het genotype bepaalt welk bloed iemand veilig kan krijgen.",
      ] },
      { kop: "Orgaantransplantatie: een donornier", stappen: [
        "Lichaamscellen dragen **MHC-eiwitten** op hun membraan (bij de mens: HLA). De genen daarvoor zijn zeer variabel: het patroon verschilt sterk per persoon.",
        "Cytotoxische T-cellen van de ontvanger herkennen de MHC-eiwitten van de donorcellen als **lichaamsvreemd** en worden geactiveerd.",
        "T-cellen doden niercellen; ook antistoffen tegen het donorweefsel richten schade aan.",
        "De nier wordt **afgestoten**.",
      ] },
      { kop: "Afstoting voorkomen", lijst: [
        "Zo goed mogelijk **matchen** op HLA-type en bloedgroep (AB0). Een broer of zus is vaak een betere donor: HLA-genen worden overgeërfd, dus de kans op een gelijk patroon is groter.",
        "Levenslang **afweeronderdrukkende medicijnen**. Gevolg: meer kans op infecties, en geen levende vaccins zoals BMR.",
        "Zo iemand is daarom afhankelijk van **groepsimmuniteit**: een hoge vaccinatiegraad in de omgeving.",
      ] },
      { kop: "Verbreding: als de afweer zelf schade doet", tekst: [
        "Bij een deel van de ernstig zieke COVID-19-patiënten schoot de ontstekingsreactie door: veel signaalstoffen, veel afweercellen in de longen en schade aan het longweefsel. Een ontstekingsremmer (dexamethason) verlaagde bij patiënten die zuurstof nodig hadden de sterfte: in die fase kwam de schade vooral van de eigen ontstekingsreactie.",
      ] },
      { kop: "Verbreding: auto-immuunziekte", tekst: [
        "Normaal reageert de verworven afweer niet op lichaamseigen antigenen. Bij een auto-immuunziekte gaat dat mis. Voorbeeld: bij **diabetes type 1** doden cytotoxische T-cellen de bètacellen in de alvleesklier, waardoor er geen insuline meer wordt gemaakt. Insuline spuiten vervangt het hormoon (het gevolg), maar stopt de afweerreactie (de oorzaak) niet.",
      ] },
      { kop: "R₀ en groepsimmuniteit", lijst: [
        "**R₀**: het aantal mensen dat één zieke gemiddeld besmet in een bevolking waarin niemand immuun is.",
        "Is R₀ groter dan 1, dan maakt elke zieke meer dan één nieuwe zieke: de uitbraak groeit.",
        "**Groepsimmuniteit**: zoveel mensen zijn immuun dat één zieke gemiddeld minder dan één ander besmet. Ook wie zelf niet immuun is (een baby, iemand na een transplantatie) wordt zo beschermd.",
        "**Drempel** = 1 − 1/R₀: zo'n deel van de bevolking moet immuun zijn. Hoe hoger R₀, hoe hoger de drempel.",
        "Voorbeeld: mazelen heeft R₀ ≈ 15. Drempel = 1 − 1/15 ≈ 0,93: ongeveer 93% van de bevolking moet immuun zijn.",
      ] },
      { kop: "Extra voor vwo: vaccineffectiviteit en R_eff", niveaus: ["vwo"], lijst: [
        "Niet iedere gevaccineerde is immuun. Benodigde **vaccinatiegraad** = drempel ÷ effectiviteit E.",
        "**R_eff** = R₀ × (1 − p × E), met p de vaccinatiegraad. Is R_eff groter dan 1, dan kan een uitbraak groeien.",
      ] },
    ],
    check: [
      { vraag: "Iemand wordt voor het eerst door een wesp gestoken en krijgt alleen een klein rood plekje. Waarom geen allergische reactie?", opties: ["Er zat nog geen IgE op de mestcellen: het eerste contact sensibiliseert alleen.", "Het gif bevat bij de eerste steek geen allergeen.", "Bij het eerste contact maken mestcellen juist antistoffen.", "De geheugencellen waren bij de eerste steek al actief."], goed: 0,
        waarom: [null, "Het allergeen is bij elke steek hetzelfde.", "Antistoffen (IgE) worden door plasmacellen gemaakt, niet door mestcellen.", "Geheugencellen ontstaan pas bij het eerste contact."] },
      { vraag: "Welke stof geven mestcellen af bij een allergische reactie?", opties: ["histamine", "IgE", "anti-D", "complement"], goed: 0,
        waarom: [null, "IgE wordt door plasmacellen gemaakt en zit op de mestcellen.", "Anti-D is een antistof tegen de resusfactor.", "Complementeiwitten komen uit het bloed, niet uit mestcellen."] },
      { vraag: "Iemand heeft bloedgroep A. Welke antistoffen zitten in zijn plasma?", opties: ["anti-B", "anti-A", "anti-A en anti-B", "geen"], goed: 0,
        waarom: [null, "Tegen je eigen antigeen A maak je geen antistoffen.", "Dat hoort bij bloedgroep O.", "Dat hoort bij bloedgroep AB."] },
      { vraag: "Een patiënt heeft bloedgroep B Rh⁻. Welk donorbloed kan hij veilig krijgen?", opties: ["B Rh⁻ of O Rh⁻", "B Rh⁺ of O Rh⁺", "A Rh⁻ of O Rh⁻", "alleen AB Rh⁻"], goed: 0,
        waarom: [null, "Rh⁺-bloed heeft antigeen D. Daartegen kan hij anti-D gaan maken.", "Bloed A heeft antigeen A; hij heeft anti-A in zijn plasma.", "Bloed AB heeft antigeen A; hij heeft anti-A in zijn plasma."] },
      { vraag: "Een vrouw met Rh⁻ krijgt voor het eerst Rh⁺-bloed. Wat gebeurt er?", opties: ["Geen directe reactie, maar ze maakt anti-D en geheugencellen; bij een volgende keer volgt wel een reactie.", "Meteen een heftige reactie, omdat ze al anti-D heeft.", "Niets, nu niet en later ook niet.", "Haar eigen rode bloedcellen worden Rh⁺."], goed: 0,
        waarom: [null, "Anti-D heb je niet van nature; dat ontstaat pas na contact.", "Het eerste contact sensibiliseert: een volgende keer volgt wel een reactie.", "Haar eigen cellen veranderen niet: dat is erfelijk bepaald."] },
      { vraag: "Ziekte X heeft R₀ = 3, ziekte Y heeft R₀ = 12. Wat klopt?", opties: ["Voor groepsimmuniteit tegen Y moet een groter deel van de bevolking immuun zijn dan tegen X.", "Voor groepsimmuniteit tegen X moet een groter deel van de bevolking immuun zijn dan tegen Y.", "Voor beide ziekten is de drempel even hoog.", "Tegen Y is groepsimmuniteit niet nodig, want R₀ is groter dan 1."], goed: 0,
        waarom: [null, "Drempel = 1 − 1/R₀: bij X 1 − 1/3 ≈ 67%, bij Y 1 − 1/12 ≈ 92%.", "De drempel hangt af van R₀: hoe hoger R₀, hoe hoger de drempel.", "Juist bij R₀ groter dan 1 groeit een uitbraak; dan is groepsimmuniteit nodig."] },
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Bij het eerste contact met een allergeen maken plasmacellen [[IgE]]. Dat bindt aan [[mestcellen|mestcel]]. Dit eerste contact heet [[sensibilisatie|sensibilisering|sensibiliseren]]. Bij een volgend contact geven de mestcellen [[histamine]] af.",
        uitleg: "IgE op mestcellen; eerste contact = sensibilisatie; tweede contact = histamine." },
      { soort: "invul", vraag: "Vul de ontbrekende woorden in.",
        tekst: "Bloedgroep O heeft [[geen]] antigenen A en B op de rode bloedcellen, en in het plasma anti-[[A]] en anti-[[B]]. Bloedgroep [[AB]] heeft in het plasma geen anti-A en geen anti-B.",
        uitleg: "Je hebt antistoffen tegen de AB0-antigenen die je zelf niet hebt." },
      { soort: "open", vraag: "Iemand met hooikoorts neemt een antihistaminicum. Dat blokkeert de receptoren voor histamine. Leg uit waarom de klachten dan afnemen.",
        punten: [
          { hint: "wat er met de histamine gebeurt", t: "Histamine kan niet binden aan de receptoren.", zoek: [["receptor", "bind", "bindt", "blokk"]] },
          { hint: "het gevolg voor de bloedvaten", t: "De bloedvaten verwijden niet en worden niet doorlaatbaarder: minder zwelling, slijm en jeuk.", zoek: [["bloedvat", "vaten", "doorlaatbaar", "verwijd", "zwelling", "slijm"]] },
        ],
        model: "De mestcellen geven nog steeds histamine af, maar die kan niet binden aan de receptoren op de cellen van de bloedvaten. Daardoor verwijden de bloedvaten niet en worden ze niet doorlaatbaarder: er lekt minder vocht uit en er ontstaat minder zwelling, slijm en jeuk." },
      { soort: "open", vraag: "Een vrouw heeft een nieuwe nier nodig. Leg uit waarom haar broer vaak een betere donor is dan een onbekende donor.",
        punten: [
          { hint: "hoe het MHC-patroon (HLA) ontstaat", t: "HLA-genen (MHC) worden overgeërfd van de ouders.", zoek: [["erf", "gen", "ouders", "familie", "verwant"]] },
          { hint: "het gevolg voor de afweer", t: "Een broer heeft vaker een (vrijwel) gelijk patroon: minder lichaamsvreemd, dus minder afstoting.", zoek: [["gelijk", "lijk", "overeen", "zelfde", "match", "passend", "minder vreemd", "minder lichaamsvreemd"]] },
        ],
        model: "Het patroon van MHC-eiwitten (HLA) wordt bepaald door genen die je van je ouders erft. Broer en zus hebben dezelfde ouders en dus een grotere kans op een (vrijwel) gelijk HLA-patroon. De donorcellen zijn dan minder lichaamsvreemd voor de afweer van de ontvanger, waardoor de kans op afstoting kleiner is." },
      { soort: "zelf", vraag: "Een man met bloedgroep O Rh⁻ heeft nog nooit een transfusie gehad. Na een ongeluk krijgt hij per ongeluk bloed van groep A Rh⁺. Beschrijf met een oorzaak-gevolgketen wat er direct gebeurt. Leg ook uit waarom de resusfactor nu nog geen reactie geeft.",
        criteria: [
          { t: "Anti-A in het plasma van de man bindt aan antigeen A op de rode bloedcellen van de donor.", punten: 1 },
          { t: "De donorcellen klonteren samen en worden afgebroken.", punten: 1 },
          { t: "Gevolg: verstopte kleine bloedvaten, nierschade, minder zuurstoftransport: levensgevaarlijk.", punten: 1 },
          { t: "Resus: hij heeft nog geen anti-D. Het eerste contact met antigeen D leidt pas tot de vorming van anti-D en geheugencellen (sensibilisatie).", punten: 1 },
        ],
        model: "Anti-A in het plasma van de man bindt aan antigeen A op de rode bloedcellen van de donor. De donorcellen klonteren samen en worden afgebroken. De klonten verstoppen kleine bloedvaten en vrijgekomen hemoglobine beschadigt de nieren; er wordt minder zuurstof vervoerd: een levensgevaarlijke transfusiereactie. Tegen antigeen D heeft hij nog geen antistoffen: anti-D heb je niet van nature. Dit eerste contact zet B-cellen aan tot plasmacellen (anti-D) en geheugencellen. Pas bij een volgende transfusie met Rh⁺-bloed volgt een reactie." },
      { soort: "zelf", niveaus: ["vwo"], vraag: "Een leerling is een jaar na een eerste wespensteek opnieuw gestoken en krijgt een grote zwelling. Analyseer de reactie met een oorzaak-gevolgketen van molecuul- tot organismeniveau. Noem bij elke schakel het niveau.",
        criteria: [
          { t: "Molecuul: het allergeen uit het gif bindt aan IgE dat op de mestcellen zit.", punten: 1 },
          { t: "Cel: de mestcellen geven histamine af.", punten: 1 },
          { t: "Weefsel: bloedvaten verwijden en worden doorlaatbaarder; vocht lekt het weefsel in.", punten: 1 },
          { t: "Organisme: zwelling, roodheid en jeuk (bij anafylaxie: bloeddrukdaling in het hele lichaam).", punten: 1 },
        ],
        model: "Molecuul: het allergeen uit het wespengif bindt aan het IgE dat sinds de eerste steek op de mestcellen zit. Cel: de mestcellen geven histamine af. Weefsel: histamine laat de bloedvaten verwijden en de wand doorlaatbaarder worden, waardoor vocht het weefsel in lekt. Organisme: er ontstaat een zwelling met roodheid en jeuk; bij anafylaxie verwijden veel bloedvaten tegelijk en daalt de bloeddruk." },
    ],
  };
  const i = set.uitleg.findIndex((t) => t.id === "afweer");
  set.uitleg.splice(i + 1, 0, thema);
  // In het afweer-onderwerp verwijzen naar dit nieuwe onderwerp in plaats van een korte opsomming
  const afweer = set.uitleg[i];
  const p = afweer.blokken.findIndex((b) => b.kop === "Als de afweer een probleem wordt");
  if (p >= 0) afweer.blokken[p] = { kop: "Als de afweer een probleem wordt", tekst: ["Allergie, bloedtransfusie en orgaantransplantatie staan uitgebreid in het onderwerp **Afweer op het verkeerde doel**."] };

  // ===================================================================
  // 2. Ketens (C21 oorzaak-gevolg)
  // ===================================================================
  set.ketens.push(
    { id: "h-allergie", niveau: "havo", titel: "Hooikoorts", eindterm: "ET16.3", denkwijze: "C21",
      context: "Iemand met een allergie voor graspollen fietst in mei langs een weiland. Hij heeft al eerder last gehad van hooikoorts.",
      begin: "Graspollen komen op het neusslijmvlies.", eind: "Hij niest, heeft een loopneus en jeukende ogen.",
      schakels: [{ t: "Het allergeen uit de pollen bindt aan IgE dat al op de mestcellen zit." }, { t: "De mestcellen geven histamine af." }, { t: "Bloedvaten in het slijmvlies verwijden en worden doorlaatbaarder." }, { t: "Er lekt vocht uit en de slijmklieren maken meer slijm." }],
      afleiders: [
        { t: "Plasmacellen geven histamine af.", waarom: "Histamine komt uit mestcellen. Plasmacellen maken antistoffen." },
        { t: "De pollen vermenigvuldigen zich in het slijmvlies.", waarom: "Pollen zijn geen ziekteverwekker: het eiwit is een onschuldig allergeen." },
        { t: "Macrofagen maken IgE tegen de pollen.", waarom: "IgE wordt door plasmacellen gemaakt, en dat gebeurde al bij het eerste contact." },
      ],
      hint: "Het IgE zit al klaar op de mestcellen. Wat doet een mestcel als het allergeen eraan bindt?" },
    { id: "h-transfusie", niveau: "havo", titel: "Verkeerd bloed", eindterm: "ET16.3", denkwijze: "C21",
      context: "Een patiënt met bloedgroep A krijgt door een vergissing bloed van groep B.",
      begin: "Rode bloedcellen van groep B komen in het bloed van de patiënt.", eind: "De patiënt wordt levensgevaarlijk ziek.",
      schakels: [{ t: "Anti-B in het plasma van de patiënt bindt aan antigeen B op de donorcellen." }, { t: "De donorcellen klonteren samen en worden afgebroken." }, { t: "Klonten verstoppen kleine bloedvaten en vrijgekomen hemoglobine beschadigt de nieren." }, { t: "Er wordt minder zuurstof vervoerd en de bloeddruk daalt." }],
      afleiders: [
        { t: "De patiënt maakt eerst anti-B, omdat hij nooit eerder bloed B heeft gehad.", waarom: "Anti-A en anti-B heb je al vanaf jonge leeftijd, zonder eerder contact. Daarom volgt de reactie meteen." },
        { t: "Cytotoxische T-cellen doden de donorcellen.", waarom: "Hier binden antistoffen (anti-B) aan antigeen B; daardoor klonteren de cellen." },
        { t: "De rode bloedcellen van de patiënt krijgen antigeen B.", waarom: "De eigen cellen veranderen niet: het gaat om de antistoffen van de ontvanger tegen de donorcellen." },
      ],
      hint: "Kijk naar de antistoffen van de ontvanger en de antigenen op de donorcellen." },
    { id: "h-transplantatie", niveau: "havo", titel: "Een donornier", eindterm: "ET16.3", denkwijze: "C21",
      context: "Iemand krijgt een nier van een onbekende donor. Hij slikt (nog) geen medicijnen die de afweer onderdrukken.",
      begin: "De donornier wordt aangesloten op de bloedvaten van de ontvanger.", eind: "De nier wordt afgestoten.",
      schakels: [{ t: "Cytotoxische T-cellen van de ontvanger herkennen de MHC-eiwitten op de donorcellen als lichaamsvreemd." }, { t: "Deze T-cellen worden geactiveerd en delen." }, { t: "T-cellen doden niercellen; ook antistoffen tegen het donorweefsel doen schade." }, { t: "De nier werkt steeds slechter." }],
      afleiders: [
        { t: "De donornier maakt antistoffen tegen de ontvanger.", waarom: "Het is andersom: de afweer van de ontvanger valt de nier aan." },
        { t: "Mestcellen geven histamine af die de nier beschadigt.", waarom: "Dat hoort bij een allergische reactie. Bij afstoting doen T-cellen en antistoffen het werk." },
        { t: "De nier is te groot voor de ontvanger en raakt beschadigd.", waarom: "Afstoting is een afweerreactie: de donorcellen worden als lichaamsvreemd herkend." },
      ],
      hint: "Wat herkent de afweer van de ontvanger op de donorcellen?" },
    { id: "v-allergie", niveau: "vwo", titel: "De tweede wespensteek", eindterm: "ET16.3", denkwijze: "C21",
      context: "Een leerling werd vorig jaar door een wesp gestoken: alleen een klein rood plekje. Nu wordt hij opnieuw gestoken.",
      begin: "Gif met het allergeen komt in de huid.", eind: "Rond de steekplaats ontstaat een grote, rode, jeukende zwelling.",
      schakels: [
        { t: "Het allergeen bindt aan IgE dat sinds de eerste steek op de mestcellen zit.", niv: ["molecuul"] },
        { t: "De mestcellen geven histamine af.", niv: ["cel"] },
        { t: "Histamine bindt aan receptoren op cellen van de bloedvatwand.", niv: ["molecuul", "cel"] },
        { t: "Bloedvaten verwijden en worden doorlaatbaarder; vocht lekt het weefsel in.", niv: ["weefsel", "orgaan"] },
      ],
      afleiders: [
        { t: "Bij de tweede steek maken plasmacellen voor het eerst IgE.", waarom: "IgE is al bij het eerste contact gemaakt (sensibilisatie). Het zit nu klaar op de mestcellen." },
        { t: "Cytotoxische T-cellen doden de mestcellen.", waarom: "Mestcellen worden niet gedood; ze geven histamine af." },
        { t: "Histamine bindt aan het IgE op de mestcellen.", waarom: "Het allergeen bindt aan IgE. Histamine bindt aan receptoren op andere cellen." },
      ],
      hint: "Begin op molecuulniveau bij het IgE op de mestcel en zoom dan uit." },
    { id: "v-transfusie", niveau: "vwo", titel: "Verkeerd bloed", eindterm: "ET16.3", denkwijze: "C21",
      context: "Een patiënt met bloedgroep A krijgt door een vergissing bloed van groep B.",
      begin: "Rode bloedcellen van groep B komen in het bloed van de patiënt.", eind: "De patiënt wordt levensgevaarlijk ziek.",
      schakels: [
        { t: "Anti-B in het plasma van de ontvanger bindt aan antigeen B op de donorcellen.", niv: ["molecuul"] },
        { t: "De donorcellen klonteren samen (agglutinatie) en worden afgebroken (hemolyse).", niv: ["cel"] },
        { t: "Klonten verstoppen kleine bloedvaten; vrijgekomen hemoglobine beschadigt de nieren.", niv: ["orgaan", "weefsel"] },
        { t: "Er wordt minder zuurstof vervoerd en de bloeddruk daalt.", niv: ["organisme"] },
      ],
      afleiders: [
        { t: "De ontvanger maakt eerst anti-B na contact met het vreemde bloed.", waarom: "Anti-A en anti-B zijn er al vanaf jonge leeftijd. Daarom volgt de reactie meteen." },
        { t: "Cytotoxische T-cellen herkennen vreemd MHC-I op de rode bloedcellen.", waarom: "Rode bloedcellen hebben geen kern en vrijwel geen MHC-I. Hier binden antistoffen aan antigeen B." },
        { t: "Antigeen B is een eiwit dat door de ribosomen van de donorcel wordt gemaakt.", waarom: "Antigeen A en B zijn suikerketens op het membraan; een rode bloedcel heeft bovendien geen ribosomen meer." },
      ],
      hint: "Molecuul: welke antistof bindt aan welk antigeen? Volg daarna de gevolgen naar cel, orgaan en organisme." },
    { id: "v-transplantatie", niveau: "vwo", titel: "Afstoting van een donornier", eindterm: "ET16.3", denkwijze: "C21",
      context: "Iemand krijgt een nier van een onbekende donor en slikt (nog) geen afweeronderdrukkers.",
      begin: "De donornier wordt aangesloten op de bloedvaten van de ontvanger.", eind: "De nier wordt afgestoten.",
      schakels: [
        { t: "De donorcellen dragen MHC-I (HLA) dat afwijkt van dat van de ontvanger.", niv: ["molecuul"] },
        { t: "Cytotoxische T-cellen met een passende receptor binden aan dit vreemde MHC-I en worden geactiveerd.", niv: ["molecuul", "cel"] },
        { t: "Geactiveerde Tc-cellen delen en doden niercellen.", niv: ["cel", "weefsel"] },
        { t: "De nier functioneert steeds slechter.", niv: ["orgaan"] },
      ],
      afleiders: [
        { t: "Het MHC-I van de donorcellen wordt door plasmacellen gemaakt.", waarom: "MHC-I wordt door de donorcellen zelf gemaakt; de genen bepalen het patroon." },
        { t: "Mestcellen geven histamine af die de niercellen doodt.", waarom: "Histamine hoort bij een allergische reactie. Bij afstoting doden Tc-cellen de niercellen." },
        { t: "T-helpercellen herkennen het antigeen op MHC-I van de niercellen.", waarom: "Antigeen op MHC-I wordt herkend door cytotoxische T-cellen." },
      ],
      hint: "Begin bij het MHC-I op de donorcellen en volg de cytotoxische T-cellen." },
  );

  // ===================================================================
  // 3. Rekenen: R0 en groepsimmuniteit (vwo, verbreding vanuit het vraagstuk)
  // ===================================================================
  const nl = (x, d = 1) => x.toLocaleString("nl-NL", { maximumFractionDigits: d });
  set.rekenen.push({
    id: "r-r0-havo", niveaus: ["havo"], titel: "Groepsimmuniteit en R₀", denkwijze: "C22 · E40",
    maak(r) {
      const ziekten = [["mazelen", 15], ["waterpokken", 10], ["bof", 5], ["rodehond", 6], ["griep", 2], ["polio", 6], ["kinkhoest", 15]];
      const [naam, R0] = r.kies(ziekten);
      if (r.kies([true, false])) {
        const drempel = 1 - 1 / R0;
        return { context: `Bij ${naam} besmet één zieke in een bevolking zonder immuniteit gemiddeld ${R0} anderen (R₀ ≈ ${R0}).`, vraag: "Bereken welk percentage van de bevolking immuun moet zijn voor groepsimmuniteit. Rond af op een heel getal.", soort: "getal", antwoord: Math.round(drempel * 100), marge: 0.6, eenheid: "%",
          uitleg: ["Drempel = 1 − 1/R₀.", `1 − 1/${R0} = 1 − ${nl(1 / R0, 3)} = ${nl(drempel, 3)}.`, `Dat is ongeveer ${Math.round(drempel * 100)}% van de bevolking.`] };
      }
      const [a, b] = r.kies([[["griep", 2], ["mazelen", 15]], [["bof", 5], ["kinkhoest", 15]], [["griep", 2], ["waterpokken", 10]], [["rodehond", 6], ["mazelen", 15]]]);
      const omdraai = r.kies([true, false]), x = omdraai ? b : a, y = omdraai ? a : b, hoog = x[1] > y[1] ? x : y;
      return { soort: "mc", context: `${x[0][0].toUpperCase() + x[0].slice(1)} heeft R₀ ≈ ${x[1]}; ${y[0]} heeft R₀ ≈ ${y[1]}.`, vraag: "Voor welke ziekte moet een groter deel van de bevolking immuun zijn om een uitbraak te voorkomen?",
        opties: [hoog[0], hoog === x ? y[0] : x[0], "voor beide even groot", "dat hangt niet van R₀ af"], goed: 0,
        waarom: [null, "Drempel = 1 − 1/R₀: hoe hoger R₀, hoe groter het deel dat immuun moet zijn.", "De drempel hangt af van R₀, en die verschilt.", "De drempel = 1 − 1/R₀ hangt juist van R₀ af."],
        uitleg: [`Drempel ${x[0]}: 1 − 1/${x[1]} ≈ ${Math.round((1 - 1 / x[1]) * 100)}%.`, `Drempel ${y[0]}: 1 − 1/${y[1]} ≈ ${Math.round((1 - 1 / y[1]) * 100)}%.`, "Hoe besmettelijker een ziekte (hogere R₀), hoe meer mensen immuun moeten zijn."] };
    },
  }, {
    id: "r-r0", niveaus: ["vwo"], titel: "Groepsimmuniteit en R₀", denkwijze: "C22 · E40",
    maak(r) {
      const R0 = r.kies([4, 5, 6, 8, 10, 12, 15]), E = r.kies([0.8, 0.85, 0.9, 0.95, 0.97]);
      const drempel = 1 - 1 / R0, type = r.kies(["drempel", "graad", "reff"]);
      const ctx = `Een virus heeft R₀ = ${R0}. Er is een vaccin met een effectiviteit van ${nl(E * 100, 0)}% (E = ${nl(E, 2)}).`;
      if (type === "drempel") return { context: ctx, vraag: "Bereken welk percentage van de bevolking immuun moet zijn om een uitbraak te voorkomen. Rond af op één decimaal.", soort: "getal", antwoord: Math.round(drempel * 1000) / 10, marge: 0.15, eenheid: "%",
        uitleg: ["Drempel = 1 − 1/R₀.", `1 − 1/${R0} = 1 − ${nl(1 / R0, 3)} = ${nl(drempel, 3)}.`, `Dat is ${nl(drempel * 100, 1)}% van de bevolking.`] };
      if (type === "graad" && drempel / E < 1) return { context: ctx, vraag: "Bereken de minimale vaccinatiegraad (in %) om groepsimmuniteit te bereiken. Rond af op één decimaal.", soort: "getal", antwoord: Math.round((drempel / E) * 1000) / 10, marge: 0.15, eenheid: "%",
        uitleg: [`Drempel = 1 − 1/${R0} = ${nl(drempel, 3)}.`, "Niet iedere gevaccineerde is immuun: deel door de effectiviteit.", `${nl(drempel, 3)} ÷ ${nl(E, 2)} = ${nl(drempel / E, 3)} → ${nl((drempel / E) * 100, 1)}%.`] };
      const p = r.kies([0.7, 0.75, 0.8, 0.85, 0.9]), reff = R0 * (1 - p * E);
      return { context: ctx + ` De vaccinatiegraad is ${nl(p * 100, 0)}%.`, vraag: "Bereken R_eff. Rond af op twee decimalen.", soort: "getal", antwoord: Math.round(reff * 100) / 100, marge: 0.015, eenheid: "",
        uitleg: ["R_eff = R₀ × (1 − p × E).", `Aandeel vatbaar: 1 − ${nl(p, 2)} × ${nl(E, 2)} = ${nl(1 - p * E, 4)}.`, `R_eff = ${R0} × ${nl(1 - p * E, 4)} = ${nl(reff, 2)}.`, reff > 1 ? "R_eff > 1: een uitbraak kan groeien." : "R_eff < 1: een uitbraak dooft uit."] };
    },
  });
})();
