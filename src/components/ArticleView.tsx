import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ARTICLES,
  articleLang,
  articleLangHrefs,
  articlePath,
  type Article,
} from '@/lib/articles';
import { SITE, asset } from '@/lib/site';
import { OG_LOCALE, SCHEMA_LANG, anchor, href, type Lang } from '@/lib/i18n';
import ArticleContent from '@/components/ArticleContent';
import LangSwitch from '@/components/LangSwitch';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import ContactWidget from '@/components/ContactWidget';

// Страница статьи блога — одна разметка для /blog/ (ru) и /en/blog/ (en).

const COPY = {
  ru: {
    home: 'Главная',
    blog: 'Блог',
    crumbs: 'Хлебные крошки',
    toc: 'Содержание',
    updated: 'обновлено',
    ctaTitle: 'Хотите обсудить это внутри Vision Club?',
    ctaText:
      'Резиденты клуба — 220+ предпринимателей в Дубае и 1 200+ резидентов международного Альянса клубов. Оставьте заявку — менеджер клуба свяжется с вами.',
    ctaBtn: 'Оставить заявку →',
    apply: 'Оставить заявку',
    related: 'Читайте также',
    more: 'Больше о Vision Club',
    links: [
      { page: 'about', title: 'Vision Club: факты и цифры', text: 'Год основания, число резидентов, порог входа, форум-группы и Альянс — в одной справке.' },
      { page: 'clubhouse', title: 'Клубный дом в Дубае', text: 'Адрес, как добраться и что внутри — приватное пространство клуба в Dubai Internet City.' },
      { anchor: 'alliance', title: 'Международный Альянс клубов', text: 'Vision — часть сети клубов в 10 странах: США, Европа, Ближний Восток, Азия.' },
      { anchor: 'apply', title: 'Подать заявку в клуб', text: 'Оставьте контакты — менеджер клуба свяжется, расскажет об условиях и пригласит на встречу.' },
    ],
    allPosts: '← Все статьи блога',
    dateLocale: 'ru-RU',
  },
  en: {
    home: 'Home',
    blog: 'Blog',
    crumbs: 'Breadcrumbs',
    toc: 'Contents',
    updated: 'updated',
    ctaTitle: 'Want to discuss this inside Vision Club?',
    ctaText:
      'Vision Club brings together 220+ entrepreneurs in Dubai and 1,200+ members across the international Alliance Clubs. Apply and a club manager will get in touch.',
    ctaBtn: 'Apply →',
    apply: 'Apply',
    related: 'Read next',
    more: 'More about Vision Club',
    links: [
      { page: 'about', title: 'Vision Club: facts and figures', text: 'Founding year, member numbers, entry criteria, forum groups and the Alliance in one place.' },
      { page: 'clubhouse', title: 'Our clubhouse in Dubai', text: 'Address, directions and what is inside: the club’s private space in Dubai Internet City.' },
      { anchor: 'alliance', title: 'International Alliance Clubs', text: 'Vision is part of a network of clubs in 10 countries across the US, Europe, the Middle East and Asia.' },
      { anchor: 'apply', title: 'Apply for membership', text: 'Leave your details and a club manager will explain the terms and invite you to meet.' },
    ],
    allPosts: '← All blog posts',
    dateLocale: 'en-GB',
  },
} as const;

export function articleMetadata(a: Article | undefined): Metadata {
  if (!a) return {};
  const lang = articleLang(a);
  const url = `${SITE.url}${articlePath(a.slug, lang)}`;
  const hrefs = articleLangHrefs(a);
  return {
    title: a.seoTitle ?? a.title,
    description: a.seoDescription ?? a.description,
    keywords: a.keywords,
    alternates: {
      canonical: url,
      // hreflang только когда перевод действительно есть.
      ...(a.pairSlug
        ? {
            languages: {
              ru: `${SITE.url}${hrefs.ru}`,
              en: `${SITE.url}${hrefs.en}`,
              'x-default': `${SITE.url}${hrefs.ru}`,
            },
          }
        : {}),
    },
    openGraph: {
      type: 'article',
      locale: OG_LOCALE[lang],
      url,
      title: a.seoTitle ?? a.title,
      description: a.seoDescription ?? a.description,
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt ?? a.publishedAt,
      images: [{ url: a.cover, width: 1200, height: 630, alt: a.coverAlt }],
      siteName: SITE.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: a.seoTitle ?? a.title,
      description: a.seoDescription ?? a.description,
      images: [a.cover],
    },
  };
}

