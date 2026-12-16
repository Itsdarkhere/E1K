"use client";
import Image from "next/image";
import { useState } from "react";

const slides = [
  ["12-min.jpg", "Elementtirakentaminen"],
  ["32.jpeg", "Työmaan suunnittelu"],
  ["7-min.jpg", "Elementtikorjaukset"],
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
          Rakentamisen
          <br />
          johtamista
          <br />
          <em>kokemuksella.</em>
        </h1>
        <p>
          Projektinjohto-, rakennusmestari- ja työnjohtopalvelut
          rakennushankkeesi jokaiseen vaiheeseen.
        </p>
        <a className="btn" href="#palvelut">
          Tutustu palveluihimme <span>↓</span>
        </a>
      </div>
      <div className="controls">
        <button
          aria-label="Edellinen kuva"
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <button
          aria-label="Seuraava kuva"
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
        <b>0{index + 1}</b>
        <div className="track">
          <div style={{ width: ((index + 1) / 3) * 100 + "%" }} />
        </div>
        03
        <small aria-live="polite">{title}</small>
      </div>
    </section>
  );
}
