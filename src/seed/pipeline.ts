import type { Core } from '@strapi/strapi';
import { allowPublicFind, makeUploader } from './helpers';

const UID = 'api::pipeline.pipeline';

// Content copied from the frontend: IGI/src/components/PipelinePage/PipelinePage.js
// and IGI/src/app/pipeline/page.js.
export async function seedPipeline(strapi: Core.Strapi) {
  if (process.env.SEED_PIPELINE !== 'true') return;

  const existing = await (strapi.documents as any)(UID).findFirst();
  if (existing) {
    strapi.log.info('[seed] Pipeline already has content, skipping.');
    return;
  }

  const upload = makeUploader(strapi);
  const [banner, clinical, contact, personsIcon, moleculeIcon] = await Promise.all([
    upload('pipeline/pipeline-banner.png'),
    upload('pipeline/clinical-development-image.png'),
    upload('pipeline/pipeline-contact.png'),
    upload('pipeline/persons-icon.png'),
    upload('pipeline/molecule.png'),
  ]);

  const tbc = 'Ownership / rights to be confirmed';
  const portfolio =
    'Our portfolio spans trispecific T-cell engagement, multispecific immune-cell activation, and bispecific immune modulation.';

  await (strapi.documents as any)(UID).create({
    status: 'published',
    data: {
      hero: {
        eyebrow: 'Pipeline',
        heading: 'IGI is expanding the therapeutic possibilities of multispecific medicines',
        cta: { text: 'Explore the BEAT® Multispecific Platform', href: '/beat-platform' },
        backgroundImage: banner,
      },
      table: {
        heading: 'Distinct therapeutic strategies united by',
        headingHighlight: 'multi-mechanistic precision',
        description: portfolio,
        settingLabel: 'Cancer setting',
        stageLabel: 'Development stage',
        partnerLabel: 'Partner / Rights',
        programs: [
          {
            name: 'ISB 2001 (ABBV-2001)',
            showArrow: true,
            setting: 'Multiple myeloma',
            stage: 'Phase 1–2',
            barOne: 'full',
            barTwo: 'full',
            barThree: 'empty',
            partner: 'Partnered with AbbVie',
          },
          {
            name: 'ISB 2301',
            showArrow: true,
            setting: 'Solid tumors',
            stage: 'Preclinical',
            barOne: 'full',
            barTwo: 'half',
            barThree: 'empty',
            partner: tbc,
          },
          {
            name: 'ISB 2302',
            showArrow: false,
            setting: 'Hematologic malignancies and solid tumors',
            stage: 'Phase 1–3',
            barOne: 'full',
            barTwo: 'full',
            barThree: 'full',
            partner: tbc,
          },
          {
            name: 'ISB 2501',
            showArrow: false,
            setting: 'Solid tumors',
            stage: 'Preclinical',
            barOne: 'full',
            barTwo: 'half',
            barThree: 'empty',
            partner: tbc,
          },
        ],
      },
      clinical: {
        heading: 'Clinical development',
        headingHighlight: 'led by ISB 2001',
        lead: portfolio,
        button: { text: 'Explore ISB 2001', href: '/beat-platform' },
        image: clinical,
        trials: [
          {
            icon: personsIcon,
            title: 'TRIgnite-1',
            meta: 'Phase 1 | NCT05862012',
            linkText: 'View on ClinicalTrials.gov',
            linkUrl: 'https://clinicaltrials.gov',
          },
          {
            icon: moleculeIcon,
            title: 'Combination study',
            meta: 'Phase 1/2 | NCT06892522',
            linkText: 'View on ClinicalTrials.gov',
            linkUrl: 'https://clinicaltrials.gov',
          },
        ],
      },
      partner: {
        heading: 'Partner with',
        headingHighlight: 'IGI',
        description:
          'Connect with IGI to explore partnership opportunities across our multispecific platform and oncology pipeline.',
        button: { text: 'Contact us', href: '/#contact' },
        image: contact,
      },
      SEO: {
        metaTitle: 'Pipeline | IGI | Ichnos Glenmark Innovation',
        // Max 160 characters (global.seo limit)
        metaDescription:
          'IGI is expanding the possibilities of multispecific medicines: trispecific T-cell engagement, immune-cell activation and bispecific immune modulation.',
      },
    },
  });

  await allowPublicFind(strapi, UID);
  strapi.log.info('[seed] Pipeline content created and published.');
}
