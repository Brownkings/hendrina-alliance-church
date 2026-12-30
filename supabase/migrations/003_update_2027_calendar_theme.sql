-- Hendrina Alliance Church - Update 2027 Calendar Theme & Side Note
-- Removes eMalahleni Central District label and sets official theme from portfolio:
--   Year Theme: "Revival and Breaking Hard Grounds"
--   Side Note:  "Shaping Your World Through the Word"

insert into public.site_settings (key, value, updated_at)
values (
  'calendar_2027_settings',
  '{"year":2027,"theme":"Revival and Breaking Hard Grounds","scripture":"Shaping Your World Through the Word","npoReg":"NPO Reg: 145-380","districtName":"","churchName":"Hendrina Alliance Church"}'::jsonb,
  now()
)
on conflict (key) do update
set value = excluded.value,
    updated_at = now();
