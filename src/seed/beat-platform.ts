import type { Core } from '@strapi/strapi';
import { allowPublicFind, makeUploader } from './helpers';

const UID = 'api::beat-platform.beat-platform';

// Content copied from the frontend: IGI/src/components/BeatPage/BeatPage.js
// and IGI/src/app/beat-platform/page.js.
export async function seedBeatPlatform(strapi: Core.Strapi) {
  if (process.env.SEED_BEAT_PLATFORM !== 'true') return;

  const existing = await (strapi.documents as any)(UID).findFirst();
  if (existing) {
    strapi.log.info('[seed] BEAT Platform already has content, skipping.');
    return;
  }

  const upload = makeUploader(strapi);
  const [
    banner,
    flow,
    antibody,
    vesicle,
    cardMolecule,
    cardGearPolygon,
    cardShield,
    cardGear,
    dev1,
    dev2,
    dev3,
    dev4,
  ] = await Promise.all([
    upload('BEAT/BEAT-banner.png'),
    upload('BEAT/Biotech Antibody in Flow 1.png'),
    upload('BEAT/3D-antibody.png'),
    upload('BEAT/Translucent Vesicle with Antibody Molecule 3.png'),
    upload('BEAT/molecule-icon.png'),
    upload('BEAT/gear-with-polygon.png'),
    upload('BEAT/shield.png'),
    upload('BEAT/gear-icon.png'),
    upload('BEAT/green-outline-Icon-1.png'),
    upload('BEAT/green-outline-Icon-2.png'),
    upload('BEAT/green-outline-Icon-3.png'),
    upload('BEAT/green-outline-Icon-4.png'),
  ]);

  await (strapi.documents as any)(UID).create({
    status: 'published',
    data: {
      hero: {
        eyebrow: 'BEAT® Multispecific Platform',
        heading: 'The engineering foundation\nfor multi-mechanistic biology',
        lead:
          'BEAT® supports program-specific therapeutic design, enabling IGI to create multispecific medicines with molecular architectures that coordinate activity across multiple dimensions of tumor biology and immune response.',
        primaryCta: { text: 'How BEAT® works', href: '#assembly' },
        secondaryCta: { text: 'Explore IGI’s approach', href: '/our-approach' },
        backgroundImage: banner,
      },
      assembly: {
        heading: 'Reliable assembly for',
        headingHighlight: 'complex multispecifics',
        body:
          'Complex multispecific antibodies depend on different protein chains assembling in the correct combination. BEAT® (Bispecific Engagement by Antibodies based on the T-cell receptor) combines TCR-derived heavy-chain pairing with common light-chain technology to promote high-fidelity assembly of the intended molecule.',
        flowImage: flow,
        cards: [
          {
            icon: cardMolecule,
            title: 'Assembly fidelity',
            text:
              'Correct heavy-chain pairing and common light-chain engineering help limit unwanted species and simplify purification.',
          },
          {
            icon: cardGearPolygon,
            title: 'Native-like architecture',
            text:
              'Full-length antibody structures retain familiar IGI features while accommodating multispecificity.',
          },
          {
            icon: cardShield,
            title: 'Interface stability',
            text:
              'The engineered heterodimer interface supports stable assembly of the intended heavy-chain pair.',
          },
          {
            icon: cardGear,
            title: 'Expression and development',
            text:
              'Peltret et al. (Journal of Biotechnology, 2024) describe a holistic process-development approach for a difficult-to-express multispecific antibody format using BEAT®',
          },
        ],
        citation:
          'Peltret et al. (Journal of Biotechnology, 2024) describe a holistic process-development approach for a difficult-to-express multispecific antibody format using BEAT® technology',
      },
      choices: {
        headingLine1: 'Molecular choices',
        headingLine2: 'shape',
        headingHighlight: 'therapeutic',
        body:
          'BEAT® enables IGI to tailor the target combination, molecular configuration, antibody avidity, and Fc function according to what each therapeutic strategy is designed to accomplish.',
        antibodyImage: antibody,
        items: [
          {
            title: 'Target combination',
            text:
              'Bring together the tumor and immune targets relevant to a program-specific strategy.',
          },
          {
            title: 'Molecular configuration',
            text:
              'Arrange binding domains to shape how and where the therapeutic engages.',
          },
          {
            title: 'Antibody avidity',
            text:
              'Use cooperative binding to strengthen engagement across varied target-expression profiles.',
          },
          {
            title: 'Fc function',
            text:
              'Modulate immune-effector activity according to the intended mechanism.',
          },
        ],
        closingText:
          'Together, these choices enable one molecular architecture to coordinate activity across multiple mechanisms relevant to tumor heterogeneity and anti-tumor immune response.',
      },
      developability: {
        headingHighlight: 'Developability',
        heading: 'is part of the design',
        lead:
          'BEAT® combines therapeutic design with the assembly, purification, stability, and production requirements needed to support complex multispecifics through development.',
        items: [
          { icon: dev1, text: 'Peer-reviewed platform and process development research' },
          { icon: dev2, text: 'Programs spanning hematologic and solid tumor settings' },
          { icon: dev3, text: 'Clinical-stage ISB 2001' },
          { icon: dev4, text: 'Lead program partnered with AbbVie' },
        ],
        button: { text: 'Explore BEAT® publications', href: '#' },
        vesicleImage: vesicle,
      },
      bottomLinks: [
        { text: 'ISB 2301', href: '/#pipeline' },
        { text: 'View the pipeline', href: '/#pipeline' },
      ],
      SEO: {
        metaTitle: 'BEAT® Multispecific Platform | IGI',
        // Max 160 characters (global.seo limit)
        metaDescription:
          'BEAT® supports program-specific design of multispecific medicines that coordinate activity across tumor biology and immune response.',
      },
    },
  });

  await allowPublicFind(strapi, UID);
  strapi.log.info('[seed] BEAT Platform content created and published.');
}
