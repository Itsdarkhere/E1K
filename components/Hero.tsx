"use client";
import Image from "next/image";
import { useState } from "react";

const slides = [
  ["12-min.jpg", "Elementtirakentaminen"],
  ["IMG_0932.webp", "Valmis kylpyhuone"],
  ["IMG_0542.webp", "Betonielementin asennus"],
  ["IMG_7992.webp", "Kylpyhuoneremontti työn aikana"],
];
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [photo, title] = slides[index];
  return (
    <section className="hero">
      <Image
        key={photo}
        src={"/" + photo}
        alt={title}
        fill
        priority
        sizes="100vw"
      />
      <div className="intro">
        <small>E1K Urakointi Oy</small>
        <h1>
          Rakennusurakoitsija
          <br />
          rakennusliikkeille, yksityisille ja taloyhtiöille.
        </h1>
        <p>
          Nopea, tehokas ja luotettava.
        </p>
        <a className="btn" href="#palvelut">
          Tutustu palveluihimme <span>↓</span>
        </a>
      </div>
      <div className="controls">
        <button
          aria-label="Edellinen kuva"
          onClick={() => setIndex((i) => (i + slides.length - 1) % slides.length)}
        >
          ←
        </button>
        <button
          aria-label="Seuraava kuva"
          onClick={() => setIndex((i) => (i + 1) % slides.length)}
        >
          →
        </button>
        <b>{String(index + 1).padStart(2, "0")}</b>
        <div className="track">
          <div style={{ width: ((index + 1) / slides.length) * 100 + "%" }} />
        </div>
        {String(slides.length).padStart(2, "0")}
        <small aria-live="polite">{title}</small>
      </div>
    </section>
  );
}
