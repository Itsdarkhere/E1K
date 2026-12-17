import Gallery from "@/components/Gallery";
import Image from "next/image";
export const metadata = { title: "Yritys ja referenssit" };
export default function Company() {
  return (
    <article className="pad">
      <small>E1K Urakointi Oy</small>
      <h1>Yritys ja referenssit</h1>
      <div className="company-profile">
        <div>
          <p>
            E1K Urakointi Oy palvelee rakennusliikkeitä, yksityisiä ja taloyhtiöitä.
            Kokemuksemme pohjautuu käytännön rakennustyöhön ja rakennusliikkeille
            tehtyyn urakointiin. Yhdistämme rakennusmestarin (AMK) koulutuksen
            käytännön osaamiseen ja huolelliseen projektinhallintaan.
          </p>
          <p>
            Tarkoituksemme on löytää asiakkaan tarpeisiin sopivat ratkaisut,
            suunnitella kustannukset huolellisesti ja viedä jokainen hanke
            hallitusti kohti haluttua lopputulosta.
          </p>
        </div>
        <figure className="person">
          <Image src="/eemil-kortelainen.webp" alt="Eemil Kortelainen" width={1086} height={1448} sizes="(max-width: 850px) 75vw, 300px" />
          <figcaption><strong>Eemil Kortelainen</strong><br />Toimitusjohtaja, rakennusmestari (AMK)</figcaption>
        </figure>
      </div>
      <h2>Kuvia työmailta</h2>
      <Gallery />
      <a className="btn dark" href="/otayhteytta">
        Keskustellaan hankkeestasi →
      </a>
    </article>
  );
}
