# PanelDeck for Android (RedMagic 8S)

Web app inside is the current Windows build (update 39: faster loading for huge libraries, favorite folders, Continue reading, manual favorites order, etc.). NOT built or run on a phone by the author: the build sandbox had no Android SDK. The web UI inside was
tested in a phone-sized browser (393x873 and 873x393, emulated touch). Expect rough edges on first run.

## Get the APK (about 10 minutes, free)
1. Create an empty GitHub repo (private is fine) and upload the contents of this folder (including `.github`).
2. Open the repo's **Actions** tab -> **Build PanelDeck APK** -> **Run workflow**.
3. When it finishes, open the run and download the artifact **PanelDeck-debug-apk** (a zip holding `app-debug.apk`).
4. Copy `app-debug.apk` to the phone, tap it, allow "install unknown apps" for your file manager/browser, install.

## Differences from the Windows app
- Import with the **Import** button (file picker: .cbz .cbr .pdf .epub etc.). Folder import, "Show in File Explorer",
  screenshots-to-folder, Komga "Download to PC" and the desktop file-association features are Windows-only.
- Your library is kept inside the app's storage; clearing the app's data or uninstalling removes it.
- Komga / ComicVine requests go through Capacitor's native HTTP so no CORS limits apply.
- Long-press a cover for the menu (the phone equivalent of right-click). Back gesture closes the reader/dialogs.
- Debug APK is self-signed; update by installing a newer APK over it.
