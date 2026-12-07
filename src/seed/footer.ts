import type { Core } from '@strapi/strapi';
import { allowPublic, makeUploader } from './helpers';

const UID = 'api::footer.footer';

// Content copied from the frontend: IGI/src/components/Footer/Footer.js
// (the pixel offsets of each link stay in the frontend layout).
export async function seedFooter(strapi: Core.Strapi) {
  if (process.env.SEED_FOOTER !== 'true') return;

  const docs = strapi.documents as any;
  const existing = await docs(UID).findFirst();
  if (existing?.tagline) {
    strapi.log.info('[seed] Footer already has content, skipping.');
    return;
  }

  const upload = makeUploader(strapi);
  const [logo, linkedin, youtube] = await Promise.all([
    upload('IGI-logo.svg'),
    upload('social/linkedin-igi.svg'),
    upload('social/yt-igi.svg'),
  ]);

  const data = {
    logo,
    tagline: 'Multispecific therapeutics, designed for the complexity of cancer.',
    linksColumn: [
      {
        columnHeading: 'SCIENCE',
        InernalLinks: [
          { text: 'Our Approach', href: '/our-approach' },
          { text: 'BEAT® Multispecific Platform', href: '/beat-platform' },
        ],
      },
      {
        columnHeading: 'PIPELINE',
        InernalLinks: [
          { text: 'Pipeline Overview', href: '/pipeline' },
          { text: 'ISB 2001', href: '#' },
          { text: 'ISB 2301', href: '#' },
        ],
      },
      {
        columnHeading: 'ABOUT US',
        InernalLinks: [
          { text: 'Company', href: '#' },
          { text: 'Our Team', href: '#' },
          { text: 'Careers', href: '#' },
        ],
      },
      {
        columnHeading: 'RESOURCES',
        InernalLinks: [
          { text: 'News & Updates', href: '#' },
          { text: 'Contact Us', href: '#' },
        ],
      },
    ],
    socialLinks: [
      { name: 'LinkedIn', icon: linkedin, url: '#' },
      { name: 'YouTube', icon: youtube, url: '#' },
    ],
    copyright: '© 2026 Ichnos Glenmark Innovation (IGI). All rights reserved.',
    legalLinks: [
      { text: 'Privacy', href: '#' },
      { text: 'Terms of use', href: '#' },
      { text: 'Cookie preferences', href: '#' },
    ],
  };

  if (existing) {
    await docs(UID).update({ documentId: existing.documentId, status: 'published', data });
  } else {
    await docs(UID).create({ status: 'published', data });
  }

  await allowPublic(strapi, UID);
  strapi.log.info('[seed] Footer content created and published.');
}
