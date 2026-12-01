import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { Seo } from "@/components/coala/Seo";
import { PAGES, type SeoPath } from "./pages";

export const paths = Object.keys(PAGES) as SeoPath[];

export function renderHead(path: SeoPath): string {
  const context: { helmet?: HelmetServerState } = {};
  renderToString(
    <HelmetProvider context={context}>
      <Seo path={path} />
    </HelmetProvider>,
  );
  const h = context.helmet!;
  return [h.title, h.meta, h.link, h.script].map((part) => part.toString()).filter(Boolean).join("\n    ");
}
