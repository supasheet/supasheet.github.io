import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Supasheet';
export const siteUrl = 'https://docs.supasheet.app';
export const appUrl = 'https://supasheet.app';
export const docsRoute = '/';
export const docsImageRoute = '/og';

export const links = {
  github: 'https://github.com/supasheet/supasheet',
  pricing: `${appUrl}/pricing`,
  signIn: `${appUrl}/?signin=1`,
};

export const docsRepo = {
  user: 'htmujahid',
  repo: 'supasheet-docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.webp'];
  return { segments, url: getImageUrl(segments, page.locale) };
}
