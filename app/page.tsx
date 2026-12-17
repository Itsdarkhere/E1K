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
      <section className="pad client-promise">
        <h2>Haluttu lopputulos sovitussa budjetissa.</h2>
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
        <a className="btn dark" href="/otayhteytta">Keskustellaan hankkeestasi →</a>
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
          Osaamisemme perustuu käytännön rakennustöihin, urakointiin ja
          rakennusmestarin (AMK) koulutukseen. Yhdistämme työmaakokemuksen
          huolelliseen projektinhallintaan.
        </p>
        <a className="btn dark" href="/galleria">
          Tutustu yritykseen →
        </a>
      </section>
    </>
  );
}
