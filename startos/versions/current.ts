import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.1:0',
  releaseNotes: {
    en_US: `Updated Open WebUI to 0.14.1.

**Before updating**

- Back up Open WebUI. The first start after updating converts the database.
- **People with access to a shared folder will be able to read its existing memories**, even if those memories were private before. Have each user review their memories in Settings > Personalization and delete any folder memories they do not want to share. Account memories stay private.
- If you use a local ColBERT reranker, open Admin Settings > Documents and clear the reranking model field or select a different model. ColBERT is no longer bundled.

**Features**

- Saved artifacts, shared canvases and customizable Home widgets
- Linked notes with backlinks, graph view and version history
- Audio and video input for compatible models, and image editing by area or markup
- Archive user accounts to block sign-in while keeping their data

**Security**

- Fixes security vulnerabilities; upstream recommends updating as soon as possible

**Changes**

- Installing Ollama or llama.cpp from Admin Settings > Connections > Runtimes is unavailable on StartOS. Install the Ollama or llama.cpp service instead and connect it with the Configure Backends action.

[Full release notes](https://github.com/open-webui/open-webui/releases/tag/v0.14.1)`,
    es_ES: `Open WebUI actualizado a 0.14.1.

**Antes de actualizar**

- Haga una copia de seguridad de Open WebUI. El primer inicio tras la actualización convierte la base de datos.
- **Las personas con acceso a una carpeta compartida podrán leer sus memorias existentes**, aunque antes fueran privadas. Pida a cada usuario que revise sus memorias en Configuración > Personalización y elimine de las carpetas compartidas las que quiera mantener privadas. Las memorias de cuenta siguen siendo privadas.
- Si usa un reordenador ColBERT local, abra Configuración de administración > Documentos y borre el contenido del campo del modelo de reordenación o elija otro modelo. ColBERT ya no viene incluido.

**Novedades**

- Artefactos guardados, lienzos compartidos y widgets personalizables en la página de inicio
- Notas enlazadas con retroenlaces, vista de grafo e historial de versiones
- Entrada de audio y vídeo para modelos compatibles, y edición de imágenes por zona o con anotaciones
- Archivar cuentas de usuario para bloquear el inicio de sesión conservando sus datos

**Seguridad**

- Corrige vulnerabilidades de seguridad; el proyecto recomienda actualizar cuanto antes

**Cambios**

- En StartOS no se puede instalar Ollama ni llama.cpp desde Configuración de administración > Conexiones > Runtimes. Instale el servicio Ollama o llama.cpp y conéctelo con la acción Configurar backends.

[Notas completas de la versión](https://github.com/open-webui/open-webui/releases/tag/v0.14.1)`,
    de_DE: `Open WebUI auf 0.14.1 aktualisiert.

**Vor dem Update**

- Sichern Sie Open WebUI. Beim ersten Start nach dem Update wird die Datenbank umgestellt.
- **Personen mit Zugriff auf einen geteilten Ordner können dessen bestehende Erinnerungen lesen**, auch wenn diese bisher privat waren. Bitten Sie alle Nutzer, ihre Erinnerungen unter Einstellungen > Personalisierung zu prüfen und Ordnererinnerungen zu löschen, die sie nicht teilen möchten. Erinnerungen auf Kontoebene bleiben privat.
- Wenn Sie einen lokalen ColBERT-Reranker verwenden, öffnen Sie Admin-Einstellungen > Dokumente. Leeren Sie das Modellfeld für den Reranker oder wählen Sie ein anderes Modell. ColBERT ist nicht mehr enthalten.

**Neuerungen**

- Gespeicherte Artefakte, gemeinsame Canvas-Flächen und anpassbare Widgets auf der Startseite
- Verknüpfte Notizen mit Rückverweisen, Graphansicht und Versionsverlauf
- Audio- und Videoeingabe für kompatible Modelle sowie Bildbearbeitung nach Bereich oder mit Markierungen
- Benutzerkonten archivieren, um die Anmeldung zu sperren und ihre Daten zu behalten

**Sicherheit**

- Behebt Sicherheitslücken; das Projekt empfiehlt, so bald wie möglich zu aktualisieren

**Änderungen**

- Ollama oder llama.cpp lassen sich unter StartOS nicht über Admin-Einstellungen > Verbindungen > Runtimes installieren. Installieren Sie stattdessen den Ollama- oder llama.cpp-Dienst und verbinden Sie ihn mit der Aktion Backends konfigurieren.

[Vollständige Versionshinweise](https://github.com/open-webui/open-webui/releases/tag/v0.14.1)`,
    pl_PL: `Zaktualizowano Open WebUI do wersji 0.14.1.

**Przed aktualizacją**

- Wykonaj kopię zapasową Open WebUI. Pierwsze uruchomienie po aktualizacji przekształci bazę danych.
- **Osoby z dostępem do udostępnionego folderu będą mogły odczytać zapisane w nim wspomnienia**, nawet jeśli wcześniej były prywatne. Poproś użytkowników, aby w Ustawieniach > Personalizacja przejrzeli wspomnienia z udostępnionych folderów i usunęli te, których nie chcą udostępniać. Wspomnienia przypisane do konta pozostaną prywatne.
- Jeśli korzystasz z lokalnego modelu ColBERT do zmiany rankingu, wyczyść pole modelu lub wybierz inny model w Ustawieniach administratora > Dokumenty. ColBERT nie jest już dołączony.

**Nowości**

- Zapisane artefakty, współdzielone kanwy i konfigurowalne widżety na stronie głównej
- Powiązane notatki z linkami zwrotnymi, widokiem grafu i historią wersji
- Wejście audio i wideo dla zgodnych modeli oraz edycja obrazów według obszaru lub adnotacji
- Archiwizacja kont użytkowników, która blokuje logowanie i zachowuje ich dane

**Bezpieczeństwo**

- Usuwa luki bezpieczeństwa; twórcy zalecają jak najszybszą aktualizację

**Zmiany**

- W StartOS nie można instalować Ollama ani llama.cpp z poziomu Ustawienia administratora > Połączenia > Runtimes. Zainstaluj usługę Ollama lub llama.cpp i połącz ją akcją Konfiguruj backendy.

[Pełne informacje o wydaniu](https://github.com/open-webui/open-webui/releases/tag/v0.14.1)`,
    fr_FR: `Open WebUI mis à jour vers 0.14.1.

**Avant la mise à jour**

- Sauvegardez Open WebUI. Le premier démarrage après la mise à jour convertit la base de données.
- **Les personnes qui ont accès à un dossier partagé pourront lire les mémoires déjà enregistrées dans ce dossier**, même si elles étaient privées auparavant. Demandez à chaque utilisateur de vérifier ses mémoires dans Paramètres > Personnalisation et de supprimer, dans les dossiers partagés, celles qu’il souhaite garder privées. Les mémoires du compte restent privées.
- Si vous utilisez ColBERT comme modèle de reclassement local, ouvrez Paramètres d’administration > Documents et videz le champ du modèle de reclassement ou choisissez un autre modèle. ColBERT n’est plus inclus.

**Nouveautés**

- Artefacts enregistrés, canevas partagés et widgets personnalisables sur la page d'accueil
- Notes liées avec rétroliens, vue en graphe et historique des versions
- Entrée audio et vidéo pour les modèles compatibles, et retouche d'images par zone ou par annotation
- Archivage des comptes utilisateur pour bloquer la connexion tout en conservant leurs données

**Sécurité**

- Corrige des failles de sécurité ; le projet recommande de mettre à jour au plus vite

**Changements**

- Sur StartOS, l'installation d'Ollama ou de llama.cpp depuis Paramètres d'administration > Connexions > Runtimes n'est pas disponible. Installez plutôt le service Ollama ou llama.cpp et connectez-le avec l'action Configurer les backends.

[Notes de version complètes](https://github.com/open-webui/open-webui/releases/tag/v0.14.1)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
