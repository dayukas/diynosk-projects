/**
 * Centralized editable configuration for DIYNOSK OFFICIAL.
 * Replace placeholder strings with your real contact details and social profiles.
 */

export interface SocialLinkConfig {
  id: string;
  label: string;
  handle: string;
  /** Leave empty or keep placeholder flag true until you supply your real URL. */
  url: string;
  isPlaceholder: boolean;
}

export const SITE_CONFIG = {
  brandName: 'DIYNOSK OFFICIAL',
  shortName: 'Diynosk',
  tagline: 'Digital products, software platforms, and focused tools built by the Diynosk team.',
  heroImage: '/src/assets/images/diynosk_hero_abstract_1798145435935.jpg',
  contactEmail: 'REPLACE_WITH_CONTACT_EMAIL',
  contactEmailIsPlaceholder: true,
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Add your GitHub profile',
      url: 'REPLACE_WITH_GITHUB_URL',
      isPlaceholder: true,
    },
    {
      id: 'discord',
      label: 'Discord',
      handle: 'Add your Discord invite',
      url: 'REPLACE_WITH_DISCORD_URL',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: 'Add your X handle',
      url: 'REPLACE_WITH_X_URL',
      isPlaceholder: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'Add your YouTube channel',
      url: 'REPLACE_WITH_YOUTUBE_URL',
      isPlaceholder: true,
    },
  ] as SocialLinkConfig[],
};
