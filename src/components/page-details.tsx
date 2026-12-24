import type { Metadata } from "next";

const origin = "https://helpsouthsudan.org";
const siteName = "Helping Hands for South Sudan";

export function pageDetails(title: string, description: string, path: string, photo: string, alt: string) {
  const images = [{ url: origin + photo, alt }];
  const share = { title: title + " | " + siteName, description, images };
  const metadata = {
    title, description, alternates: { canonical: path },
    openGraph: { ...share, url: origin + path, siteName, type: "website" },
    twitter: { ...share, card: "summary_large_image" },
  } satisfies Metadata;
  return metadata;
}

type Film = { title: string; note: string; duration: string; poster: string; embed: string };

export function PageDetails({ page, films = [] }: { page: ReturnType<typeof pageDetails>; films?: Film[] }) {
  const graph = [{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteName, item: origin + "/" },
      { "@type": "ListItem", position: 2, name: page.title, item: page.openGraph.url },
    ],
  }, ...films.map((film) => {
    const [minutes, seconds] = film.duration.split(":").map(Number);
    return {
      "@type": "VideoObject", name: film.title, description: film.note,
      thumbnailUrl: origin + film.poster, embedUrl: film.embed,
      duration: "PT" + minutes + "M" + seconds + "S",
    };
  })];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
  }} />;
}
