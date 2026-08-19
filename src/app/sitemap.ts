import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"

export const revalidate = false
export const dynamic = "force-static"

const ROUTES = ["", "/timeline"]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString()

  return ROUTES.map((route) => ({
    url: `${SITE_INFO.url}${route}`,
    lastModified,
  }))
}
