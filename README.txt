Arabic Steps PWA sample
=======================

Files
  index.html          Interactive Arabic lesson
  manifest.webmanifest App name, icon and display settings
  sw.js               Offline cache
  icons/              App icons
  fonts/              Arabic and Malayalam fonts and license

Try on a computer
  Open a terminal in this folder and run:
    python3 -m http.server 8000
  Open http://localhost:8000 in Chrome or Edge.
  Use Install app if offered, or the browser's install option.
  Once the service worker has finished caching, the lesson can work offline.

Try on a phone
  Deploy the entire folder to an HTTPS static web host.
  Open the HTTPS URL on the phone. On Android use the browser install option.
  On iPhone open in Safari, tap Share, then Add to Home Screen.
  Opening index.html directly from a file manager does not enable PWA installation.
  A plain HTTP LAN address generally does not enable service workers.

Progress is stored in this browser on this device. There are no accounts,
cloud synchronization or group dashboards in this sample. Browser storage can
be cleared by the device or user. Speech depends on available device voices.
For content updates, update the cache version in sw.js when changing cached files.
