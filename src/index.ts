import type { Core } from '@strapi/strapi';
import { seedOurApproach } from './seed/our-approach';
import { seedBeatPlatform } from './seed/beat-platform';
import { seedPipeline } from './seed/pipeline';
import { seedHomepage } from './seed/homepage';
import { seedFooter } from './seed/footer';
import { seedNews } from './seed/news';
import { seedHeader } from './seed/header';
import { revokePublicAccess } from './seed/helpers';
import { fixLineBreaks } from './seed/line-breaks';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // One-time content seeds; each runs only when its flag is "true" in .env
    await seedOurApproach(strapi); // SEED_OUR_APPROACH=true
    await seedBeatPlatform(strapi); // SEED_BEAT_PLATFORM=true
    await seedPipeline(strapi); // SEED_PIPELINE=true
    await seedHomepage(strapi); // SEED_HOMEPAGE=true
    await seedFooter(strapi); // SEED_FOOTER=true
    await seedNews(strapi); // SEED_NEWS=true
    await seedHeader(strapi); // SEED_HEADER=true
    await fixLineBreaks(strapi); // FIX_LINE_BREAKS=true
    await revokePublicAccess(strapi); // REVOKE_PUBLIC_ACCESS=true
  },
};
