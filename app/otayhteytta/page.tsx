import Contact from "@/components/Contact";
export const metadata = { title: "Yhteystiedot" };
export default function Page() {
  return (
    <article className="pad">
      <small>Yhteystiedot</small>
      <h1>Ota yhteyttä</h1>
      <div className="columns">
        <div>
          <p>
            <strong>Eemil Kortelainen</strong>
            <br />
            Toimitusjohtaja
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
