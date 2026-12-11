import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Logo } from '@/components/logo';
import { links } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
      url: '/',
    },
    githubUrl: links.github,
    links: [
      { text: 'Pricing', url: links.pricing, external: true },
      { text: 'Get started', url: links.signIn, external: true },
    ],
  };
}
