import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function ServicesPage({ siteData }) {
  return (
    <>
      <PageHeader title="Services" />
      <ServicesSection services={siteData.services} />
      <TestimonialsSection testimonials={siteData.testimonials} />
    </>
  );
}
