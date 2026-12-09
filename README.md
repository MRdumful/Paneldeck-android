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
