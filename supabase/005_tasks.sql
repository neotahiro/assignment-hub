-- Personal tasks. Run once in Supabase -> SQL Editor. Safe to re-run. Requires 001-004.
-- A calendar entry can now be a plain EVENT (is_task = false, the old behaviour) or a personal TASK (is_task = true).
-- A task is tracked like an assignment: its status / priority / history live in assignment_progress under the key
-- 'my:' || <calendar_events.id>, so the existing status logging, history and reports work without changes.

alter table public.calendar_events add column if not exists is_task boolean not null default false;

grant insert (title, event_date, note, assignment_id, is_task) on public.calendar_events to authenticated;
grant update (title, event_date, note, assignment_id, is_task) on public.calendar_events to authenticated;

-- Deleting a task, or turning it back into a plain event, also removes its progress row (history stays: it is append-only).
create or replace function public.cleanup_task_progress() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if tg_op = 'DELETE' then
    delete from public.assignment_progress where user_id = old.user_id and assignment_id = 'my:' || old.id::text;
    return old;
  elsif old.is_task and not new.is_task then
    delete from public.assignment_progress where user_id = old.user_id and assignment_id = 'my:' || old.id::text;
  end if;
  return new;
end;
$$;

drop trigger if exists calendar_events_cleanup on public.calendar_events;
create trigger calendar_events_cleanup after update or delete on public.calendar_events
  for each row execute function public.cleanup_task_progress();
