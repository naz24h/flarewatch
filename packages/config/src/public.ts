import type { PageConfig } from '@flarewatch/shared';

export const pageConfig: PageConfig = {
  title: 'FlareWatch',
  links: [
    { label: 'GitHub', link: 'https://github.com/naz24h' },
    { label: 'NAZ24H', link: 'https://www.naz24h.com/' },
  ],
  group: {
    Websites: ['amd_dedi', 'bdhosting5', 's4_naz24h'],
    APIs: ['demo_cloudflare_trace', 'demo_one_dns_trace'],
    'Status Feeds': ['demo_cloudflare_status', 'demo_github_status'],
  },
};
