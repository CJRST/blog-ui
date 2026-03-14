import {
  appendResponseHeader,
  defineEventHandler,
  getRequestHeaders,
  getRequestURL,
  readRawBody,
  setResponseHeader,
  setResponseStatus
} from 'h3'

const EXTERNAL_PREFIX = '/CJR/V1'
const INTERNAL_PREFIX = '/ST/V1'

export default defineEventHandler(async (event) => {
  if (!import.meta.dev) {
    return
  }

  const requestUrl = getRequestURL(event)
  const isApiRequest =
    requestUrl.pathname === EXTERNAL_PREFIX || requestUrl.pathname.startsWith(`${EXTERNAL_PREFIX}/`)

  if (!isApiRequest) {
    return
  }

  const config = useRuntimeConfig(event)
  const targetBase = String(config.apiProxyTarget || 'http://127.0.0.1:8080').replace(/\/$/, '')
  const restPath = requestUrl.pathname.slice(EXTERNAL_PREFIX.length)
  const targetUrl = `${targetBase}${INTERNAL_PREFIX}${restPath}${requestUrl.search}`

  const headers = { ...getRequestHeaders(event) }
  delete headers.host
  delete headers.connection
  delete headers['content-length']

  const method = (event.method || 'GET').toUpperCase()
  const body = ['GET', 'HEAD'].includes(method) ? undefined : await readRawBody(event, false)

  const upstreamResponse = await fetch(targetUrl, {
    method,
    headers,
    body: body as any,
    redirect: 'manual'
  })

  setResponseStatus(event, upstreamResponse.status, upstreamResponse.statusText)

  for (const [key, value] of upstreamResponse.headers.entries()) {
    if (key.toLowerCase() === 'set-cookie') {
      appendResponseHeader(event, key, value)
    } else {
      setResponseHeader(event, key, value)
    }
  }

  const rawBody = await upstreamResponse.arrayBuffer()
  return Buffer.from(rawBody)
})
