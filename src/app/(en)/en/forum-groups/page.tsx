import ForumPage, { forumMetadata } from '@/components/ForumPage';

export const metadata = forumMetadata('en');

export default function Page() {
  return <ForumPage lang="en" />;
}
