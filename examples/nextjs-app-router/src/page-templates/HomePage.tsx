import { HomePage as HomePageType } from '@/page-types';
import PageLink from '@/components/PageLink';

export type HomePageProps = {
  page: HomePageType;
};

export const HomePage = ({ page }: HomePageProps) => {
  return (
    <div>
      {page.title && <h1>{page.title}</h1>}
      {page.introText && <p>{page.introText}</p>}
      {page.link?.page && <PageLink link={page.link.page}>{page.link.title || 'Link'}</PageLink>}
    </div>
  );
};
