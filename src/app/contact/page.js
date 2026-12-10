"use client";

import { useEffect, useState } from "react";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState({ type: "", message: "" });

  useEffect(() => {
    const existing = document.querySelector("script[data-web3forms-client]");
    if (existing) return;

    const script = document.createElement("script");
    script.src = "https://web3forms.com/client/script.js";
    script.async = true;
    script.defer = true;
    script.dataset.web3formsClient = "true";
    document.head.appendChild(script);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!accessKey) {
      setResult({ type: "error", message: "Le formulaire est en cours de configuration. Écrivez-nous à info@auxpoints.com." });
      return;
    }

    if (form.elements.botcheck.value) {
      setResult({ type: "error", message: "Erreur : spam détecté." });
      return;
    }

    setIsSubmitting(true);
    setResult({ type: "", message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await response.json();

      if (response.ok && data.success) {
        form.reset();
        setResult({ type: "success", message: "Message envoyé. Merci pour votre prise de contact." });
      } else {
        setResult({ type: "error", message: data.message || "Erreur lors de l’envoi. Veuillez réessayer ou nous écrire directement." });
      }
    } catch {
      setResult({ type: "error", message: "Erreur lors de l’envoi. Veuillez réessayer ou nous écrire directement." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="flex-1 overflow-y-auto bg-black py-6 sm:py-10">
      <div className="page-copy mx-auto w-full max-w-xl">
        <h1>Nous contacter</h1>
        <p className="mb-5">Une question, une idée ou une proposition? Écrivez-nous.</p>

        <form onSubmit={handleSubmit} className="space-y-4" aria-label="Formulaire de contact">
          <input type="hidden" name="access_key" value={accessKey || ""} />
          <input type="hidden" name="subject" value="Nouveau message depuis aux points" />
          <input type="hidden" name="from_name" value="Site Web aux points" />
          <input type="text" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true" />

          <label className="block text-sm font-medium">Nom
            <input required name="name" autoComplete="name" className="mt-1.5 h-10 w-full border border-white/50 bg-black px-3 text-white outline-none transition-colors focus:border-white" />
          </label>

          <label className="block text-sm font-medium">Courriel
            <input required type="email" name="email" autoComplete="email" className="mt-1.5 h-10 w-full border border-white/50 bg-black px-3 text-white outline-none transition-colors focus:border-white" />
          </label>

          <label className="block text-sm font-medium">Message
            <textarea required name="message" rows="3" className="mt-1.5 min-h-24 w-full resize-none border border-white/50 bg-black px-3 py-2 text-white outline-none transition-colors focus:border-white" />
          </label>

          <div className="flex justify-center py-1">
            <div className="h-captcha" data-captcha="true" data-size="compact" aria-label="Vérification de sécurité" />
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full border border-white px-5 py-2 transition-colors hover:bg-white hover:text-black disabled:cursor-wait disabled:opacity-60 sm:w-auto">
            {isSubmitting ? "Envoi en cours…" : "Envoyer"}
          </button>

          {result.message && <p role="alert" aria-live="polite" className={result.type === "success" ? "text-green-300" : "text-red-300"}>{result.message}</p>}
        </form>
      </div>
    </section>
  );
}

