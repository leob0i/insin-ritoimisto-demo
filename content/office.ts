import type { L } from "@/lib/i18n";

export const office = {
  title: { fi: "Toimisto, jossa suunnittelija vastaa puhelimeen", en: "An office where the engineer answers the phone", sv: "Ett kontor där konstruktören svarar i telefon" } as L,
  intro: {
    fi: "Sama ihminen laskee, piirtää ja käy työmaalla. Siksi tiedämme kohteesi asiat ilman, että kerrot ne kahdesti.",
    en: "The same person calculates, draws and visits the site. We know your project without you having to explain it twice.",
    sv: "Samma person räknar, ritar och besöker bygget. Därför känner vi till ditt projekt utan att du behöver förklara det två gånger.",
  } as L,
  stepsTitle: { fi: "Näin työ etenee", en: "How the work goes", sv: "Så går arbetet till" } as L,
  steps: [
    { title: { fi: "Kerrot kohteesta", en: "You tell us about the project", sv: "Du berättar om projektet" }, text: { fi: "Täytä lomake tai soita. Kerromme heti, jos työ ei sovi meille.", en: "Fill in the form or call. We say straight away if the job isn’t right for us.", sv: "Fyll i formuläret eller ring. Vi säger direkt om arbetet inte passar oss." } },
    { title: { fi: "Saat kirjallisen tarjouksen", en: "You get a written quote", sv: "Du får en skriftlig offert" }, text: { fi: "Siinä on työn sisältö, hinta, aikataulu ja se, mitä hintaan ei kuulu.", en: "It sets out the work, the price, the schedule and what the price does not include.", sv: "Den anger arbetet, priset, tidplanen och vad som inte ingår i priset." } },
    { title: { fi: "Laskemme ja piirrämme", en: "We calculate and draw", sv: "Vi räknar och ritar" }, text: { fi: "Näet luonnoksen ennen kuin viimeistelemme mitään. Muutokset on silloin helppo tehdä.", en: "You see a draft before we finalise anything, while changes are still easy.", sv: "Du ser ett utkast innan vi färdigställer något. Då är det lätt att ändra." } },
    { title: { fi: "Olemme mukana työmaalla", en: "We stay with you on site", sv: "Vi är med på bygget" }, text: { fi: "Vastaamme rakentajan kysymyksiin ja tarkastamme sovitut vaiheet.", en: "We answer the builder’s questions and inspect the agreed stages.", sv: "Vi svarar på byggarens frågor och kontrollerar överenskomna skeden." } },
  ] as { title: L; text: L }[],
  peopleTitle: { fi: "Kenen kanssa työskentelet", en: "Who you work with", sv: "Vem du arbetar med" } as L,
  peopleNote: { fi: "Henkilöiden nimet, kuvat ja pätevyydet lisätään, kun yritys on toimittanut ne.", en: "Names, photos and qualifications will be added once the company has supplied them.", sv: "Namn, foton och behörigheter läggs till när företaget har lämnat dem." } as L,
  people: [
    { role: { fi: "Vastaava rakennesuunnittelija", en: "Lead structural engineer", sv: "Ansvarig konstruktör" }, text: { fi: "Vastaa laskelmista ja siitä, että kokonaisuus toimii.", en: "Responsible for the calculations and for making the whole work.", sv: "Ansvarar för beräkningarna och för att helheten fungerar." } },
    { role: { fi: "Korjausrakentamisen asiantuntija", en: "Repair specialist", sv: "Specialist på ombyggnad" }, text: { fi: "Tutkii vanhat rakenteet ennen kuin niihin kosketaan.", en: "Examines old structures before anyone touches them.", sv: "Undersöker gamla konstruktioner innan någon rör dem." } },
    { role: { fi: "Tietomallintaja", en: "BIM modeller", sv: "BIM-modellör" }, text: { fi: "Kokoaa mallin ja tekee piirustukset työmaalle ja konepajalle.", en: "Builds the model and makes the drawings for the site and the workshop.", sv: "Bygger modellen och gör ritningarna för bygget och verkstaden." } },
  ] as { role: L; text: L }[],
  contact: { fi: "Ota yhteyttä", en: "Contact us", sv: "Kontakta oss" } as L,
  contactText: { fi: "Soita tai kirjoita. Tarjouspyynnön voit lähettää lomakkeella.", en: "Call or write to us. You can also request a quote with the form.", sv: "Ring eller skriv. En offertförfrågan kan du skicka med formuläret." } as L,
};
