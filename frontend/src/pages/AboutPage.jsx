import usePageSeo from '../hooks/usePageSeo';
import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import FactsSection from '../components/FactsSection';
import TeamSection from '../components/TeamSection';

export default function AboutPage({ siteData }) {
  usePageSeo({
    title: 'About Us — Ola Shai Global Services Ltd | 20+ Years Industrial Engineering',
    description:
      'Learn about Ola Shai Global Services Ltd, our leadership team, and 20+ years delivering electrical, power & energy, civil, mechanical, and oil & gas engineering in Lagos, Nigeria.',
    path: '/about',
  });

  return (
    <>
      <PageHeader title="About Us" />
      <AboutSection company={siteData.company} capabilities={siteData.capabilities} />
      <FactsSection facts={siteData.facts} />
      <TeamSection team={siteData.team} />
    </>
  );
}
