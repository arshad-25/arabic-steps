-- Run once in the Supabase SQL Editor for a new project.
-- This is a pilot schema. Review and test access controls before enrolling students.
begin;
create table if not exists public.arabic_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null check (char_length(display_name) between 1 and 60),
 share_progress boolean not null default false
);
create table if not exists public.arabic_progress (
 user_id uuid not null references auth.users(id) on delete cascade,
 lesson_id text not null check (lesson_id in ('pronouns','present','past','preps','nominal','question')),
 state jsonb not null check (jsonb_typeof(state)='object' and octet_length(state::text)<16000),
 primary key(user_id,lesson_id)
);
create table if not exists public.arabic_groups (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 80),
 join_code text not null unique,
 created_at timestamptz not null default now()
);
create table if not exists public.arabic_members (
 group_id uuid not null references public.arabic_groups(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 primary key(group_id,user_id)
);
alter table public.arabic_profiles enable row level security;
alter table public.arabic_progress enable row level security;
alter table public.arabic_groups enable row level security;
alter table public.arabic_members enable row level security;
revoke all on public.arabic_profiles, public.arabic_progress, public.arabic_groups, public.arabic_members from anon, authenticated;
grant select,insert,update,delete on public.arabic_profiles, public.arabic_progress to authenticated;
drop policy if exists profile_own on public.arabic_profiles;
create policy profile_own on public.arabic_profiles for all to authenticated
 using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
drop policy if exists progress_own on public.arabic_progress;
create policy progress_own on public.arabic_progress for all to authenticated
 using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));

create or replace function public.arabic_create_group(p_name text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid; v_code text; v_uid uuid:=auth.uid();
begin
 if v_uid is null then raise exception 'Sign in required'; end if;
 if p_name is null or char_length(trim(p_name)) not between 1 and 80 then raise exception 'Invalid class name'; end if;
 loop
  v_code:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,12));
  begin
   insert into public.arabic_groups(owner_id,name,join_code) values(v_uid,trim(p_name),v_code) returning id into v_id;
   exit;
  exception when unique_violation then null;
  end;
 end loop;
 insert into public.arabic_members(group_id,user_id) values(v_id,v_uid);
 return v_id;
end $$;
create or replace function public.arabic_join_group(p_code text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid; v_uid uuid:=auth.uid();
begin
 if v_uid is null then raise exception 'Sign in required'; end if;
 select id into v_id from public.arabic_groups where join_code=upper(trim(p_code));
 if v_id is null then raise exception 'Class code not found'; end if;
 insert into public.arabic_members(group_id,user_id) values(v_id,v_uid) on conflict do nothing;
 return v_id;
end $$;
create or replace function public.arabic_my_groups()
returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',g.id,'name',g.name,'owner',g.owner_id=auth.uid()) order by g.created_at),'[]'::jsonb)
 from public.arabic_groups g join public.arabic_members m on m.group_id=g.id
 where m.user_id=auth.uid()
$$;
create or replace function public.arabic_group_dashboard(p_group uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare g public.arabic_groups%rowtype; v_uid uuid:=auth.uid(); v_members jsonb;
begin
 if v_uid is null or not exists(select 1 from public.arabic_members where group_id=p_group and user_id=v_uid)
 then raise exception 'Class access denied'; end if;
 select * into g from public.arabic_groups where id=p_group;
 select coalesce(jsonb_agg(jsonb_build_object('name',coalesce(p.display_name,'Student'),
      'completed',(select count(*) from public.arabic_progress pr where pr.user_id=m.user_id and pr.state->'complete'='true'::jsonb))
      order by coalesce(p.display_name,'Student')),'[]'::jsonb)
 into v_members
 from public.arabic_members m left join public.arabic_profiles p on p.user_id=m.user_id
 where m.group_id=p_group and (g.owner_id=v_uid or m.user_id=v_uid or p.share_progress=true);
 return jsonb_build_object('name',g.name,'join_code',case when g.owner_id=v_uid then g.join_code else null end,'members',v_members);
end $$;
revoke all on function public.arabic_create_group(text),public.arabic_join_group(text),public.arabic_my_groups(),public.arabic_group_dashboard(uuid) from public,anon;
grant execute on function public.arabic_create_group(text),public.arabic_join_group(text),public.arabic_my_groups(),public.arabic_group_dashboard(uuid) to authenticated;
commit;
