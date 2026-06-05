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

/* ── JSON-LD VideoObject ── */
const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "COALA — Transfert Assis-Debout : tutoriel complet",
  description: "Démonstration complète du transfert assis-debout avec la blouse COALA. Mode d'emploi en situation réelle par l'équipe Connect Link.",
  thumbnailUrl: "https://blousecoala.fr/favicon.png",
  uploadDate: "2024-01-01",
  /* À VALIDER: remplacer VIDEO_ID par l'identifiant réel de la vidéo YouTube */
  contentUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
  embedUrl: "https://www.youtube.com/embed/VIDEO_ID",
  publisher: {
    "@type": "Organization",
    name: "Connect Link",
    url: "https://blousecoala.fr",
  },
};

const STEPS_ENFILER = [
  { n: "01", title: "Préparer la blouse", body: "Dépliez COALA, ouverture vers le bas. Vérifiez que les quatre zones de prise (orange) sont bien visibles et accessibles." },
  { n: "02", title: "Positionner", body: "La personne est assise, dos droit si possible. Glissez la blouse par le haut, comme un haut de sport — ou par le bas si la mobilité des bras est limitée." },
  { n: "03", title: "Ajuster", body: "Remontez la blouse jusqu'aux épaules. Les poignées supérieures doivent reposer sur les trapèzes. Fermez dans le dos si présence d'ouverture dorsale." },
  { n: "04", title: "Guider verbalement", body: "Demandez à la personne : « Attrapez ces poignées, ici. Serrez bien fort. » Vérifiez visuellement que les mains sont bien positionnées." },
];

const STEPS_TRANSFERT = [
  { n: "05", title: "Se positionner (aidant)", body: "Face à la personne, pieds écartés à la largeur des épaules, genoux fléchis, dos droit. Saisissez les zones de prise latérales (flancs et hanches)." },
  { n: "06", title: "Annoncer le mouvement", body: "« Quand je dis 3, vous poussez avec vos pieds et je vous aide à monter. 1… 2… 3 ! » Le décompte permet à la personne de participer activement." },
  { n: "07", title: "Accompagner sans tirer", body: "Guidez le mouvement vers le haut-avant en accompagnant avec vos bras — ne tirez pas. La personne pousse, vous soutenez. Redressez-vous en même temps qu'elle." },
];

const SITUATIONS = [
  { label: "Transfert lit → fauteuil", ok: true },
  { label: "Transfert assis → debout (canapé, WC, chaise)", ok: true },
  { label: "Déambulation assistée (courte distance)", ok: true },
  { label: "Sortie de bain / douche assise", ok: true },
  { label: "Repositionnement au lit (avec participation partielle)", ok: true },
  { label: "Transfert sur personne totalement dépendante (0 participation)", ok: false },
  { label: "Post-opératoire récent avec restriction médicale", ok: false },
  { label: "Escarres ou lésions cutanées sur les zones de prise", ok: false },
];

