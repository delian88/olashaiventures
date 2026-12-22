import usePageSeo from '../hooks/usePageSeo';
import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function ServicesPage({ siteData }) {
  usePageSeo({
    title: 'Our Services — Ola Shai Global Services Ltd | Electrical, Civil, Gas & Water Engineering',
    description:
      'Explore Ola Shai Global Services Ltd industrial services: Power & Energy Engineering, Civil & Gas Engineering, and Plumbing & Water Treatment solutions in Lagos, Nigeria.',
    path: '/service',
  });

  return (
    <>
      <PageHeader title="Services" />
      <ServicesSection services={siteData.services} />
      <TestimonialsSection testimonials={siteData.testimonials} />
    </>
  );
}
