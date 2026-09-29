import { useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

type Status = "idle" | "sending" | "sent" | "error";
type FieldName = "nom" | "prenom" | "email" | "profil" | "objet" | "message" | "rgpd";

const PROFILS = ["Particulier", "Professionnel", "Presse", "Autre"];

const MESSAGES: Record<FieldName, string> = {
  nom: "Veuillez indiquer votre nom.",
  prenom: "Veuillez indiquer votre prénom.",
  email: "Veuillez indiquer une adresse e-mail valide.",
  profil: "Veuillez choisir votre profil.",
  objet: "Veuillez indiquer l'objet de votre message.",
  message: "Veuillez écrire votre message.",
  rgpd: "Veuillez accepter l'utilisation de vos données pour que nous puissions vous répondre.",
};

function validate(form: HTMLFormElement): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const fd = new FormData(form);
  (["nom", "prenom", "objet", "message"] as const).forEach((k) => {
    if (!String(fd.get(k) ?? "").trim()) errors[k] = MESSAGES[k];
  });
  const email = form.elements.namedItem("email") as HTMLInputElement;
  if (!email.value.trim() || !email.validity.valid) errors.email = MESSAGES.email;
  if (!fd.get("profil")) errors.profil = MESSAGES.profil;
  if (!fd.get("rgpd")) errors.rgpd = MESSAGES.rgpd;
  return errors;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  const invalid = (k: FieldName) => (errors[k] ? true : undefined);
  const describedBy = (k: FieldName) => (errors[k] ? `ct-err-${k}` : undefined);
  const errorText = (k: FieldName) =>
    errors[k] ? <span id={`ct-err-${k}`} className="ct-field-error">{errors[k]}</span> : null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const el = form.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }

    setStatus("sending");
    try {
      const formData = new FormData(form);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div className="coala-page">
      <Helmet>
        <title>Contact — Connect Link / COALA</title>
        <meta name="description" content="Contactez l'équipe Connect Link pour toute question sur COALA : commande, devis, démonstration, partenariat." />
        <link rel="canonical" href="https://blousecoala.fr/contact" />
      </Helmet>
      <NavBar />
      <main>
        <section className="c-section-pad-lg">
          <div className="c-container dv-grid">
            <div>
              <p className="c-eyebrow"><span className="c-dot" />Nous joindre</p>
              <h1 className="c-h-display ct-title">
                Contactez-<em>nous</em>.
              </h1>
              <p className="c-lede ct-lede">
                Vous avez une question sur COALA ? Vous souhaitez un devis ou une démonstration ? Écrivez-nous, notre équipe vous répond rapidement.
              </p>
              <div className="ct-coords">
                <div>
                  <p className="ct-coords-label">Email</p>
                  <a href="mailto:contact@connectlink.fr" className="ct-coords-link">contact@connectlink.fr</a>
                </div>
                <div>
                  <p className="ct-coords-label">Adresse</p>
                  <p className="ct-coords-text">
                    70 rue du Docteur Yersin<br />
                    Bio-incubateur Eurasanté<br />
                    59120 Loos · France
                  </p>
                </div>
              </div>
            </div>

            {status === "sent" ? (
              <div className="dv-form dv-success" role="status">
                <h2 className="c-h3">Merci, votre message a bien été envoyé. Nous vous répondons rapidement.</h2>
              </div>
            ) : (
              <form
                className="dv-form"
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                noValidate
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />
                <label className="ct-honey" aria-hidden="true">
                  Ne pas remplir
                  <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>

                {errorCount > 0 && (
                  <p className="dv-error" role="alert">
                    {errorCount === 1 ? "Un champ est à corriger." : `${errorCount} champs sont à corriger.`}
                  </p>
                )}

                <div className="dv-row">
                  <div className="dv-field">
                    <label htmlFor="ct-nom">Nom <em>*</em></label>
                    <input id="ct-nom" type="text" name="nom" required autoComplete="family-name"
                      aria-invalid={invalid("nom")} aria-describedby={describedBy("nom")} />
                    {errorText("nom")}
                  </div>
                  <div className="dv-field">
                    <label htmlFor="ct-prenom">Prénom <em>*</em></label>
                    <input id="ct-prenom" type="text" name="prenom" required autoComplete="given-name"
                      aria-invalid={invalid("prenom")} aria-describedby={describedBy("prenom")} />
                    {errorText("prenom")}
                  </div>
                </div>

                <div className="dv-row">
                  <div className="dv-field">
                    <label htmlFor="ct-email">E-mail <em>*</em></label>
                    <input id="ct-email" type="email" name="email" required autoComplete="email"
                      aria-invalid={invalid("email")} aria-describedby={describedBy("email")} />
                    {errorText("email")}
                  </div>
                  <div className="dv-field">
                    <label htmlFor="ct-telephone">Téléphone</label>
                    <input id="ct-telephone" type="tel" name="telephone" autoComplete="tel" />
                  </div>
                </div>

                <fieldset className="ct-fieldset" aria-invalid={invalid("profil")} aria-describedby={describedBy("profil")}>
                  <legend>Vous êtes <em>*</em></legend>
                  <div className="ct-radios">
                    {PROFILS.map((p) => (
                      <label key={p} className="ct-radio">
                        <input type="radio" name="profil" value={p} required />
                        <span>{p}</span>
                      </label>
                    ))}
                  </div>
                  {errorText("profil")}
                </fieldset>

                <div className="dv-field">
                  <label htmlFor="ct-objet">Objet <em>*</em></label>
                  <input id="ct-objet" type="text" name="objet" required
                    aria-invalid={invalid("objet")} aria-describedby={describedBy("objet")} />
                  {errorText("objet")}
                </div>

                <div className="dv-field">
                  <label htmlFor="ct-message">Message <em>*</em></label>
                  <textarea id="ct-message" name="message" rows={6} required
                    aria-invalid={invalid("message")} aria-describedby={describedBy("message")} />
                  {errorText("message")}
                </div>

                <div className="ct-consent">
                  <input id="ct-rgpd" type="checkbox" name="rgpd" required
                    aria-invalid={invalid("rgpd")} aria-describedby={describedBy("rgpd")} />
                  <label htmlFor="ct-rgpd">
                    J'accepte que mes données soient utilisées pour répondre à ma demande. Voir la{" "}
                    <a href="/politique-confidentialite/">politique de confidentialité</a>. <em>*</em>
                  </label>
                  {errorText("rgpd")}
                </div>

                {status === "error" && (
                  <p className="dv-error" role="alert">
                    L'envoi a échoué. Réessayez ou écrivez-nous à{" "}
                    <a href="mailto:contact@connectlink.fr">contact@connectlink.fr</a>
                  </p>
                )}

                <div className="dv-actions">
                  <button type="submit" className="c-btn c-btn--primary c-btn--lg" disabled={status === "sending"}>
                    {status === "sending" ? "Envoi en cours…" : "Envoyer"}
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
