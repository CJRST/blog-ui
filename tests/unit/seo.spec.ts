import { describe, expect, it } from 'vitest'
import { buildPostSeo } from '~/composables/seo'

describe('buildPostSeo', () => {
  it('builds seo payload for post detail page', () => {
    const result = buildPostSeo('Hello', 'Summary', 'hello')
    expect(result.title).toContain('Hello')
    expect(result.description).toBe('Summary')
    expect(result.ogUrl).toBe('/posts/hello')
  })
})
