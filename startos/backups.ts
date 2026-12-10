import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) =>
    sdk.Backups.ofVolumes('open-webui', 'startos').setOptions({
      exclude: [
        // Dependencies' `public` volumes, mounted by backends.ts.
        '/*-public/',
        // Models init re-seeds from the image or re-downloads on demand.
        '/cache/embedding/',
        '/cache/whisper/',
        '/cache/tiktoken/',
        '/cache/audio/',
      ],
    }),
)
