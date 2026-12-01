import { Fragment, type ReactNode } from 'react';
import Image from 'next/image';
import type { Block, CardIcon } from '@/lib/articles';
import { asset } from '@/lib/site';

// Блоки внутри раздела статьи. Стили — components/article-blog.css.
// Раздел (номер 01, 02… + H2) собирает ArticleView, сюда приходят блоки под H2.
export default function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p>{inline(block.text)}</p>;
    case 'h2':
      // H2 рисует раздел в ArticleView; одиночный H2 сюда не попадает.
      return null;
    case 'h3':
      return <h3 id={block.id}>{block.text}</h3>;
    case 'ul':
      return (
        <ul>
          {block.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol>
          {block.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <figure className="pull-quote">
          <blockquote>{block.text}</blockquote>
          {block.author && <figcaption>— {block.author}</figcaption>}
        </figure>
      );
    case 'table':
      return (
        <div className={block.srOnly ? 'ab-sr-only' : 'table-wrap'}>
          <table>
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((c, j) => (
                    <td key={j}>{inline(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'callout':
      if (block.variant === 'x') {
        return (
          <aside className="ab-callout-x">
            {block.title && <strong>{block.title}</strong>}
            <p>{inline(block.text)}</p>
          </aside>
        );
      }
      return (
        <aside className={`ab-callout ab-callout--${block.variant}`}>
          <p>{inline(block.text)}</p>
        </aside>
      );
    case 'faq':
      return (
        <div className="ab-faq">
          {block.items.map((it, i) => (
            <details key={i} open={i === 0}>
              <summary>{it.q}</summary>
              <p>{inline(it.a)}</p>
            </details>
          ))}
        </div>
      );
    case 'cards':
      return (
        <div className={`ab-grid-2${block.stack ? ' ab-grid-2--stack' : ''}`}>
          {block.items.map((c, i) => {
            const cls = ['ab-card', c.variant && `ab-card--${c.variant}`, c.wide && 'ab-card--wide']
              .filter(Boolean)
              .join(' ');
            const head = (
              <>
                {c.big && <div className="ab-card__big">{c.big}</div>}
                {c.icon && <Icon name={c.icon} />}
                {c.kicker && <div className="ab-card__kicker">{c.kicker}</div>}
              </>
            );
            const body = (
              <>
                {c.title && <b>{c.title}</b>}
                <p>{inline(c.text)}</p>
              </>
            );
            return (
              <div key={i} className={cls}>
                {head}
                {c.wide ? <div>{body}</div> : body}
              </div>
            );
          })}
        </div>
      );
    case 'steps':
      return (
        <ol className="ab-steps">
          {block.items.map((s, i) => (
            <li key={i} className="ab-step">
              <span className="ab-step__num" aria-hidden>
                {i + 1}
              </span>
              <div className="ab-step__body">
                <b>{s.title}</b>
                <p>{inline(s.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'note':
      return (
        <div className="ab-note">
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f2851b" strokeWidth="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16v.1" />
          </svg>
          <span>{inline(block.text)}</span>
        </div>
      );
    case 'photo':
      return (
        <div className="ab-photo-note">
          <figure className="ab-photo-note__img">
            <Image src={asset(block.src)} alt={block.alt} fill sizes="(max-width: 640px) 100vw, 200px" />
          </figure>
          <div className="ab-photo-note__text">
            <b>{block.title}</b>
            <p>{inline(block.text)}</p>
          </div>
        </div>
      );
    case 'prices':
      return (
        <div className="ab-grid-2 ab-grid-2--prices">
          {block.items.map((p, i) => (
            <div key={i} className={`ab-price${p.hot ? ' ab-price--hot' : ''}`}>
              <div className="ab-price__name">{p.name}</div>
              <div className="ab-price__value">
                {p.value}
                <small> {p.per}</small>
              </div>
              <p>{inline(p.text)}</p>
            </div>
          ))}
        </div>
      );
  }
}

function Icon({ name }: { name: CardIcon }) {
  const common = {
    'aria-hidden': true,
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#f2851b',
    strokeWidth: 1.7,
    className: 'ab-card__icon',
  } as const;
  switch (name) {
    case 'building':
      return (
        <svg {...common}>
          <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5" />
        </svg>
      );
    case 'target':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1" fill="#f2851b" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

// Split on **bold** and [text](url) into React nodes. No HTML injection possible.
// Внешние ссылки (источники цифр) открываются в новой вкладке, внутренние — как обычно.
export function inline(s: string): ReactNode {
  const parts = s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
        const link = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
          const [, text, url] = link;
          const external = /^https?:\/\//.test(url);
          return (
            <a key={i} href={url} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
              {text}
            </a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
