export type LinkMetadata = {
  domain: string
  favicon: string
  title: string
  image: string | null
}

export async function fetchLinkMetadata(url: string): Promise<LinkMetadata> {
  let parsed: URL
  try {
    parsed = new URL(url.startsWith('http') ? url : `https://${url}`)
  } catch {
    throw new Error('Invalid URL')
  }

  const domain = parsed.hostname.replace(/^www\./, '')
  const favicon = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`

  let title = domain
  let image: string | null = null

  try {
    const proxyUrl = `https://api.microlink.io?url=${encodeURIComponent(parsed.href)}`
    const res = await fetch(proxyUrl)
    if (res.ok) {
      const data = await res.json()
      title = data.data?.title ?? domain
      image = data.data?.image?.url ?? data.data?.logo?.url ?? null
    }
  } catch {
    // fallback to favicon only
  }

  return { domain, favicon, title, image }
}
