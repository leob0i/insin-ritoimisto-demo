/** Yrityksen tiedot yhdessä paikassa. Vaihda nämä asiakkaan omiin. */
export const company = {
  name: "Insinööritoimisto Nordvik",
  phone: "+358 00 000 0000",
  email: "toimisto@example.com",
};
/** Aseta NEXT_PUBLIC_LIVE=1 vasta, kun sivu saa näkyä Googlessa. */
export const LIVE = process.env.NEXT_PUBLIC_LIVE === "1";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
/** false piilottaa demorivin ja esimerkkimerkinnät. */
export const DEMO = true;
