import Contact from "@/components/Contact";
import Image from "next/image";
export const metadata = { title: "Yhteystiedot" };
type PageProps = { searchParams: Promise<{ aihe?: string | string[] }> };
export default async function Page({ searchParams }: PageProps) {
  const initialTopic = (await searchParams).aihe === "urakoitsija" ? "urakoitsija" : "hanke";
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
            Toimitusjohtaja, rakennusmestari
            <br />
            <a href="tel:+358443091120">+358 44 309 1120</a>
            <br />
            <a href="mailto:eemil.kortelainen@e1k.fi">
              eemil.kortelainen@e1k.fi
            </a>
          </p>
          <p>
            E1K Urakointi Oy
            <br />
            Kankurintie 21, 04300 Tuusula
          </p>
          <section id="urakoitsijat">
            <h3>Haluatko yhteistyökumppaniksi?</h3>
            <p>
              Laita viestiä ja kerro osaamisestanne.
              Olemme yhteydessä, kun tarvitsemme tekijää!
            </p>
            <a className="btn dark" href="/otayhteytta?aihe=urakoitsija#lomake">
              Kerro osaamisestanne →
            </a>
          </section>
        </div>
        <Contact initialTopic={initialTopic} />
      </div>
    </article>
  );
}
