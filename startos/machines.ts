import { randomUUID } from 'node:crypto'
import { T } from '@start9labs/start-sdk'
import {
  apiHostId as openTerminalHostId,
  apiPort as openTerminalPort,
} from 'open-terminal-startos/startos/utils'
import { readPublicApiKey } from './backends'
import { resolveBridgeAddress } from './utils'
import { ConfigMap, watchConfig, writeConfig } from './webuiConfig'

/**
 * The Open Terminal servers in Open WebUI's `machines.connections`, a list it
 * shares with machines its admin UI adds. The package owns only the URL and
 * key of the entry whose id is `ON_SERVER_ID`; every other field, and every
 * other entry, belongs to the user.
 */

export const OPEN_TERMINAL_PACKAGE_ID = 'open-terminal'

/** Stored in users' databases: changing it orphans their connection. */
const ON_SERVER_ID = 'startos-open-terminal'

const CONNECTIONS_KEY = 'machines.connections'

/** The key's name in older databases, until Open WebUI's next start renames it. */
const LEGACY_CONNECTIONS_KEY = 'terminal_server.connections'

type Connection = Record<string, unknown>

type Address = { url: string; key: string }

export type ExternalMachine = {
  /** Null for a machine not stored yet. */
  id: string | null
  name: string | null
  url: string
  apiKey: string | null
}

export type MachinesView = {
  connections: Connection[]
  onServerConnected: boolean
  external: ExternalMachine[]
}

const str = (v: unknown): string => (typeof v === 'string' ? v : '')

const trimUrl = (url: string) => url.trim().replace(/\/+$/, '')

/** False for the on-server entry and for machines Open WebUI installed itself (`ssh://`, `local://`). */
const isExternal = (c: Connection) =>
  c.id !== ON_SERVER_ID && /^https?:\/\//i.test(str(c.url))

function deriveMachines(raw: ConfigMap): MachinesView {
  const value = raw[CONNECTIONS_KEY] ?? raw[LEGACY_CONNECTIONS_KEY]
  const connections: Connection[] = Array.isArray(value) ? value : []
  return {
    connections,
    onServerConnected: connections.some(
      (c) => c.id === ON_SERVER_ID && c.enabled !== false,
    ),
    external: connections.filter(isExternal).map((c) => ({
      id: str(c.id) || null,
      name: str(c.name) || null,
      url: str(c.url),
      apiKey: str(c.key) || null,
    })),
  }
}

export const machinesConfig = {
  read: (effects: T.Effects) =>
    watchConfig(
      effects,
      [CONNECTIONS_KEY, LEGACY_CONNECTIONS_KEY],
      deriveMachines,
    ),
}

export const writeMachines = (effects: T.Effects, connections: Connection[]) =>
  writeConfig(effects, { [CONNECTIONS_KEY]: connections })

/** This server's Open Terminal. A null URL means it isn't installed. */
export async function resolveOnServer(
  effects: T.Effects,
  mode: 'const' | 'once',
): Promise<{ url: string | null; key: string | null }> {
  const address = await resolveBridgeAddress(
    effects,
    {
      packageId: OPEN_TERMINAL_PACKAGE_ID,
      hostId: openTerminalHostId,
      internalPort: openTerminalPort,
    },
    mode,
  )
  return {
    url: address && `http://${address}`,
    key:
      address &&
      (await readPublicApiKey(effects, OPEN_TERMINAL_PACKAGE_ID, mode)),
  }
}

/** No access grants leaves a machine to Open WebUI's admins. */
const newConnection = (id: string, name: string, at: Address): Connection => ({
  id,
  name,
  ...at,
  path: '/openapi.json',
  auth_type: 'bearer',
  enabled: true,
  forward_cookies: false,
  server_type: 'terminal',
  config: { chat_uploads: 'filesystem', access_grants: [] },
})

/** The connections with this server's Open Terminal at `at`, or without it when null. */
export function withOnServer(
  connections: Connection[],
  at: Address | null,
): Connection[] {
  if (!at) return connections.filter((c) => c.id !== ON_SERVER_ID)
  if (!connections.some((c) => c.id === ON_SERVER_ID))
    return [...connections, newConnection(ON_SERVER_ID, 'Open Terminal', at)]
  return connections.map((c) =>
    c.id === ON_SERVER_ID ? { ...c, ...at, enabled: true } : c,
  )
}

/**
 * The connections with `machines` as their external entries. An entry matched
 * by id, or by URL when it has none, keeps the fields the form doesn't show.
 */
export function withExternal(
  connections: Connection[],
  machines: ExternalMachine[],
): Connection[] {
  const pending = machines.map((m) => ({ ...m, url: trimUrl(m.url) }))
  const kept = connections.flatMap((c) => {
    if (!isExternal(c)) return [c]
    const i = pending.findIndex((m) =>
      m.id ? m.id === c.id : m.url === trimUrl(str(c.url)),
    )
    if (i < 0) return []
    const [m] = pending.splice(i, 1)
    return [
      {
        ...c,
        id: str(c.id) || randomUUID(),
        name: m.name || new URL(m.url).hostname,
        url: m.url,
        key: m.apiKey ?? '',
      },
    ]
  })
  const added = pending.map((m) =>
    newConnection(randomUUID(), m.name || new URL(m.url).hostname, {
      url: m.url,
      key: m.apiKey ?? '',
    }),
  )
  return [...kept, ...added]
}

/**
 * Bring the on-server entry's URL and key up to date. Call from setupMain,
 * before the daemon starts. Subscribes to them only while an entry exists.
 */
export async function syncOnServerMachine(effects: T.Effects): Promise<void> {
  const { connections } = await machinesConfig.read(effects).once()
  const entry = connections.find((c) => c.id === ON_SERVER_ID)
  if (!entry) return
  const { url, key } = await resolveOnServer(effects, 'const')
  if (!url) return
  if (!key) console.warn('Could not read the API key Open Terminal publishes')
  const at = { url, key: key ?? str(entry.key) }
  if (entry.url === at.url && entry.key === at.key) return
  await writeMachines(
    effects,
    connections.map((c) => (c === entry ? { ...c, ...at } : c)),
  )
}
