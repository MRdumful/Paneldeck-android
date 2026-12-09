# PanelDeck for Android (RedMagic 8S)

Web app inside is the current Windows build (update 50) with a phone layout modelled on Komga's Android app and CDisplayEx's reader (see "Phone layout" below). NOT built or run on a phone by the author: the build sandbox had no Android SDK. The web UI inside was
tested in a phone-sized browser (393x873 and 873x393, emulated touch). Expect rough edges on first run.

## Get the APK (about 10 minutes, free)
1. Create an empty GitHub repo (private is fine) and upload the contents of this folder (including `.github`).
2. Open the repo's **Actions** tab -> **Build PanelDeck APK** -> **Run workflow**.
3. When it finishes, open the run and download the artifact **PanelDeck-debug-apk** (a zip holding `app-debug.apk`).
4. Copy `app-debug.apk` to the phone, tap it, allow "install unknown apps" for your file manager/browser, install.

## Differences from the Windows app
- Android can't pick a whole folder: **Import folder** opens the normal file picker. Open a folder, tap-and-hold one comic, choose *Select all*, and confirm to import everything in it at once.
- Import with the **Import** button (file picker: .cbz .cbr .pdf .epub etc.). Folder import, "Show in File Explorer",
  screenshots-to-folder, Komga "Download to PC" and the desktop file-association features are Windows-only.
- Your library is kept inside the app's storage; clearing the app's data or uninstalling removes it.
- Komga / ComicVine requests go through Capacitor's native HTTP so no CORS limits apply.
- Long-press a cover for the menu (the phone equivalent of right-click). Back gesture closes the reader/dialogs.
- Debug APK is self-signed; update by installing a newer APK over it.

## Phone layout (new)
- **Home:** Device Storage, Locations (your folders with book count, size, reading and read counts) and Library (Reading, Folders, Read, Unread, Favorites, Reading lists). Bottom bar: menu, search, settings. Orange + imports comics.
- **Inside a folder:** subfolders first, then comics as cards in file-name order (cover, file name, pages and size, green eye = read). Tap opens, long-press gives Open / Mark read / Favorite. Bottom bar: menu, search, folders, reading, grid/list toggle. The Android Back gesture goes up one level.
- **Reader:** cream title bar (back, title, bookmark, manage pages); round buttons at the right for colour and reading settings, LTR/RTL, page layout and panel view; `<#` / `#>` jump to the previous / next book in the folder and the chevron hides the controls; slider with page count; bottom bar with layout, direction, loupe, panels and page thumbnails.
- Everything else (panel view, yellow-tint removal, reading lists, Komga) is the same code as the Windows app and is reached through the reader settings and Settings.
- Not tested on a phone: only in a 412x915 and 915x412 browser with emulated touch.

## Live updates (new)
After the first install the app loads its screens from your GitHub Pages site and keeps a copy for offline use, so you do not reinstall for every change.
1. Repo **Settings > Pages > Source: GitHub Actions**.
2. Upload the new `www` folder (or let Claude push it) - the **Publish PanelDeck web app** workflow publishes it in about a minute.
3. Close and reopen the app (online): the new version loads. Offline it uses the last copy it downloaded.
4. Build and install the APK once (**Build PanelDeck APK**). It points itself at `https://<your-user>.github.io/<repo>/` automatically. A new APK is only needed if the native part changes.
Note: `.github` is a hidden folder; browsers skip it when you drag a folder onto GitHub. Create `.github/workflows/pages.yml` and `build-apk.yml` with **Add file > Create new file**, or use GitHub Desktop / git.
Note: the Pages site is public if the repo is public (Pages on a private repo needs a paid plan). Your comics are never uploaded; only the app code is.

## If the app shows "404 There isn't a GitHub Pages site here"
The APK was built in live mode but the Pages site is not published yet. Fix: (1) Settings > Pages > Source = GitHub Actions; (2) make sure `.github/workflows/pages.yml` exists in the repo; (3) Actions > **Publish PanelDeck web app** > Run workflow and wait for the green tick; (4) open `https://<your-user>.github.io/<repo>/` in a browser - it must show the app; then reopen the app. Pages needs a public repo on a free GitHub plan. For a private repo, run **Build PanelDeck APK** with `live = false` to get a normal offline APK.

## "This device" and the + button
- **This device** opens a folder browser of the phone's storage (Internal shared storage). Tap a folder to open it, tap a comic to add and read it, or "Add N comics here to the library". It needs the `@capacitor/filesystem` plugin (added to package.json) and the "All files access" permission: Settings > Apps > PanelDeck > Permissions > Files and media / All files access. If a folder cannot be read the app tells you this.
- **+** offers Device Storage (Android file picker), Komga and Google Drive (the picker's Google Drive entry).

## Offline use
- Offline build (run the "Build APK" workflow with live = false): everything is inside the app and works with no internet. Komga needs a network.
- Live-update build: the app loads from GitHub Pages and keeps a cached copy, so after one online launch it should still open offline, but a first launch with no internet fails. Use the offline build if you want a guarantee.
