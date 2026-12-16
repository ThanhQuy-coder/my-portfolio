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
}

export const siteConfig: SiteConfig = {
  siteName: readEnv(import.meta.env.VITE_SITE_NAME, 'My Portfolio'),
  ownerName: readEnv(import.meta.env.VITE_OWNER_NAME, 'Your Name'),
  ownerRole: readEnv(import.meta.env.VITE_OWNER_ROLE, 'Full-Stack Developer'),
  description: readEnv(
    import.meta.env.VITE_SITE_DESCRIPTION,
    'Personal portfolio and selected engineering case studies.',
  ),
  url: readEnv(import.meta.env.VITE_SITE_URL, 'https://example.com'),
  contactEmail: readEnv(import.meta.env.VITE_CONTACT_EMAIL, 'hello@example.com'),
  githubUrl: readEnv(import.meta.env.VITE_GITHUB_URL, 'https://github.com/username'),
};
