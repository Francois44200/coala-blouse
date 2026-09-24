import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/coala/NavBar";
import { Footer } from "@/components/coala/Footer";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".c-reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("c-reveal--in"); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const VIDEO_ID = "l8cmaHFffg0";

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);
const AlertIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

/* ── Pictogrammes de section ── */
const pictoProps = {
  width: 22, height: 22, viewBox: "0 0 24 24", fill: "none",
  stroke: "currentColor", strokeWidth: 1.5,
  strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const SpineIcon = () => (
  <svg {...pictoProps}><path d="M12 3v18" /><path d="M9 5h6M8.5 9h7M8.5 13h7M9 17h6" /></svg>
);
const KneeIcon = () => (
  <svg {...pictoProps}><path d="M8 3v6a4 4 0 0 0 4 4 4 4 0 0 1 4 4v4" /><circle cx="12" cy="13" r="1.4" /></svg>
);
const FeetIcon = () => (
  <svg {...pictoProps}><path d="M6 21v-4a3 3 0 0 1 3-3V7a2 2 0 1 0-4 0v3" /><path d="M18 21v-4a3 3 0 0 0-3-3V7a2 2 0 1 1 4 0v3" /></svg>
);
const LungeIcon = () => (
  <svg {...pictoProps}><circle cx="12" cy="4.5" r="2" /><path d="M12 7v5M12 12l-5 9M12 12l5 9M7 10h10" /></svg>
);
const WashIcon = () => (
  <svg {...pictoProps}><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="13" r="4" /><path d="M8 7h.01M11 7h.01" /></svg>
);
const BeltIcon = () => (
  <svg {...pictoProps}><path d="M3 9h18v6H3z" /><path d="M9 9v6M15 9v6" /></svg>
);
const DryIcon = () => (
  <svg {...pictoProps}><path d="M12 3s5 5.2 5 9a5 5 0 0 1-10 0c0-3.8 5-9 5-9z" /></svg>
);
const StarIcon = () => (
  <svg {...pictoProps} width={18} height={18}><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" /></svg>
);

const SHOP_IMG = "https://cdn.shopify.com/s/files/1/0928/2342/1309/files";

function SectionMedia({ src, alt, ratio = "3 / 4" }: { src: string; alt: string; ratio?: string }) {
  return (
    <div className="ccm-media" style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

/* ── S'équiper / se déséquiper ── */
const STEPS_EQUIPER = [
  { n: "01", title: "Enfiler la blouse", body: "COALA s'enfile comme une blouse ordinaire : la ceinture lombaire est ouverte et scratchée sur la blouse, les sangles de bretelle sont relâchées." },
  { n: "02", title: "Ouvrir les deux boutons du bas", body: "Les deux boutons les plus bas donnent accès à la ceinture lombaire et aux tenseurs de bretelle." },
  { n: "03", title: "Serrer la ceinture lombaire", body: "Serrez puis scratchez la ceinture au niveau de tension souhaité." },
  { n: "04", title: "Tendre les bretelles", body: "Tirez sur la sangle basse des tenseurs de bretelle pour obtenir la tension voulue, en position fermée." },
  { n: "05", title: "Refermer la blouse", body: "Refermez les deux derniers boutons. La contention est active : vous êtes prêt·e pour l'action." },
];

const STEPS_DESEQUIPER = [
  { n: "01", title: "Ouvrir les deux boutons du bas", body: "L'action d'assistance physique est terminée : vous pouvez désactiver la contention." },
  { n: "02", title: "Libérer la tension des épaules", body: "Relevez les tenseurs sous les aisselles pour relâcher les bretelles." },
  { n: "03", title: "Déscratcher la ceinture lombaire", body: "Ouvrez la ceinture pour supprimer complètement la tension." },
  { n: "04", title: "Ranger la ceinture", body: "Rescratchez les deux extrémités de la ceinture à l'intérieur des deux pans de la blouse." },
  { n: "05", title: "Refermer les deux boutons du bas", body: "COALA redevient une blouse ordinaire, imperceptible pour l'utilisateur comme pour le regard des autres." },
];

/* ── Situations d'usage ── */
const SITUATIONS = [
  "Transfert assis-debout",
  "Transfert fauteuil → toilettes",
  "Rehausse au lit et levé",
  "Aide à la marche",
  "Rehausse au fauteuil",
  "Retournement au lit",
];

const PROFILS = [
  "Capacité à comprendre un guidage de coopération",
  "Qualité de l'appui",
  "Poids",
  "Mobilité",
  "Équilibre",
  "Tonus des membres supérieurs",
];

/* ── Repères de prise ── */
const REPERES = [
  { ok: true, titre: "Prise croisée", detail: "Proposez une poignée basse et la poignée haute du côté opposé. La main haute peut être placée en direction du déplacement, pour aider à guider le regard du patient." },
  { ok: true, titre: "Deux poignées basses", detail: "Proposer les deux poignées basses limite encore la charge sur les épaules et le dos." },
  { ok: false, titre: "Jamais les deux poignées hautes", detail: "Ne proposez pas les deux poignées hautes simultanément : cela crée des contraintes sur les épaules et le dos." },
  { ok: false, titre: "Ne pas laisser les poignées sorties", detail: "Entre deux utilisations, rangez les poignées : risque d'accrochage et de saisie non souhaitée." },
  { ok: false, titre: "Désactiver la contention hors usage", detail: "Relâchez ceinture et bretelles pendant les phases sans assistance physique : aide au repas, pause…" },
];

/* ── Guidance verbale ── */
const SCRIPT_EVALUATION = [
  "« Pouvez-vous attraper cette poignée ? »",
  "« Vous sentez-vous fort·e ? »",
];

const SCRIPT_SEQUENCE = [
  "« Attrapez ces poignées »",
  "« Fermez bien vos mains »",
  "« Serrez bien fort, vous vous sentez fort·e ? »",
  "« Reculez vos pieds au maximum »",
  "« Penchez-vous en avant »",
  "« Tirez les poignées vers vous et poussez sur les jambes »",
];

/* ── Posture de l'aidant ── */
const POSTURE = [
  { icon: <SpineIcon />, titre: "Dos droit", detail: "Conservez le dos bien droit en guidant le patient à reculer ses pieds et à se pencher vers vous." },
  { icon: <KneeIcon />, titre: "Hanches et genoux fléchis", detail: "Fléchissez légèrement les hanches et les genoux pour accompagner efficacement l'action du patient." },
  { icon: <FeetIcon />, titre: "Pieds écartés", detail: "Écartez les pieds pour augmenter votre stabilité." },
  { icon: <LungeIcon />, titre: "Fentes avant / arrière", detail: "Engagez un pied entre les pieds du patient et activez des mouvements de fentes pour accompagner le déplacement." },
];

/* ── Entretien ── */
const ENTRETIEN = [
  { icon: <WashIcon />, text: "Lavage coton à 40 °C." },
  { icon: <BeltIcon />, text: "Scratchez la ceinture fermée, passant dans les poignées, avant la mise en machine." },
  { icon: <DryIcon />, text: "Sélectionnez un cycle de séchage délicat ou basse température." },
];

/* ── Déploiement ── */
const FACTEURS = [
  "Proposer COALA à des soignants volontaires",
  "Adopter le bon guidage gestuel",
  "Guider les patients vers les poignées basses",
  "Libérer la contention et ranger les poignées",
  "Désapprendre à ne plus porter",
];

const VERBATIMS = {
  soignant: [
    "« Moins de fatigue en fin de journée »",
    "« Plus de sécurité, je garde les mains libres »",
    "« Facile à utiliser »",
    "« On prend vite l'habitude »",
  ],
  patient: [
    "« On est face à face, les yeux dans les yeux »",
    "« Plus de participation active »",
    "« Meilleure accroche »",
    "« Sentiment de sécurité »",
  ],
};

/* ── JSON-LD ── */
const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "COALA — démonstration d'un transfert assisté",
  description: "Démonstration de la blouse COALA en situation réelle : activation de la contention, guidage du patient et accompagnement du transfert.",
  thumbnailUrl: `https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
  uploadDate: "2024-01-01",
  contentUrl: `https://www.youtube.com/watch?v=${VIDEO_ID}`,
  embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
  publisher: {
    "@type": "Organization",
    name: "Connect Link",
    url: "https://blousecoala.fr",
  },
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Activer la contention de la blouse COALA",
  description: "Les cinq gestes pour s'équiper avec la blouse COALA avant une action d'assistance physique.",
  step: STEPS_EQUIPER.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.title,
    text: s.body,
  })),
};

