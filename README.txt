ARABIC STEPS · AYAATH QHLC
==========================

What is included
- Six Arabic lessons with Malayalam explanations and 18 quiz questions.
- Course dashboard, resume, per-lesson best scores and review.
- Local progress saved automatically in the browser.
- Optional import of the first sample's present-prefix progress on the same
  browser and site origin, when the old local storage is still available.
- Installable PWA files and offline caching for the lessons.
- Optional Supabase email accounts, password reset, cloud progress,
  class codes, student group views and a teacher dashboard.

1. TRY THE DEMO ON GITHUB PAGES
-------------------------------
Extract the ZIP. Open the arabic-steps-v2 folder and upload ALL files inside
it to the ROOT of your GitHub repository. Do not upload the ZIP itself.
The app files are all in one folder for easy selection.

If updating your existing arabic-steps repository, replace files with the
same names. The old icons/ and fonts/ folders can remain; the new app does
not use them. Commit the changes. GitHub Pages should redeploy if it is
already enabled for main / (root). Open your existing Pages URL.

The app starts in local demo mode. The Groups and Teacher pages show
fictional example students. Each device has its own local progress.
Real accounts and shared groups need the optional setup below.

Local testing with Python:
  cd arabic-steps-v2
  python3 -m http.server 8000
Open http://localhost:8000. Installation needs HTTPS or localhost.

2. ENABLE REAL ACCOUNTS AND GROUPS
----------------------------------
1. Create a Supabase project at https://supabase.com.
2. In the Supabase SQL Editor run SETUP.sql once in a new project.
   It creates tables, access policies and class functions.
3. Open Project Settings > API Keys. Copy the project URL and publishable
   key (or legacy anon key) into config.js:
     const CONFIG = {
       supabaseUrl: "https://YOUR-PROJECT.supabase.co",
       supabaseKey: "YOUR-PUBLISHABLE-KEY"
     };
   Never put a secret key, service_role key or database password in this file.
4. In Authentication > URL Configuration, set Site URL to the app's HTTPS
   URL, for example https://arshad-25.github.io/arabic-steps/ .
   Add this exact URL to Redirect URLs for confirmation and recovery links.
   Enable the Email provider. Configure suitable SMTP for production email.
5. Upload the changed config.js and sw.js. Change the cache version at the
   top of sw.js (for example ":1" to ":2") whenever app files change so
   installed devices receive updated assets. Commit and allow Pages to deploy.
6. Sign in under Account. Set a display name. One user opens Teacher and
   creates a class. Share its code with students. Students sign in, open
   Groups and join. Students can opt in to sharing completion counts under
   Account. Class creators can see completion counts for their members.
7. Sign in from two separate accounts/devices and test joining, progress,
   privacy and password reset. Use Sync progress if a connection failed.
   Guest progress can be imported explicitly from Account after sign-in.

3. IMPORTANT LIMITATIONS
------------------------
This is a functional pilot, with six example lessons. It has not been
connected to your Supabase project or deployed for you. Cloud features
require configuration and testing on your project. Email delivery depends
on your Supabase email settings and limits. Offline lessons work after a
successful initial cache; cloud sync needs internet. Device speech depends
on installed Arabic voices.

Progress is self-reported and intended for learning practice. It is not a
secure examination system. Any signed-in user can create a class. A join
code grants membership, so share it privately. Before a public launch,
review security, rate limits, backups, privacy/consent and account deletion.
If children will use it, establish appropriate guardian consent and data
handling. Avoid collecting unnecessary personal information.

4. ADDING CONTENT
-----------------
Edit lessons.js. Each lesson has an id, title, Arabic title, Malayalam
description, cards and quiz questions. Quiz entries contain the Arabic
prompt (or empty string), Malayalam question, options and zero-based
correct option index. Keep lesson IDs stable to preserve progress.
For new lesson IDs, update the lesson_id check constraint in SETUP.sql
and migrate the existing database constraint before using cloud sync.
Review Arabic vowel marks and Malayalam translations with a teacher.

5. UPDATES
----------
Bump the cache version in sw.js on every release. Upload changed files
together. On phones, reopen online to receive the update. If an older
version persists, close all app windows and reopen. Test offline only
after opening online and allowing the service worker to finish caching.