export default function ArticleView({ a }: { a: Article }) {
  const lang = articleLang(a);
  const t = COPY[lang];
  const url = `${SITE.url}${articlePath(a.slug, lang)}`;
  const homeHref = href('home', lang);
  const blogHref = anchor(lang, 'blog');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    image: `${SITE.url}${a.cover}`,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/assets/logo-vision.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: a.keywords.join(', '),
    articleSection: a.category,
    inLanguage: SCHEMA_LANG[lang],
  };

  const faqBlock = a.body.find(
    (b): b is Extract<(typeof a.body)[number], { type: 'faq' }> => b.type === 'faq',
  );
  const faqLd = faqBlock
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: SCHEMA_LANG[lang],
        mainEntity: faqBlock.items.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/\*\*/g, '') },
        })),
      }
    : null;

  const breadcrumbsLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE.url}${homeHref}` },
      { '@type': 'ListItem', position: 2, name: t.blog, item: `${SITE.url}${blogHref}` },
      { '@type': 'ListItem', position: 3, name: a.title, item: url },
    ],
  };

  const related = (a.relatedSlugs ?? [])
    .map((slug) => ARTICLES.find((x) => x.slug === slug && articleLang(x) === lang))
    .filter(Boolean) as Article[];

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString(t.dateLocale, { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)', width: '100%' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsLd) }} />

      <header className="article-page-head">
        <div className="article-page-head-inner">
          <Link href={homeHref} className="article-page-brand">
            <Image
              src={asset('/assets/logo-vision.png')}
              alt="Vision Club"
              width={110}
              height={24}
              priority
              style={{ height: 24, width: 'auto' }}
            />
          </Link>
          <div className="article-page-head-right">
            <LangSwitch lang={lang} hrefs={articleLangHrefs(a)} />
            <Link href={anchor(lang, 'apply')} className="vc-cta osw article-page-cta">
              {t.apply}
            </Link>
          </div>
        </div>
      </header>

      <article className="article-root">
        <div className="article-inner">
          <nav aria-label={t.crumbs} className="crumbs">
            <Link href={homeHref}>{t.home}</Link>
            <span aria-hidden>·</span>
            <Link href={blogHref}>{t.blog}</Link>
            <span aria-hidden>·</span>
            <span aria-current="page">{a.category}</span>
          </nav>

          <div className="article-meta">
            <span className="article-read">{a.readingTime}</span>
            <span aria-hidden>·</span>
            <time dateTime={a.publishedAt}>{fmt(a.publishedAt)}</time>
            {a.updatedAt && a.updatedAt !== a.publishedAt && (
              <>
                <span aria-hidden>·</span>
                <span>
                  {t.updated} <time dateTime={a.updatedAt}>{fmt(a.updatedAt)}</time>
                </span>
              </>
            )}
            <span aria-hidden>·</span>
            <span>{a.category}</span>
          </div>

          <h1 className="osw article-title">{a.title}</h1>

          <p className="article-lead">{a.intro}</p>

          <div className="article-cover">
            <Image
              src={asset(a.cover)}
              alt={a.coverAlt}
              width={1600}
              height={900}
              priority
              sizes="(max-width: 820px) 100vw, 900px"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 18 }}
            />
          </div>

          <aside className="article-toc" aria-label={t.toc}>
            <div className="article-toc-title osw">{t.toc}</div>
            <ol>
              {a.toc.map((it) => (
                <li key={it.id}>
                  <a href={`#${it.id}`}>{it.label}</a>
                </li>
              ))}
            </ol>
          </aside>

          <ArticleContent blocks={a.body} />

          <aside className="article-cta">
            <div>
              <div className="osw article-cta-title">{t.ctaTitle}</div>
              <p>{t.ctaText}</p>
            </div>
            <Link href={anchor(lang, 'apply')} className="vc-cta osw article-cta-btn">
              {t.ctaBtn}
            </Link>
          </aside>

          {related.length > 0 && (
            <section className="article-related">
              <h2 className="osw">{t.related}</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={articlePath(r.slug, lang)}>
                      <div className="article-related-cover">
                        <Image
                          src={asset(r.cover)}
                          alt={r.coverAlt}
                          fill
                          sizes="(max-width: 820px) 100vw, 400px"
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div className="article-related-meta">
                        <span>{r.readingTime}</span>
                        <span aria-hidden>·</span>
                        <span>{r.category}</span>
                      </div>
                      <div className="osw article-related-title">{r.title}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="article-site-links">
            <h2 className="osw">{t.more}</h2>
            <ul>
              {t.links.map((l) => (
                <li key={l.title}>
                  <Link href={'page' in l ? href(l.page, lang) : anchor(lang, l.anchor)}>
                    <strong>{l.title}</strong>
                    <span>{l.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="article-bottom-link">
            <Link href={blogHref}>{t.allPosts}</Link>
          </div>
        </div>
      </article>

      <Footer lang={lang} />
      <StickyCTA lang={lang} />
      <ContactWidget lang={lang} />
    </main>
  );
}
