Arabic Steps - Sapphire Pearl design update

This update changes the appearance and navigation. It uses your existing
lessons, logo, accounts and class data. No SQL is needed.

1. Keep a backup of your current GitHub repository.
2. In the root of your existing arabic-steps repository, upload and replace
   these five files from this ZIP
   index.html
   styles.css
   app.js
   sw.js
   manifest.webmanifest
3. Commit the five files together. Keep all other files, especially config.js,
   cloud.js, lessons.js, ayaath-gold.svg, icons and fonts. Do not upload this
   README or replace your configuration.
4. Open the GitHub Pages app while online and refresh. After deployment, close
   and reopen the installed app. If it still shows the old theme, refresh the
   web version again and allow the service worker to update.

Mobile has Home, Lessons, My Class and Account tabs. View my progress is on
Home. Approved teachers and admins can open their dashboards from Account.
Desktop retains the sidebar. The installed launcher icon may be cached by
your phone. Reinstalling the PWA can refresh it if needed. Check that your
account progress has synced before removing an installed app.

The update assumes the previous Ayaath gold and direct-join updates are
already installed. No database changes are required.
