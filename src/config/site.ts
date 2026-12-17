const readEnv = (value: string | undefined, fallback: string): string => {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
};

export interface SiteConfig {
  siteName: string;
  ownerName: string;
  ownerRole: string;
  description: string;
  url: string;
  contactEmail: string;
  githubUrl: string;
  avatarUrl: string;
}

export const siteConfig: SiteConfig = {
  siteName: readEnv(import.meta.env.VITE_SITE_NAME, 'DevPortfolio'),
  ownerName: readEnv(import.meta.env.VITE_OWNER_NAME, 'Thanh Quy'),
  ownerRole: readEnv(import.meta.env.VITE_OWNER_ROLE, 'Backend & Full-Stack Software Engineer'),
  description: readEnv(
    import.meta.env.VITE_SITE_DESCRIPTION,
    'Engineering portfolio covering backend architecture, local-first security, and static web delivery.',
  ),
  url: readEnv(import.meta.env.VITE_SITE_URL, ''),
  contactEmail: readEnv(import.meta.env.VITE_CONTACT_EMAIL, 'quyht2908@gmail.com'),
  githubUrl: readEnv(import.meta.env.VITE_GITHUB_URL, 'https://github.com/ThanhQuy-coder'),
  avatarUrl: readEnv(
    import.meta.env.VITE_AVATAR_URL,
    'https://github.com/ThanhQuy-coder.png?s=640',
  ),
};
