import ForumPage, { forumMetadata } from '@/components/ForumPage';

export const metadata = forumMetadata('ru');

export default function Page() {
  return <ForumPage lang="ru" />;
}
