import "./globals.css";
import Navigation from "@/components/Navigation";
import Image from "next/image";

export const metadata = {
  title: {
    default: "E1K | Rakennusurakointi ja remontit",
    template: "%s | E1K",
  },
  description:
    "Rakennusurakointi, huoneisto- ja kylpyhuoneremontit, rakennusmestari- ja työnjohtopalvelut sekä rakennusprojektien hallinta. E1K Urakointi Oy.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fi">
      <body>
        <header>
          <a href="/" aria-label="E1K etusivu">
            <Image
              src="/logoE1K.png"
              width={86}
              height={48}
              priority
              alt="E1K"
            />
          </a>
          <Navigation />
        </header>
        <main>{children}</main>
        <footer>
          <div>
            <strong>E1K Urakointi Oy</strong>
            <br />
            Kankurintie 21, 04300 Tuusula
          </div>
          <div>
            <a href="tel:+358443091120">+358 44 309 1120</a>
            <br />
            <a href="mailto:eemil.kortelainen@e1k.fi">
              eemil.kortelainen@e1k.fi
            </a>
          </div>
          <a href="/tietosuoja">Tietosuoja</a>
          <a className="btn" href="/otayhteytta">
            Ota yhteyttä →
          </a>
        </footer>
      </body>
    </html>
  );
}
