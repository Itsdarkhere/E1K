import Contact from "@/components/Contact";
import Image from "next/image";
export const metadata = { title: "Yhteystiedot" };
export default function Page() {
  return (
    <article className="pad">
      <small>Yhteystiedot</small>
      <h1>Ota yhteyttä</h1>
      <div className="columns">
        <div>
          <Image className="contact-portrait" src="/eemil-kortelainen.webp" alt="Eemil Kortelainen" width={1086} height={1448} sizes="(max-width: 850px) 75vw, 240px" />
          <p>
            <strong>Eemil Kortelainen</strong>
            <br />
            Toimitusjohtaja, rakennusmestari (AMK)
            <br />
            <a href="tel:+358443091120">+358 44 309 1120</a>
            <br />
            <a href="mailto:eemil.kortelainen@e1k.fi">
              eemil.kortelainen@e1k.fi
            </a>
          </p>
          <p>
            <strong>Tuulia Kortelainen</strong>
            <br />
            Laskutus
            <br />
            <a href="mailto:tuulia.kortelainen@e1k.fi">
              tuulia.kortelainen@e1k.fi
            </a>
          </p>
          <p>
            E1K Urakointi Oy
            <br />
            Kankurintie 21, 04300 Tuusula
          </p>
        </div>
        <Contact />
      </div>
    </article>
  );
}
