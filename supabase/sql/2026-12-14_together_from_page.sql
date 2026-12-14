-- Swipe with someone, started from a recipe or collection page (E-005, Dec 14, 2026).
-- Applied as migration meals_together_create_deck.
--
--   meals_together_create_deck(p_participant uuid, p_name text, p_recipes uuid[]) -> code (8 hex chars)
--
-- Same as meals_together_create, but the round's 12 recipes come from the page the host started on.
-- The page sends up to 60 recipe ids in the order it wants them (the recipe being viewed first, the rest
-- shuffled). Only real recipes with a photo are used, in that order, first 12. If fewer than 12 are valid,
-- the round is topped up with random recipes from the same category as the first one (dinners if none).
-- meals_together_create is unchanged, so older app versions keep working.

create or replace function public.meals_together_create_deck(p_participant uuid, p_name text, p_recipes uuid[])
returns text
language plpgsql
security definer
set search_path to 'public'
as $function$
declare v_code text; v_ids uuid[]; v_cat text; v_name text := left(nullif(trim(p_name), ''), 24);
begin
  if v_name is null then raise exception 'name required'; end if;
  select coalesce(array_agg(id order by ord), '{}') into v_ids from (
    select r.id, min(x.ord) ord
    from unnest(p_recipes[1:60]) with ordinality x(id, ord)
    join meals_recipes r on r.id = x.id
    where r.image is not null and r.is_recipe is not false and not r.is_roundup
    group by r.id
    order by min(x.ord) limit 12) q;
  if coalesce(array_length(v_ids, 1), 0) < 12 then
    select category into v_cat from meals_recipes where id = v_ids[1];
    v_ids := v_ids || coalesce((select array_agg(id) from (
      select r.id from meals_recipes r
      where r.category = coalesce(v_cat, 'main') and (v_cat is not null or meals_is_dinner(r.title))
        and r.image is not null and r.is_recipe is not false and not r.is_roundup
        and r.id <> all(v_ids)
      order by random() limit 12 - coalesce(array_length(v_ids, 1), 0)) t), '{}');
  end if;
  loop
    v_code := substr(md5(gen_random_uuid()::text), 1, 8);
    exit when not exists (select 1 from meals_together where code = v_code);
  end loop;
  insert into meals_together (code, host_participant, host_name, host_user, recipe_ids)
  values (v_code, p_participant, v_name, auth.uid(), v_ids);
  return v_code;
end $function$;

revoke all on function public.meals_together_create_deck(uuid, text, uuid[]) from public;
grant execute on function public.meals_together_create_deck(uuid, text, uuid[]) to anon, authenticated, service_role;
