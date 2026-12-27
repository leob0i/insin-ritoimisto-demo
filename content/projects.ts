import type { L } from "@/lib/i18n";
import type { ServiceId } from "./services";

type Part = { title: L; text: L };
export type Project = {
  id: "kutomo" | "puukerrostalo" | "rinnetalo" | "terashalli";
  no: number; service: ServiceId; slug: L; name: L; kind: L; lead: L;
  /** Kuvat: <image>-d.webp = valmis, <image>-f.webp = runko, d-<image>.webp = detalji */
  image: string; alt: L;
  facts: { label: L; value: L }[];
  start: L; solution: L;
  /** Numerot rungon kuvassa. Paikat ovat tiedostossa points.ts samassa järjestyksessä. */
  parts: Part[];
  detail: Part;
  /** Toimiston työvaiheet aikajärjestyksessä. */
  work: (Part & { output: L })[];
};

const f = {
  size: { fi: "Laajuus", en: "Size", sv: "Storlek" },
  frame: { fi: "Runko", en: "Structure", sv: "Stomme" },
  base: { fi: "Perustus", en: "Foundation", sv: "Grund" },
  role: { fi: "Tehtävämme", en: "Our role", sv: "Vår uppgift" },
};

export const projects: Project[] = [
  {
    id: "kutomo", no: 1, service: "repair", image: "mill",
    slug: { fi: "kutomo", en: "the-mill", sv: "vaveriet" },
    name: { fi: "Kutomo", en: "The Mill", sv: "Väveriet" },
    kind: { fi: "Vanha tehdas toimistoiksi", en: "Old factory turned into offices", sv: "Gammal fabrik blev kontor" },
    lead: {
      fi: "Punatiilinen kutomo sai uuden elämän toimistoina. Vanha runko jäi kantamaan, ja uusi teräs auttaa vain siellä, missä sitä tarvitaan.",
      en: "A red-brick weaving mill found a new life as offices. The old structure still carries the building, and new steel helps only where it is needed.",
      sv: "Ett väveri i rött tegel fick nytt liv som kontor. Den gamla stommen bär fortfarande, och nytt stål hjälper bara till där det behövs.",
    },
    alt: { fi: "Pienoismalli kolmikerroksisesta tiilitehtaasta, jonka päädyssä on lasinen laajennus", en: "Scale model of a three-storey brick mill with a glass extension at one end", sv: "Modell av en tegelfabrik i tre våningar med en glasad tillbyggnad på gaveln" },
    facts: [
      { label: f.size, value: { fi: "1 940 m², 3 kerrosta", en: "1,940 m², 3 storeys", sv: "1 940 m², 3 våningar" } },
      { label: f.frame, value: { fi: "Tiili, valurauta, puu ja uusi teräs", en: "Brick, cast iron, timber and new steel", sv: "Tegel, gjutjärn, trä och nytt stål" } },
      { label: f.base, value: { fi: "Kivimuuri, vahvistettu porapaaluilla", en: "Stone walls strengthened with drilled piles", sv: "Stenmur förstärkt med borrade pålar" } },
      { label: f.role, value: { fi: "Kuntoselvitys ja korjaussuunnittelu", en: "Condition survey and repair design", sv: "Tillståndsbedömning och ombyggnadskonstruktion" } },
    ],
    start: {
      fi: "Tehtaasta ei ollut luotettavia piirustuksia. Lattiat oli tehty kutomakoneille, mutta kukaan ei tiennyt, paljonko pilarit vielä kestävät. Uudet käyttäjät tarvitsivat hissin, portaat ja avaran aulan.",
      en: "There were no reliable drawings of the mill. The floors were built for looms, but nobody knew how much the columns could still carry. The new users needed a lift, stairs and an open lobby.",
      sv: "Det fanns inga pålitliga ritningar av fabriken. Golven var byggda för vävstolar, men ingen visste hur mycket pelarna ännu tålde. De nya användarna behövde hiss, trappor och en öppen entréhall.",
    },
    solution: {
      fi: "Mittasimme rungon ja laskimme sen uudelleen. Suurin osa kelpasi sellaisenaan. Aulan kohdalla kuormat siirrettiin uusille teräspalkeille, ja portaat sekä hissi sijoitettiin omilla paaluillaan seisovaan laajennukseen, joka ei kuormita vanhaa taloa.",
      en: "We measured the structure and recalculated it. Most of it was good as it stood. At the lobby the loads move to new steel beams, and the stairs and lift went into an extension that stands on its own piles and puts no load on the old building.",
      sv: "Vi mätte upp stommen och räknade om den. Det mesta dög som det var. Vid entréhallen flyttades lasterna till nya stålbalkar, och trappor och hiss placerades i en tillbyggnad på egna pålar som inte belastar det gamla huset.",
    },
    parts: [
      { title: { fi: "Uusi teräsrunko", en: "New steel frame", sv: "Ny stålstomme" }, text: { fi: "Laajennus seisoo omillaan. Ristikkäiset siteet pitävät sen pystyssä tuulessa.", en: "The extension stands on its own. Crossed braces keep it stable in the wind.", sv: "Tillbyggnaden står för sig själv. Korsade stag håller den stabil i vind." } },
      { title: { fi: "Kattotuolit säilyivät", en: "The roof trusses stayed", sv: "Takstolarna bevarades" }, text: { fi: "Vanhat puiset kattotuolit tarkastettiin yksitellen ja vaurioituneet päät uusittiin.", en: "Each old timber truss was inspected, and the damaged ends were replaced.", sv: "Varje gammal takstol i trä undersöktes och skadade ändar byttes ut." } },
      { title: { fi: "Vahvistetut pilarit", en: "Strengthened columns", sv: "Förstärkta pelare" }, text: { fi: "Punaiset osat ovat uutta terästä. Ne kantavat aulan yläpuoliset kerrokset.", en: "The red parts are new steel. They carry the floors above the lobby.", sv: "De röda delarna är nytt stål. De bär våningarna ovanför entréhallen." } },
      { title: { fi: "Kantava tiiliseinä", en: "Load-bearing brick wall", sv: "Bärande tegelvägg" }, text: { fi: "Ulkoseinä on osa runkoa. Siksi ikkuna-aukkoja ei suurennettu.", en: "The outer wall is part of the structure, so the window openings were not enlarged.", sv: "Ytterväggen är en del av stommen. Därför förstorades inte fönsteröppningarna." } },
      { title: { fi: "Porapaalut kallioon", en: "Piles drilled to bedrock", sv: "Pålar borrade till berg" }, text: { fi: "Poraaminen tärisyttää vähän, joten vanhat muurit pysyivät ehjinä.", en: "Drilling causes little vibration, so the old walls stayed intact.", sv: "Borrning ger små vibrationer, så de gamla murarna förblev hela." } },
    ],
    detail: {
      title: { fi: "Uusi tukee vanhaa", en: "New supports old", sv: "Nytt stöder gammalt" },
      text: {
        fi: "Teräskaulus puristuu valurautapilarin ympärille pulteilla. Pilaria ei tarvitse porata tai hitsata, ja liitoksen voi myöhemmin purkaa.",
        en: "The steel collar clamps around the cast-iron column with bolts. The column needs no drilling or welding, and the joint can be taken apart later.",
        sv: "Stålkragen kläms runt gjutjärnspelaren med bultar. Pelaren behöver varken borras eller svetsas, och förbandet kan tas isär senare.",
      },
    },
    work: [
      { title: { fi: "Selvitys", en: "Survey", sv: "Undersökning" }, text: { fi: "Mittasimme rungon, avasimme rakenteita ja otimme näytteet puusta ja tiilestä.", en: "We measured the structure, opened it up and took samples of the timber and brick.", sv: "Vi mätte stommen, öppnade konstruktioner och tog prover på trä och tegel." }, output: { fi: "Mittamalli ja kuntoraportti", en: "Measured model and condition report", sv: "Uppmätt modell och tillståndsrapport" } },
      { title: { fi: "Laskenta", en: "Calculations", sv: "Beräkning" }, text: { fi: "Laskimme vanhan rungon uusilla kuormilla ja rajasimme vahvistukset aulan alueelle.", en: "We checked the old structure against the new loads and limited strengthening to the lobby.", sv: "Vi räknade den gamla stommen med nya laster och begränsade förstärkningarna till entréhallen." }, output: { fi: "Rakennelaskelmat ja vahvistussuunnitelma", en: "Calculations and strengthening plan", sv: "Beräkningar och förstärkningsplan" } },
      { title: { fi: "Suunnitelmat", en: "Drawings", sv: "Ritningar" }, text: { fi: "Piirsimme tuennan, työjärjestyksen ja jokaisen liitoksen, jossa uusi kohtaa vanhan.", en: "We drew the temporary supports, the order of work and every joint where new meets old.", sv: "Vi ritade stämpning, arbetsordning och varje förband där nytt möter gammalt." }, output: { fi: "Lupa- ja työpiirustukset", en: "Permit and working drawings", sv: "Bygglovs- och arbetsritningar" } },
      { title: { fi: "Työmaa", en: "On site", sv: "Byggplats" }, text: { fi: "Kävimme paikalla aina, kun vanhoista rakenteista paljastui jotain uutta.", en: "We visited whenever the old structure revealed something new.", sv: "Vi besökte bygget varje gång något nytt upptäcktes i den gamla stommen." }, output: { fi: "Tarkastusmuistiot ja päivitetyt kuvat", en: "Inspection notes and updated drawings", sv: "Kontrollprotokoll och uppdaterade ritningar" } },
    ],
  },
  {
    id: "puukerrostalo", no: 2, service: "building", image: "timber",
    slug: { fi: "puukerrostalo", en: "timber-block", sv: "trahuset" },
    name: { fi: "Puukerrostalo", en: "Timber Block", sv: "Trähuset" },
    kind: { fi: "Kuusikerroksinen asuintalo", en: "Six-storey apartment building", sv: "Bostadshus i sex våningar" },
    lead: {
      fi: "Viisi kerrosta massiivipuuta betonisen katutason päällä. Runko nousi elementteinä, ja puu saa näkyä myös asunnoissa.",
      en: "Five storeys of solid timber on a concrete ground floor. The structure went up as prefabricated panels, and the timber stays visible inside the homes.",
      sv: "Fem våningar massivträ på en bottenvåning i betong. Stommen restes av prefabricerade element, och träet syns även inne i lägenheterna.",
    },
    alt: { fi: "Pienoismalli kuusikerroksisesta puuverhoillusta kerrostalosta, jossa on parvekkeet ja aurinkopaneelit", en: "Scale model of a six-storey timber-clad apartment building with balconies and solar panels", sv: "Modell av ett träklätt flerbostadshus i sex våningar med balkonger och solpaneler" },
    facts: [
      { label: f.size, value: { fi: "2 180 m², 6 kerrosta", en: "2,180 m², 6 storeys", sv: "2 180 m², 6 våningar" } },
      { label: f.frame, value: { fi: "CLT-levyt, betoninen katutaso ja porras", en: "CLT panels, concrete ground floor and stair core", sv: "CLT-skivor, bottenvåning och trapphus i betong" } },
      { label: f.base, value: { fi: "Teräsbetonipaalut", en: "Precast concrete piles", sv: "Betongpålar" } },
      { label: f.role, value: { fi: "Päärakennesuunnittelu ja tietomalli", en: "Lead structural design and BIM", sv: "Ansvarig konstruktion och BIM" } },
    ],
    start: {
      fi: "Rakennuttaja halusi puurungon, mutta pelkäsi askelääniä ja paloturvallisuuden hintaa. Katutasoon tarvittiin avointa liiketilaa, jota puuseinien jako ei olisi sallinut.",
      en: "The developer wanted a timber structure but worried about footstep noise and the cost of fire safety. The ground floor needed open commercial space that the timber wall layout would not have allowed.",
      sv: "Byggherren ville ha en trästomme men oroade sig för stegljud och kostnaden för brandskydd. I bottenvåningen behövdes öppna lokaler, vilket träväggarnas indelning inte skulle ha tillåtit.",
    },
    solution: {
      fi: "Teimme katutasosta betonisen, jolloin liiketilat saivat leveän jaon. Sen päällä samat seinälinjat toistuvat kerroksesta toiseen, ja kuormat kulkevat suoraan alas. Betoninen porrashuone jäykistää koko talon.",
      en: "We made the ground floor concrete, which gave the shops wide bays. Above it the same wall lines repeat on every floor, so loads travel straight down. The concrete stair core braces the whole building.",
      sv: "Vi gjorde bottenvåningen i betong, vilket gav lokalerna bred indelning. Ovanför upprepas samma väggar på varje våning, så att lasterna går rakt ner. Trapphuset i betong stabiliserar hela huset.",
    },
    parts: [
      { title: { fi: "Porrashuone jäykistää", en: "The stair core braces", sv: "Trapphuset stabiliserar" }, text: { fi: "Betonikuilu ottaa vastaan tuulen ja toimii samalla poistumistienä.", en: "The concrete shaft resists the wind and doubles as the escape route.", sv: "Betongschaktet tar upp vinden och är samtidigt utrymningsväg." } },
      { title: { fi: "CLT-seinät", en: "CLT walls", sv: "CLT-väggar" }, text: { fi: "Ristiinliimatut levyt ovat samalla seinä ja runko, joten erillisiä pilareita ei tarvita.", en: "Cross-laminated panels are both wall and structure, so no separate columns are needed.", sv: "Korslimmade skivor är både vägg och stomme, så inga separata pelare behövs." } },
      { title: { fi: "Parvekkeet omilla jaloillaan", en: "Balconies on their own legs", sv: "Balkonger på egna ben" }, text: { fi: "Liimapuupilarit kantavat parvekkeet, eikä kylmää läpivientiä synny seinään.", en: "Glulam posts carry the balconies, so there is no cold bridge through the wall.", sv: "Limträpelare bär balkongerna, så det blir ingen köldbrygga genom väggen." } },
      { title: { fi: "Betoninen katutaso", en: "Concrete ground floor", sv: "Bottenvåning i betong" }, text: { fi: "Paksu laatta kerää puukerrosten kuormat ja siirtää ne harvemmille seinille.", en: "A thick slab gathers the loads from the timber floors and moves them to fewer walls.", sv: "En tjock platta samlar lasterna från trävåningarna och för dem till färre väggar." } },
      { title: { fi: "Paalut kantavaan pohjaan", en: "Piles to firm ground", sv: "Pålar till fast botten" }, text: { fi: "Kevyt puurunko säästi paaluja verrattuna betonitaloon.", en: "The light timber structure needed fewer piles than a concrete building would have.", sv: "Den lätta trästommen krävde färre pålar än ett betonghus." } },
    ],
    detail: {
      title: { fi: "Kerros, jonka läpi ei kuulu", en: "A floor that keeps quiet", sv: "Ett golv som håller tyst" },
      text: {
        fi: "Musta joustokaista katkaisee äänen seinän ja välipohjan välissä. Sininen eriste ja kelluva laatta vaimentavat askeleet.",
        en: "The black resilient strip breaks the path of sound between wall and floor. The blue insulation and floating screed soften footsteps.",
        sv: "Den svarta elastiska remsan bryter ljudets väg mellan vägg och bjälklag. Den blå isoleringen och den flytande plattan dämpar steg.",
      },
    },
    work: [
      { title: { fi: "Runkovertailu", en: "Comparing structures", sv: "Jämförelse av stommar" }, text: { fi: "Laskimme kolme vaihtoehtoa ja vertasimme hintaa, päästöjä ja työmaan kestoa.", en: "We worked out three options and compared cost, emissions and time on site.", sv: "Vi räknade på tre alternativ och jämförde kostnad, utsläpp och byggtid." }, output: { fi: "Vertailu päätöksen pohjaksi", en: "Comparison to base the decision on", sv: "Jämförelse som beslutsunderlag" } },
      { title: { fi: "Yhteensovitus", en: "Coordination", sv: "Samordning" }, text: { fi: "Kokosimme mallit viikoittain ja ratkaisimme törmäykset ennen kuin ne ehtivät työmaalle.", en: "We combined the models every week and solved clashes before they reached the site.", sv: "Vi sammanförde modellerna varje vecka och löste krockar innan de nådde bygget." }, output: { fi: "Yhteensovitettu tietomalli", en: "Coordinated BIM model", sv: "Samordnad BIM-modell" } },
      { title: { fi: "Elementit", en: "Panels", sv: "Element" }, text: { fi: "Piirsimme jokaisen levyn aukkoineen, jotta tehdas sai työstää ne suoraan.", en: "We drew every panel with its openings so the factory could cut them directly.", sv: "Vi ritade varje skiva med öppningar så att fabriken kunde bearbeta dem direkt." }, output: { fi: "Elementtikuvat ja asennusjärjestys", en: "Panel drawings and erection sequence", sv: "Elementritningar och monteringsordning" } },
      { title: { fi: "Asennus", en: "Erection", sv: "Montering" }, text: { fi: "Tarkastimme ensimmäisen kerroksen liitokset paikan päällä yhdessä asentajien kanssa.", en: "We inspected the joints of the first timber floor on site together with the installers.", sv: "Vi kontrollerade förbanden i första trävåningen på plats tillsammans med montörerna." }, output: { fi: "Tarkastettu mallikerros", en: "Approved sample floor", sv: "Godkänd provvåning" } },
    ],
  },
  {
    id: "rinnetalo", no: 3, service: "home", image: "house",
    slug: { fi: "rinnetalo", en: "hillside-house", sv: "sluttningshuset" },
    name: { fi: "Rinnetalo", en: "Hillside House", sv: "Sluttningshuset" },
    kind: { fi: "Omakotitalo rinteessä", en: "House on a slope", sv: "Villa på en sluttning" },
    lead: {
      fi: "Perhe osti tontin, jota oli kutsuttu mahdottomaksi. Talo tehtiin rinteen ehdoilla, ja alakerrasta tuli sen paras huone.",
      en: "A family bought a plot others had called impossible. The house follows the slope, and the lower floor became its best room.",
      sv: "En familj köpte en tomt som hade kallats omöjlig. Huset följer sluttningen, och nedervåningen blev det bästa rummet.",
    },
    alt: { fi: "Pienoismalli kaksikerroksisesta tummasta omakotitalosta, joka on osittain rinteen sisällä", en: "Scale model of a dark two-storey house set partly into a slope", sv: "Modell av en mörk villa i två våningar som delvis ligger inne i sluttningen" },
    facts: [
      { label: f.size, value: { fi: "230 m², 2 kerrosta", en: "230 m², 2 storeys", sv: "230 m², 2 våningar" } },
      { label: f.frame, value: { fi: "Puurunko betonisen alakerran päällä", en: "Timber frame on a concrete lower floor", sv: "Trästomme på en nedervåning i betong" } },
      { label: f.base, value: { fi: "Anturat suoraan kalliolla", en: "Footings directly on bedrock", sv: "Grundsulor direkt på berg" } },
      { label: f.role, value: { fi: "Kaikki rakennesuunnitelmat", en: "All structural design", sv: "All konstruktion" } },
    ],
    start: {
      fi: "Tontti nousee kolme metriä talon matkalla, ja kallio on lähellä pintaa. Perhe halusi suuret ikkunat alas ja yhtenäisen katon ilman väliseiniä ylös.",
      en: "The ground rises three metres from the front of the house to the back, and bedrock lies close to the surface. The family wanted large windows downstairs and an open roof without partition walls upstairs.",
      sv: "Marken stiger tre meter över husets djup, och berget ligger nära ytan. Familjen ville ha stora fönster nere och ett öppet tak utan mellanväggar uppe.",
    },
    solution: {
      fi: "Betoninen alakerta toimii tukimuurina ja pitää rinteen paikallaan. Yläkerta on kevyttä puuta, joka työntyy hieman ulos ja varjostaa alakerran ikkunoita. Harjapalkki kantaa katon, joten huoneet saivat jäädä avoimiksi.",
      en: "The concrete lower floor works as a retaining wall and holds back the slope. The upper floor is light timber that projects slightly and shades the windows below. A ridge beam carries the roof, so the rooms could stay open.",
      sv: "Nedervåningen i betong fungerar som stödmur och håller sluttningen på plats. Övervåningen är av lätt trä som skjuter ut en aning och skuggar fönstren under. En nockbalk bär taket, så rummen kunde förbli öppna.",
    },
    parts: [
      { title: { fi: "Harjapalkki", en: "Ridge beam", sv: "Nockbalk" }, text: { fi: "Yksi liimapuupalkki kantaa katon. Siksi yläkerrassa ei ole kantavia väliseiniä.", en: "One glulam beam carries the roof, so the upper floor has no load-bearing partitions.", sv: "En limträbalk bär taket. Därför finns inga bärande mellanväggar på övervåningen." } },
      { title: { fi: "Terassi pilareilla", en: "Terrace on posts", sv: "Terrass på stolpar" }, text: { fi: "Terassi seisoo omilla perustuksillaan, joten routa ei liikuta taloa sen mukana.", en: "The terrace has its own foundations, so frost movement does not affect the house.", sv: "Terrassen har egen grund, så tjälrörelser påverkar inte huset." } },
      { title: { fi: "Ulkoneva välipohja", en: "Projecting floor", sv: "Utkragande bjälklag" }, text: { fi: "Lattiapalkit jatkuvat seinän yli ja tekevät alakerran ikkunoille lipan.", en: "The floor joists run past the wall and form a canopy over the windows below.", sv: "Golvbjälkarna fortsätter förbi väggen och bildar ett skärmtak över fönstren." } },
      { title: { fi: "Alakerta tukimuurina", en: "Lower floor as retaining wall", sv: "Nedervåning som stödmur" }, text: { fi: "Teräsbetoniseinät ottavat vastaan rinteen paineen kolmelta sivulta.", en: "Reinforced concrete walls resist the pressure of the slope on three sides.", sv: "Väggar i armerad betong tar upp trycket från sluttningen på tre sidor." } },
      { title: { fi: "Antura kalliolla", en: "Footing on rock", sv: "Sula på berg" }, text: { fi: "Perustus seuraa kallion pintaa, joten louhintaa tarvittiin vain vähän.", en: "The foundation follows the rock surface, so little blasting was needed.", sv: "Grunden följer bergets yta, så det behövdes bara lite sprängning." } },
    ],
    detail: {
      title: { fi: "Harja, joka näkyy", en: "A ridge on show", sv: "En nock som får synas" },
      text: {
        fi: "Palkki jäi näkyviin olohuoneen kattoon. Siksi kiinnikkeet suunniteltiin siisteiksi, ja kirvesmies sai niistä mitat valmiina.",
        en: "The beam stays visible in the living room ceiling. We designed neat fixings and gave the carpenter ready measurements for them.",
        sv: "Balken syns i vardagsrummets tak. Därför ritade vi prydliga beslag och gav snickaren färdiga mått.",
      },
    },
    work: [
      { title: { fi: "Tontilla", en: "On the plot", sv: "På tomten" }, text: { fi: "Kävimme tontilla ennen kuin mitään oli piirretty ja luimme pohjatutkimuksen yhdessä perheen kanssa.", en: "We visited before anything was drawn and went through the ground survey with the family.", sv: "Vi besökte tomten innan något var ritat och gick igenom markundersökningen med familjen." }, output: { fi: "Perustustapa ja hinta-arvio", en: "Foundation method and cost estimate", sv: "Grundläggningssätt och kostnadsuppskattning" } },
      { title: { fi: "Rungon suunnittelu", en: "Designing the frame", sv: "Stommen" }, text: { fi: "Sovimme arkkitehdin kanssa palkkien paikat niin, että huonekorkeus säilyi.", en: "We agreed beam positions with the architect so the ceiling height was kept.", sv: "Vi kom överens med arkitekten om balkarnas lägen så att takhöjden bevarades." }, output: { fi: "Rakennepiirustukset luvitukseen", en: "Structural drawings for the permit", sv: "Konstruktionsritningar för bygglovet" } },
      { title: { fi: "Kirvesmiehen kuvat", en: "Drawings for the carpenter", sv: "Snickarens ritningar" }, text: { fi: "Piirsimme liitokset isossa mittakaavassa ja kokosimme puutavaran listaksi.", en: "We drew the joints at large scale and put the timber into a list.", sv: "Vi ritade förbanden i stor skala och sammanställde virket i en lista." }, output: { fi: "Detaljit ja materiaaliluettelo", en: "Details and material list", sv: "Detaljer och materiallista" } },
      { title: { fi: "Rakentaminen", en: "Construction", sv: "Byggtiden" }, text: { fi: "Vastasimme kysymyksiin puhelimitse ja tarkastimme raudoituksen ennen valua.", en: "We answered questions by phone and checked the reinforcement before the concrete was poured.", sv: "Vi svarade på frågor per telefon och kontrollerade armeringen före gjutningen." }, output: { fi: "Raudoituksen tarkastus", en: "Reinforcement inspection", sv: "Armeringskontroll" } },
    ],
  },
  {
    id: "terashalli", no: 4, service: "hall", image: "hall",
    slug: { fi: "terashalli", en: "steel-hall", sv: "stalhallen" },
    name: { fi: "Teräshalli", en: "Steel Hall", sv: "Stålhallen" },
    kind: { fi: "Tuotantohalli nosturilla", en: "Production hall with a crane", sv: "Produktionshall med kran" },
    lead: {
      fi: "Konepaja tarvitsi tilan, jonka läpi voi ajaa ja jossa voi nostaa missä tahansa. Lattialla ei ole yhtään pilaria.",
      en: "An engineering workshop needed a space you can drive through and lift anywhere in. There is not a single column on the floor.",
      sv: "En mekanisk verkstad behövde en lokal att köra genom och lyfta var som helst i. Det finns inte en enda pelare på golvet.",
    },
    alt: { fi: "Pienoismalli vaaleasta teollisuushallista, jossa on kaksi nosto-ovea ja lasinen sisäänkäynti", en: "Scale model of a light-coloured industrial hall with two overhead doors and a glazed entrance", sv: "Modell av en ljus industrihall med två portar och en glasad entré" },
    facts: [
      { label: f.size, value: { fi: "850 m², 25 × 34 m", en: "850 m², 25 × 34 m", sv: "850 m², 25 × 34 m" } },
      { label: f.frame, value: { fi: "Teräspilarit ja ristikot", en: "Steel columns and trusses", sv: "Stålpelare och fackverk" } },
      { label: f.base, value: { fi: "Paaluanturat ja maanvarainen laatta", en: "Pile caps and a ground slab", sv: "Pålfundament och platta på mark" } },
      { label: f.role, value: { fi: "Runko, perustukset ja konepajakuvat", en: "Structure, foundations and workshop drawings", sv: "Stomme, grund och verkstadsritningar" } },
    ],
    start: {
      fi: "Vanhassa hallissa pilarit olivat tiellä ja nosturi ylsi vain puoleen lattiasta. Tuotanto ei saanut pysähtyä muuton ajaksi, joten uuden rungon piti nousta nopeasti.",
      en: "In the old hall the columns got in the way and the crane covered only half the floor. Production could not stop during the move, so the new structure had to go up fast.",
      sv: "I den gamla hallen stod pelarna i vägen och kranen nådde bara halva golvet. Produktionen fick inte stanna under flytten, så den nya stommen måste resas snabbt.",
    },
    solution: {
      fi: "Ristikot ylittävät hallin yhdellä jännevälillä. Pilarit mitoitettiin kantamaan sekä katto että nosturirata, joten erillistä nosturirunkoa ei tarvittu. Kaikki työmaan liitokset tehtiin pulteilla.",
      en: "The trusses cross the hall in a single span. The columns were sized to carry both the roof and the crane track, so no separate crane structure was needed. Every site joint is bolted.",
      sv: "Fackverken spänner över hallen utan mellanstöd. Pelarna dimensionerades för både taket och kranbanan, så ingen separat kranstomme behövdes. Alla förband på plats är skruvade.",
    },
    parts: [
      { title: { fi: "Ristikko 25 metrin matkalla", en: "Truss across 25 metres", sv: "Fackverk över 25 meter" }, text: { fi: "Kolmioista koottu palkki on kevyt mutta jäykkä, ja talotekniikka mahtuu sen läpi.", en: "A beam made of triangles is light but stiff, and services can run through it.", sv: "En balk av trianglar är lätt men styv, och installationerna ryms genom den." } },
      { title: { fi: "Nosturi", en: "Crane", sv: "Kran" }, text: { fi: "Rata kulkee pilareiden kannakkeilla, joten nosturi yltää lähes koko lattialle.", en: "The track runs on brackets on the columns, so the crane reaches almost the whole floor.", sv: "Banan vilar på konsoler på pelarna, så kranen når nästan hela golvet." } },
      { title: { fi: "Jäykistävät siteet", en: "Bracing", sv: "Stabiliserande stag" }, text: { fi: "Ristisiteet estävät hallia kallistumasta tuulessa ja nosturin jarruttaessa.", en: "Cross braces stop the hall leaning in the wind or when the crane brakes.", sv: "Korsstagen hindrar hallen från att luta i vind och när kranen bromsar." } },
      { title: { fi: "Paaluanturat", en: "Pile caps", sv: "Pålfundament" }, text: { fi: "Jokaisen pilarin alla on kaksi paalua, jotka vievät kuorman kallioon.", en: "Under each column two piles take the load down to bedrock.", sv: "Under varje pelare för två pålar ner lasten till berget." } },
    ],
    detail: {
      title: { fi: "Kaksitoista pulttia riviin", en: "Twelve bolts in line", sv: "Tolv bultar på rad" },
      text: {
        fi: "Ristikko kiinnittyy pilariin päätylevyllä. Liitos on sama joka kehässä, joten asentajat oppivat sen kerran ja toistivat loput.",
        en: "An end plate fixes the truss to the column. The joint is the same in every frame, so the erectors learned it once and repeated it.",
        sv: "Fackverket fästs i pelaren med en ändplåt. Förbandet är likadant i varje ram, så montörerna lärde sig det en gång och upprepade resten.",
      },
    },
    work: [
      { title: { fi: "Tarpeet", en: "Needs", sv: "Behov" }, text: { fi: "Seurasimme työpäivän vanhassa hallissa ja kirjasimme, mitä nostetaan ja minne.", en: "We spent a working day in the old hall and noted what is lifted and where.", sv: "Vi följde en arbetsdag i den gamla hallen och antecknade vad som lyfts och vart." }, output: { fi: "Mitat ja kuormat yhdellä sivulla", en: "Sizes and loads on one page", sv: "Mått och laster på en sida" } },
      { title: { fi: "Mitoitus", en: "Sizing", sv: "Dimensionering" }, text: { fi: "Kokeilimme eri kehävälejä ja valitsimme sen, jossa terästä ja työtä kului yhteensä vähiten.", en: "We tried different frame spacings and chose the one with the least steel and labour in total.", sv: "Vi provade olika avstånd mellan ramarna och valde det som krävde minst stål och arbete totalt." }, output: { fi: "Rakennelaskelmat ja yleiskuvat", en: "Calculations and general drawings", sv: "Beräkningar och översiktsritningar" } },
      { title: { fi: "Konepajakuvat", en: "Workshop drawings", sv: "Verkstadsritningar" }, text: { fi: "Teimme jokaisesta osasta kuvan ja tiedoston, jonka leikkauskone lukee suoraan.", en: "We made a drawing of every part and a file the cutting machine reads directly.", sv: "Vi gjorde en ritning av varje del och en fil som skärmaskinen läser direkt." }, output: { fi: "Osakuvat ja ohjaustiedostot", en: "Part drawings and machine files", sv: "Detaljritningar och maskinfiler" } },
      { title: { fi: "Pystytys", en: "Erection", sv: "Resning" }, text: { fi: "Suunnittelimme järjestyksen, jossa runko pysyy pystyssä joka vaiheessa.", en: "We planned a sequence that keeps the structure stable at every stage.", sv: "Vi planerade en ordning där stommen är stabil i varje skede." }, output: { fi: "Asennussuunnitelma ja runkotarkastus", en: "Erection plan and structural inspection", sv: "Monteringsplan och stomkontroll" } },
    ],
  },
];
