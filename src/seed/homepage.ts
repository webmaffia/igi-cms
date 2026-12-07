import type { Core } from '@strapi/strapi';
import { makeUploader } from './helpers';

const UID = 'api::homepage.homepage';

// Content copied from the frontend: IGI/src/app/page.js and the Hero, Intro,
// TumorEvade, BeatPlatform, Pipeline and Contact components.
export async function seedHomepage(strapi: Core.Strapi) {
  if (process.env.SEED_HOMEPAGE !== 'true') return;

  const docs = strapi.documents as any;
  const existing = await docs(UID).findFirst({ populate: ['banner'] });
  if (existing?.banner?.heading) {
    strapi.log.info('[seed] Homepage already has content, skipping.');
    return;
  }

  const upload = makeUploader(strapi);
  const [
    video,
    bannerDesktop,
    bannerMobile,
    sphere,
    introIcon2,
    introIcon1,
    introIcon3,
    tumorBg,
    antibody,
    card1,
    card2,
    contactBg,
    contactBgMobile,
  ] = await Promise.all([
    upload('video/video.mp4'),
    upload('banner/desktop-banner.png'),
    upload('banner/mobile-banner.png'),
    upload('Biotech Molecular Orbital Sphere 1.png'),
    upload('intro-icon-2.svg'),
    upload('intro-icon-1.svg'),
    upload('intro-icon-3.svg'),
    upload('tumor-evade-bg.png'),
    upload('platform/Multicolored 3D Antibody Molecule.png'),
    upload('card-1-element.svg'),
    upload('card-2-element.svg'),
    upload('last-fold-bg.png'),
    upload('last-fold-bg-mobile-enhanced.png'),
  ]);

  const data = {
    banner: {
      heading: 'Multispecific therapeutics engineered for multi-mechanistic biology',
      description:
        'IGI is a global, clinical-stage oncology company developing multispecific therapeutics for hematologic malignancies and solid tumors.',
      primaryCta: { text: 'Explore our Science', href: '#science' },
      DesktopBannerImage: bannerDesktop,
      mobileBannerImage: bannerMobile,
      videoBanner: video,
    },
    hightlights: {
      backgroundImage: sphere,
      lists: [
        // A new line in these text fields is a line break on the page
        { icon: introIcon2, text: 'Proprietary BEAT® multispecific\nplatform' },
        { icon: introIcon1, text: 'Clinical-stage oncology\npipeline' },
        { icon: introIcon3, text: 'Lead program partnered with\nAbbVie' },
      ],
    },
    multiMechanisticBiology: {
      backgroundImage: tumorBg,
      heading: 'Tumors can evade\nthe immune',
      headingHighlight: 'system through multiple\ndistinct mechanisms',
      description:
        'IGI engineers each therapy to precisely address multiple mechanisms of immune evasion and tumor heterogeneity within a single molecular architecture, with the goal of improving anti-tumor immune responses.',
      taglinePrefix: 'We call this',
      taglineHighlight: 'Multi-Mechanistic Biology',
    },
    BeatPlatformSection: {
      elementImage: antibody,
      heading: 'BEAT® Multispecific',
      headingHighlight: 'Platform',
      description:
        'BEAT®, IGI’s proprietary platform, provides the engineering flexibility to combine distinct targets and immune-engaging functions within multispecific architectures tailored to the biology of each oncology challenge.',
      button: { text: 'Explore the BEAT® Multispecific Platform', href: '#platform' },
    },
    oncologyPipeline: {
      heading: 'Our Oncology',
      headingHighlight: 'Pipeline',
      description:
        'Our most advanced programs, ISB 2001 for multiple myeloma and ISB 2301 for solid tumors, take distinct approaches to tumor targeting and immune cell engagement',
      cards: [
        {
          tagline: 'Clinical Stage',
          programName: 'ISB 2001',
          subtitle: 'Trispecific T-cell engager',
          indication: 'Multiple myeloma',
          image: card1,
        },
        {
          tagline: 'Preclinical',
          programName: 'ISB 2301',
          subtitle: 'Multispecific immune cell activator',
          indication: 'Solid tumors',
          image: card2,
        },
      ],
      button: { text: 'View the full pipeline', href: '#pipeline' },
    },
    contact: {
      heading: 'Connect with',
      headingHighlight: 'IGI.',
      description:
        'For partnership, scientific, media, or general\ninquiries, please contact us.',
      image: contactBg,
      mobileImage: contactBgMobile,
      button: { text: 'Contact us', href: 'mailto:info@igi.example' },
    },
    SEO: {
      metaTitle: 'IGI | Ichnos Glenmark Innovation',
      // Max 160 characters (global.seo limit)
      metaDescription:
        'IGI is a global, clinical-stage oncology company developing multispecific therapeutics for hematologic malignancies and solid tumors.',
    },
  };

  if (existing) {
    // An empty entry was already saved in the admin: fill it instead of duplicating
    await docs(UID).update({ documentId: existing.documentId, status: 'published', data });
  } else {
    await docs(UID).create({ status: 'published', data });
  }

  strapi.log.info('[seed] Homepage content created and published.');
}
