import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import FactsSection from '../components/FactsSection';
import TeamSection from '../components/TeamSection';

export default function AboutPage({ siteData }) {
  return (
    <>
      <PageHeader title="About Us" />
      <AboutSection company={siteData.company} capabilities={siteData.capabilities} />
      <FactsSection facts={siteData.facts} />
      <TeamSection team={siteData.team} />
    </>
  );
}
