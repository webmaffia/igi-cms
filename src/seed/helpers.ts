import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
};

// Files are read from the frontend's public folder
// (override with FRONTEND_PUBLIC_DIR in .env). A file that is missing or that
// Strapi refuses (for example SVG, which config/plugins.ts denies) is skipped
// with a warning and returns null, so the rest of the seed still runs.
export function makeUploader(strapi: Core.Strapi) {
  const publicDir = path.resolve(
    process.env.FRONTEND_PUBLIC_DIR || path.join(process.cwd(), '..', 'IGI', 'public'),
  );

  return async (relPath: string): Promise<number | null> => {
    const filepath = path.join(publicDir, relPath);
    if (!fs.existsSync(filepath)) {
      strapi.log.warn(`[seed] File not found, skipping: ${filepath}`);
      return null;
    }
    try {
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
    } catch (err: any) {
      strapi.log.warn(`[seed] Upload refused for ${relPath}: ${err?.message ?? err}`);
      return null;
    }
  };
}

// Gives the public role read access to a content type (default: find).
export async function allowPublic(
  strapi: Core.Strapi,
  uid: string,
  actions: string[] = ['find'],
) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;
  for (const a of actions) {
    const action = `${uid}.${a}`;
    const has = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } });
    if (!has) {
      await strapi.db
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: publicRole.id } });
    }
  }
}

// Kept for the page seeds written earlier.
export const allowPublicFind = (strapi: Core.Strapi, uid: string) =>
  allowPublic(strapi, uid, ['find']);
