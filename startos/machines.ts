import * as net from 'node:net'
import { T } from '@start9labs/start-sdk'
import {
  apiHostId as openTerminalHostId,
  apiPort as openTerminalPort,
} from 'open-terminal-startos/startos/utils'
import { readPublicApiKey } from './backends'
import { resolveBridgeAddress } from './utils'
import { ConfigMap, watchConfig, writeConfig } from './webuiConfig'

/**
 * This server's Open Terminal in Open WebUI's `machines.connections`, a list
 * it shares with the machines users add. The package owns only the URL and key
 * of the entry whose id is `ON_SERVER_ID`; every other field, and every other
 * entry, belongs to the user.
 *
 * The stored URL must stay constant. Open WebUI's settings page saves its whole
 * machine list and dials every address in it at once, so a tab left open could
 * bring back a bridge port that now belongs to another service. The URL is a
 * loopback relay that only this package points anywhere.
 */

export const OPEN_TERMINAL_PACKAGE_ID = 'open-terminal'

/** Stored in users' databases: changing it orphans their connection. */
const ON_SERVER_ID = 'startos-open-terminal'

export const RELAY_PORT = 8001

const RELAY_URL = `http://127.0.0.1:${RELAY_PORT}`

const CONNECTIONS_KEY = 'machines.connections'

/** The key's name in older databases, until Open WebUI's next start renames it. */
const LEGACY_CONNECTIONS_KEY = 'terminal_server.connections'

type Connection = Record<string, unknown>

function deriveMachines(raw: ConfigMap) {
  const value = raw[CONNECTIONS_KEY] ?? raw[LEGACY_CONNECTIONS_KEY]
  const connections: Connection[] = Array.isArray(value) ? value : []
  return {
    connections,
    onServer: connections.find((c) => c.id === ON_SERVER_ID),
  }
}

const readMachines = <View>(
  effects: T.Effects,
  view: (machines: ReturnType<typeof deriveMachines>) => View,
) =>
  watchConfig(effects, [CONNECTIONS_KEY, LEGACY_CONNECTIONS_KEY], (raw) =>
    view(deriveMachines(raw)),
  )

const openTerminalAddress = (effects: T.Effects) =>
  resolveBridgeAddress(
    effects,
    {
      packageId: OPEN_TERMINAL_PACKAGE_ID,
      hostId: openTerminalHostId,
      internalPort: openTerminalPort,
    },
    'const',
  )

/** Whether Open Terminal is installed and its machine is switched on in Open WebUI. */
export async function usesOpenTerminal(effects: T.Effects): Promise<boolean> {
  if (!(await openTerminalAddress(effects))) return false
  return readMachines(
    effects,
    ({ onServer }) => !!onServer && onServer.enabled !== false,
  ).const()
}

/** No access grants leaves the machine to Open WebUI's admins. */
const newOnServer = (key: string): Connection => ({
  id: ON_SERVER_ID,
  name: 'Open Terminal',
  url: RELAY_URL,
  key,
  path: '/openapi.json',
  auth_type: 'bearer',
  enabled: true,
  forward_cookies: false,
  server_type: 'terminal',
  config: { chat_uploads: 'filesystem', access_grants: [] },
})

/**
 * Register this server's Open Terminal, or restore its URL and key. Call before
 * starting Open WebUI. Returns the bridge address to relay to, or null while
 * Open Terminal is unavailable, which leaves its entry as it is.
 */
export async function syncOpenTerminal(
  effects: T.Effects,
): Promise<string | null> {
  const address = await openTerminalAddress(effects)
  if (!address) return null
  const key = await readPublicApiKey(effects, OPEN_TERMINAL_PACKAGE_ID, 'const')
  if (!key) {
    console.warn('Could not read the API key Open Terminal publishes')
    return null
  }
  const isCurrent = (c: Connection) => c.url === RELAY_URL && c.key === key

  const { connections, onServer } = await readMachines(effects, (m) => m).once()
  if (!onServer || !isCurrent(onServer)) {
    await writeConfig(effects, {
      [CONNECTIONS_KEY]: onServer
        ? connections.map((c) =>
            c === onServer ? { ...c, url: RELAY_URL, key } : c,
          )
        : [...connections, newOnServer(key)],
    })
  }

  // Re-runs the caller when a stale settings page brings an old key back. A
  // deleted entry counts as current: it returns at the next start.
  await readMachines(
    effects,
    (m) => !m.onServer || isCurrent(m.onServer),
  ).const()
  return address
}

/** Relays the loopback port to a `host:port` until aborted. */
export function relayOpenTerminal(
  address: string,
  abort: AbortSignal,
): Promise<null> {
  const { hostname, port } = new URL(`http://${address}`)
  const sockets = new Set<net.Socket>()
  const server = net.createServer({ allowHalfOpen: true }, (client) => {
    const upstream = net.connect({
      host: hostname,
      port: Number(port),
      allowHalfOpen: true,
    })
    const destroyPair = () => {
      client.destroy()
      upstream.destroy()
    }
    for (const socket of [client, upstream]) {
      sockets.add(socket)
      socket.setNoDelay(true)
      socket.once('error', destroyPair)
      socket.once('close', () => sockets.delete(socket))
    }
    // Orderly EOF lets each destination flush its pending writes.
    client.pipe(upstream).pipe(client)
  })
  return new Promise((resolve, reject) => {
    server.on('error', reject)
    server.on('close', () => resolve(null))
    const stop = () => {
      server.close()
      for (const socket of sockets) socket.destroy()
    }
    if (abort.aborted) return stop()
    abort.addEventListener('abort', stop, { once: true })
    server.listen(RELAY_PORT, '127.0.0.1')
  })
}
