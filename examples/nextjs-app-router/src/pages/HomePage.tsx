import { HomePage as HomePageType } from '@/page-types';
import PageLink from '@/components/PageLink';

export type HomePageProps = {
  page: HomePageType;
};

const HomePage = ({ page }: HomePageProps) => {
  return (
    <div>
      <h1>{page.title}</h1>
      {page.introText && <p>{page.introText}</p>}
      {page.link?.page && <PageLink link={page.link.page}>{page.link.title}</PageLink>}
    </div>
  );
};

export default HomePage;
