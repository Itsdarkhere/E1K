import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "../services";

type Props = { params: Promise<{ service: string }> };
export const generateStaticParams = () =>
  services.map((s) => ({ service: s.slug }));
async function getService({ params }: Props) {
  const { service } = await params;
  return services.find((s) => s.slug === service) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await getService(props);
  return { title: s.title, description: s.lead };
}
export default async function Service(props: Props) {
  const s = await getService(props);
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
