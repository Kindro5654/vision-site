import type { Metadata } from 'next';
import Blog from '@/components/Blog';
import ArticlePageHeader from '@/components/ArticlePageHeader';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import ContactWidget from '@/components/ContactWidget';
import { SITE } from '@/lib/site';
import { articlesFor, articlePath } from '@/lib/articles';
import { alternatesFor, href, OG_LOCALE, SCHEMA_LANG, type Lang } from '@/lib/i18n';

// Главная блога: /blog/ и /en/blog/. Сетка карточек та же, что в блоке блога на главной.

const COPY = {
  ru: {
    // « · Vision Club» дописывает шаблон корневого layout.
    title: 'Блог о бизнесе в Дубае',
    description:
      'Статьи Vision Club для предпринимателей в Дубае: как выбрать бизнес-клуб, сколько стоит членство, форум-группы, партнёры и рынок ОАЭ.',
    home: 'Главная',
    blog: 'Блог',
  },
  en: {
    title: 'Blog: doing business in Dubai',
    description:
      'Vision Club guides for entrepreneurs in Dubai: choosing a business club, membership costs, forum groups, finding partners and the UAE market.',
    home: 'Home',
    blog: 'Blog',
  },
} as const;

export function blogIndexMetadata(lang: Lang): Metadata {
  const t = COPY[lang];
  return {
    title: t.title,
    description: t.description,
    alternates: alternatesFor('blog', lang),
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      url: `${SITE.url}${href('blog', lang)}`,
      siteName: SITE.name,
      title: t.title,
      description: t.description,
    },
    twitter: { card: 'summary', title: t.title, description: t.description },
  };
}

export default function BlogIndexPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const url = `${SITE.url}${href('blog', lang)}`;
  const posts = articlesFor(lang);

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    name: t.title,
    description: t.description,
    url,
    inLanguage: SCHEMA_LANG[lang],
    publisher: { '@id': `${SITE.url}/#organization` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE.url}${articlePath(p.slug, lang)}`,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt ?? p.publishedAt,
    })),
  };

  const breadcrumbsLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE.url}${href('home', lang)}` },
      { '@type': 'ListItem', position: 2, name: t.blog, item: url },
    ],
  };

  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)', width: '100%' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />
      <ArticlePageHeader lang={lang} page="blog" />
      <Blog lang={lang} asPage />
      <Footer lang={lang} page="blog" />
      <StickyCTA lang={lang} />
      <ContactWidget lang={lang} />
    </main>
  );
}