export default function CommentCaMarche() {
  useReveal();

  return (
    <div className="coala-page">
      <Helmet>
        <title>Comment utiliser la blouse COALA — Guide en 7 étapes</title>
        <meta name="description" content="Mode d'emploi complet de la blouse COALA : 7 étapes pour enfiler et transférer, script verbal de guidage patient, posture soignant et situations d'usage." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Comment utiliser la blouse COALA — Guide en 7 étapes" />
        <meta property="og:description" content="Mode d'emploi COALA : 7 étapes, script verbal patient, posture soignant, situations d'usage." />
        <meta property="og:url" content="https://blousecoala.fr/comment-ca-marche" />
        <meta property="og:site_name" content="COALA" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://blousecoala.fr/comment-ca-marche" />
        <script type="application/ld+json">{JSON.stringify(videoJsonLd)}</script>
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
              Comment utiliser<br /><em>COALA</em> en 7 étapes.
            </h1>
            <p className="c-lede" style={{ marginTop: 24, maxWidth: "54ch" }}>
              Enfiler la blouse, positionner les prises, guider verbalement, accompagner le mouvement.
              Un protocole simple, appris en quelques minutes, applicable dès la première utilisation.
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
                Transfert <em>Assis-Debout</em><br />en situation réelle.
              </h2>
            </div>
            {/* À VALIDER: remplacer VIDEO_ID par l'ID YouTube réel de la vidéo "Transfert Assis-Debout" */}
            <div className="c-reveal" style={{ marginTop: 40, borderRadius: 18, overflow: "hidden", maxWidth: 840, aspectRatio: "16/9", background: "#0A1B2F", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <p style={{ color: "rgba(245,240,230,0.5)", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 18, textAlign: "center", padding: "0 24px" }}>
                La vidéo YouTube "Transfert Assis-Debout"<br />sera intégrée ici.<br />
                <a href="https://www.youtube.com/@ConnectLink-COALA" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontSize: 14, fontFamily: "var(--font-sans)", fontStyle: "normal", textDecoration: "underline", marginTop: 8, display: "inline-block" }}>
                  Voir la chaîne YouTube →
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ── 7 étapes ── */}
        <section className="c-section-pad-lg" id="etapes">
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 720 }}>
              <p className="c-eyebrow"><span className="c-dot" />Mode d'emploi</p>
              <h2 className="c-h1" style={{ marginTop: 14 }}>
                7 étapes pour un transfert<br /><em>sécurisé</em>.
              </h2>
              <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
                Les 4 premières étapes concernent l'habillage. Les 3 suivantes, le transfert lui-même.
              </p>
            </div>

            <div style={{ marginTop: 56 }}>
              <p style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 16, fontWeight: 500 }}>Phase 1 — Enfiler la blouse</p>
              <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {STEPS_ENFILER.map((s, i) => (
                  <li key={s.n} className="c-reveal" style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "24px 32px", padding: "32px 0", borderTop: "1px solid var(--hair)", alignItems: "start", transitionDelay: `${i * 60}ms` }}>
                    <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(36px,4vw,52px)", lineHeight: 1, color: "var(--accent)", letterSpacing: "-0.02em" }}>{s.n}</div>
                    <div>
                      <h3 style={{ fontSize: 20, fontWeight: 500, color: "var(--ink)", margin: 0, letterSpacing: "-0.01em" }}>{s.title}</h3>
                      <p style={{ marginTop: 10, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: "60ch" }}>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div style={{ marginTop: 32 }}>
                <p style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 16, fontWeight: 500 }}>Phase 2 — Réaliser le transfert</p>
                <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {STEPS_TRANSFERT.map((s, i) => (
                    <li key={s.n} className="c-reveal" style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "24px 32px", padding: "32px 0", borderTop: "1px solid var(--hair)", alignItems: "start", transitionDelay: `${i * 60}ms` }}>
                      <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(36px,4vw,52px)", lineHeight: 1, color: "var(--navy)", letterSpacing: "-0.02em" }}>{s.n}</div>
                      <div>
                        <h3 style={{ fontSize: 20, fontWeight: 500, color: "var(--ink)", margin: 0, letterSpacing: "-0.01em" }}>{s.title}</h3>
                        <p style={{ marginTop: 10, fontSize: 16, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: "60ch" }}>{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div style={{ borderBottom: "1px solid var(--hair)" }} />
              </div>
            </div>
          </div>
        </section>

        {/* ── Script verbal ── */}
        <section className="c-section-pad-lg" style={{ background: "var(--bg-elev)" }} id="script-verbal">
          <div className="c-container">
            <div style={{ maxWidth: 720 }}>
              <p className="c-eyebrow c-reveal"><span className="c-dot" />Script verbal recommandé</p>
              <h2 className="c-h1 c-reveal" style={{ marginTop: 14 }}>
                Les mots qui<br /><em>rassurent</em> et mobilisent.
              </h2>
              <p className="c-lede c-reveal" style={{ marginTop: 20, maxWidth: "52ch" }}>
                Ce script guide verbalement la personne accompagnée à chaque étape. Il renforce sa participation active et réduit l'appréhension.
              </p>

              <div className="c-reveal" style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { moment: "En enfilant la blouse", phrase: "« Je vais vous mettre cette blouse, elle va vous aider à vous lever. C'est confortable, vous pouvez rester habillé(e) dessous. »" },
                  { moment: "Pour positionner les mains", phrase: "« Attrapez ces poignées, ici et là. Serrez-les bien fort avec vos mains. »" },
                  { moment: "Avant le mouvement", phrase: "« Maintenant je vais vous aider à vous lever. Quand je dis 3, vous poussez avec vos pieds. On y va ensemble. 1… 2… 3 ! »" },
                  { moment: "Pendant le transfert", phrase: "« Continuez à pousser, c'est très bien. Je suis là, on monte ensemble. »" },
                  { moment: "À l'arrivée", phrase: "« Parfait ! Vous pouvez relâcher les poignées maintenant. Vous êtes bien installé(e) ? »" },
                ].map((item, i) => (
                  <div key={i} style={{ padding: "20px 24px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)", display: "grid", gridTemplateColumns: "160px 1fr", gap: 20, alignItems: "start" }}>
                    <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", fontWeight: 500, paddingTop: 2 }}>{item.moment}</span>
                    <span style={{ fontSize: 16, color: "var(--ink)", lineHeight: 1.5, fontFamily: "var(--font-serif)", fontStyle: "italic" }}>{item.phrase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Posture soignant ── */}
        <section className="c-section-pad-lg" id="posture">
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 720 }}>
              <p className="c-eyebrow"><span className="c-dot" />Posture de l'aidant</p>
              <h2 className="c-h1" style={{ marginTop: 14 }}>
                Le bon geste protège<br />aussi <em>celui qui aide</em>.
              </h2>
              <p className="c-lede" style={{ marginTop: 20, maxWidth: "52ch" }}>
                COALA réduit l'effort, mais la posture de l'aidant reste déterminante pour éviter les TMS. Voici les points-clés.
              </p>
            </div>
            <div className="c-reveal" style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {[
                { titre: "Dos droit", detail: "Ne jamais se pencher en avant avec le dos arrondi. Fléchissez les hanches et les genoux à la place." },
                { titre: "Pieds écartés", detail: "À la largeur des épaules, l'un légèrement avancé. Cela donne une base stable et permet le transfert du poids." },
                { titre: "Lente avant/arrière", detail: "Pour les transferts assis-debout, avancez le poids de votre corps vers l'avant en même temps que la personne monte." },
                { titre: "Accompagner, pas tirer", detail: "Vos bras guident le mouvement, ils ne portent pas. La personne pousse sur ses pieds, vous l'orientez." },
              ].map((item, i) => (
                <div key={i} style={{ padding: "28px", background: "var(--bg-elev)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                  <strong style={{ display: "block", fontSize: 17, fontWeight: 600, color: "var(--ink)", marginBottom: 10 }}>{item.titre}</strong>
                  <p style={{ margin: 0, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55 }}>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Situations d'usage ── */}
        <section className="c-section-pad-lg" style={{ background: "var(--bg-elev)" }} id="situations">
          <div className="c-container">
            <div className="c-reveal" style={{ maxWidth: 720 }}>
              <p className="c-eyebrow"><span className="c-dot" />Situations d'usage</p>
              <h2 className="c-h1" style={{ marginTop: 14 }}>
                Quand utiliser COALA —<br />et quand <em>ne pas</em> l'utiliser.
              </h2>
            </div>
            <div className="c-reveal" style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 12 }}>
              {SITUATIONS.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "16px 20px", background: "var(--bg)", border: "1px solid var(--hair)", borderRadius: "var(--r-lg)" }}>
                  <span style={{ color: s.ok ? "#2F7A52" : "#C97A52", flexShrink: 0, marginTop: 1 }}>
                    {s.ok ? <CheckIcon /> : <AlertIcon />}
                  </span>
                  <span style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.45 }}>{s.label}</span>
                </div>
              ))}
            </div>
            <p className="c-reveal" style={{ marginTop: 24, fontSize: 13, color: "var(--muted)", maxWidth: "72ch" }}>
              En cas de doute sur l'adéquation de COALA à la situation spécifique d'un patient, consultez l'équipe soignante référente.
            </p>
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
              ].map((c, i) => (
                <Link key={i} to={c.to} style={{ display: "flex", flexDirection: "column", gap: 6, padding: "28px 32px", background: "var(--bg)", textDecoration: "none" }}>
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
