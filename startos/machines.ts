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
 */

export const OPEN_TERMINAL_PACKAGE_ID = 'open-terminal'

/** Stored in users' databases: changing it orphans their connection. */
const ON_SERVER_ID = 'startos-open-terminal'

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
const newOnServer = (at: { url: string; key: string }): Connection => ({
  id: ON_SERVER_ID,
  name: 'Open Terminal',
  ...at,
  path: '/openapi.json',
  auth_type: 'bearer',
  enabled: true,
  forward_cookies: false,
  server_type: 'terminal',
  config: { chat_uploads: 'filesystem', access_grants: [] },
})

/**
 * Call before starting Open WebUI. An unavailable Open Terminal keeps its
 * machine settings but exposes neither its last URL nor its last key.
 *
 * Open WebUI's settings page saves its whole machine list, so a tab left open
 * across a change writes the old URL and key back. That re-runs the caller.
 */
export async function syncOpenTerminal(effects: T.Effects): Promise<void> {
  const address = await openTerminalAddress(effects)
  const key = address
    ? await readPublicApiKey(effects, OPEN_TERMINAL_PACKAGE_ID, 'const')
    : null
  if (address && !key) {
    console.warn('Could not read the API key Open Terminal publishes')
  }
  const live =
    address && key ? { url: `http://${address}`, key } : { url: '', key: '' }
  const isLive = (c: Connection) => c.url === live.url && c.key === live.key

  const { connections, onServer } = await readMachines(effects, (m) => m).once()
  if (onServer ? !isLive(onServer) : live.url) {
    await writeConfig(effects, {
      [CONNECTIONS_KEY]: onServer
        ? connections.map((c) => (c === onServer ? { ...c, ...live } : c))
        : [...connections, newOnServer(live)],
    })
  }

  // A deleted entry counts as unchanged: it returns at the next start.
  await readMachines(effects, (m) => !m.onServer || isLive(m.onServer)).const()
}
