"use client";
import Image from "next/image";
import { useRef, useState } from "react";

const photos = Array.from({ length: 33 }, (_, i) => i + 1).map((n) =>
  n > 27
    ? "/" + n + ".jpeg"
    : "/" + n + "-min." + (n === 25 || n === 26 ? "png" : "jpg"),
);
export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  function move(delta: number) {
    setIndex((i) => (i + delta + photos.length) % photos.length);
  }
  return (
    <>
      <div className="photos">
        {photos.map((src, i) => (
          <button
            key={src}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={src}
              width={480}
              height={500}
              alt={"Avaa työmaakuva " + (i + 1)}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Työmaakuvat"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <Image
          key={index}
          src={photos[index]}
          width={900}
          height={1000}
          alt={"Työmaakuva " + (index + 1)}
        />
        <button aria-label="Edellinen" onClick={() => move(-1)}>
          ←
        </button>
        <button onClick={() => dialog.current?.close()}>Sulje</button>
        <button aria-label="Seuraava" onClick={() => move(1)}>
          →
        </button>
      </dialog>
    </>
  );
}
