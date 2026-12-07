import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

const UID = 'api::our-approach.our-approach';

// Content copied from the frontend: IGI/src/components/OurApproach/OurApproach.js
// and IGI/src/app/our-approach/page.js. Images are read from the frontend's
// public/our-approach folder (override with FRONTEND_PUBLIC_DIR).
export async function seedOurApproach(strapi: Core.Strapi) {
  if (process.env.SEED_OUR_APPROACH !== 'true') return;

  const existing = await (strapi.documents as any)(UID).findFirst();
  if (existing) {
    strapi.log.info('[seed] Our Approach already has content, skipping.');
    return;
  }

  const publicDir = path.resolve(
    process.env.FRONTEND_PUBLIC_DIR || path.join(process.cwd(), '..', 'IGI', 'public'),
  );

  const upload = async (relPath: string) => {
    const filepath = path.join(publicDir, relPath);
    if (!fs.existsSync(filepath)) {
      strapi.log.warn(`[seed] Image not found, skipping: ${filepath}`);
      return null;
    }
    const [file] = await strapi.plugin('upload').service('upload').upload({
      data: { fileInfo: { name: path.basename(relPath), alternativeText: '' } },
      files: {
        filepath,
        originalFilename: path.basename(relPath),
        mimetype: MIME[path.extname(filepath).toLowerCase()] || 'application/octet-stream',
        size: fs.statSync(filepath).size,
      },
    });
    return file?.id ?? null;
  };

  const [banner, matters, platform, explore] = await Promise.all([
    upload('our-approach/approach-banner.png'),
    upload('our-approach/matters-in-cancer-img-1.png'),
    upload('our-approach/magnific__keep-the-original-three-researchers-faces-poses-1.png'),
    upload('our-approach/Glassy-capsule-and-molecular-cellscape-1.png'),
  ]);

  // Cast: types/generated doesn't know this content type until Strapi regenerates it.
  await (strapi.documents as any)(UID).create({
    status: 'published',
    data: {
      hero: {
        eyebrow: 'Our Approach',
        heading: 'Engineering for\nthe complexity of cancer',
        lead:
          'IGI designs multispecific therapeutics that coordinate multiple tumor-targeting and immune-engaging functions within a single molecular architecture.',
        backgroundImage: banner,
      },
      multispecificity: {
        heading: 'Multispecificity',
        headingHighlight: 'matters in cancer',
        body:
          'Cancer is heterogeneous, and tumors can evade immune surveillance through multiple distinct mechanisms. These challenges can limit the effectiveness of current therapies and contribute to variable responses across patients and tumor settings. IGI’s multispecific therapeutics engage multiple targets within a single molecular architecture, enabling coordinated activity across more than one dimension of tumor biology and immune response.',
        emphasisBody:
          'We call this multi-mechanistic biology: designing each program to precisely address the distinct combination of mechanisms relevant to its cancer setting, enabling targeted, synergistic, and dynamic therapeutic activity.',
        image: matters,
      },
      strategies: {
        heading: 'IGI tailors each multispecific strategy to',
        headingAccent: 'distinct biological challenges',
        programs: [
          {
            name: 'ISB 2001',
            kind: 'Trispecific antibody | Multiple myeloma',
            note: 'Avidity-driven dual-antigen tumor targeting with T- cell engagement.',
            molecule: 'a',
            alt: 'ISB 2001 trispecific molecule targeting CD38, BCMA and CD3',
          },
          {
            name: 'ISB 2301',
            kind: 'Multispecific antibody | Solid tumors',
            note: 'Multi-antigen tumor recognition with complementary T - cell and NK - cell activation.',
            molecule: 'b',
            alt: 'ISB 2301 immune cell activator molecule',
          },
        ],
      },
      platform: {
        heading: 'From therapeutic strategies to',
        headingHighlight: 'multispecific medicines',
        description:
          'BEAT® translates program-specific therapeutic strategies into multispecific medicines, providing the common engineering foundation behind IGI’s current and future pipeline.',
        button: { text: 'Explore the BEAT® Multispecific Platform', href: '/#platform' },
        image: platform,
      },
      explore: {
        heading: 'Explore the',
        headingHighlight: 'medicines',
        description:
          'See how IGI is applying multispecificity across hematologic malignancies and solid tumors.',
        button: { text: 'View the pipeline', href: '/#pipeline' },
        image: explore,
      },
      SEO: {
        metaTitle: 'Our Approach | IGI | Ichnos Glenmark Innovation',
        metaDescription:
          'IGI designs multispecific therapeutics that coordinate multiple tumor-targeting and immune-engaging functions within a single molecular architecture.',
      },
    },
  });

  // Public read access for the frontend (find on the single type).
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (publicRole) {
    const action = `${UID}.find`;
    const has = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } });
    if (!has) {
      await strapi.db
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: publicRole.id } });
    }
  }

  strapi.log.info('[seed] Our Approach content created and published.');
}
