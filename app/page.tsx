import Contact from "@/components/Contact";
import trustedPartner from "../public/LUOTETTAVA.png";
import Hero from "@/components/Hero";
import { featuredServices } from "./services";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="pad" id="palvelut">
        <small>Palvelut</small>
        <h2>Miten voimme auttaa?</h2>
        {featuredServices.map((s) => (
          <a key={s.slug} className="row" href={"/" + s.slug}>
            {s.title}
            <span>→</span>
          </a>
        ))}
      </section>
      <section className="pad client-promise" style={{ paddingBlock: "clamp(24px, 3vw, 48px)" }}>
        <details>
          <summary className="row" style={{ cursor: "pointer", borderBottom: "1px solid #bbb" }}>
            Haluttu lopputulos sovitussa budjetissa.
            <span aria-hidden="true">⌄</span>
          </summary>
          <div style={{ paddingTop: "32px" }}>
            <p>
              Tarkastelemme jokaista rakennus- ja remonttiprojektia kokonaisuutena.
              Laskemme materiaalien ja työn kustannukset huolellisesti, suunnittelemme
              hankinnat ja valitsemme hankkeeseen soveltuvat, ammattitaitoiset urakoitsijat.
              Seuraamme aikataulua, kustannuksia ja laatua koko projektin ajan.
            </p>
            <p>
              Asiakkaana voit luottaa siihen, että pidämme sinut ajan tasalla.
              Voit rakentaa tai remontoida kotisi ilman ylimääräistä stressiä.
              Tavoitteemme on saavuttaa yhdessä sovittu lopputulos annetussa budjetissa.
            </p>
            <h3>Edulliset materiaalihankinnat</h3>
            <p>
              Olemme vuosien aikana tehneet suuria hankintoja rakennustarvikeliikkeistä.
              Pitkäaikaisten tavarantoimittajasuhteidemme ja hankintakokemuksemme avulla
              voimme tarjota kokonaisurakan materiaalitoimituksia kilpailukykyiseen
              hintaan laadusta tinkimättä.
            </p>
            <h3>Apua myös suunnitteluun</h3>
            <p>
              Tarvittaessa autamme löytämään hankkeeseesi sopivan arkkitehdin tai
              sisustussuunnittelijan. Hyödynnämme kokemustamme ja verkostoamme, jotta
              suunnitelmat ja toteutus muodostavat toimivan kokonaisuuden.
            </p>
            <a className="btn dark" href="/otayhteytta">Keskustellaan hankkeestasi →</a>
          </div>
        </details>
      </section>
      <section className="split">
        <Image
          src="/21-min.jpg"
          alt="Huoneisto remontin aikana"
          width={800}
          height={800}
        />
        <div>
          <small>Huoneisto- ja kylpyhuoneremontit</small>
          <h2>
            Sinun kotisi.
            <br />
            <em>Sinun aikasi.</em>
          </h2>
          <p>
            Toteutamme remonttisi sovitusti tai johdamme sitä puolestasi.
            Huolehdimme hankinnoista, tekijöistä, aikataulusta ja laadusta.
            Pysyt ajan tasalla ilman päivittäisiä työmaakäyntejä.
          </p>
          <a className="btn" href="/huoneistoremontit">
            Tutustu remonttipalveluun →
          </a>
        </div>
      </section>
      <section className="pad">
        <small>Yritys ja referenssit</small>
        <h2>Työmaalta kertynyt kokemus</h2>
        <p>
          Olemme olleet mukana urakoimassa valmiiksi yli 300 rakennuskohdetta
          alusta loppuun. Kokemuksemme kattaa kerrostalotyömaat, suuret julkiset
          rakennushankkeet, toimitilamuutokset, huoneistoremontit ja
          omakotitalojen rakentamisen. Projektinjohto- ja työnjohto-osaamisemme
          on syntynyt omakohtaisesta rakennustyöstä ja urakoinnista.
        </p>
        <a className="btn dark" href="/galleria">
          Tutustu yritykseen →
        </a>
      </section>
      <section className="pad client-promise" id="urakoitsijat">
        <h2>Haluatko yhteistyökumppaniksi?</h2>
        <p>
          Laita viestiä ja kerro osaamisestanne.
          Olemme yhteydessä, kun tarvitsemme tekijää!
        </p>
        <a className="btn dark" href="/otayhteytta?aihe=urakoitsija#lomake">
          Kerro osaamisestanne →
        </a>
      </section>
      <section className="pad" id="yhteydenotto">
        <h2>Ota yhteyttä</h2>
        <div className="columns" style={{ alignItems: "start" }}>
          <div>
            <h3 style={{ fontSize: "clamp(23px, 2.4vw, 36px)", fontWeight: 500, letterSpacing: "-0.035em", lineHeight: 1.15, margin: "0 0 20px" }}>
              Luotettavaa Urakointia vuodesta 2019
            </h3>
            <p>
              Kerro meille hankkeestasi tai ota yhteyttä yhteistyöhön liittyen.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px", margin: "32px 0" }}>
              <Image
                src={trustedPartner}
                alt="Luotettava Kumppani"
                sizes="180px"
                style={{ width: "180px", maxWidth: "100%", height: "auto", objectFit: "contain", filter: "none" }}
              />
              <div aria-label="AAA-luottoluokitus" style={{ border: "1px solid #bcbcb7", padding: "14px 22px", textAlign: "center", background: "#fff" }}>
                <strong style={{ display: "block", fontSize: "42px", lineHeight: 1.1, letterSpacing: "-0.04em" }}>AAA</strong>
                <span style={{ fontSize: "14px", whiteSpace: "nowrap" }}>Luottoluokitus</span>
              </div>
            </div>
            <p>
              <a href="tel:+358443091120">+358 44 309 1120</a>
              <br />
              <a href="mailto:eemil.kortelainen@e1k.fi">eemil.kortelainen@e1k.fi</a>
            </p>
          </div>
          <Contact />
        </div>
      </section>
    </>
  );
}
