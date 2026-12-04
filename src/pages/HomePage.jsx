import { Helmet } from 'react-helmet-async';
import Navbar from '../components/home/Navbar';
import Hero from '../components/home/Hero';
import ValueProps from '../components/home/ValueProps';
import HowItWorks from '../components/home/HowItWorks';
import TemplateGallery from '../components/home/TemplateGallery';
import FreePlanGrid from '../components/home/FreePlanGrid';
import FAQ from '../components/home/FAQ';
import { faqs } from '../data/faqs';
import CTASection from '../components/home/CTASection';
import Footer from '../components/home/Footer';

export default function HomePage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ResumeFlow',
    applicationCategory: 'BusinessApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '12500',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Helmet>
        <title>ResumeFlow — Build a Job-Winning Resume for Free</title>
        <meta
          name="description"
          content="Create a professional, ATS-friendly resume in minutes with ResumeFlow. 60+ free templates, unlimited PDF downloads, no watermarks, and full privacy control."
        />
        <meta
          name="keywords"
          content="resume builder, free resume templates, CV maker, ATS resume, online resume builder"
        />
        <link rel="canonical" href="https://resumeflow.example.com/" />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="ResumeFlow — Build a Job-Winning Resume for Free"
        />
        <meta
          property="og:description"
          content="60+ free, ATS-friendly resume templates. Unlimited downloads. No hidden fees."
        />
        <meta property="og:image" content="/og-image.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="ResumeFlow — Build a Job-Winning Resume for Free"
        />
        <meta
          name="twitter:description"
          content="Create your resume in minutes. Free forever, no watermark."
        />

        <script type="application/ld+json">
          {JSON.stringify(softwareSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <div className="min-h-[100dvh] flex flex-col bg-bg text-ink font-sans selection:bg-primary/15 selection:text-ink">
        <Navbar />

        <main id="main-content" className="flex-grow">
          <Hero />
          <ValueProps />
          <HowItWorks />
          <TemplateGallery />
          <FreePlanGrid />
          <FAQ />
          <CTASection />
        </main>

        <Footer />
      </div>
    </>
  );
}
