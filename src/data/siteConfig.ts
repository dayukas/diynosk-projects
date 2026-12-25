/**
 * Centralized real configuration for DIYNOSK OFFICIAL.
 * All links below point to live verified team destinations.
 */

export interface SocialLinkConfig {
  id: string;
  label: string;
  handle: string;
  url: string;
  description: {
    en: string;
    ar: string;
  };
}

export interface TeamMemberConfig {
  name: string;
  role: {
    en: string;
    ar: string;
  };
  profileUrl?: string;
}

export const SITE_CONFIG = {
  brandName: 'DIYNOSK OFFICIAL',
  shortName: 'Diynosk',
  tagline: 'Digital products, software platforms, and focused tools built by the Diynosk team.',
  discordInviteUrl: 'https://discord.gg/bBpy6SRFHu',
  discordHandle: 'discord.gg/bBpy6SRFHu',
  githubUrl: 'https://github.com/dayukas',
  githubHandle: 'github.com/dayukas',
  team: [
    {
      name: 'DS_yukas',
      role: {
        en: 'Creator & Lead Developer',
        ar: 'المؤسس والمطوّر الرئيسي',
      },
      profileUrl: 'https://github.com/dayukas',
    },
    {
      name: 'kagami',
      role: {
        en: 'Co-Creator & Platform Team',
        ar: 'شريك التطوير وفريق المنصة',
      },
    },
  ] as TeamMemberConfig[],
  socialLinks: [
    {
      id: 'discord',
      label: 'Discord',
      handle: 'discord.gg/bBpy6SRFHu',
      url: 'https://discord.gg/bBpy6SRFHu',
      description: {
        en: 'Join the community for support, feature requests, release news, and direct chat with the team.',
        ar: 'انضم للمجتمع للدعم الفني وطلب المميزات وأخبار الإصدارات والتواصل المباشر مع الفريق.',
      },
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@dayukas',
      url: 'https://github.com/dayukas',
      description: {
        en: 'Browse official desktop releases, download signed installers, and report bugs for Vesper and HyperClick.',
        ar: 'تصفّح إصدارات سطح المكتب الرسمية وحمّل المثبّتات وأبلغ عن المشاكل لتطبيقي Vesper وHyperClick.',
      },
    },
  ] as SocialLinkConfig[],
};
