-- Bruscando: banco de dados no Supabase.
-- Como usar: Supabase > SQL Editor > New query > cole tudo > Run.
-- Pode rodar de novo sem medo: os comandos checam se já existe.

-- 1) Perfis: um por pessoa cadastrada (o login em si fica no Supabase Auth).
create table if not exists public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null,
  whatsapp text not null default '',
  foto_url text,
  criado_em timestamptz not null default now()
);

-- 2) Itens: os achados e perdidos.
create table if not exists public.itens (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('perdido', 'achado')),
  titulo text not null check (char_length(titulo) between 3 and 50),
  descricao text not null check (char_length(descricao) between 10 and 300),
  categoria text not null
    check (categoria in ('Documentos', 'Eletrônicos', 'Chaves', 'Pets', 'Roupas', 'Outros')),
  local text not null,
  latitude double precision,
  longitude double precision,
  foto_url text,
  status text not null default 'aberto' check (status in ('aberto', 'resolvido')),
  criado_em timestamptz not null default now(),
  usuario_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nome_contato text not null,
  whatsapp text not null
);

create index if not exists itens_criado_em_idx on public.itens (criado_em desc);

-- 3) Cria o perfil sozinho quando alguém se cadastra
--    (nome e WhatsApp vêm do cadastro, em raw_user_meta_data).
create or replace function public.criar_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (id, nome, whatsapp)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'nome', ''), 'Vizinho'),
    coalesce(new.raw_user_meta_data ->> 'whatsapp', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Só o gatilho usa essa função: ninguém precisa chamá-la pela API.
revoke execute on function public.criar_perfil() from public, anon, authenticated;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil();

-- 4) Segurança (RLS): quem pode o quê.
alter table public.perfis enable row level security;
alter table public.itens enable row level security;

-- Qualquer pessoa vê o mural e os perfis de quem publicou.
drop policy if exists "perfis visíveis" on public.perfis;
create policy "perfis visíveis" on public.perfis for select using (true);

drop policy if exists "dono altera o perfil" on public.perfis;
create policy "dono altera o perfil" on public.perfis
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "mural público" on public.itens;
create policy "mural público" on public.itens for select using (true);

-- Só quem está logado publica, e só em nome próprio.
drop policy if exists "logado publica" on public.itens;
create policy "logado publica" on public.itens
  for insert to authenticated with check (auth.uid() = usuario_id);

-- Só o dono marca como resolvido ou apaga.
drop policy if exists "dono altera o item" on public.itens;
create policy "dono altera o item" on public.itens
  for update to authenticated using (auth.uid() = usuario_id) with check (auth.uid() = usuario_id);

drop policy if exists "dono apaga o item" on public.itens;
create policy "dono apaga o item" on public.itens
  for delete to authenticated using (auth.uid() = usuario_id);

-- 5) Fotos: pasta pública "fotos". Cada pessoa mexe só na própria pasta (id dela).
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', true)
on conflict (id) do nothing;

drop policy if exists "fotos públicas" on storage.objects;
create policy "fotos públicas" on storage.objects
  for select using (bucket_id = 'fotos');

drop policy if exists "envia na própria pasta" on storage.objects;
create policy "envia na própria pasta" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "troca na própria pasta" on storage.objects;
create policy "troca na própria pasta" on storage.objects
  for update to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "apaga na própria pasta" on storage.objects;
create policy "apaga na própria pasta" on storage.objects
  for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
