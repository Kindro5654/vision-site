import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllSlugs } from '@/lib/articles';
import ArticleView, { articleMetadata } from '@/components/ArticleView';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs('en').map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return articleMetadata(getArticleBySlug(params.slug, 'en'));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticleBySlug(params.slug, 'en');
  if (!a) notFound();
  return <ArticleView a={a} />;
}
