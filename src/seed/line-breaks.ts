import type { Core } from '@strapi/strapi';

// One-time fix for entries seeded before the designed line breaks were added.
// Runs when FIX_LINE_BREAKS=true. It only rewrites a field whose text is still
// exactly what the seed wrote, so anything an editor changed is left alone.

const HOMEPAGE = 'api::homepage.homepage';
const FOOTER = 'api::footer.footer';

const HEADING = { from: 'Tumors can evade the immune', to: 'Tumors can evade\nthe immune' };
const HIGHLIGHT = {
  from: 'system through multiple distinct mechanisms',
  to: 'system through multiple\ndistinct mechanisms',
};
const LIST_TEXTS: Record<string, string> = {
  'Proprietary BEAT® multispecific platform': 'Proprietary BEAT® multispecific\nplatform',
  'Clinical-stage oncology pipeline': 'Clinical-stage oncology\npipeline',
  'Lead program partnered with AbbVie': 'Lead program partnered with\nAbbVie',
};
const CONTACT = {
  from: 'For partnership, scientific, media, or general inquiries, please contact us.',
  to: 'For partnership, scientific, media, or general\ninquiries, please contact us.',
};
const TAGLINE = {
  from: 'Multispecific therapeutics, designed for the complexity of cancer.',
  to: 'Multispecific therapeutics,\ndesigned for the complexity of cancer.',
};

// Populated component -> plain data that can be written back: drops ids and
// timestamps, and turns media objects into their id.
function toData(value: any): any {
  if (Array.isArray(value)) return value.map(toData);
  if (value && typeof value === 'object') {
    if (typeof value.mime === 'string') return value.id;
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) {
      if (['id', 'documentId', 'createdAt', 'updatedAt', 'publishedAt', 'locale'].includes(k)) continue;
      if (v === null) continue;
      out[k] = toData(v);
    }
    return out;
  }
  return value;
}

export async function fixLineBreaks(strapi: Core.Strapi) {
  if (process.env.FIX_LINE_BREAKS !== 'true') return;
  const docs = strapi.documents as any;

  const home = await docs(HOMEPAGE).findFirst({
    populate: {
      multiMechanisticBiology: { populate: ['backgroundImage'] },
      hightlights: { populate: ['backgroundImage', 'lists.icon'] },
      contact: { populate: ['image', 'mobileImage', 'button'] },
    },
  });
  if (home) {
    const data: Record<string, any> = {};

    const mm = home.multiMechanisticBiology;
    if (mm && (mm.heading === HEADING.from || mm.headingHighlight === HIGHLIGHT.from)) {
      const next = toData(mm);
      if (mm.heading === HEADING.from) next.heading = HEADING.to;
      if (mm.headingHighlight === HIGHLIGHT.from) next.headingHighlight = HIGHLIGHT.to;
      data.multiMechanisticBiology = next;
    }

    const hl = home.hightlights;
    if (hl?.lists?.some((l: any) => LIST_TEXTS[l.text])) {
      const next = toData(hl);
      next.lists = next.lists.map((l: any) => ({ ...l, text: LIST_TEXTS[l.text] ?? l.text }));
      data.hightlights = next;
    }

    const c = home.contact;
    if (c && c.description === CONTACT.from) {
      data.contact = { ...toData(c), description: CONTACT.to };
    }

    if (Object.keys(data).length) {
      await docs(HOMEPAGE).update({ documentId: home.documentId, status: 'published', data });
      strapi.log.info(`[seed] Line breaks added to homepage: ${Object.keys(data).join(', ')}.`);
    } else {
      strapi.log.info('[seed] Homepage line breaks: nothing to change.');
    }
  }

  const footer = await docs(FOOTER).findFirst();
  if (footer && footer.tagline === TAGLINE.from) {
    await docs(FOOTER).update({
      documentId: footer.documentId,
      status: 'published',
      data: { tagline: TAGLINE.to },
    });
    strapi.log.info('[seed] Line break added to footer tagline.');
  }
}
