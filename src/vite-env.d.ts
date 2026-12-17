/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_NAME?: string;
  readonly VITE_OWNER_NAME?: string;
  readonly VITE_OWNER_ROLE?: string;
  readonly VITE_SITE_DESCRIPTION?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_GITHUB_URL?: string;
  readonly VITE_AVATAR_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
