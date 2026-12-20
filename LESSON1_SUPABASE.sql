-- Extend the existing progress constraint to permit the new lesson ID.
-- Safe to run again. Does not change student records or access policies.
begin;
do $migration$
declare
  old_expression text;
  lesson_attnum smallint;
begin
  select attnum into lesson_attnum from pg_attribute
    where attrelid='public.arabic_progress'::regclass and attname='lesson_id' and not attisdropped;
  if lesson_attnum is null then
    raise exception 'arabic_progress.lesson_id not found';
  end if;
  select pg_get_expr(conbin,conrelid) into old_expression
    from pg_constraint where conrelid='public.arabic_progress'::regclass
      and conname='arabic_progress_lesson_id_check' and contype='c';
  if old_expression is null then
    if exists (select 1 from pg_constraint where conrelid='public.arabic_progress'::regclass
      and contype='c' and lesson_attnum=any(conkey)) then
      raise exception 'Custom lesson constraint found. Review it before extending it.';
    end if;
    return;
  end if;
  if position('quran-vocab-1' in old_expression)>0 then return; end if;
  execute 'alter table public.arabic_progress drop constraint arabic_progress_lesson_id_check';
  execute format('alter table public.arabic_progress add constraint arabic_progress_lesson_id_check check ((%s) or lesson_id = %L)',old_expression,'quran-vocab-1');
end;
$migration$;
commit;
