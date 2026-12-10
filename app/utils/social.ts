export interface SocialLink {
  key: 'github' | 'linkedin' | 'telegram' | 'twitch';
  labelKey: string;
  handle: string;
  icon: string;
  to: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    key: 'github',
    labelKey: 'social.github',
    handle: '@LuckyFoxCode',
    icon: 'i-lucide-github',
    to: 'https://github.com/LuckyFoxCode',
  },
  {
    key: 'linkedin',
    labelKey: 'social.linkedin',
    handle: 'in/luckyfoxcode',
    icon: 'i-lucide-linkedin',
    to: 'https://www.linkedin.com/in/luckyfoxcode/',
  },
  {
    key: 'telegram',
    labelKey: 'social.telegram',
    handle: '@TheCodingFox',
    icon: 'i-lucide-newspaper',
    to: 'https://t.me/TheCodingFox',
  },
  {
    key: 'twitch',
    labelKey: 'social.twitch',
    handle: 'luckyfoxcode',
    icon: 'i-lucide-tv',
    to: 'https://www.twitch.tv/luckyfoxcode',
  },
];
