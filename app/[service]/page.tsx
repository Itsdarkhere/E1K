import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "../services";

type Props = { params: { service: string } };
export const generateStaticParams = () =>
  services.map((s) => ({ service: s.slug }));
function getService({ params }: Props) {
  return services.find((s) => s.slug === params.service) ?? notFound();
}
export function generateMetadata(props: Props) {
  const s = getService(props);
  return { title: s.title, description: s.lead };
}
export default function Service(props: Props) {
  const s = getService(props);
  return (
    <article className="pad">
      <a href="/#palvelut">← Kaikki palvelut</a>
      <h1>{s.title}</h1>
      <div className="columns">
        <div>
          <p>{s.lead}</p>
          <ul>
            {s.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
          {(s.slug === "projektinjohto" || s.slug === "rakennusurakointi") && (
            <p>
              <a href="/betonielementtitoimittajat">
                Palvelut betonielementtitoimittajille →
              </a>
            </p>
          )}
          <a className="btn dark" href="/otayhteytta">
            Ota yhteyttä →
          </a>
        </div>
        <Image src={"/" + s.image} width={760} height={850} alt={s.title} />
      </div>
    </article>
  );
}
