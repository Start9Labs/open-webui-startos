import { sdk } from '../sdk'
import { configureBackends } from './configureBackends'
import { configureOpenTerminal } from './configureOpenTerminal'
import { reconnectSearxng } from './reconnectSearxng'
import { resetPassword } from './resetPassword'
import { resetMfa } from './resetMfa'
import { memorySettings } from './memorySettings'

export const actions = sdk.Actions.of()
  .addAction(configureBackends)
  .addAction(configureOpenTerminal)
  .addAction(reconnectSearxng)
  .addAction(memorySettings)
  .addAction(resetPassword)
  .addAction(resetMfa)
