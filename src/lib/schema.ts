import { faqsOf, plainText } from "./portable";
import { AUTHOR, imageUrl, PUBLISHER, SITE, TOPICS, articleUrl, pageUrl, topicOf, topicUrl, industryOf, industryUrl, type Article, type Page } from "./site";

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE.orgId,
  name: SITE.brand,
  alternateName: "GuestSquad",
  url: `${SITE.mainUrl}/`,
  description: SITE.about,
  logo: { "@type": "ImageObject", url: `${SITE.mainUrl}/brand-assets/GuestSquad.png` },
  areaServed: "Worldwide",
  sameAs: [
    "https://www.linkedin.com/company/guest-squad/",
    "https://www.crunchbase.com/organization/guest-squad",
  ],
});

const organizationRef = (o: typeof AUTHOR) => ({ "@type": o.type, "@id": o.id, name: o.name, url: o.url });

export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": SITE.orgId },
});

export const breadcrumbNode = (items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
});

export const homeSchema = (articles: Article[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    websiteNode(),
    {
      "@type": "CollectionPage",
      "@id": `${SITE.url}/#webpage`,
      url: `${SITE.url}/`,
      name: `${SITE.name} | ${SITE.tagline}`,
      description: SITE.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": SITE.orgId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: articleUrl(a.id), name: a.data.title })),
      },
    },
  ],
});

export const articleSchema = (a: Article, words: number) => {
  const url = articleUrl(a.id);
  const topic = topicOf(a);
  const graph: any[] = [
    websiteNode(),
    {
      "@type": "WebPage", "@id": `${url}#webpage`, url, name: a.data.title, description: a.data.description,
      inLanguage: "en", isPartOf: { "@id": `${SITE.url}/#website` }, publisher: { "@id": SITE.orgId },
      primaryImageOfPage: { "@type": "ImageObject", url: imageUrl(a) },
    },
    {
      "@type": "BlogPosting", "@id": `${url}#article`, headline: a.data.title, description: a.data.description, url,
      mainEntityOfPage: { "@id": `${url}#webpage` }, image: imageUrl(a), isPartOf: { "@id": `${SITE.url}/#website` },
      datePublished: a.data.datePublished, dateModified: a.data.dateModified,
      author: organizationRef(AUTHOR),
      publisher: organizationRef(PUBLISHER), articleSection: topic.name, keywords: a.data.tags.join(", "),
      wordCount: words, inLanguage: "en", about: { "@id": SITE.orgId },
    },
    breadcrumbNode([
      { name: "Articles", url: `${SITE.url}/` },
      { name: industryOf(a).name, url: industryUrl(industryOf(a).slug) },
      { name: topic.name, url: topicUrl(topic) },
      { name: a.data.title, url },
    ]),
  ];
  const faqs = faqsOf(a.body ?? "");
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage", "@id": `${url}#faq`, isPartOf: { "@id": `${url}#webpage` }, inLanguage: "en",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: plainText(f.q), acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
};

export const listSchema = (name: string, url: string, description: string, articles: Article[], opts: { about?: { name: string; url: string }; crumb?: string; parent?: { name: string; url: string } } = {}) => ({
  "@context": "https://schema.org",
  "@graph": [
    websiteNode(),
    {
      "@type": "CollectionPage", "@id": `${url}#webpage`, url, name, description, inLanguage: "en",
      isPartOf: { "@id": `${SITE.url}/#website` }, publisher: { "@id": SITE.orgId },
      ...(opts.about ? { about: { "@type": "Thing", name: opts.about.name, url: opts.about.url } } : {}),
      mainEntity: { "@type": "ItemList", itemListElement: articles.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: articleUrl(a.id), name: a.data.title })) },
    },
    breadcrumbNode([{ name: "Articles", url: `${SITE.url}/` }, ...(opts.parent ? [opts.parent] : []), { name: opts.crumb ?? name, url }]),
  ],
});

export const topicsUsed = TOPICS;

export const pageSchema = (p: Page) => {
  const url = pageUrl(p.id);
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: p.data.title, description: p.data.description, inLanguage: "en", dateModified: p.data.updated, isPartOf: { "@id": `${SITE.url}/#website` }, publisher: { "@id": SITE.orgId } },
      breadcrumbNode([{ name: "Articles", url: `${SITE.url}/` }, { name: p.data.title, url }]),
    ],
  };
};
