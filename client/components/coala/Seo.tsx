import { Helmet } from "react-helmet-async";
import { PAGES, DEFAULT_OG_IMAGE, canonicalFor, type SeoPath } from "@/seo/pages";

export function Seo({ path }: { path: SeoPath }) {
  const page = PAGES[path];
  const url = canonicalFor(path);

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      {page.noindex && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      {page.jsonLd && <script type="application/ld+json">{JSON.stringify(page.jsonLd)}</script>}
    </Helmet>
  );
}
