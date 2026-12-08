-- Give server-side workspace queries more headroom during database slowdowns.
-- Leave time for the other API calls and serialization in the Vercel function.
alter role service_role set statement_timeout = '18s';
notify pgrst, 'reload config';
