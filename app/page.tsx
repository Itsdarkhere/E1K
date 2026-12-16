import Hero from "@/components/Hero";
import { services } from "./services";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="pad" id="palvelut">
        <small>Palvelut</small>
        <h2>Miten voimme auttaa?</h2>
        {services.map((s, i) => (
          <a key={s.slug} className="row" href={"/" + s.slug}>
            <b>0{i + 1}</b>
            {s.title}
            <span>→</span>
          </a>
        ))}
      </section>
      <section className="split">
        <Image
          src="/21-min.jpg"
          alt="Huoneisto remontin aikana"
          width={800}
          height={800}
        />
        <div>
          <small>Huoneistoremontit</small>
          <h2>
            Sinun kotisi.
            <br />
            <em>Sinun aikasi.</em>
          </h2>
          <p>
            Meidän vastuullamme remontin johtaminen. Koordinoimme tekijät,
            seuraamme kustannuksia ja valvomme laatua. Pysyt ajan tasalla ilman
            päivittäisiä työmaakäyntejä.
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
          E1K:n tausta on betonielementtien korjaustöissä. Tunnemme käytännön
          työvaiheet ja niiden vaikutukset koko hankkeen aikatauluun.
        </p>
        <a className="btn dark" href="/galleria">
          Tutustu yritykseen →
        </a>
      </section>
    </>
  );
}
