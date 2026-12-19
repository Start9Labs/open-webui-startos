import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.2:0',
  releaseNotes: {
    en_US: `Updated Open WebUI to 0.14.2.

**Before updating**

- Back up Open WebUI. The first start after updating converts the database.
- If you open Open WebUI at an HTTP address, switch to the HTTPS address listed for **Web UI** before updating. Everyone who uses a browser must sign in again after the update.

**Features**

- Chats, notes, knowledge searches, usage statistics and the sidebar load noticeably faster
- Commit and push from the Git panel of a connected machine, with a saved commit name and email

**Changes**

- By default, creating or replacing an API key or approving a new device requires confirming your identity within the last five minutes. Admins can change this in Admin Settings > Authentication.
- "JWT Expiration" in Admin Settings > Authentication is now "Browser Session Max Age".
- "Open WebUI Access" is now off for machine connections that never set it. An admin can turn it back on.

**Fixes**

- Simultaneous canvas edits are no longer lost
- Easier navigation, tapping and keyboard handling on phones

**Security**

- Fixes security vulnerabilities; upstream recommends updating as soon as possible
- Web pages from other services on your server can no longer read a signed-in user's chats, files and settings. Browser integrations at other addresses can no longer read Open WebUI's API responses.

[Full release notes](https://github.com/open-webui/open-webui/releases/tag/v0.14.2)`,
    es_ES: `Open WebUI actualizado a 0.14.2.

**Antes de actualizar**

- Haga una copia de seguridad de Open WebUI. El primer inicio tras la actualización convierte la base de datos.
- Si abre Open WebUI en una dirección HTTP, cambie a la dirección HTTPS de **Interfaz web** antes de actualizar. Quien use un navegador deberá volver a iniciar sesión tras la actualización.

**Novedades**

- Los chats, las notas, las búsquedas en bases de conocimiento, las estadísticas de uso y la barra lateral cargan notablemente más rápido
- Confirmar y publicar cambios desde el panel Git de una máquina conectada, con un nombre y correo de autor guardados

**Cambios**

- Por defecto, para crear o sustituir una clave de API o aprobar un dispositivo nuevo hay que haber confirmado la identidad en los últimos cinco minutos. Los administradores pueden cambiarlo en Configuración de administración > Autenticación.
- «JWT Expiration» en Configuración de administración > Autenticación pasa a llamarse «Browser Session Max Age».
- «Open WebUI Access» queda desactivado en las conexiones de máquina que nunca lo configuraron. Un administrador puede volver a activarlo.

**Correcciones**

- Las ediciones simultáneas de un lienzo ya no se pierden
- Navegación, pulsaciones y teclado más cómodos en el móvil

**Seguridad**

- Corrige vulnerabilidades de seguridad; el proyecto recomienda actualizar cuanto antes
- Las páginas web de otros servicios de su servidor ya no pueden leer los chats, archivos y ajustes de un usuario con la sesión iniciada. Las integraciones web alojadas en otras direcciones ya no pueden leer las respuestas de la API de Open WebUI desde el navegador.

[Notas completas de la versión](https://github.com/open-webui/open-webui/releases/tag/v0.14.2)`,
    de_DE: `Open WebUI auf 0.14.2 aktualisiert.

**Vor dem Update**

- Sichern Sie Open WebUI. Beim ersten Start nach dem Update wird die Datenbank umgestellt.
- Wenn Sie Open WebUI über eine HTTP-Adresse öffnen, wechseln Sie vor dem Update zur HTTPS-Adresse der **Weboberfläche**. Alle Browser-Nutzer müssen sich nach dem Update erneut anmelden.

**Neuerungen**

- Chats, Notizen, Wissenssuchen, Nutzungsstatistiken und die Seitenleiste laden deutlich schneller
- Commit und Push aus dem Git-Bereich einer verbundenen Maschine, mit gespeichertem Autorennamen und E-Mail-Adresse

**Änderungen**

- Wer einen API-Schlüssel erstellt oder ersetzt oder ein neues Gerät freigibt, muss standardmäßig seine Identität innerhalb der letzten fünf Minuten bestätigt haben. Administratoren können das unter Admin-Einstellungen > Authentifizierung ändern.
- „JWT Expiration“ unter Admin-Einstellungen > Authentifizierung heißt jetzt „Browser Session Max Age“.
- „Open WebUI Access“ ist für Maschinenverbindungen, bei denen es nie eingestellt wurde, jetzt aus. Ein Administrator kann es wieder einschalten.

**Fehlerbehebungen**

- Gleichzeitige Bearbeitungen einer Canvas-Fläche gehen nicht mehr verloren
- Einfachere Navigation, Bedienung und Tastatur auf dem Smartphone

**Sicherheit**

- Behebt Sicherheitslücken; das Projekt empfiehlt, so bald wie möglich zu aktualisieren
- Webseiten anderer Dienste auf Ihrem Server können Chats, Dateien und Einstellungen angemeldeter Benutzer nicht mehr lesen. Web-Integrationen unter anderen Adressen können die API-Antworten von Open WebUI im Browser nicht mehr lesen.

[Vollständige Versionshinweise](https://github.com/open-webui/open-webui/releases/tag/v0.14.2)`,
    pl_PL: `Zaktualizowano Open WebUI do wersji 0.14.2.

**Przed aktualizacją**

- Wykonaj kopię zapasową Open WebUI. Pierwsze uruchomienie po aktualizacji przekształci bazę danych.
- Jeśli otwierasz Open WebUI pod adresem HTTP, przed aktualizacją przejdź na adres HTTPS z sekcji **Interfejs webowy**. Po aktualizacji wszyscy użytkownicy przeglądarki muszą zalogować się ponownie.

**Nowości**

- Czaty, notatki, wyszukiwanie w bazach wiedzy, statystyki użycia i pasek boczny ładują się wyraźnie szybciej
- Zatwierdzanie i wypychanie zmian z panelu Git podłączonej maszyny, z zapisaną nazwą i adresem e-mail autora

**Zmiany**

- Utworzenie lub zastąpienie klucza API albo zatwierdzenie nowego urządzenia domyślnie wymaga potwierdzenia tożsamości w ciągu ostatnich pięciu minut. Administratorzy mogą to zmienić w Ustawieniach administratora > Uwierzytelnianie.
- „JWT Expiration” w Ustawieniach administratora > Uwierzytelnianie nazywa się teraz „Browser Session Max Age”.
- „Open WebUI Access” jest teraz wyłączone dla połączeń z maszynami, w których nigdy go nie ustawiono. Administrator może je ponownie włączyć.

**Poprawki**

- Równoczesne edycje kanwy nie są już tracone
- Wygodniejsza nawigacja, dotyk i klawiatura na telefonach

**Bezpieczeństwo**

- Usuwa luki bezpieczeństwa; twórcy zalecają jak najszybszą aktualizację
- Strony innych usług na serwerze nie mogą już odczytywać czatów, plików i ustawień zalogowanego użytkownika. Integracje internetowe działające pod innymi adresami nie mogą już odczytywać odpowiedzi API Open WebUI w przeglądarce.

[Pełne informacje o wydaniu](https://github.com/open-webui/open-webui/releases/tag/v0.14.2)`,
    fr_FR: `Open WebUI mis à jour vers 0.14.2.

**Avant la mise à jour**

- Sauvegardez Open WebUI. Le premier démarrage après la mise à jour convertit la base de données.
- Si vous ouvrez Open WebUI à une adresse HTTP, passez à l’adresse HTTPS de l’**interface web** avant la mise à jour. Toute personne qui utilise un navigateur devra se reconnecter après la mise à jour.

**Nouveautés**

- Les discussions, les notes, les recherches dans les bases de connaissances, les statistiques d'utilisation et la barre latérale se chargent nettement plus vite
- Commit et push depuis le panneau Git d'une machine connectée, avec un nom et une adresse e-mail d'auteur enregistrés

**Changements**

- Par défaut, créer ou remplacer une clé d’API ou approuver un nouvel appareil exige d’avoir confirmé son identité dans les cinq dernières minutes. Les administrateurs peuvent modifier ce réglage dans Paramètres d'administration > Authentification.
- « JWT Expiration » dans Paramètres d'administration > Authentification s'appelle désormais « Browser Session Max Age ».
- « Open WebUI Access » est désormais désactivé pour les connexions de machine qui ne l'ont jamais réglé. Un administrateur peut le réactiver.

**Corrections**

- Les modifications simultanées d'un canevas ne sont plus perdues
- Navigation, saisie tactile et clavier plus pratiques sur téléphone

**Sécurité**

- Corrige des failles de sécurité ; le projet recommande de mettre à jour au plus vite
- Les pages web des autres services de votre serveur ne peuvent plus lire les discussions, fichiers et paramètres d’un utilisateur connecté. Les intégrations web hébergées à d’autres adresses ne peuvent plus lire les réponses de l’API d’Open WebUI depuis le navigateur.

[Notes de version complètes](https://github.com/open-webui/open-webui/releases/tag/v0.14.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
