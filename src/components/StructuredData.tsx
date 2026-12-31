import React, { useEffect } from 'react';
import type { PageRoute } from '../data/companyData';

interface StructuredDataProps {
  route: PageRoute;
}

const SCRIPT_ID = 'aldhafer-jsonld-graph';

export const StructuredData: React.FC<StructuredDataProps> = ({ route }) => {
  useEffect(() => {
    const baseUrl = 'https://aldhaferinternational.com';
    const canonicalUrl = route === 'home' ? `${baseUrl}/` : `${baseUrl}/${route}`;

    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Organization', 'EngineeringFirm', 'LocalBusiness'],
          '@id': `${baseUrl}/#organization`,
          name: 'Al-Dhafer International for Investment & Development LLC',
          alternateName: 'Al-Dhafer International',
          url: `${baseUrl}/`,
          email: 'info@aldhaferinternational.com',
          telephone: '+968-91175743',
          foundingDate: '2011',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Al Hail North St., Seeb',
            addressLocality: 'Muscat',
            postalCode: '121',
            addressCountry: 'OM',
          },
          areaServed: ['OM', 'SA', 'AE', 'QA', 'KW', 'BH', 'PK'],
          sameAs: [
            'https://www.linkedin.com/company/aldhafer-international-for-investment-and-development-llc',
            'https://www.instagram.com/aldhaferinternational/',
            'https://www.facebook.com/profile.php?id=61597714196904',
          ],
        },
        {
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          url: `${baseUrl}/`,
          name: 'Al-Dhafer International',
          publisher: { '@id': `${baseUrl}/#organization` },
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          isPartOf: { '@id': `${baseUrl}/#website` },
          about: { '@id': `${baseUrl}/#organization` },
        },
        {
          '@type': 'Service',
          '@id': `${baseUrl}/#service-calibration`,
          name: '3D Laser Tank Calibration & ATG Audits',
          provider: { '@id': `${baseUrl}/#organization` },
          serviceType: 'ATEX Zone 0 Tank Calibration and Automatic Tank Gauging',
          areaServed: ['OM', 'SA'],
        },
        {
          '@type': 'Product',
          '@id': `${baseUrl}/#product-atg-wwtp`,
          name: 'ATG Systems & Decentralized Wastewater Packages',
          brand: { '@id': `${baseUrl}/#organization` },
          category: 'Industrial Measurement & Water Infrastructure',
        },
        {
          '@type': 'FAQPage',
          '@id': `${baseUrl}/#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Where is Al-Dhafer International headquartered?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Al-Dhafer International is headquartered in Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121).',
              },
            },
            {
              '@type': 'Question',
              name: 'What tank calibration and engineering services do you provide?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We provide 3D laser tank calibration, Automatic Tank Gauging (ATG) audits, civil and water resources engineering, EPC advisory, and engineering software.',
              },
            },
          ],
        },
      ],
    };

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(graph);
  }, [route]);

  return null;
};
