import type { APIRoute } from 'astro';
import { docsLlms } from './source';

export async function llmsPaths(suffix: string) {
  const files = await docsLlms.files();
  return files
    .filter((path) => path.endsWith(suffix))
    .map((path) => decodeURI(path.slice(1, -suffix.length)).replace(/\/$/, '') || undefined);
}

export function serveLlms(toPath: (param: string | undefined) => string): APIRoute {
  return async ({ params }) => {
    const value = Object.values(params)[0];
    const res = await docsLlms.serve(toPath(value));
    return res ?? new Response('Not found', { status: 404 });
  };
}
