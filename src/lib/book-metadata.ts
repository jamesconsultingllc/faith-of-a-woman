import book from "../assets/book-cover.asset.json";
const origin = "https://www.faithofawoman.com";
const image = `${origin}${book.url}`;
const person = {
  "@type": "Person",
  "@id": `${origin}/about#christine`,
  name: "Christine James",
  jobTitle: "Senior pastor",
  url: `${origin}/about`,
  worksFor: {
    "@type": "Organization",
    name: "Kings and Queens Deliverance Ministries",
    url: "https://www.kqdm.org",
  },
};
export function pageHead(about: boolean) {
  const url = `${origin}${about ? "/about" : "/"}`;
  const title = about
    ? "About Christine James | Faith of a Woman"
    : "Faith of a Woman | A Book by Christine James";
  const description = about
    ? "Meet Christine James, author of Faith of a Woman and senior pastor of Kings and Queens Deliverance Ministries in Arlington, Texas."
    : "Discover Faith of a Woman: How One Woman’s Story Can Help Transform Your Life by Christine James. Available on Amazon in Kindle and paperback.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: about ? "profile" : "book" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: "Faith of a Woman by Christine James" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            person,
            {
              "@type": "Book",
              name: "Faith of a Woman: How One Woman’s Story Can Help Transform Your Life",
              author: { "@id": `${origin}/about#christine` },
              image,
              datePublished: "2022-07",
              numberOfPages: 116,
              bookFormat: "https://schema.org/EBook",
              inLanguage: "en",
              url: `${origin}/`,
              sameAs: "https://www.amazon.com/dp/B0B62RVTNM",
            },
          ],
        }),
      },
    ],
  };
}
