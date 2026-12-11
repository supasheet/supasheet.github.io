import type { GetStaticPaths } from 'astro';
import { llmsPaths, serveLlms } from '@/lib/llms-routes';

export const prerender = true;

export const getStaticPaths = (async () =>
  (await llmsPaths('.md')).map((slug) => ({ params: { slug } }))) satisfies GetStaticPaths;

export const GET = serveLlms((slug) => `/${slug}.md`);
