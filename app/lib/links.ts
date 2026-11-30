export interface VerifiedLinks {
  contact: string | null;
  coaching: string | null;
  about: string | null;
  french: string | null;
  linkedin: string | null;
  facebook: string | null;
  twitter: string | null;
  youtube: string | null;
}

function cleanUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return null;
}

export const verifiedLinks: VerifiedLinks = {
  contact: cleanUrl(process.env.NEXT_PUBLIC_CONTACT_URL) ?? '/lets-connect',
  coaching: cleanUrl(process.env.NEXT_PUBLIC_COACHING_URL) ?? '/coaching',
  about: cleanUrl(process.env.NEXT_PUBLIC_ABOUT_URL) ?? '/about-dominique',
  french: cleanUrl(process.env.NEXT_PUBLIC_FRENCH_URL) ?? '/french-tutoring',
  linkedin: cleanUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  facebook: cleanUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  twitter: cleanUrl(process.env.NEXT_PUBLIC_TWITTER_URL),
  youtube: cleanUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
};

export function isExternalHref(href: string): boolean {
  return href.startsWith('https://') || href.startsWith('http://');
}
