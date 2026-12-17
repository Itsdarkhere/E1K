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
            Olemme olleet mukana urakoimassa valmiiksi yli 300 rakennuskohdetta
            alusta loppuun. Osaamisemme perustuu omakohtaiseen kokemukseen
            rakennus- ja urakointitöistä sekä rakennusmestarin (AMK)
            koulutukseen.
          </p>
          <p>
            Olemme työskennelleet kerrostalotyömailla ja suurissa julkisissa
            rakennushankkeissa, toteuttaneet toimitilamuutoksia ja
            huoneistoremontteja sekä olleet mukana urakoimassa omakotitaloja.
            Käytännön rakennustyö on luonut vahvan pohjan projektinhallinnan
            ja työnjohdon osaamisellemme.
          </p>
          <p>
            Tavoitteemme on löytää asiakkaan tarpeisiin sopivat ratkaisut,
            suunnitella kustannukset huolellisesti ja viedä hanke hallitusti
            kohti sovittua lopputulosta.
          </p>
          <p>
            &ldquo;Käytännön kokemus on opettanut, mitä rakentamisen onnistuminen
            vaatii. Tuon tämän osaamisen ja vuosien aikana rakentamani
            yhteistyöverkoston asiakkaidemme käyttöön.&rdquo;
            <br />
            <strong>– Eemil Kortelainen</strong>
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
