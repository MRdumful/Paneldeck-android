# Publishing PanelDeck updates

Files to copy into your GitHub repository (MRdumful/Pnaeldeck), keeping the folder layout:

    .github/workflows/release.yml     publishes an update when you push a tag like v1.0.17-u50
    .github/workflows/installer.yml   builds PanelDeck-Setup.exe from the zip (run by hand)
    installer/PanelDeck.iss           the installer definition

Publishing an update:
1. Copy the new app.asar into `release/app.asar` in the repository and commit it.
2. (optional) put release notes in `release/NOTES.md`.
3. `git tag v1.0.17-uNN && git push origin v1.0.17-uNN`, where NN is the new build number.
4. In PanelDeck: Settings -> Updates -> Check for updates -> Download and install.

The number after `-u` must be higher than the build shown in Settings -> Updates.
The app installs the update by replacing `resources\app.asar` after it closes, then reopens.
If PanelDeck is installed in a folder that needs administrator rights (for example Program Files),
the replace step fails and shows a message; the installer here installs under your user folder to avoid that.
