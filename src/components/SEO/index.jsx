import React from "react"
import { Helmet } from "react-helmet"
import { siteUrl, title as blogName } from "../../../blog-config"

const SEO = ({ title, description, url, noindex = false }) => {
  const pageTitle = title === blogName ? blogName : `${title} | ${blogName}`
  const canonicalUrl = url || siteUrl
  const imageUrl = `${siteUrl}/og-image.png`

  return (
    <Helmet>
      <html lang="ko" />
      <title>{pageTitle}</title>
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {description && <meta name="description" content={description} />}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={blogName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:image" content={imageUrl} />
      {description && <meta property="og:description" content={description} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:image" content={imageUrl} />
      {description && (
        <meta name="twitter:description" content={description} />
      )}
    </Helmet>
  )
}

export default SEO
