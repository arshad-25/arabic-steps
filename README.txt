AYAATH ARABIC STEPS · DIRECT CLASS JOIN
=====================================
Requires the V3 database migration UPGRADE_V3.sql to have succeeded and the
existing V3 app. This update keeps the gold branding and config.js.

1. Open DIRECT_JOIN.sql in Notepad. Copy all and run it in a NEW query in
   your existing Supabase SQL Editor. A success message with no rows is normal.
   Existing pending requests are converted into memberships.

2. In GitHub upload app.js, sw.js and ayaath-gold.svg from this folder to the
   ROOT of your existing repository. Replace the matching files and commit
   together. Do not upload DIRECT_JOIN.sql or change config.js.
   Keep the other app files, including the gold update files.

3. Open the app online, refresh, then close and reopen the installed app.
   The new My Class screen has a Join class button.

ACCOUNTS
--------
Everyone uses Account > Create account or Sign in with email and password.
Confirm the email if required. There is one login screen.

An admin account is set once in Supabase SQL Editor. First register your
own account in the app. In a NEW SQL query replace YOUR_EMAIL below with
the email of your own registered account, then run:

do $$
declare v_id uuid;
begin
  select id into v_id from auth.users where lower(email)=lower('YOUR_EMAIL');
  if v_id is null then raise exception 'Account not found'; end if;
  insert into public.arabic_roles(user_id,role) values(v_id,'admin')
  on conflict(user_id) do update set role='admin';
end $$;

Refresh the app while signed in with that account. Admin appears.
Do not run this for a student account.

A teacher registers in the app. The admin opens Admin, finds the teacher
by email and selects Approve teacher. The teacher refreshes or signs in
again to see Teacher. The teacher creates a uniquely named class and shares
its name with students. Students enter it in My Class and tap Join class.

PRIVACY
-------
Anyone with a signed-in account who knows or guesses a class name can join.
Student completion counts are shared with classmates only if opted in under
Account. Teachers can view their class members' completion counts.
Test with separate admin, teacher and student accounts before inviting a class.