function StepList({ steps, accent }: { steps: typeof STEPS_EQUIPER; accent: string }) {
  return (
    <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {steps.map((s, i) => (
        <li key={s.n} className="c-reveal" style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "24px 32px", padding: "28px 0", borderTop: "1px solid var(--hair)", alignItems: "start", transitionDelay: `${i * 60}ms` }}>
          <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(32px,3.5vw,46px)", lineHeight: 1, color: accent, letterSpacing: "-0.02em" }}>{s.n}</div>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 500, color: "var(--ink)", margin: 0, letterSpacing: "-0.01em" }}>{s.title}</h3>
            <p style={{ marginTop: 10, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: "60ch" }}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function CommentCaMarche() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>Comment utiliser la blouse COALA — Guide d'utilisation</title>
        <meta name="description" content="Guide d'utilisation COALA : activer et désactiver la contention, situations d'usage, repères de prise, guidance verbale du patient, posture de l'aidant et entretien." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Comment utiliser la blouse COALA — Guide d'utilisation" />
        <meta property="og:description" content="S'équiper, guider le patient, accompagner le transfert, se déséquiper : le protocole COALA issu du support de formation Connect Link." />
        <meta property="og:url" content="https://blousecoala.fr/comment-ca-marche" />
        <meta property="og:site_name" content="COALA" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://blousecoala.fr/comment-ca-marche" />
        <script type="application/ld+json">{JSON.stringify(videoJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(howToJsonLd)}</script>
      </Helmet>

      <NavBar />
      <main>

        {/* ── Hero ── */}
        <section style={{ padding: "48px 0 72px", position: "relative", isolation: "isolate" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 60% at 80% 10%, rgba(220,234,255,0.55) 0%, transparent 70%)", zIndex: -1 }} />
          <div className="c-container">
            <nav aria-label="Fil d'ariane" style={{ fontSize: 13, color: "var(--muted)", marginBottom: 24, display: "flex", gap: 6, alignItems: "center" }}>
              <Link to="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Accueil</Link>
              <span>/</span>
              <span>Comment ça marche</span>
            </nav>
            <p className="c-eyebrow"><span className="c-dot" />Guide d'utilisation</p>
            <h1 className="c-h-display" style={{ marginTop: 16, maxWidth: "20ch" }}>
              S'équiper, accompagner,<br />se <em>déséquiper</em>.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "56ch" }}>
              COALA s'active en quelques secondes, se désactive tout aussi vite. Entre les deux, le patient
              participe : on ne le porte plus, on l'accompagne. Ce guide reprend le support de formation
              utilisé lors des déploiements.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
              <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" className="c-btn c-btn--primary">
                Commander COALA
              </a>
              <Link to="/la-blouse-coala" className="c-btn c-btn--ghost">
                Voir la fiche produit <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Vidéo ── */}
        <section className="c-section-pad" style={{ background: "var(--navy)" }}>
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 760 }}>
              <p className="c-eyebrow" style={{ color: "rgba(245,240,230,0.7)" }}><span className="c-dot" />Démonstration vidéo</p>
              <h2 className="c-h1" style={{ color: "#F5F0E6", marginTop: 14 }}>
                Le geste COALA<br />en <em>situation réelle</em>.
              </h2>
            </div>
            <div className="c-reveal" style={{ marginTop: 40, borderRadius: 18, overflow: "hidden", maxWidth: 840, aspectRatio: "16/9", background: "#0A1B2F" }}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
                title="Démonstration de la blouse COALA"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ display: "block", width: "100%", height: "100%", border: 0 }}
              />
            </div>
          </div>
        </section>

        {/* ── S'équiper / se déséquiper ── */}
        <section className="c-section-pad-lg" id="etapes">
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 720 }}>
              <p className="c-eyebrow"><span className="c-dot" />Mode d'emploi</p>
              <h2 className="c-h1" style={{ marginTop: 14 }}>
                Activer, puis désactiver<br />la <em>contention</em>.
              </h2>
              <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
                Cinq gestes pour s'équiper avant une action d'assistance physique. Cinq gestes pour revenir
                à une blouse ordinaire une fois le transfert terminé.
              </p>
            </div>

            <div className="ccm-steps-grid" style={{ marginTop: 56 }}>
              <div>
                <p style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 16, fontWeight: 500 }}>Phase 1 — S'équiper</p>
                <StepList steps={STEPS_EQUIPER} accent="var(--accent)" />
              </div>
              <div className="ccm-steps-media c-reveal">
                <SectionMedia
                  src={`${SHOP_IMG}/COALAouverteharnais.png?v=1770111585&width=700`}
                  alt="Blouse COALA ouverte, ceinture lombaire et tenseurs de bretelle visibles"
                />
                <p className="ccm-media-caption">Ceinture lombaire et tenseurs de bretelle, contention active.</p>
              </div>
            </div>

            <div className="ccm-steps-grid" style={{ marginTop: 48 }}>
              <div>
                <p style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 16, fontWeight: 500 }}>Phase 2 — Se déséquiper</p>
                <StepList steps={STEPS_DESEQUIPER} accent="var(--navy)" />
                <div style={{ borderBottom: "1px solid var(--hair)" }} />
              </div>
              <div className="ccm-steps-media c-reveal">
                <SectionMedia
                  src={`${SHOP_IMG}/Coalasanspoignee.png?v=1769697464&width=700`}
                  alt="Blouse COALA poignées rentrées, redevenue une blouse ordinaire"
                />
                <p className="ccm-media-caption">Contention relâchée : COALA redevient une blouse ordinaire.</p>
              </div>
            </div>

            <div className="c-reveal" style={{ marginTop: 32, padding: "20px 24px", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)", display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ color: "#C97A52", flexShrink: 0, marginTop: 1 }}><AlertIcon /></span>
              <p style={{ margin: 0, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55 }}>
                Vigilance à l'équipement : vérifiez que les deux parties de la ceinture passent bien dans
                les poignées, à l'intérieur de la blouse.
              </p>
            </div>
          </div>
        </section>

        {/* ── Situations d'usage ── */}
        <section className="c-section-pad-lg" style={{ background: "var(--bg-elev)" }} id="situations">
          <div className="c-container">
            <div className="ccm-intro-grid">
              <div className="c-reveal">
                <p className="c-eyebrow"><span className="c-dot" />Situations d'usage</p>
                <h2 className="c-h1" style={{ marginTop: 14 }}>
                  Quand COALA<br />vous <em>aide</em>.
                </h2>
                <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
                  Identifiez les cas d'assistance physique où COALA diminue la charge dans vos bras et
                  votre dos, et où la participation du patient est facilitée.
                </p>
              </div>
              <div className="ccm-intro-media c-reveal" style={{ transitionDelay: "120ms" }}>
                <img
                  src="https://cdn.shopify.com/s/files/1/0928/2342/1309/files/Transfert_-_mise_au_dehambulateur_sans_prise.png?v=1770111585&width=700"
                  alt="Soignante accompagnant une personne âgée vers son déambulateur avec la blouse COALA"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="c-reveal" style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
              {SITUATIONS.map((s) => (
                <div key={s} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "16px 20px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                  <span style={{ color: "#2F7A52", flexShrink: 0, marginTop: 1 }}><CheckIcon /></span>
                  <span style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.45 }}>{s}</span>
                </div>
              ))}
            </div>

            <div className="c-reveal" style={{ marginTop: 48, padding: "32px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
              <h3 style={{ fontSize: 19, fontWeight: 500, color: "var(--ink)", margin: 0 }}>Pour quels profils de patient ?</h3>
              <p style={{ marginTop: 10, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: "68ch" }}>
                Le patient est-il en capacité de comprendre un guidage de coopération ? Sa condition
                physique permet-elle d'envisager l'usage de COALA ? Évaluez au cas par cas :
              </p>
              <ul style={{ margin: "20px 0 0", padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: 10 }}>
                {PROFILS.map((p) => (
                  <li key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14.5, color: "var(--ink-2)" }}>
                    <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: 2 }}><CheckIcon /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 20, fontSize: 13, color: "var(--muted)", maxWidth: "72ch" }}>
                En cas de doute sur l'adéquation de COALA à la situation d'un patient, consultez l'équipe
                soignante référente.
              </p>
            </div>
          </div>
        </section>

        {/* ── Repères de prise ── */}
        <section className="c-section-pad-lg" id="reperes">
          <div className="c-container">
            <div className="ccm-intro-grid">
              <div className="c-reveal">
                <p className="c-eyebrow"><span className="c-dot" />Repères d'utilisation</p>
                <h2 className="c-h1" style={{ marginTop: 14 }}>
                  Quelles poignées<br /><em>proposer</em>.
                </h2>
                <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
                  Le choix des prises détermine la charge qui reste sur vos épaules et votre dos.
                </p>
              </div>
              <div className="c-reveal" style={{ transitionDelay: "120ms" }}>
                <SectionMedia
                  src={`${SHOP_IMG}/ChatGPT_Image_26_dec._2025_19_00_17.png?v=1770111585&width=700`}
                  alt="Gros plan sur une zone de prise à l'épaule de la blouse COALA"
                />
                <p className="ccm-media-caption">Zone de prise haute, à l'épaule.</p>
              </div>
            </div>
            <div className="c-reveal" style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
              {REPERES.map((r) => (
                <div key={r.titre} style={{ padding: "26px 28px", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ color: r.ok ? "#2F7A52" : "#C97A52", flexShrink: 0, display: "inline-flex" }}>
                      {r.ok ? <CheckIcon /> : <AlertIcon />}
                    </span>
                    <strong style={{ fontSize: 17, fontWeight: 600, color: "var(--ink)" }}>{r.titre}</strong>
                  </div>
                  <p style={{ margin: "10px 0 0", fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55 }}>{r.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Guidance verbale ── */}
        <section className="c-section-pad-lg" style={{ background: "var(--bg-elev)" }} id="script-verbal">
          <div className="c-container">
            <div className="ccm-intro-grid">
              <div>
                <p className="c-eyebrow c-reveal"><span className="c-dot" />Guidance verbale</p>
                <h2 className="c-h1 c-reveal" style={{ marginTop: 14 }}>
                  Les mots qui<br /><em>mobilisent</em> le patient.
                </h2>
                <p className="c-lede c-reveal" style={{ marginTop: 20, maxWidth: "52ch" }}>
                  Guidez le patient le plus clairement possible pour coordonner votre action. N'hésitez pas à
                  répéter et à formuler différemment : chaque binôme trouve ses propres repères.
                </p>
              </div>
              <div className="c-reveal" style={{ transitionDelay: "120ms" }}>
                <SectionMedia
                  src={`${SHOP_IMG}/ChatGPT_Image_5_dec._2025_10_53_22_c6c4330d-01e7-4274-9293-d4bb24e11d1b.png?v=1770111585&width=800`}
                  alt="Soignante guidant un patient vers les zones de prise de la blouse COALA"
                  ratio="4 / 3"
                />
                <p className="ccm-media-caption">Le contact visuel est conservé pendant toute la manœuvre.</p>
              </div>
            </div>

            <div className="c-reveal" style={{ marginTop: 40, maxWidth: 720 }}>
              <p style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14, fontWeight: 500 }}>Évaluer la capacité à collaborer</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {SCRIPT_EVALUATION.map((p) => (
                  <span key={p} style={{ padding: "12px 18px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: 999, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 15.5, color: "var(--ink)" }}>{p}</span>
                ))}
              </div>
            </div>

            <div className="c-reveal" style={{ marginTop: 40, maxWidth: 720 }}>
              <p style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14, fontWeight: 500 }}>Séquence d'un transfert</p>
              <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {SCRIPT_SEQUENCE.map((phrase, i) => (
                  <li key={phrase} style={{ padding: "18px 24px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)", display: "grid", gridTemplateColumns: "40px 1fr", gap: 18, alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 24, color: "var(--accent)", lineHeight: 1 }}>{i + 1}</span>
                    <span style={{ fontSize: 16.5, color: "var(--ink)", lineHeight: 1.5, fontFamily: "var(--font-serif)", fontStyle: "italic" }}>{phrase}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Posture de l'aidant ── */}
        <section className="c-section-pad-lg" id="posture">
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 720 }}>
              <p className="c-eyebrow"><span className="c-dot" />Posture de l'aidant</p>
              <h2 className="c-h1" style={{ marginTop: 14 }}>
                Se placer en <em>force</em>,<br />sans porter.
              </h2>
              <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
                COALA sollicite moins vos articulations des membres supérieurs et du dos — à condition de
                vous placer correctement.
              </p>
            </div>
            <div className="c-reveal" style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {POSTURE.map((item) => (
                <div key={item.titre} style={{ padding: "28px", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                  <span className="ccm-picto">{item.icon}</span>
                  <strong style={{ display: "block", fontSize: 17, fontWeight: 600, color: "var(--ink)", margin: "16px 0 10px" }}>{item.titre}</strong>
                  <p style={{ margin: 0, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55 }}>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Entretien ── */}
        <section className="c-section-pad-lg" style={{ background: "var(--bg-elev)" }} id="entretien">
          <div className="c-container">
            <div className="ccm-intro-grid">
              <div className="c-reveal">
                <p className="c-eyebrow"><span className="c-dot" />Entretien</p>
                <h2 className="c-h1" style={{ marginTop: 14 }}>
                  Précautions de <em>lavage</em>.
                </h2>
                <ul style={{ marginTop: 40, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {ENTRETIEN.map((e) => (
                    <li key={e.text} style={{ display: "flex", gap: 16, alignItems: "center", padding: "18px 22px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                      <span className="ccm-picto ccm-picto--sm">{e.icon}</span>
                      <span style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.5 }}>{e.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="c-reveal" style={{ transitionDelay: "120ms" }}>
                <SectionMedia
                  src={`${SHOP_IMG}/Packshotplie.png?v=1770111585&width=700`}
                  alt="Blouse COALA pliée, prête pour le lavage"
                />
                <p className="ccm-media-caption">Ceinture scratchée et poignées rentrées avant la mise en machine.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Déploiement ── */}
        <section className="c-section-pad-lg" id="deploiement">
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 720 }}>
              <p className="c-eyebrow"><span className="c-dot" />Déployer dans votre structure</p>
              <h2 className="c-h1" style={{ marginTop: 14 }}>
                Les cinq facteurs<br />de <em>succès</em>.
              </h2>
            </div>
            <ol className="c-reveal" style={{ marginTop: 48, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {FACTEURS.map((f, i) => (
                <li key={f} style={{ padding: "28px 24px", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                  <span aria-hidden="true" style={{ display: "flex", gap: 2, color: "var(--accent)", marginBottom: 14 }}>
                    {Array.from({ length: i + 1 }, (_, k) => <StarIcon key={k} />)}
                  </span>
                  <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 30, color: "var(--accent)", lineHeight: 1 }}>{`0${i + 1}`}</span>
                  <p style={{ margin: "14px 0 0", fontSize: 16, color: "var(--ink)", lineHeight: 1.45 }}>{f}</p>
                </li>
              ))}
            </ol>

            <div className="c-reveal" style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: 16 }}>
              <div style={{ padding: "32px", background: "var(--navy)", borderRadius: "var(--r-lg)" }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(245,240,230,0.6)" }}>Côté soignant</p>
                <ul style={{ margin: "18px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {VERBATIMS.soignant.map((v) => (
                    <li key={v} style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 16.5, color: "#F5F0E6", lineHeight: 1.45 }}>{v}</li>
                  ))}
                </ul>
              </div>
              <div style={{ padding: "32px", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>Côté patient</p>
                <ul style={{ margin: "18px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {VERBATIMS.patient.map((v) => (
                    <li key={v} style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 16.5, color: "var(--ink)", lineHeight: 1.45 }}>{v}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA final ── */}
        <section className="c-section-pad-lg">
          <div className="c-container">
            <div className="c-reveal" style={{ display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "space-between", alignItems: "center", padding: "48px", background: "var(--navy)", borderRadius: 22 }}>
              <div style={{ maxWidth: "44ch" }}>
                <h2 style={{ color: "#F5F0E6", margin: 0, fontSize: "clamp(24px,3vw,36px)", fontFamily: "var(--font-serif)", fontStyle: "italic", letterSpacing: "-0.01em", lineHeight: 1.2 }}>
                  Prêt·e à essayer COALA ?
                </h2>
                <p style={{ color: "rgba(245,240,230,0.75)", marginTop: 14, fontSize: 16, lineHeight: 1.5 }}>
                  Commander directement ou demander un devis pour votre structure.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href="https://shop.connectlink.fr" target="_blank" rel="noopener noreferrer" className="c-btn c-btn--accent c-btn--lg">
                  Commander la blouse
                </a>
                <Link to="/devis" className="c-btn c-btn--lg" style={{ background: "rgba(255,255,255,0.1)", color: "#F5F0E6", border: "1px solid rgba(255,255,255,0.2)" }}>
                  Devis structure
                </Link>
              </div>
            </div>

            <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))", gap: 1, background: "var(--hair)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)", overflow: "hidden" }}>
              {[
                { eyebrow: "La blouse en détail", title: "Fiche produit complète", to: "/la-blouse-coala" },
                { eyebrow: "Ils l'utilisent", title: "Témoignages & résultats", to: "/preuves-resultats" },
                { eyebrow: "Questions", title: "FAQ complète", to: "/faq" },
              ].map((c) => (
                <Link key={c.to} to={c.to} style={{ display: "flex", flexDirection: "column", gap: 6, padding: "28px 32px", background: "var(--bg)", textDecoration: "none" }}>
                  <span style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>{c.eyebrow}</span>
                  <span style={{ fontSize: 18, fontWeight: 500, color: "var(--ink)" }}>{c.title} →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
