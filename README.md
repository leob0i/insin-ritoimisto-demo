# Insinööritoimiston demosivu

Next.js 16, React 19, Tailwind 4, TypeScript. Kielet: suomi (`/fi`), englanti (`/en`) ja ruotsi (`/sv`).

## Käynnistys

Avaa kansio VS Codessa ja kirjoita terminaaliin:

```
npm install
npm run dev
```

Sivu aukeaa osoitteessa http://localhost:3000. Vaihtoehtoisesti kaksoisnapsauta `Kaynnista-demo.command`.

## Sivut

Etusivu, Palvelut, Referenssit (sekä neljä kohdesivua), Toimisto ja Tarjouspyyntö.

## Missä mikäkin on

| Mitä | Missä |
|---|---|
| Yrityksen nimi, puhelin, sähköposti | `lib/site.ts` |
| Logo | `components/Logo.tsx`, `app/icon.svg` |
| Referenssikohteiden tekstit | `content/projects.ts` |
| Palvelut ja niiden lomakekentät | `content/services.ts` |
| Etusivun ja painikkeiden tekstit | `content/ui.ts` |
| Toimisto-sivu ja työvaiheet | `content/office.ts` |
| Lomakkeen yhteiset tekstit | `content/form.ts` |
| Numeroiden paikat kuvissa | `content/points.ts` |
| Kuvat | `public/mallit` |
| Värit ja kirjasin | `app/globals.css` (`@theme`) |

`DEMO = false` tiedostossa `lib/site.ts` piilottaa demorivin ja esimerkkimerkinnät.

## Kuvat

`<kohde>-d.webp` on valmis rakennus ja `<kohde>-f.webp` sama rakennus runkona. Kuvat on tehty tätä demoa varten.
Oikean kohteen voi näyttää myös valokuvana. Vetoviiva tarvitsee kaksi samasta kulmasta otettua kuvaa, esimerkiksi valmiin talon ja tietomallin.

## Ennen julkaisua

1. Asiakkaan nimi, logo, värit, tekstit, oikeat referenssit ja oikeat arviot.
2. Lomakkeen lähetys: `components/QuoteForm.tsx`, funktio `submit`. Demossa mitään ei lähetetä.
3. Tietosuojaseloste ja linkki siihen lomakkeen yhteyteen.
4. Englannin ja ruotsin tarkistus äidinkielisellä.
5. Vercelin ympäristömuuttujat:

| Muuttuja | Käyttö |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Sivun osoite, esim. `https://yritys.fi` |
| `NEXT_PUBLIC_LIVE=1` | Avaa sivun hakukoneille. Ilman tätä sivu on piilossa. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4, `G-...`. Suostumuskysymys tulee samalla näkyviin. |
| `NEXT_PUBLIC_ADS_CONVERSION` | Google Ads -konversio, `AW-.../...` |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Search Console -vahvistuskoodi |

## Hallintapaneeli

Kohteet ja palvelut haetaan tiedoston `lib/cms.ts` kautta. Kun Payload kytketään, vaihda sen funktiot hakemaan Payloadista ja anna `content/`-tiedostojen tekstit globaaleina.

## Kirjasin

Fira Sans, SIL Open Font License (`app/fonts/OFL.txt`).
