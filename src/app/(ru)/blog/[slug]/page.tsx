import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllSlugs } from '@/lib/articles';
import ArticleView, { articleMetadata } from '@/components/ArticleView';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs('ru').map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return articleMetadata(getArticleBySlug(params.slug, 'ru'));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticleBySlug(params.slug, 'ru');
  if (!a) notFound();
  return <ArticleView a={a} />;
}
