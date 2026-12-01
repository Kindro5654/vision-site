import BlogIndexPage, { blogIndexMetadata } from '@/components/BlogIndexPage';

export const metadata = blogIndexMetadata('ru');

export default function Page() {
  return <BlogIndexPage lang="ru" />;
}
