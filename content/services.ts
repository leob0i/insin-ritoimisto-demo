import type { L } from "@/lib/i18n";

export type ServiceId = "repair" | "building" | "home" | "hall";
/** Palvelukohtaisen lomakkeen kenttä. options = pudotusvalikko, muuten tekstikenttä. */
export type Field = { id: string; label: L; hint?: L; options?: L[] };
export type Service = {
  id: ServiceId; project: string; image: string; imageAlt: L;
  title: L; short: L; text: L; gets: Record<keyof L, string[]>; fields: Field[];
};

const unknown: L = { fi: "En tiedä vielä", en: "Don’t know yet", sv: "Vet inte ännu" };
const yes: L = { fi: "Kyllä", en: "Yes", sv: "Ja" };
const no: L = { fi: "Ei", en: "No", sv: "Nej" };

export const services: Service[] = [
  {
    id: "repair", project: "kutomo", image: "/mallit/d-mill.webp",
    imageAlt: { fi: "Vanha valurautapilari, jonka ympärille on pultattu punainen teräskaulus ja kaksi uutta palkkia", en: "Old cast-iron column with a red steel collar and two new beams bolted around it", sv: "Gammal gjutjärnspelare med en röd stålkrage och två nya balkar fastbultade" },
    title: { fi: "Korjaus ja muutos", en: "Repair and conversion", sv: "Reparation och ombyggnad" },
    short: { fi: "Kantavan seinän avaus, laajennus tai vanhan rakennuksen uusi käyttö.", en: "Opening a load-bearing wall, extending, or giving an old building a new use.", sv: "Öppning i bärande vägg, tillbyggnad eller ny användning för en äldre byggnad." },
    text: {
      fi: "Selvitämme ensin, miten rakennus nyt kantaa ja missä kunnossa se on. Vasta sitten suunnittelemme muutoksen, niin vanhasta säilyy mahdollisimman paljon ja työmaalla tulee vähemmän yllätyksiä.",
      en: "We first find out how the building carries its loads today and what condition it is in. Only then do we design the change, so more of the old structure can stay and there are fewer surprises on site.",
      sv: "Vi tar först reda på hur byggnaden bär i dag och vilket skick den är i. Först därefter konstruerar vi ändringen, så att mer av det gamla kan bevaras och bygget får färre överraskningar.",
    },
    gets: {
      fi: ["Käynti kohteessa ja mittaukset", "Laskelmat vanhoille ja uusille rakenteille", "Tuentasuunnitelma työn ajaksi", "Piirustukset luvitukseen ja työmaalle"],
      en: ["Site visit and measurements", "Calculations for old and new structures", "Temporary support plan for the works", "Drawings for the permit and the site"],
      sv: ["Platsbesök och mätningar", "Beräkningar för gamla och nya konstruktioner", "Stämpningsplan för arbetet", "Ritningar för bygglov och byggplats"],
    },
    fields: [
      { id: "change", label: { fi: "Mitä muutetaan?", en: "What will change?", sv: "Vad ska ändras?" }, options: [
        { fi: "Kantavan seinän avaus", en: "Opening a load-bearing wall", sv: "Öppning i bärande vägg" }, { fi: "Laajennus tai lisäkerros", en: "Extension or extra storey", sv: "Tillbyggnad eller påbyggnad" },
        { fi: "Uusi käyttötarkoitus", en: "New use for the building", sv: "Ny användning" }, { fi: "Vaurion korjaus", en: "Repairing damage", sv: "Reparation av skada" }, unknown] },
      { id: "year", label: { fi: "Rakennusvuosi", en: "Year of construction", sv: "Byggnadsår" }, hint: { fi: "Arvio riittää", en: "An estimate is fine", sv: "En uppskattning räcker" } },
      { id: "drawings", label: { fi: "Onko vanhoja piirustuksia?", en: "Do you have old drawings?", sv: "Finns det gamla ritningar?" }, options: [yes, no, unknown] },
    ],
  },
  {
    id: "building", project: "puukerrostalo", image: "/mallit/d-timber.webp",
    imageAlt: { fi: "Leikkaus CLT-seinän ja välipohjan liitoksesta, jossa näkyvät lattian kerrokset", en: "Cutaway of a CLT wall and floor joint showing the layers of the floor", sv: "Snitt genom en CLT-vägg och ett bjälklag där golvets skikt syns" },
    title: { fi: "Kerrostalot ja julkiset rakennukset", en: "Apartment and public buildings", sv: "Flerbostadshus och offentliga byggnader" },
    short: { fi: "Puu-, betoni- ja hybridirungot luonnoksesta työmaalle.", en: "Timber, concrete and hybrid structures from sketch to site.", sv: "Stommar i trä, betong och hybrid från skiss till byggplats." },
    text: {
      fi: "Vertaamme runkovaihtoehtoja jo luonnosvaiheessa, kun muutokset ovat vielä halpoja. Mallinnamme rungon tietomalliin ja sovitamme sen yhteen arkkitehdin ja talotekniikan kanssa ennen kuin mitään tilataan.",
      en: "We compare structural options at the sketch stage, while changes are still cheap. We model the structure in BIM and coordinate it with the architect and building services before anything is ordered.",
      sv: "Vi jämför stomalternativ redan i skisskedet, när ändringar fortfarande är billiga. Vi modellerar stommen i BIM och samordnar den med arkitekt och installationer innan något beställs.",
    },
    gets: {
      fi: ["Runkovertailu: hinta, päästöt ja aikataulu", "Tietomalli ja yhteensovitus", "Palo- ja äänitekniset rakenneratkaisut", "Elementti- ja työpiirustukset"],
      en: ["Structure comparison: cost, emissions and schedule", "BIM model and coordination", "Structural solutions for fire and sound", "Element and working drawings"],
      sv: ["Jämförelse av stommar: kostnad, utsläpp och tid", "BIM-modell och samordning", "Konstruktionslösningar för brand och ljud", "Element- och arbetsritningar"],
    },
    fields: [
      { id: "area", label: { fi: "Kerrosala, m²", en: "Floor area, m²", sv: "Våningsyta, m²" }, hint: { fi: "Arvio riittää", en: "An estimate is fine", sv: "En uppskattning räcker" } },
      { id: "material", label: { fi: "Runkomateriaali", en: "Structural material", sv: "Stommaterial" }, options: [{ fi: "Puu", en: "Timber", sv: "Trä" }, { fi: "Betoni", en: "Concrete", sv: "Betong" }, { fi: "Teräs", en: "Steel", sv: "Stål" }, { fi: "Haluan vertailun", en: "I’d like a comparison", sv: "Jag vill ha en jämförelse" }] },
      { id: "stage", label: { fi: "Missä vaiheessa hanke on?", en: "What stage is the project at?", sv: "I vilket skede är projektet?" }, options: [{ fi: "Hankesuunnittelu", en: "Project planning", sv: "Projektplanering" }, { fi: "Luonnokset valmiina", en: "Sketches are ready", sv: "Skisserna är klara" }, { fi: "Lupa haettu tai saatu", en: "Permit applied for or granted", sv: "Bygglov sökt eller beviljat" }] },
    ],
  },
  {
    id: "home", project: "rinnetalo", image: "/mallit/d-house.webp",
    imageAlt: { fi: "Liimapuinen harjapalkki pilarin päällä, kattotuolit ja ruoteet", en: "Glulam ridge beam on a post, with rafters and battens", sv: "Nockbalk i limträ på en stolpe, med takstolar och läkt" },
    title: { fi: "Pientalot", en: "Houses", sv: "Småhus" },
    short: { fi: "Uusi omakotitalo, laajennus tai haastava rinnetontti.", en: "A new house, an extension or a difficult sloping plot.", sv: "Ett nytt hus, en tillbyggnad eller en svår sluttningstomt." },
    text: {
      fi: "Saat yhden suunnittelijan, joka vastaa puhelimeen koko projektin ajan. Teemme piirustuksista sellaiset, että sekä rakennusvalvonta että kirvesmies saavat niistä selvän.",
      en: "You get one engineer who answers the phone throughout the project. Our drawings are clear to the building authority and to the carpenter.",
      sv: "Du får en konstruktör som svarar i telefon genom hela projektet. Våra ritningar är tydliga för både byggnadstillsynen och snickaren.",
    },
    gets: {
      fi: ["Perustukset tontin maaperän mukaan", "Runko-, välipohja- ja kattorakenteet", "Rakennusluvan vaatimat piirustukset", "Vastaukset työmaan kysymyksiin"],
      en: ["Foundations that suit the ground", "Frame, floor and roof structures", "The drawings your permit requires", "Answers to questions from the site"],
      sv: ["Grund enligt tomtens markförhållanden", "Stomme, bjälklag och tak", "Ritningarna som bygglovet kräver", "Svar på frågor från bygget"],
    },
    fields: [
      { id: "what", label: { fi: "Mitä olet tekemässä?", en: "What are you planning?", sv: "Vad planerar du?" }, options: [{ fi: "Uusi talo", en: "New house", sv: "Nytt hus" }, { fi: "Laajennus", en: "Extension", sv: "Tillbyggnad" }, { fi: "Kantavan seinän muutos", en: "Changing a load-bearing wall", sv: "Ändring av bärande vägg" }, { fi: "Jotain muuta", en: "Something else", sv: "Något annat" }] },
      { id: "place", label: { fi: "Kunta", en: "Municipality", sv: "Kommun" } },
      { id: "start", label: { fi: "Milloin haluat aloittaa?", en: "When do you want to start?", sv: "När vill du börja?" }, options: [{ fi: "Mahdollisimman pian", en: "As soon as possible", sv: "Så snart som möjligt" }, { fi: "Puolen vuoden sisällä", en: "Within six months", sv: "Inom ett halvår" }, { fi: "Myöhemmin", en: "Later", sv: "Senare" }] },
    ],
  },
  {
    id: "hall", project: "terashalli", image: "/mallit/d-hall.webp",
    imageAlt: { fi: "Punaiseksi maalattu teräspilari, johon ristikko on kiinnitetty pulteilla", en: "Red-painted steel column with a truss bolted to it", sv: "Rödmålad stålpelare med ett fackverk fastbultat" },
    title: { fi: "Hallit ja teräsrakenteet", en: "Halls and steel structures", sv: "Hallar och stålkonstruktioner" },
    short: { fi: "Tuotanto- ja varastohallit, nosturiradat ja teräsosat.", en: "Production and storage halls, crane tracks and steel parts.", sv: "Produktions- och lagerhallar, kranbanor och ståldelar." },
    text: {
      fi: "Aloitamme siitä, mitä hallissa tehdään: mikä mahtuu ovesta, mitä nostetaan ja minne laajennetaan myöhemmin. Mitoitamme rungon sen mukaan ja teemme konepajalle valmiit osakuvat.",
      en: "We start with what happens in the hall: what must fit through the door, what gets lifted and where you may extend later. We size the structure to match and give the workshop finished part drawings.",
      sv: "Vi börjar med vad som ska göras i hallen: vad som måste in genom porten, vad som lyfts och vart ni kan bygga ut. Vi dimensionerar stommen efter det och ger verkstaden färdiga detaljritningar.",
    },
    gets: {
      fi: ["Runko, jäykistys ja perustukset", "Nosturin ja laitteiden kuormat", "Konepajakuvat ja osaluettelot", "Asennusjärjestys työmaalle"],
      en: ["Structure, bracing and foundations", "Loads from cranes and machinery", "Workshop drawings and part lists", "Erection sequence for the site"],
      sv: ["Stomme, stabilisering och grund", "Laster från kran och maskiner", "Verkstadsritningar och stycklistor", "Monteringsordning för bygget"],
    },
    fields: [
      { id: "size", label: { fi: "Koko: leveys × pituus × korkeus, m", en: "Size: width × length × height, m", sv: "Storlek: bredd × längd × höjd, m" }, hint: { fi: "Arvio riittää", en: "An estimate is fine", sv: "En uppskattning räcker" } },
      { id: "use", label: { fi: "Käyttö", en: "Use", sv: "Användning" }, options: [{ fi: "Tuotanto", en: "Production", sv: "Produktion" }, { fi: "Varasto", en: "Storage", sv: "Lager" }, { fi: "Korjaamo tai huolto", en: "Workshop or servicing", sv: "Verkstad eller service" }, { fi: "Jokin muu", en: "Something else", sv: "Något annat" }] },
      { id: "crane", label: { fi: "Tuleeko halliin nosturi?", en: "Will the hall have a crane?", sv: "Ska hallen ha en kran?" }, options: [yes, no, unknown] },
    ],
  },
];
