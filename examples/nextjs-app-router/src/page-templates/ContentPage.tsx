import { PortableText } from '@portabletext/react';
import { ContentPage as ContentPageType } from '@/page-types';

type ContentPageProps = {
  page: ContentPageType;
};

export const ContentPage = ({ page }: ContentPageProps) => {
  return (
    <div>
      {page.title && <h1>{page.title}</h1>}
      {page.content && <PortableText value={page.content} />}
    </div>
  );
};
