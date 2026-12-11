drop policy "Anyone can submit a lead" on public.lead_submissions;
create policy "Visitors can submit valid leads" on public.lead_submissions for insert to anon, authenticated
with check (
  source in ('homepage','property-management')
  and char_length(btrim(name)) > 0
  and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
);