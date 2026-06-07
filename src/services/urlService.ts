import { nanoid } from "nanoid";

export interface Link {
  id: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
  expiresAt?: string;
}

const RESERVED_SLUGS = ["api", "dashboard", "admin", "login", "signup", "create"];

export const shortenUrl = (
  originalUrl: string,
  customSlug?: string
): Link | null => {
  if (!originalUrl || !/^https?:\/\//.test(originalUrl)) {
    alert("Please enter a valid URL starting with http:// or https://");
    return null;
  }

  let slug = customSlug?.trim();

  if (slug) {
    if (RESERVED_SLUGS.includes(slug.toLowerCase())) {
      alert("This slug is reserved. Please choose another.");
      return null;
    }
    if (slug.length < 3 || slug.length > 50 || !/^[a-zA-Z0-9-]+$/.test(slug)) {
      alert("Slug must be 3-50 characters and contain only letters, numbers, and hyphens.");
      return null;
    }
  } else {
    slug = nanoid(6);
  }

  return {
    id: slug,
    originalUrl,
    shortUrl: `https://scissor.ly/${slug}`,
    clicks: 0,
    createdAt: new Date().toISOString(),
    expiresAt: undefined, // You can extend later
  };
};