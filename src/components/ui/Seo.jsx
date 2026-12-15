import { site } from "../../data/site";

/** React 19 hoists <title> and <meta> into <head> automatically. */
export default function Seo({ title, description }) {
  const full = title ? `${title} | ${site.name}` : `${site.name} — Business Software & IT Infrastructure Solutions`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description || site.description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description || site.description} />
    </>
  );
}
