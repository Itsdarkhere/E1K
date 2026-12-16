import Gallery from "@/components/Gallery";
export const metadata = { title: "Yritys ja referenssit" };
export default function Company() {
  return (
    <article className="pad">
      <small>E1K Urakointi Oy</small>
      <h1>Yritys ja referenssit</h1>
      <p>
        E1K on tuusulalainen rakennusalan yritys. Työ elementtitoimittajan
        urakoitsijana on opettanut, miten korjaukset sovitetaan käynnissä olevan
        työmaan arkeen. Yhdistämme käytännön kokemuksen rakennusmestarin (AMK)
        koulutukseen.
      </p>
      <h2>Kuvia työmailta</h2>
      <Gallery />
      <a className="btn dark" href="/otayhteytta">
        Keskustellaan hankkeestasi →
      </a>
    </article>
  );
}
