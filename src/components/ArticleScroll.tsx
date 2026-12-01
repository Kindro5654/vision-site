'use client';
import { useEffect } from 'react';

// Поведение шаблона статьи (из макета vision-blog-article/article.js, без зависимостей):
// 1) прогресс чтения; 2) подсветка текущего раздела в содержании и в строке под шапкой на ≤1024;
// 3) мобильное содержание закрывается после перехода к разделу; 4) высота шапки сайта → --header-h.
export default function ArticleScroll() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.ab');
    const article = document.querySelector<HTMLElement>('[data-article]');
    if (!root || !article) return;
    const sections = Array.from(article.querySelectorAll<HTMLElement>('.a-section[id]'));
    const tocLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('.ab-toc a'));
    const bar = root.querySelector<HTMLElement>('.ab-read-progress__bar');
    const mCurrent = root.querySelector<HTMLElement>('.ab-toc-mobile__current');
    const mToc = root.querySelector<HTMLDetailsElement>('.ab-toc-mobile');
    const header = document.querySelector<HTMLElement>('.article-page-head');

    const setHeader = () => {
      if (header) root.style.setProperty('--header-h', `${header.offsetHeight}px`);
    };

    const progress = () => {
      if (!bar) return;
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.width = `${(p * 100).toFixed(1)}%`;
    };

    const pad = (n: number) => String(n).padStart(2, '0');
    const setActive = (id: string) => {
      tocLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
      if (!mCurrent) return;
      const i = sections.findIndex((s) => s.id === id);
      if (i < 0) return;
      const num = document.createElement('span');
      num.textContent = `${pad(i + 1)}/${pad(sections.length)}`;
      mCurrent.replaceChildren(num, document.createTextNode(sections[i].dataset.label ?? ''));
    };

    let io: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
        { rootMargin: '-30% 0px -60% 0px' },
      );
      sections.forEach((s) => io!.observe(s));
    }

    const onTocClick = (e: Event) => {
      if (mToc && (e.target as Element).closest('a')) mToc.open = false;
    };
    const onResize = () => {
      setHeader();
      progress();
    };

    mToc?.addEventListener('click', onTocClick);
    window.addEventListener('scroll', progress, { passive: true });
    window.addEventListener('resize', onResize);
    onResize();

    return () => {
      io?.disconnect();
      mToc?.removeEventListener('click', onTocClick);
      window.removeEventListener('scroll', progress);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return null;
}
