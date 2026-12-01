import { createContext, useContext } from 'react'
import type { Catalog, Signal } from './data'
import type { Brief, BriefInput } from './native'

export interface IntelligenceSource {
  loadCatalog(signal?: AbortSignal): Promise<Catalog>
  createBrief(input: BriefInput): Promise<Brief>
  loadRecord?(id: string, signal?: AbortSignal): Promise<Signal | null>
  loadSummary(id: string, signal?: AbortSignal): Promise<string | null>
  checkConnection?(): Promise<{ status: string; mode?: Catalog['mode'] }>
  connection?: { origin: string; maxBriefRecords: number }
}
export interface HttpTransport {
  fetch(path: string, init?: RequestInit): Promise<Response>
  origin?: string
}
const signalIdPattern = /^[a-zA-Z0-9_-]{1,80}$/
export function httpIntelligenceSource(transport: HttpTransport): IntelligenceSource {
  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await transport.fetch(path, init)
    if (!res.ok) throw await responseError(res)
    return res.json() as Promise<T>
  }
  return {
    async loadCatalog(signal) {
      try {
        return await request<Catalog>('/v1/catalog', { signal })
      } catch (cause) {
        // A network/CORS failure may conceal a problem response. Read readiness separately;
        // never replay a write.
        if (transport.origin && cause instanceof TypeError && !signal?.aborted) {
          await request('/health/ready', { signal })
          throw new Error('Could not read the catalog from the API. Check network and cross-origin settings.')
        }
        throw cause
      }
    },
    ...(transport.origin
      ? {
          connection: { origin: transport.origin, maxBriefRecords: 20 },
          checkConnection: () => request<{ status: string; mode?: Catalog['mode'] }>('/health/ready'),
          async loadRecord(id: string, signal?: AbortSignal) {
            if (!signalIdPattern.test(id)) return null
            const res = await transport.fetch(`/v1/signals/${id}`, { signal })
            if (res.status === 404) return null
            if (!res.ok) throw await responseError(res)
            return res.json() as Promise<Signal>
          },
        }
      : {}),
    // Server-generated, one-paragraph summary for a record. Null when none is available.
    async loadSummary(id, signal) {
      if (!signalIdPattern.test(id)) return null
      const res = await transport.fetch(`/v1/signals/${id}/summary`, { signal })
      if (res.status === 404) return null
      if (!res.ok) throw await responseError(res)
      const body = (await res.json()) as { summary: string | null }
      return body.summary
    },
    createBrief: (input) =>
      request('/v1/briefs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      }),
  }
}
async function responseError(res: Response) {
  const problem = (await res.json().catch(() => null)) as { title?: string; detail?: string } | null
  const reason = [problem?.detail, problem?.title].find((value) => typeof value === 'string' && value.trim())
  return new Error(`${reason ? reason.trim().slice(0, 350) : 'Request failed'} (HTTP ${res.status})`)
}
export const IntelligenceContext = createContext<IntelligenceSource | null>(null)
export function useIntelligence() {
  const source = useContext(IntelligenceContext)
  if (!source) throw new Error('No intelligence source configured')
  return source
}
