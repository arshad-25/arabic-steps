-- Run after UPGRADE_V3.sql in the same Supabase project.
begin;
create or replace function public.arabic_request_class(p_name text)
returns text language plpgsql security definer set search_path='' as $$
declare v_id uuid; v_uid uuid:=auth.uid();
begin
 if v_uid is null then raise exception 'Sign in required'; end if;
 if p_name is null or char_length(trim(p_name)) not between 1 and 80
 then raise exception 'Enter a valid class name'; end if;
 select id into v_id from public.arabic_groups where name_key=public.arabic_name_key(p_name);
 if v_id is null then raise exception 'Class name not found. Check it with your teacher.'; end if;
 insert into public.arabic_members(group_id,user_id) values(v_id,v_uid) on conflict do nothing;
 delete from public.arabic_join_requests where group_id=v_id and user_id=v_uid;
 return v_id::text;
end $$;
revoke all on function public.arabic_request_class(text) from public,anon;
grant execute on function public.arabic_request_class(text) to authenticated;
-- Previously pending requests become memberships under the new direct-join policy.
insert into public.arabic_members(group_id,user_id)
 select group_id,user_id from public.arabic_join_requests where true on conflict do nothing;
delete from public.arabic_join_requests;
revoke all on function public.arabic_decide_request(uuid,uuid,boolean) from public,anon,authenticated;
commit;
