import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

const ENDPOINT = "https://formsubmit.co/ajax/c595c7400fb0ccf7c2a48872410c6dd7";

type Status = "idle" | "sending" | "sent" | "error";

export default function Devis() {
  const [status, setStatus] = useState<Status>("idle");
  const today = new Date().toISOString().slice(0, 10);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("_honey")) return;
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const company = get("Nom de la société");
    const email = get("E-mail");
    const subject = "Demande de devis COALA — " + company;
    const message = [
      "From: " + company + " — " + get("Nom du contact") + " <" + email + ">",
      "Subject: " + subject,
      "",
      "Message Body:",
      get("Quantité souhaitée"),
      get("Adresse de la société"),
      get("Date souhaitée de livraison"),
      get("Informations complémentaires"),
      "",
      "--",
      "This is a notification that a quote form was submitted on your website (COALA https://blousecoala.fr/devis).",
    ].join("\n");
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: company,
          email,
          message,
          _subject: subject,
          _replyto: email,
          _template: "basic",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="coala-page">
      <Helmet>
        <title>COALA — Demander un devis (structures de soin)</title>
        <meta name="description" content="Demandez un devis COALA pour équiper vos équipes. Structures d'aide à domicile, EHPAD, hôpitaux : devis personnalisé sous 48h." />
        <link rel="canonical" href="https://blousecoala.fr/devis" />
      </Helmet>
      <NavBar />
      <main>
        <section className="c-section-pad-lg">
          <div className="c-container dv-grid">
            <div>
              <p className="c-eyebrow"><span className="c-dot" />Professionnels &amp; structures</p>
              <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "20ch" }}>
                Demander un devis<br />pour vos <em>équipes</em>.
              </h1>
              <p className="c-lede" style={{ marginTop: 24, maxWidth: "46ch" }}>
                Complétez le formulaire : notre équipe vous répond avec un devis personnalisé sous 48h ouvrées.
              </p>
            </div>

            {status === "sent" ? (
              <div className="dv-form dv-success" role="status">
                <h2 className="c-h3">Merci, votre demande a bien été envoyée.</h2>
                <p>Nous revenons vers vous sous 48h ouvrées avec un devis personnalisé.</p>
                <button type="button" className="c-btn c-btn--ghost" onClick={() => setStatus("idle")}>
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form className="dv-form" onSubmit={handleSubmit}>
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="dv-honey" aria-hidden="true" />

                <label className="dv-field">
                  <span>Nom de la société <em>*</em></span>
                  <input type="text" name="Nom de la société" required autoComplete="organization" />
                </label>
                <label className="dv-field">
                  <span>Nom du contact <em>*</em></span>
                  <input type="text" name="Nom du contact" required autoComplete="name" />
                </label>
                <label className="dv-field">
                  <span>E-mail <em>*</em></span>
                  <input type="email" name="E-mail" required autoComplete="email" />
                </label>
                <label className="dv-field">
                  <span>Adresse de la société <em>*</em></span>
                  <input type="text" name="Adresse de la société" required autoComplete="street-address" />
                </label>
                <div className="dv-row">
                  <label className="dv-field">
                    <span>Quantité souhaitée <em>*</em></span>
                    <input type="number" name="Quantité souhaitée" required min={1} inputMode="numeric" />
                  </label>
                  <label className="dv-field">
                    <span>Date souhaitée de livraison <em>*</em></span>
                    <input type="date" name="Date souhaitée de livraison" required min={today} />
                  </label>
                </div>
                <label className="dv-field">
                  <span>Informations complémentaires</span>
                  <textarea name="Informations complémentaires" rows={6} />
                </label>

                {status === "error" && (
                  <p className="dv-error" role="alert">
                    L'envoi a échoué. Réessayez ou écrivez-nous à{" "}
                    <a href="mailto:contact@connectlink.fr">contact@connectlink.fr</a>.
                  </p>
                )}

                <div className="dv-actions">
                  <button type="submit" className="c-btn c-btn--primary c-btn--lg" disabled={status === "sending"}>
                    {status === "sending" ? "Envoi…" : "Envoyer"}
                  </button>
                  <span className="dv-required">* Champs obligatoires</span>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
