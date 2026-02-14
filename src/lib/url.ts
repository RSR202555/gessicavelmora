import { siteConfig } from "@/config/site";

export function absoluteUrl(pathname: string) {
  if (!pathname.startsWith("/")) return `${siteConfig.siteUrl}/${pathname}`;
  return `${siteConfig.siteUrl}${pathname}`;
}
