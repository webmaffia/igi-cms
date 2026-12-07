import type { Core } from '@strapi/strapi';

const UID = 'api::header.header';

// The menu that was hardcoded in IGI/src/components/Header/Header.js.
// (Social icons in the menu come from the Footer entry.)
export async function seedHeader(strapi: Core.Strapi) {
  if (process.env.SEED_HEADER !== 'true') return;

  const docs = strapi.documents as any;
  const existing = await docs(UID).findFirst({ populate: ['menu'] });
  if (existing?.menu?.length) {
    // Menu already there. Only fill in the contact email if it is still empty
    // (the entry was first seeded before that field existed).
    if (!existing.contactEmail) {
      await docs(UID).update({
        documentId: existing.documentId,
        status: 'published',
        data: { contactEmail: 'info@igi.example' },
      });
      strapi.log.info('[seed] Header contact email filled in.');
    } else {
      strapi.log.info('[seed] Header already has content, skipping.');
    }
    return;
  }

  const data = {
    menu: [
      {
        label: 'Science',
        href: '#science',
        children: [
          { label: 'Our Approach', href: '/our-approach' },
          { label: 'BEAT® Multispecific Platform', href: '/beat-platform' },
        ],
      },
      {
        label: 'Pipeline',
        href: '#pipeline',
        children: [
          { label: 'Pipeline Overview', href: '/pipeline' },
          { label: 'ISB 2001', href: '#pipeline' },
          { label: 'ISB 2301', href: '#pipeline' },
        ],
      },
      {
        label: 'About us',
        href: '#about',
        children: [
          { label: 'Company', href: '#about' },
          { label: 'Leadership', href: '#about' },
        ],
      },
      { label: 'Careers', href: '#careers' },
      { label: 'News', href: '#news' },
      { label: 'Contact us', href: '#contact' },
    ],
    contactEmail: 'info@igi.example',
  };

  if (existing) {
    await docs(UID).update({ documentId: existing.documentId, status: 'published', data });
  } else {
    await docs(UID).create({ status: 'published', data });
  }
  strapi.log.info('[seed] Header content created and published.');
}
