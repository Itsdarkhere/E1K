"use client";
import { useState } from "react";
export default function Contact() {
  const [status, setStatus] = useState("");
  return (
    <form
      id="lomake"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("Lähetetään…");
        try {
          const response = await fetch("/api/email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          });
          if (!response.ok) throw Error();
          form.reset();
          setStatus("Kiitos yhteydenotostasi!");
        } catch {
          setStatus(
            "Lähetys epäonnistui. Soita tai lähetä sähköpostia Eemilille.",
          );
        }
      }}
    >
      <label>
        Nimi
        <input name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        Sähköposti
        <input
          name="email"
          autoComplete="email"
          type="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Kerro hankkeen sijainnista, laajuudesta ja aikataulusta
        <textarea name="message" rows={6} required maxLength={5000} />
      </label>
      <button className="btn dark" disabled={status === "Lähetetään…"}>
        Lähetä viesti →
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
