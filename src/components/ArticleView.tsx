import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ARTICLES,
  articleLang,
  articleLangHrefs,
  articlePath,
  type Article,
  type Block,
} from '@/lib/articles';
import { SITE, asset } from '@/lib/site';
import { OG_LOCALE, SCHEMA_LANG, anchor, href, type Lang } from '@/lib/i18n';
import ArticleBlock from '@/components/ArticleContent';
import ArticleScroll from '@/components/ArticleScroll';
import './article-blog.css';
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
    tocShow: 'Содержание ▾',
    tocHide: 'Скрыть ▴',
    tldr: 'Коротко',
    read: 'чтения',
    updated: 'обновлено',
    asideText: 'Менеджер расскажет об условиях и пригласит познакомиться с клубом.',
    ctaPhotoAlt: 'Резиденты Vision Club на встрече',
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
    allPosts: 'Все статьи блога →',
    dateLocale: 'ru-RU',
  },
  en: {
    home: 'Home',
    blog: 'Blog',
    crumbs: 'Breadcrumbs',
    toc: 'Contents',
    tocShow: 'Contents ▾',
    tocHide: 'Hide ▴',
    tldr: 'In short',
    read: 'read',
    updated: 'updated',
    asideText: 'A club manager will explain the terms and invite you to get to know the club.',
    ctaPhotoAlt: 'Vision Club members at a club event',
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
    allPosts: 'All blog posts →',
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
  const blogHref = href('blog', lang);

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

  // Разделы: каждый H2 открывает раздел с номером 01, 02…; содержание собирается из них.
  const sections: Array<{ id: string; title: string; label: string; blocks: Block[] }> = [];
  for (const b of a.body) {
    if (b.type === 'h2') {
      const label = a.toc.find((x) => x.id === b.id)?.label ?? b.text;
      sections.push({ id: b.id, title: b.text, label, blocks: [] });
    } else if (sections.length) {
      sections[sections.length - 1].blocks.push(b);
    }
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  const applyHref = anchor(lang, 'apply');
  const ctaTitle = a.cta?.title ?? t.ctaTitle;
  const ctaText = a.cta?.text ?? t.ctaText;

  // «Vision Club» в H1 подсвечиваем оранжевым, как в макете.
  const brand = 'Vision Club';
  const bi = a.title.indexOf(brand);
  const h1 =
    bi >= 0 ? (
      <>
        {a.title.slice(0, bi)}
        <span className="ab-accent">{brand}</span>
        {a.title.slice(bi + brand.length)}
      </>
    ) : (
      a.title
    );

  return (
    <main className="ab" style={{ width: '100%' }}>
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
            <Link href={applyHref} className="vc-cta osw article-page-cta">
              {t.apply}
            </Link>
          </div>
        </div>
      </header>

      <div className="ab-read-progress" aria-hidden>
        <div className="ab-read-progress__bar" />
      </div>

      {sections.length > 0 && (
        <details className="ab-toc-mobile">
          <summary data-show={t.tocShow} data-hide={t.tocHide}>
            <span className="ab-toc-mobile__current">
              <span>
                {pad(1)}/{pad(sections.length)}
              </span>
              {sections[0].label}
            </span>
          </summary>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  {pad(i + 1)} {s.label}
                </a>
              </li>
            ))}
          </ol>
        </details>
      )}

      <div className="a-page">
        <div className="a-glow a-glow--1" aria-hidden />
        <div className="a-glow a-glow--2" aria-hidden />
        <div className="a-glow a-glow--3" aria-hidden />

        <div className="a-container">
          <header className="a-head">
            <div className="a-head__text">
              <nav aria-label={t.crumbs} className="ab-breadcrumbs">
                <Link href={homeHref}>{t.home}</Link>
                {'  ·  '}
                <Link href={blogHref}>{t.blog}</Link>
                {'  ·  '}
                <span aria-current="page">{a.category}</span>
              </nav>
              <div className="a-meta">
                <span className="a-rubric">{a.category}</span>
                <span>
                  {a.readingTime} {t.read}
                </span>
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
              </div>
              <h1 className="ab-h-display">{h1}</h1>
            </div>
            <figure className="a-cover">
              <Image
                src={asset(a.cover)}
                alt={a.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 580px"
              />
            </figure>
          </header>

          <section className="ab-tldr" aria-label={t.tldr}>
            <p className="ab-tldr__lead">{a.intro}</p>
            {(a.tldr ?? []).slice(0, 3).map((x) => (
              <div key={x.label} className="ab-tldr__item">
                <div className="ab-tldr__label">{x.label}</div>
                <div className={`ab-tldr__value${x.accent ? ' ab-accent' : ''}`}>
                  {x.value} {x.note && <small>{x.note}</small>}
                </div>
              </div>
            ))}
          </section>

          <div className="a-body">
            <aside className="a-aside">
              <nav className="ab-toc" aria-label={t.toc}>
                <div className="ab-toc__title">{t.toc}</div>
                <ol>
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className={i === 0 ? 'is-active' : undefined}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="ab-aside-cta">
                <b>{ctaTitle}</b>
                <p>{t.asideText}</p>
                <Link href={applyHref}>{t.ctaBtn}</Link>
              </div>
            </aside>

            <article data-article>
              {sections.map((s, i) => (
                <section key={s.id} className="a-section" id={s.id} data-label={s.label}>
                  <div className="a-num" aria-hidden>
                    {pad(i + 1)}
                  </div>
                  <h2 className="ab-h-display">{s.title}</h2>
                  {s.blocks.map((b, j) => (
                    <ArticleBlock key={j} block={b} />
                  ))}
                </section>
              ))}
            </article>
          </div>

          <section className="a-cta">
            <div className="a-cta__text">
              <h2 className="ab-h-display">{ctaTitle}</h2>
              <p>{ctaText}</p>
              <Link className="a-cta__btn" href={applyHref}>
                {t.ctaBtn}
              </Link>
            </div>
            <figure className="a-cta__photo">
              <Image
                src={asset('/assets/clubhouse/networking.webp')}
                alt={t.ctaPhotoAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
              />
            </figure>
          </section>

          {related.length > 0 && (
            <section className="ab-related">
              <div className="ab-related__head">
                <h2 className="ab-h-display">{t.related}</h2>
                <Link href={blogHref}>{t.allPosts}</Link>
              </div>
              <div className="ab-related__grid">
                {related.slice(0, 3).map((r) => (
                  <Link key={r.slug} className="ab-post-card" href={articlePath(r.slug, lang)}>
                    <figure className="ab-post-card__img">
                      <Image src={asset(r.cover)} alt={r.coverAlt} fill sizes="(max-width: 640px) 270px, 400px" />
                    </figure>
                    <div className="ab-post-card__body">
                      <div className="ab-post-card__meta">
                        <span>{r.category}</span> · {r.readingTime}
                      </div>
                      <div className="ab-post-card__title">{r.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="ab-more">
            <h2 className="ab-h-display">{t.more}</h2>
            <div className="ab-more__grid">
              {t.links.map((l, i) => (
                <Link
                  key={l.title}
                  className={`ab-more-link${i === t.links.length - 1 ? ' ab-more-link--accent' : ''}`}
                  href={'page' in l ? href(l.page, lang) : anchor(lang, l.anchor)}
                >
                  <b>{l.title}</b>
                  <span>{l.text}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      <ArticleScroll />
      <Footer lang={lang} />
      <StickyCTA lang={lang} />
      <ContactWidget lang={lang} />
    </main>
  );
}
