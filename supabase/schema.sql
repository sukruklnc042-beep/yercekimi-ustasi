-- Yerçekimi Ustası: oyuncular (sıralama) ve kayıtlar. Yeniden çalıştırılabilir.
create table if not exists public.players (
  id uuid primary key references auth.users on delete cascade,
  name text check (name is null or char_length(name) between 2 and 16),
  stars int not null default 0 check (stars between 0 and 3000),
  levels int not null default 0 check (levels between 0 and 1000),
  ball int not null default 0 check (ball between 0 and 200),
  week int not null default 0,
  week_base int not null default 0,
  week_stars int not null default 0,
  updated_at timestamptz not null default now(),
  check (stars <= levels * 3)
);
create table if not exists public.saves (
  id uuid primary key references auth.users on delete cascade,
  data jsonb not null check (pg_column_size(data) < 200000),
  updated_at timestamptz not null default now()
);

-- Haftalık sayaçlar ve zaman sunucuda hesaplanır; imkânsız hızda ilerleme reddedilir.
create or replace function public.players_guard() returns trigger language plpgsql set search_path = '' as $$
declare wk int := floor((floor(extract(epoch from now()) / 86400) + 3) / 7);
begin
  new.name := nullif(btrim(regexp_replace(coalesce(new.name, ''), '[[:cntrl:]<>]', '', 'g')), '');
  if new.name is not null and translate(lower(new.name), 'İIışğüöç014', 'iiisguocoia') ~ '(amk|aq$|orospu|pic$|yarrak|sikik|sikey|amcik|gotver|fuck|shit)' then
    raise exception 'uygunsuz_ad';
  end if;
  if tg_op = 'INSERT' then
    new.week := wk; new.week_base := new.stars;
  else
    -- tek seferde 300'den fazla yeni bölüm, ancak aradan uzun süre geçtiyse kabul edilir
    if new.levels - old.levels > greatest(300, extract(epoch from now() - old.updated_at) / 4) then
      raise exception 'cok_hizli';
    end if;
    new.stars := greatest(new.stars, old.stars);
    new.levels := greatest(new.levels, old.levels);
    if old.week = wk then new.week := wk; new.week_base := old.week_base;
    else new.week := wk; new.week_base := old.stars; end if;
    -- toplu aktarım (20+ bölüm birden) haftalık listeye sayılmaz
    if new.levels - old.levels > 20 then new.week_base := new.week_base + (new.stars - old.stars); end if;
  end if;
  new.week_stars := greatest(0, new.stars - new.week_base);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists players_guard on public.players;
create trigger players_guard before insert or update on public.players for each row execute function public.players_guard();

alter table public.players enable row level security;
alter table public.saves enable row level security;

drop policy if exists "herkes okur" on public.players;
create policy "herkes okur" on public.players for select to anon, authenticated using (true);
drop policy if exists "kendini ekler" on public.players;
create policy "kendini ekler" on public.players for insert to authenticated with check ((select auth.uid()) = id);
drop policy if exists "kendini günceller" on public.players;
create policy "kendini günceller" on public.players for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "kendi kaydı" on public.saves;
create policy "kendi kaydı" on public.saves for all to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

grant select on public.players to anon, authenticated;
grant insert, update on public.players to authenticated;
grant select, insert, update on public.saves to authenticated;
create index if not exists players_stars on public.players (stars desc) where name is not null;
create index if not exists players_week on public.players (week, week_stars desc) where name is not null;

-- Uygunsuz ad bildirimleri (yalnızca panelden okunur)
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  reporter uuid not null default auth.uid() references auth.users on delete cascade,
  target uuid not null,
  name text not null check (char_length(name) <= 32),
  created_at timestamptz not null default now(),
  unique (reporter, target)
);
alter table public.reports enable row level security;
drop policy if exists "bildirim ekler" on public.reports;
create policy "bildirim ekler" on public.reports for insert to authenticated with check ((select auth.uid()) = reporter);
revoke all on public.reports from anon, authenticated;
grant insert on public.reports to authenticated;

-- Oyuncu kendi hesabını ve ona bağlı her şeyi siler
create or replace function public.delete_me() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;
