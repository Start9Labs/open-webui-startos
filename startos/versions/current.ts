import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.3:0',
  releaseNotes: {
    en_US: `Updated Open WebUI to 0.14.3.

**Fixes**

- If your session expires while a chat is open, signing back in returns you to that chat
- Signing out and back in, or reloading a tab, no longer leaves other tabs stuck on the sign-in page or blank
- Improved accessibility for screen readers and in Accessibility Mode

**Security**

- Fixes security vulnerabilities; upstream recommends updating as soon as possible

[Full release notes](https://github.com/open-webui/open-webui/releases/tag/v0.14.3)`,
    es_ES: `Open WebUI actualizado a 0.14.3.

**Correcciones**

- Si la sesión caduca con un chat abierto, al volver a iniciar sesión regresa a ese chat
- Cerrar sesión y volver a entrar, o recargar una pestaña, ya no deja otras pestañas bloqueadas en la página de inicio de sesión ni en blanco
- Mejor accesibilidad con lectores de pantalla y en el Modo de accesibilidad

**Seguridad**

- Corrige vulnerabilidades de seguridad; el proyecto recomienda actualizar cuanto antes

[Notas completas de la versión](https://github.com/open-webui/open-webui/releases/tag/v0.14.3)`,
    de_DE: `Open WebUI auf 0.14.3 aktualisiert.

**Fehlerbehebungen**

- Läuft die Sitzung bei geöffnetem Chat ab, führt die erneute Anmeldung zu diesem Chat zurück
- Ab- und erneutes Anmelden oder das Neuladen eines Tabs lässt andere Tabs nicht mehr auf der Anmeldeseite hängen oder leer
- Verbesserte Barrierefreiheit für Screenreader und im Barrierefreiheitsmodus

**Sicherheit**

- Behebt Sicherheitslücken; das Projekt empfiehlt, so bald wie möglich zu aktualisieren

[Vollständige Versionshinweise](https://github.com/open-webui/open-webui/releases/tag/v0.14.3)`,
    pl_PL: `Zaktualizowano Open WebUI do wersji 0.14.3.

**Poprawki**

- Gdy sesja wygaśnie przy otwartym czacie, ponowne zalogowanie wraca do tego czatu
- Wylogowanie i ponowne zalogowanie lub przeładowanie karty nie pozostawia już innych kart na stronie logowania ani pustych
- Lepsza dostępność dla czytników ekranu i w Trybie dostępności

**Bezpieczeństwo**

- Usuwa luki bezpieczeństwa; twórcy zalecają jak najszybszą aktualizację

[Pełne informacje o wydaniu](https://github.com/open-webui/open-webui/releases/tag/v0.14.3)`,
    fr_FR: `Open WebUI mis à jour vers 0.14.3.

**Corrections**

- Si la session expire alors qu'une discussion est ouverte, la reconnexion ramène à cette discussion
- Se déconnecter puis se reconnecter, ou recharger un onglet, ne laisse plus les autres onglets bloqués sur la page de connexion ou vides
- Accessibilité améliorée pour les lecteurs d'écran et en Mode accessibilité

**Sécurité**

- Corrige des failles de sécurité ; le projet recommande de mettre à jour au plus vite

[Notes de version complètes](https://github.com/open-webui/open-webui/releases/tag/v0.14.3)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
