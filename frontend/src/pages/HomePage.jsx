import usePageSeo from '../hooks/usePageSeo';
import HeroCarousel from '../components/HeroCarousel';
import AboutSection from '../components/AboutSection';
import FactsSection from '../components/FactsSection';
import FeaturesSection from '../components/FeaturesSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import TeamSection from '../components/TeamSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function HomePage({ siteData, onOpenVideo, onOpenQuote }) {
  usePageSeo({
    title: 'Ola Shai Global Services Ltd — Electrical, Power & Industrial Engineering Solutions',
    description:
      'Ola Shai Global Services Ltd is a leader in electrical, power & energy, civil, gas, mechanical, and water treatment engineering in Lagos, Nigeria with over 20 years of proven industrial experience.',
    path: '/',
  });

  return (
    <>
      <HeroCarousel slides={siteData.heroSlides} onOpenQuote={onOpenQuote} />
      <AboutSection company={siteData.company} capabilities={siteData.capabilities} />
      <FactsSection facts={siteData.facts} />
      <FeaturesSection features={siteData.features} onOpenVideo={onOpenVideo} />
      <ServicesSection services={siteData.services} />
      <ProjectsSection projects={siteData.projects} />
      <TeamSection team={siteData.team} />
      <TestimonialsSection testimonials={siteData.testimonials} />
    </>
  );
}
