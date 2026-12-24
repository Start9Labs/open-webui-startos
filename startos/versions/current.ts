import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.3:1',
  releaseNotes: {
    en_US:
      'Open WebUI can now use StartOS shared volumes. Give it access to one and its files appear under `/mnt/volumes/<volume name>` for the Local Machine and for tools and functions.',
    es_ES:
      'Open WebUI ya puede usar los volúmenes compartidos de StartOS. Dale acceso a uno y sus archivos aparecerán en `/mnt/volumes/<nombre del volumen>` para la máquina local y para las herramientas y funciones.',
    de_DE:
      'Open WebUI kann jetzt freigegebene Volumes von StartOS nutzen. Gib ihm Zugriff auf eines, und dessen Dateien erscheinen unter `/mnt/volumes/<Volume-Name>` für die lokale Maschine sowie für Werkzeuge und Funktionen.',
    pl_PL:
      'Open WebUI może teraz korzystać z woluminów współdzielonych StartOS. Przyznaj dostęp do woluminu, a jego pliki pojawią się w `/mnt/volumes/<nazwa woluminu>` dla maszyny lokalnej oraz dla narzędzi i funkcji.',
    fr_FR:
      'Open WebUI peut désormais utiliser les volumes partagés de StartOS. Donnez-lui accès à un volume et ses fichiers apparaissent sous `/mnt/volumes/<nom du volume>` pour la machine locale ainsi que pour les outils et fonctions.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
