"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error" | "invalid";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [fallback, setFallback] = useState("");

  return (
    <form
      id="lomake"
      onSubmit={async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        if (!name || !email || !message) {
          setStatus("invalid");
          return;
        }
        // Keep a user-controlled alternative in case the email service fails.
        setFallback(
          "mailto:eemil.kortelainen@e1k.fi?subject=" +
            encodeURIComponent("Yhteydenotto E1K:n verkkosivuilta") +
            "&body=" + encodeURIComponent(
              "Nimi: " + name + "\nSähköposti: " + email + "\n\n" + message
            )
        );
        setStatus("sending");
        try {
          const response = await fetch("/api/email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
          });
          if (response.status === 400) {
            setStatus("invalid");
            return;
          }
          const result = await response.json().catch(() => null);
          if (!response.ok || result?.ok !== true) throw new Error("Send failed");
          form.reset();
          setFallback("");
          setStatus("success");
        } catch {
          setStatus("error");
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
      <button className="btn dark" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Lähetetään…" : "Lähetä viesti →"}
      </button>
      <div role="status" aria-live="polite">
        {status === "success" && <p>Kiitos yhteydenotostasi! Viesti on lähetetty.</p>}
        {status === "invalid" && <p>Tarkista nimi, sähköpostiosoite ja viesti.</p>}
        {status === "error" && (
          <>
            <p>
              Automaattinen lähetys ei onnistunut. Tietosi ovat edelleen
              lomakkeella. Voit avata valmiiksi täytetyn viestin omassa
              sähköpostisovelluksessasi ja lähettää sen sieltä.
            </p>
            <a className="btn dark" href={fallback}>Avaa sähköpostiviesti →</a>
            <p>
              Voit myös soittaa <a href="tel:+358443091120">+358 44 309 1120</a>
              {" "}tai lähettää viestin osoitteeseen{" "}
              <a href="mailto:eemil.kortelainen@e1k.fi">eemil.kortelainen@e1k.fi</a>.
            </p>
          </>
        )}
      </div>
    </form>
  );
}
