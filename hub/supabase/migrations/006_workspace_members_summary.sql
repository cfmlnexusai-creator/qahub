-- Session checks and unchanged polls can read membership without opening the workspace snapshot.
alter table public.qa_workspace
  add column if not exists members jsonb generated always as (snapshot #> '{collections,members}') stored;

notify pgrst, 'reload schema';
