import { PortableText } from '@portabletext/react';
import { ContentPage as ContentPageType } from '@/page-types';

type ContentPageProps = {
  page: ContentPageType;
};

const ContentPage = ({ page }: ContentPageProps) => {
  return (
    <div>
      <h1 className="text-2xl font-bold">{page.title}</h1>
      <PortableText value={page.content} />
    </div>
  );
};

export default ContentPage;
