import { serveLlms } from '@/lib/llms-routes';

export const prerender = true;

export const GET = serveLlms(() => '/llms.txt');
