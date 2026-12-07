import type { Core } from '@strapi/strapi';
import { allowPublic, makeUploader } from './helpers';

const ARTICLE = 'api::news-article.news-article';
const CATEGORY = 'api::category.category';

// The three "Latest from IGI" cards on the homepage
// (IGI/src/components/News/News.js).
const posts = [
  {
    category: 'Company news',
    publishedOn: '2024-09-12T00:00:00.000Z',
    title: 'IGI advances multispecific therapeutics to address complex cancer biology',
    image: 'blog1.png',
    mobileImage: 'news/news-1-mobile.png',
  },
  {
    category: 'Scientific presentations',
    publishedOn: '2024-09-08T00:00:00.000Z',
    title:
      'New data highlight the potential of IGI’s multispecific approach in hematologic malignancies',
    image: 'blog2.png',
    mobileImage: 'news/news-2-mobile.png',
  },
  {
    category: 'Publications',
    publishedOn: '2024-08-28T00:00:00.000Z',
    title: 'Preclinical findings support multi-mechanistic activity of IGI’s lead program',
    image: 'blog3.png',
    mobileImage: 'news/news-3-mobile.png',
  },
];

export async function seedNews(strapi: Core.Strapi) {
  if (process.env.SEED_NEWS !== 'true') return;

  const docs = strapi.documents as any;
  const upload = makeUploader(strapi);

  for (const post of posts) {
    const found = await docs(ARTICLE).findFirst({ filters: { title: post.title } });
    if (found) {
      strapi.log.info(`[seed] News article already exists, skipping: ${post.title}`);
      continue;
    }

    let category = await docs(CATEGORY).findFirst({ filters: { name: post.category } });
    if (!category) {
      category = await docs(CATEGORY).create({
        status: 'published',
        data: { name: post.category },
      });
    }

    const [image, mobileImage] = await Promise.all([
      upload(post.image),
      upload(post.mobileImage),
    ]);

    await docs(ARTICLE).create({
      status: 'published',
      data: {
        title: post.title,
        publishedOn: post.publishedOn,
        category: category.documentId,
        image,
        mobileImage,
      },
    });
  }

  await allowPublic(strapi, ARTICLE, ['find', 'findOne']);
  await allowPublic(strapi, CATEGORY, ['find', 'findOne']);
  strapi.log.info('[seed] News articles and categories created and published.');
}
