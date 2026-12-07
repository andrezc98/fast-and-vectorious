import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LinkedInMark } from '@/components/linkedin-mark';
import { appName, gitConfig, linkedinUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="fv-brand">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <circle cx="3" cy="3" r="1.6" />
            <circle cx="13" cy="3" r="1.6" />
            <circle cx="3" cy="13" r="1.6" />
            <circle cx="13" cy="13" r="2.6" className="fv-brand-hit" />
          </svg>
          {appName}
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: linkedinUrl
      ? [{ type: 'icon', text: 'LinkedIn', label: 'LinkedIn', url: linkedinUrl, external: true, icon: <LinkedInMark /> }]
      : [],
  };
}
