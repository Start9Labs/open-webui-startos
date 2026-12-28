import { z } from '@start9labs/start-sdk'
import { i18n } from '../i18n'
import {
  machinesConfig,
  OPEN_TERMINAL_PACKAGE_ID,
  resolveOnServer,
  withExternal,
  withOnServer,
  writeMachines,
} from '../machines'
import { sdk } from '../sdk'
import { adminExists } from '../webuiConfig'

const { InputSpec, Value, List } = sdk

const machineSpec = InputSpec.of({
  // Ties a row to its stored machine, so editing the URL keeps its settings.
  id: Value.hidden(z.string().nullable().catch(null)),
  name: Value.text({
    name: i18n('Name'),
    description: i18n(
      'What Open WebUI calls this machine. Leave blank to use its address.',
    ),
    required: false,
    default: null,
  }),
  url: Value.text({
    name: 'URL',
    description: i18n('The address of the Open Terminal server.'),
    required: true,
    default: null,
    placeholder: 'https://terminal.example.com',
    patterns: [
      {
        regex: '^https?://.+',
        description: i18n('Must be an http:// or https:// URL'),
      },
    ],
  }),
  apiKey: Value.text({
    name: i18n('API Key'),
    description: i18n('The API key of that Open Terminal server.'),
    required: false,
    default: null,
    masked: true,
  }),
})

const inputSpec = InputSpec.of({
  onServer: Value.dynamicToggle(async ({ effects }) => {
    const installed = (await effects.getInstalledPackages()).includes(
      OPEN_TERMINAL_PACKAGE_ID,
    )
    const { onServerConnected } = await machinesConfig.read(effects).once()
    return {
      name: i18n('Connect Open Terminal on this server'),
      description: i18n(
        'Lets your models run commands and work with files in the Open Terminal service on this server. Its address and API key are filled in and kept up to date for you.',
      ),
      default: false,
      // A connected one can still be switched off after an uninstall.
      disabled:
        !installed &&
        !onServerConnected &&
        i18n('Install Open Terminal on this server to connect it.'),
    }
  }),
  external: Value.list(
    List.obj(
      {
        name: i18n('Other Open Terminal servers'),
        description: i18n(
          'Open Terminal servers running somewhere else. Removing one here removes it from Open WebUI.',
        ),
        default: [],
      },
      { spec: machineSpec, displayAs: '{{url}}', uniqueBy: 'url' },
    ),
  ),
})

export const configureOpenTerminal = sdk.Action.withInput(
  'configure-open-terminal',

  {
    name: i18n('Configure Open Terminal'),
    description: i18n(
      'Give your models a computer: connect Open Terminal on this server, or Open Terminal servers elsewhere.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => {
    const view = await machinesConfig.read(effects).once()
    return { onServer: view.onServerConnected, external: view.external }
  },

  async ({ effects, input }) => {
    // Issue #15: writing the config table before the first admin exists
    // corrupts onboarding.
    if (!(await adminExists(effects))) {
      throw new Error(
        i18n(
          "Open WebUI hasn't been set up yet. Start the service, open the Web UI, and register the first account (which becomes the admin) before connecting Open Terminal.",
        ),
      )
    }

    const { connections, onServerConnected } = await machinesConfig
      .read(effects)
      .once()
    let next = withExternal(connections, input.external)

    if (!input.onServer) {
      next = withOnServer(next, null)
    } else {
      const { url, key } = await resolveOnServer(effects, 'once')
      if (url && key) {
        next = withOnServer(next, { url, key })
      } else if (!onServerConnected) {
        throw new Error(
          i18n(
            'Open Terminal could not be reached. Make sure it is installed on this server and up to date, then try again.',
          ),
        )
      }
    }

    await writeMachines(effects, next)
    await effects.restart()

    if (!input.onServer && !input.external.length) return null
    return {
      version: '1' as const,
      title: i18n('Success'),
      message: i18n(
        'Open WebUI is restarting. Only admins can use a newly added machine. To let others use it, edit the machine in Open WebUI under Settings → Integrations.',
      ),
      result: null,
    }
  },
)
