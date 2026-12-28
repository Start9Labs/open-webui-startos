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
 * Register this server's Open Terminal, or bring its URL and key up to date.
 * Call from setupMain, before the daemon starts. An uninstalled Open Terminal
 * leaves its entry in place, keeping its settings for a reinstall.
 */
export async function syncOpenTerminal(effects: T.Effects): Promise<void> {
  const address = await openTerminalAddress(effects)
  if (!address) return
  const key = await readPublicApiKey(effects, OPEN_TERMINAL_PACKAGE_ID, 'const')
  if (!key) {
    console.warn('Could not read the API key Open Terminal publishes')
    return
  }
  const at = { url: `http://${address}`, key }
  const { connections, onServer } = await readMachines(effects, (m) => m).once()
  if (onServer?.url === at.url && onServer.key === at.key) return
  await writeConfig(effects, {
    [CONNECTIONS_KEY]: onServer
      ? connections.map((c) => (c === onServer ? { ...c, ...at } : c))
      : [...connections, newOnServer(at)],
  })
}
