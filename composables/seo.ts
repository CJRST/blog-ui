export function buildPostSeo(title: string, summary: string | undefined, slug: string) {
  const cleanSummary = summary || 'CJR Blog article'
  return {
    title: `${title} | CJR Blog`,
    description: cleanSummary,
    ogTitle: `${title} | CJR Blog`,
    ogDescription: cleanSummary,
    ogUrl: `/posts/${slug}`
  }
}
