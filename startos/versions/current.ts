import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.0:1',
  releaseNotes: {
    en_US: `Open WebUI stops without waiting for a running health check to finish. Backing up to an existing target now deletes any model and speech cache files left there by older backups. This does not remove models from Open WebUI.

**Updating from a version older than 0.14.0**

- Back up Open WebUI first. This release changes the database, and the first start after updating converts it.
- If you need a copy of an existing Open WebUI API key, get it from Settings → Account and store it securely. Existing keys still work after updating, but Open WebUI shows a full key only when you create it.`,
    es_ES: `Open WebUI se detiene sin esperar a que termine una comprobación de estado en curso. Al hacer una copia de seguridad en un destino existente, ahora se eliminan los archivos de caché de modelos y voz que queden de copias anteriores. Esto no elimina los modelos de Open WebUI.

**Si actualiza desde una versión anterior a la 0.14.0**

- Haga primero una copia de seguridad de Open WebUI. Esta versión modifica la base de datos, y el primer inicio tras la actualización la convierte.
- Si necesita una copia de una clave de API de Open WebUI existente, cópiela desde Configuración → Cuenta y guárdela en un lugar seguro. Las claves existentes siguen funcionando tras la actualización, pero Open WebUI solo muestra una clave completa al crearla.`,
    de_DE: `Open WebUI wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten. Beim Sichern auf ein bestehendes Sicherungsziel werden nun Modell- und Sprach-Cache-Dateien aus älteren Sicherungen gelöscht, die dort noch vorhanden sind. Die Modelle in Open WebUI bleiben erhalten.

**Beim Update von einer Version vor 0.14.0**

- Sichern Sie Open WebUI zuerst. Diese Version ändert die Datenbank, und der erste Start nach dem Update wandelt sie um.
- Wenn Sie eine Kopie eines vorhandenen Open-WebUI-API-Schlüssels benötigen, kopieren Sie ihn aus Einstellungen → Konto und bewahren Sie ihn sicher auf. Bestehende Schlüssel funktionieren nach dem Update weiter, aber Open WebUI zeigt einen Schlüssel nur beim Erstellen vollständig an.`,
    pl_PL: `Open WebUI zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu. Utworzenie kopii zapasowej w istniejącej lokalizacji usuwa teraz pliki pamięci podręcznej modeli i mowy pozostałe po wcześniejszych kopiach. Nie usuwa to modeli z Open WebUI.

**Aktualizacja z wersji starszej niż 0.14.0**

- Najpierw wykonaj kopię zapasową Open WebUI. To wydanie zmienia bazę danych, a pierwsze uruchomienie po aktualizacji ją konwertuje.
- Jeśli potrzebujesz kopii istniejącego klucza API Open WebUI, skopiuj go z sekcji Ustawienia → Konto i zachowaj w bezpiecznym miejscu. Istniejące klucze nadal działają po aktualizacji, ale Open WebUI pokazuje pełny klucz tylko podczas jego tworzenia.`,
    fr_FR: `Open WebUI s’arrête sans attendre la fin d’une vérification d’état en cours. Une sauvegarde vers une destination existante supprime désormais les fichiers de cache de modèles et de voix restés dans d’anciennes sauvegardes. Les modèles dans Open WebUI ne sont pas supprimés.

**Mise à jour depuis une version antérieure à 0.14.0**

- Sauvegardez d'abord Open WebUI. Cette version modifie la base de données, et le premier démarrage après la mise à jour la convertit.
- Si vous avez besoin d'une copie d'une clé d'API Open WebUI existante, récupérez-la dans Paramètres → Compte et conservez-la en lieu sûr. Les clés existantes restent valides après la mise à jour, mais Open WebUI n'affiche une clé en entier qu'à sa création.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
