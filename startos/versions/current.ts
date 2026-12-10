import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.0:0',
  releaseNotes: {
    en_US: `Updated Open WebUI to 0.14.0.

**Before updating**

- Back up Open WebUI first. This release changes the database, and the first start after updating converts it.
- If you need a copy of an existing Open WebUI API key, get it from Settings → Account and store it securely. Existing keys still work after updating, but Open WebUI shows a full key only when you create it.

**Features**

- Teams: share project folders, models and knowledge bases with a team
- Programmable automations with schedules, expiry dates and webhook triggers
- Two-way calendar sync with iCloud, Fastmail or Nextcloud, plus calendar subscriptions and publishing
- Tasks in project folders, and a My Tasks view across projects
- Citations jump to the exact paragraph the model cited

**Changes**

- The built-in document reader no longer accepts old .doc and .ppt files. Save them as .docx and .pptx before uploading.
- External Tool Servers are now called Connectors.
- The Her theme is removed; browsers that used it switch to System.
- Backups skip copying Open WebUI's model and speech caches. Copies already on a backup target stay there. A restore recovers bundled models; other models need to be downloaded again.

**Security**

- Includes upstream security fixes; upstream strongly recommends updating.

[Full release notes](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)`,
    es_ES: `Open WebUI actualizado a 0.14.0.

**Antes de actualizar**

- Haga primero una copia de seguridad de Open WebUI. Esta versión modifica la base de datos, y el primer inicio tras la actualización la convierte.
- Si necesita una copia de una clave de API de Open WebUI existente, cópiela desde Configuración → Cuenta y guárdela en un lugar seguro. Las claves existentes siguen funcionando tras la actualización, pero Open WebUI solo muestra una clave completa al crearla.

**Novedades**

- Equipos: comparta carpetas de proyecto, modelos y bases de conocimiento con un equipo
- Automatizaciones programables con horarios, fechas de caducidad y activadores por webhook
- Sincronización bidireccional de calendarios con iCloud, Fastmail o Nextcloud, además de suscripciones y publicación de calendarios
- Tareas en carpetas de proyecto y una vista Mis tareas entre proyectos
- Las citas llevan al párrafo exacto que citó el modelo

**Cambios**

- El lector de documentos integrado ya no acepta archivos .doc y .ppt antiguos. Guárdelos como .docx y .pptx antes de subirlos.
- Los servidores de herramientas externos ahora se llaman Conectores.
- Se elimina el tema Her; los navegadores que lo usaban pasan a Sistema.
- Las copias de seguridad omiten las cachés de modelos y voz de Open WebUI. Las copias de caché que ya estén en el destino se conservan. Al restaurar, se recuperan los modelos incluidos; los demás deben descargarse de nuevo.

**Seguridad**

- Incluye correcciones de seguridad de upstream; upstream recomienda encarecidamente actualizar.

[Notas completas de la versión](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)`,
    de_DE: `Open WebUI auf 0.14.0 aktualisiert.

**Vor dem Update**

- Sichern Sie Open WebUI zuerst. Diese Version ändert die Datenbank, und der erste Start nach dem Update wandelt sie um.
- Wenn Sie eine Kopie eines vorhandenen Open-WebUI-API-Schlüssels benötigen, kopieren Sie ihn aus Einstellungen → Konto und bewahren Sie ihn sicher auf. Bestehende Schlüssel funktionieren nach dem Update weiter, aber Open WebUI zeigt einen Schlüssel nur beim Erstellen vollständig an.

**Neuerungen**

- Teams: Projektordner, Modelle und Wissensdatenbanken mit einem Team teilen
- Programmierbare Automatisierungen mit Zeitplänen, Ablaufdaten und Webhook-Auslösern
- Zwei-Wege-Kalendersynchronisierung mit iCloud, Fastmail oder Nextcloud, dazu Kalenderabonnements und -veröffentlichung
- Aufgaben in Projektordnern und eine Ansicht „Meine Aufgaben“ über alle Projekte
- Quellenangaben springen zum genauen Absatz, den das Modell zitiert hat

**Änderungen**

- Der eingebaute Dokumentleser akzeptiert keine alten .doc- und .ppt-Dateien mehr. Speichern Sie sie vor dem Hochladen als .docx und .pptx.
- Externe Tool-Server heißen jetzt Konnektoren.
- Das Her-Design entfällt; Browser, die es nutzten, wechseln zu System.
- Backups kopieren die Modell- und Sprachcaches von Open WebUI nicht mehr. Bereits am Sicherungsziel vorhandene Kopien bleiben erhalten. Nach der Wiederherstellung stehen die mitgelieferten Modelle wieder zur Verfügung; andere Modelle müssen erneut heruntergeladen werden.

**Sicherheit**

- Enthält Sicherheitskorrekturen von Upstream; Upstream empfiehlt dringend ein Update.

[Vollständige Versionshinweise](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)`,
    pl_PL: `Zaktualizowano Open WebUI do 0.14.0.

**Przed aktualizacją**

- Najpierw wykonaj kopię zapasową Open WebUI. To wydanie zmienia bazę danych, a pierwsze uruchomienie po aktualizacji ją konwertuje.
- Jeśli potrzebujesz kopii istniejącego klucza API Open WebUI, skopiuj go z sekcji Ustawienia → Konto i zachowaj w bezpiecznym miejscu. Istniejące klucze nadal działają po aktualizacji, ale Open WebUI pokazuje pełny klucz tylko podczas jego tworzenia.

**Nowości**

- Zespoły: udostępniaj zespołowi foldery projektów, modele i bazy wiedzy
- Programowalne automatyzacje z harmonogramami, datami wygaśnięcia i wyzwalaczami webhook
- Dwukierunkowa synchronizacja kalendarzy z iCloud, Fastmail lub Nextcloud, a także subskrypcje i publikowanie kalendarzy
- Zadania w folderach projektów oraz widok Moje zadania obejmujący wszystkie projekty
- Cytaty prowadzą do dokładnego akapitu cytowanego przez model

**Zmiany**

- Wbudowany czytnik dokumentów nie przyjmuje już starych plików .doc i .ppt. Przed przesłaniem zapisz je jako .docx i .pptx.
- Zewnętrzne serwery narzędzi nazywają się teraz Konektorami.
- Motyw Her został usunięty; przeglądarki, które go używały, przechodzą na Systemowy.
- Kopie zapasowe pomijają pamięć podręczną modeli i tymczasowe pliki audio Open WebUI. Istniejące kopie tych danych pozostają w lokalizacji docelowej. Podczas przywracania odzyskiwane są dołączone modele; pozostałe trzeba pobrać ponownie.

**Bezpieczeństwo**

- Zawiera poprawki bezpieczeństwa z upstreamu; upstream zdecydowanie zaleca aktualizację.

[Pełne informacje o wydaniu](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)`,
    fr_FR: `Open WebUI mis à jour vers 0.14.0.

**Avant la mise à jour**

- Sauvegardez d'abord Open WebUI. Cette version modifie la base de données, et le premier démarrage après la mise à jour la convertit.
- Si vous avez besoin d'une copie d'une clé d'API Open WebUI existante, récupérez-la dans Paramètres → Compte et conservez-la en lieu sûr. Les clés existantes restent valides après la mise à jour, mais Open WebUI n'affiche une clé en entier qu'à sa création.

**Nouveautés**

- Équipes : partagez des dossiers de projet, des modèles et des bases de connaissances avec une équipe
- Automatisations programmables avec horaires, dates d'expiration et déclencheurs webhook
- Synchronisation bidirectionnelle des calendriers avec iCloud, Fastmail ou Nextcloud, ainsi que l'abonnement et la publication de calendriers
- Tâches dans les dossiers de projet, et une vue Mes tâches couvrant tous les projets
- Les citations mènent au paragraphe exact cité par le modèle

**Changements**

- Le lecteur de documents intégré n'accepte plus les anciens fichiers .doc et .ppt. Enregistrez-les en .docx et .pptx avant de les téléverser.
- Les serveurs d'outils externes s'appellent désormais Connecteurs.
- Le thème Her est supprimé ; les navigateurs qui l'utilisaient passent à Système.
- Les sauvegardes ne copient plus les caches de modèles et de voix d'Open WebUI. Les copies déjà présentes sur le support de sauvegarde sont conservées. La restauration récupère les modèles fournis ; les autres doivent être téléchargés à nouveau.

**Sécurité**

- Inclut des correctifs de sécurité en amont ; l'amont recommande vivement de mettre à jour.

[Notes de version complètes](https://github.com/open-webui/open-webui/releases/tag/v0.14.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
