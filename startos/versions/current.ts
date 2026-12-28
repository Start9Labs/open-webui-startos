import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.3:1',
  releaseNotes: {
    en_US: `**New**

- Give your models a computer: the new **Configure Open Terminal** action connects Open WebUI to the Open Terminal service on this server, or to Open Terminal servers elsewhere. Your models can then run commands, work with files, browse the web and use a desktop

**Fixes**

- If you reinstall a connected service such as vLLM, llama.cpp or SearXNG, Open WebUI now picks up its new API key instead of failing to connect`,
    es_ES: `**Novedades**

- Dales un ordenador a tus modelos: la nueva acción **Configurar Open Terminal** conecta Open WebUI al servicio Open Terminal de este servidor o a servidores de Open Terminal en otros lugares. Así tus modelos pueden ejecutar comandos, trabajar con archivos, navegar por la web y usar un escritorio

**Correcciones**

- Si reinstalas un servicio conectado como vLLM, llama.cpp o SearXNG, Open WebUI ahora obtiene su nueva clave de API en lugar de no poder conectarse`,
    de_DE: `**Neu**

- Gib deinen Modellen einen Computer: Die neue Aktion **Open Terminal konfigurieren** verbindet Open WebUI mit dem Open-Terminal-Dienst auf diesem Server oder mit Open-Terminal-Servern an anderen Orten. Deine Modelle können dann Befehle ausführen, mit Dateien arbeiten, im Web surfen und einen Desktop bedienen

**Fehlerbehebungen**

- Wenn du einen verbundenen Dienst wie vLLM, llama.cpp oder SearXNG neu installierst, übernimmt Open WebUI jetzt dessen neuen API-Schlüssel, statt keine Verbindung mehr herstellen zu können`,
    pl_PL: `**Nowości**

- Daj swoim modelom komputer: nowa akcja **Konfiguruj Open Terminal** łączy Open WebUI z usługą Open Terminal na tym serwerze lub z serwerami Open Terminal w innych miejscach. Modele mogą wtedy uruchamiać polecenia, pracować z plikami, przeglądać internet i korzystać z pulpitu

**Poprawki**

- Po ponownej instalacji połączonej usługi, takiej jak vLLM, llama.cpp lub SearXNG, Open WebUI pobiera teraz jej nowy klucz API, zamiast tracić połączenie`,
    fr_FR: `**Nouveautés**

- Donnez un ordinateur à vos modèles : la nouvelle action **Configurer Open Terminal** connecte Open WebUI au service Open Terminal de ce serveur, ou à des serveurs Open Terminal situés ailleurs. Vos modèles peuvent alors exécuter des commandes, travailler sur des fichiers, naviguer sur le web et utiliser un bureau

**Corrections**

- Si vous réinstallez un service connecté comme vLLM, llama.cpp ou SearXNG, Open WebUI récupère désormais sa nouvelle clé API au lieu de ne plus pouvoir s'y connecter`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
