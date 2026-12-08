-- Use faster TOAST compression for the workspace JSONB rewritten on saves.
alter table public.qa_workspace alter column snapshot set compression lz4;
