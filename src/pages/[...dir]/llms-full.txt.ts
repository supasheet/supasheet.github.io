import type { GetStaticPaths } from 'astro';
import { llmsPaths, serveLlms } from '@/lib/llms-routes';

export const prerender = true;

export const getStaticPaths = (async () =>
  (await llmsPaths('llms-full.txt')).map((dir) => ({ params: { dir } }))) satisfies GetStaticPaths;

export const GET = serveLlms((dir) => (dir ? `/${dir}/llms-full.txt` : '/llms-full.txt'));
