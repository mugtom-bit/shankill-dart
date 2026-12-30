const UPSTREAM_URL =
  'http://api.irishrail.ie/realtime/realtime.asmx/getStationDataByNameXML?StationDesc=Shankill'
const UPSTREAM_TIMEOUT_MS = 10_000

export default async () => {
  try {
    const upstream = await fetch(UPSTREAM_URL, {
      headers: { accept: 'application/xml, text/xml;q=0.9' },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
    // Buffered rather than streamed, so a connection dropped mid-body still becomes a 502.
    const body = await upstream.arrayBuffer()

    // Statuses such as 204 reject any body, even an empty one, so pass null instead.
    return new Response(body.byteLength > 0 ? body : null, {
      status: upstream.status,
      headers: {
        'content-type': 'application/xml; charset=utf-8',
        'cache-control': 'no-store',
      },
    })
  } catch (error) {
    console.error('Irish Rail request failed:', error)
    return new Response('Bad Gateway: Irish Rail request failed', {
      status: 502,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
      },
    })
  }
}

export const config = {
  path: '/api/dart',
}
