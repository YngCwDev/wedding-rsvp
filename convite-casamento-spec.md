# Convite de Casamento Digital — Especificação Técnica Completa

> Documento único cobrindo Design System, UX/Fluxo, Arquitetura, Estrutura de Pastas e Base de Dados.
> Stack: Next.js (App Router) + TypeScript + Tailwind + Supabase + Framer Motion.

---

## Índice

1. [Design System](#1-design-system)
2. [UX — Fluxo do Convidado](#2-ux--fluxo-do-convidado)
3. [UX — Fluxo do Admin](#3-ux--fluxo-do-admin)
4. [Arquitetura Geral](#4-arquitetura-geral)
5. [Estrutura de Pastas](#5-estrutura-de-pastas)
6. [Base de Dados](#6-base-de-dados)
7. [Segurança (RLS)](#7-segurança-rls)
8. [Setup & Deploy](#8-setup--deploy)

---

## 1. Design System

### 1.1 Conceito visual

Estética **vintage-moderna**: preto profundo, branco quase-osso, dourado como acento — nunca como cor dominante. Tipografia serifada para nomes/títulos (peso emocional), sans-serif fina para corpo de texto (legibilidade mobile). Muito espaço em branco (ou "em preto"), linhas finas douradas como separadores, sem sombras pesadas nem gradientes chamativos.

Referência de sensação: convite de papel gravado a relevo dourado, não "app de evento corporativo".

### 1.2 Paleta de cores

| Token       | Hex               | Uso                                              |
| ----------- | ----------------- | ------------------------------------------------ |
| `ink`       | `#0A0A0A`         | Fundo principal                                  |
| `ink-soft`  | `#141414`         | Fundo secundário (cards, secções alternadas)     |
| `bone`      | `#F5F1E8`         | Texto principal sobre fundo escuro               |
| `bone-dim`  | `#C9C4B8`         | Texto secundário/legendas                        |
| `gold`      | `#C9A227`         | Acentos, ícones, linhas, CTA                     |
| `gold-soft` | `#C9A22766` (40%) | Bordas, divisores subtis                         |
| `gold-deep` | `#9C7D1A`         | Hover states, texto sobre fundo claro            |
| `error`     | `#8B3A3A`         | Estados de erro (dessaturado, sem vermelho vivo) |

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        "ink-soft": "#141414",
        bone: "#F5F1E8",
        "bone-dim": "#C9C4B8",
        gold: "#C9A227",
        "gold-soft": "rgba(201,162,39,0.4)",
        "gold-deep": "#9C7D1A",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
};
```

### 1.3 Tipografia

| Elemento               | Fonte              | Peso                          | Tamanho (mobile / desktop) |
| ---------------------- | ------------------ | ----------------------------- | -------------------------- |
| Nomes do casal (cover) | Cormorant Garamond | 400, italic                   | 40px / 72px                |
| Títulos de secção      | Cormorant Garamond | 500                           | 28px / 40px                |
| Corpo de texto         | Inter              | 300–400                       | 16px / 18px                |
| Legendas / labels      | Inter              | 400, uppercase, tracking wide | 12px / 13px                |
| Data/hora destaque     | Cormorant Garamond | 300                           | 22px / 28px                |

Fontes via `next/font/google`: `Cormorant_Garamond` e `Inter`.

### 1.4 Componentes visuais recorrentes

- **Divisor dourado**: linha fina (`1px`) com pequeno ornamento central (◆ ou monograma das iniciais).
- **Monograma**: iniciais do casal entrelaçadas, usado no cover e no loading state.
- **Botão primário**: contorno dourado, fundo transparente, preenche a dourado no hover; texto uppercase com tracking.
- **Botão secundário** (recusar presença): contorno `bone-dim`, discreto.
- **Cards de secção**: sem bordas rígidas — separação por espaço + linha divisória, não por caixas.

### 1.5 Movimento (Framer Motion)

Princípios: **lento, suave, nunca chamativo**. Isto não é uma landing page de produto.

- `fade + translateY(40px)` ao entrar em viewport (`whileInView`, `once: true`, `amount: 0.3`).
- `duration: 0.8–1.2s`, `ease: 'easeOut'`.
- Cover: fade-in do fundo primeiro, depois nomes com leve stagger (0.2s entre elementos).
- Galeria: cada foto entra com pequeno delay incremental (stagger de 0.1s).
- Nunca usar bounce, spring exagerado, ou parallax agressivo — quebra a elegância.

### 1.6 Responsividade

Mobile-first assumido como prioridade absoluta (link abre via WhatsApp). Breakpoints Tailwind padrão (`sm`, `md`, `lg`), mas o design deve ser **perfeito em 375px de largura** antes de qualquer ajuste desktop. Desktop apenas centra o conteúdo numa coluna máxima de ~640px — não usar layouts multi-coluna largos, mantém a sensação de "pergaminho vertical".

---

## 2. UX — Fluxo do Convidado

```
Convidado recebe link via WhatsApp
        │
        ▼
  /convite/[code]
        │
        ▼
┌───────────────────────────────────────┐
│ 1. CAPA (full screen, 100vh)           │
│    Nomes do casal + data + monograma   │
│    Scroll hint (seta subtil)           │
├───────────────────────────────────────┤
│ 2. HISTÓRIA                            │
│    Texto narrativo ou mini-timeline    │
├───────────────────────────────────────┤
│ 3. GALERIA                             │
│    Grid ou carrossel de fotos          │
├───────────────────────────────────────┤
│ 4. DETALHES DO EVENTO                  │
│    Data, hora, local, botão "Ver mapa" │
├───────────────────────────────────────┤
│ 5. MENSAGEM FINAL PERSONALIZADA        │
│    "Querido(a) {{guest_name}}, ..."    │
├───────────────────────────────────────┤
│ 6. RSVP                                │
│    - Se status já respondido → mostra  │
│      resumo + opção "alterar resposta" │
│    - Se pendente → formulário:         │
│      • Confirmar / Recusar             │
│      • Nº acompanhantes (se liberal)   │
│      • Observações (alergias, etc.)    │
│      • Submeter → feedback visual      │
└───────────────────────────────────────┘
```

Regras de UX importantes:

- Se `type = 'fechado'`, o campo de nº de acompanhantes não aparece — mostra-se apenas o texto "Este convite é para {{max_guests}} pessoa(s)".
- Se `type = 'liberal'`, mostra um stepper numérico (1 a `max_guests`, ou sem limite superior se `max_guests` for null).
- Depois de submeter, a secção RSVP transforma-se num estado de confirmação (não some — mostra "✓ Resposta registada" com opção discreta de editar).
- Código inválido → página 404 estilizada na mesma identidade visual (não o 404 genérico do Next.js).

---

## 3. UX — Fluxo do Admin

```
/admin/login
     │ (email + password via Supabase Auth)
     ▼
/admin/dashboard
     │
     ├── Cards de estatística
     │     • Total de convites
     │     • Confirmados / Pendentes / Recusados
     │     • Total de pessoas confirmadas (soma num_guests)
     │
     ├── /admin/convites (tabela)
     │     • Filtro por estado
     │     • Busca por nome
     │     • Coluna: nome, código, estado, nº pessoas, ações
     │     • Ação: copiar link, ver observações, editar
     │
     └── /admin/convites/novo
           • Formulário de criação
           • Gera code automaticamente
           • Preview do link gerado + botão copiar
```

Detalhe importante: o admin edita a **mensagem-modelo e dados do evento** ao nível do `couple` (uma vez só), não por convite — o convite só herda nome do convidado, tipo e limite de acompanhantes. Isto evita repetição de dados do evento em cada linha.

---

## 4. Arquitetura Geral

```
┌─────────────────────────────────────────────────────────┐
│                        Vercel Edge                       │
│  ┌───────────────────────┐   ┌─────────────────────────┐│
│  │  Rotas públicas         │   │  Rotas admin (protegidas)││
│  │  /convite/[code]        │   │  /admin/**               ││
│  │  Server Component        │   │  middleware.ts checa      ││
│  │  → RPC get_invite_by_code│   │  sessão Supabase          ││
│  └───────────┬───────────┘   └────────────┬────────────┘│
└──────────────┼──────────────────────────────┼─────────────┘
               │                              │
               ▼                              ▼
      ┌─────────────────────────────────────────────┐
      │                Supabase                       │
      │  Postgres (couples, invites, rsvps)          │
      │  Auth (email/password, só para casal)        │
      │  Storage (fotos: cover + galeria)            │
      │  RLS + função RPC security definer            │
      └─────────────────────────────────────────────┘
```

Princípios de arquitetura:

- **Server Components por defeito** — a página do convidado é renderizada no servidor, o `code` nunca expõe queries diretas à tabela (usa RPC `security definer`).
- **Server Actions** para mutações (criar convite, submeter RSVP) — evita API routes manuais onde não é necessário.
- **Client Components** apenas onde há interatividade: formulário RSVP, animações Framer Motion, tabela admin com filtros.
- **Storage**: bucket `wedding-photos` no Supabase Storage, público para leitura, upload restrito a utilizadores autenticados.

---

## 5. Estrutura de Pastas

```
wedding-invite/
├── app/
│   ├── admin/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── convites/
│   │   │   ├── page.tsx
│   │   │   ├── novo/page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── evento/
│   │   │   └── page.tsx              # edita dados do couple (mensagem, fotos, local)
│   │   └── layout.tsx                # valida sessão, redireciona se não autenticado
│   ├── convite/
│   │   └── [code]/
│   │       ├── page.tsx
│   │       └── not-found.tsx         # 404 estilizado
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── admin/
│   │   ├── InviteForm.tsx
│   │   ├── InviteTable.tsx
│   │   ├── StatsCards.tsx
│   │   └── CoupleSettingsForm.tsx
│   ├── guest/
│   │   ├── CoverSection.tsx
│   │   ├── StorySection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── EventDetailsSection.tsx
│   │   ├── FinalMessageSection.tsx
│   │   ├── RsvpForm.tsx
│   │   └── ScrollHint.tsx
│   └── ui/                           # Button, Input, Card, Stepper, Badge
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── actions/
│   │   ├── invites.ts
│   │   ├── rsvp.ts
│   │   └── couple.ts
│   └── utils/
│       ├── nanoid.ts
│       ├── template.ts               # interpola {{nome_convidado}} etc.
│       └── validators.ts             # zod schemas
├── types/
│   └── database.types.ts             # gerado via `supabase gen types`
├── middleware.ts
├── .env.local
└── package.json
```

---

## 6. Base de Dados

### 6.1 Diagrama de entidades

```
couples (1) ──────< (N) invites (1) ──────< (1) rsvps
   │
   └── auth_user_id → auth.users (Supabase Auth)
```

### 6.2 Tabela `couples`

Um registo por casamento (permite evoluir para SaaS multi-casal no futuro sem refactor).

| Coluna             | Tipo                     | Notas                                                          |
| ------------------ | ------------------------ | -------------------------------------------------------------- |
| `id`               | `uuid` PK                | `gen_random_uuid()`                                            |
| `auth_user_id`     | `uuid` FK → `auth.users` | dono do convite                                                |
| `bride_name`       | `text`                   |                                                                |
| `groom_name`       | `text`                   |                                                                |
| `story`            | `text`                   | narrativa livre                                                |
| `cover_photo_url`  | `text`                   | Supabase Storage                                               |
| `gallery_urls`     | `text[]`                 | array de URLs                                                  |
| `event_date`       | `timestamptz`            |                                                                |
| `event_location`   | `text`                   | nome do local                                                  |
| `event_address`    | `text`                   | morada completa                                                |
| `map_url`          | `text`                   | link Google Maps (opcional)                                    |
| `message_template` | `text`                   | com placeholders `{{nome_convidado}}`, `{{data}}`, `{{local}}` |
| `created_at`       | `timestamptz`            | default `now()`                                                |

### 6.3 Tabela `invites`

| Coluna       | Tipo                  | Notas                                                            |
| ------------ | --------------------- | ---------------------------------------------------------------- |
| `id`         | `uuid` PK             |                                                                  |
| `couple_id`  | `uuid` FK → `couples` | `on delete cascade`                                              |
| `code`       | `text` UNIQUE         | nanoid, 8 chars, alfabeto sem ambiguidade                        |
| `guest_name` | `text`                | pode ser nome de família ("Família Machava")                     |
| `type`       | `text` CHECK          | `'liberal' \| 'fechado'`                                         |
| `max_guests` | `int`                 | limite (fechado) ou teto opcional (liberal)                      |
| `status`     | `text` CHECK          | `'pendente' \| 'confirmado' \| 'recusado'`, default `'pendente'` |
| `created_at` | `timestamptz`         |                                                                  |

### 6.4 Tabela `rsvps`

| Coluna          | Tipo                         | Notas                             |
| --------------- | ---------------------------- | --------------------------------- |
| `id`            | `uuid` PK                    |                                   |
| `invite_id`     | `uuid` FK → `invites` UNIQUE | 1:1 com convite                   |
| `confirmed`     | `boolean`                    | true = vai, false = não vai       |
| `num_guests`    | `int`                        | default 1                         |
| `dietary_notes` | `text`                       | opcional                          |
| `message`       | `text`                       | opcional, mensagem livre ao casal |
| `responded_at`  | `timestamptz`                | default `now()`                   |

### 6.5 DDL completo

```sql
-- Extensão necessária para gen_random_uuid()
create extension if not exists pgcrypto;

create table couples (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid references auth.users(id) not null,
  bride_name text not null,
  groom_name text not null,
  story text,
  cover_photo_url text,
  gallery_urls text[] default '{}',
  event_date timestamptz not null,
  event_location text not null,
  event_address text,
  map_url text,
  message_template text not null,
  created_at timestamptz default now()
);

create table invites (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid references couples(id) on delete cascade not null,
  code text unique not null,
  guest_name text not null,
  type text not null check (type in ('liberal', 'fechado')),
  max_guests int default 1,
  status text not null default 'pendente' check (status in ('pendente','confirmado','recusado')),
  created_at timestamptz default now()
);

create table rsvps (
  id uuid primary key default gen_random_uuid(),
  invite_id uuid references invites(id) on delete cascade not null unique,
  confirmed boolean not null,
  num_guests int not null default 1,
  dietary_notes text,
  message text,
  responded_at timestamptz default now()
);

create index idx_invites_code on invites(code);
create index idx_invites_couple on invites(couple_id);
create index idx_invites_status on invites(status);
```

### 6.6 Função RPC para leitura pública segura

```sql
create or replace function get_invite_by_code(invite_code text)
returns table (
  id uuid, guest_name text, type text, max_guests int, status text,
  bride_name text, groom_name text, story text, cover_photo_url text,
  gallery_urls text[], event_date timestamptz, event_location text,
  event_address text, map_url text, message_template text
)
language sql security definer as $$
  select i.id, i.guest_name, i.type, i.max_guests, i.status,
         c.bride_name, c.groom_name, c.story, c.cover_photo_url,
         c.gallery_urls, c.event_date, c.event_location,
         c.event_address, c.map_url, c.message_template
  from invites i
  join couples c on c.id = i.couple_id
  where i.code = invite_code;
$$;
```

### 6.7 View de estatísticas (usada no dashboard admin)

```sql
create or replace view invite_stats as
select
  couple_id,
  count(*) as total,
  count(*) filter (where status = 'confirmado') as confirmados,
  count(*) filter (where status = 'pendente') as pendentes,
  count(*) filter (where status = 'recusado') as recusados,
  coalesce(sum(r.num_guests) filter (where i.status = 'confirmado'), 0) as total_pessoas_confirmadas
from invites i
left join rsvps r on r.invite_id = i.id
group by couple_id;
```

---

## 7. Segurança (RLS)

```sql
alter table couples enable row level security;
alter table invites enable row level security;
alter table rsvps enable row level security;

-- Casal só acede aos seus próprios dados
create policy "couple_owns_data" on couples
  for all using (auth.uid() = auth_user_id);

create policy "couple_manages_own_invites" on invites
  for all using (
    couple_id in (select id from couples where auth_user_id = auth.uid())
  );

-- Casal lê as RSVPs dos seus convites
create policy "couple_reads_rsvps" on rsvps
  for select using (
    invite_id in (
      select i.id from invites i
      join couples c on c.id = i.couple_id
      where c.auth_user_id = auth.uid()
    )
  );

-- Convidado anónimo pode inserir a sua própria resposta
create policy "anyone_can_insert_rsvp" on rsvps
  for insert with check (true);

-- Convidado NÃO tem policy de SELECT direto em invites/couples —
-- a leitura pública passa exclusivamente pela função RPC (security definer),
-- que corre com privilégios do owner da função, ignorando RLS de propósito.
```

Nota de segurança: como `get_invite_by_code` é `security definer`, ela contorna RLS deliberadamente — é o único ponto de leitura pública permitido. Isto evita ter de criar uma policy `select using (true)` em `invites`, que exporia todos os convites via `supabase.from('invites').select()` direto do cliente.

---

## 8. Setup & Deploy

### 8.1 Instalação

```bash
npx create-next-app@latest wedding-invite --typescript --tailwind --app
cd wedding-invite
npm install @supabase/supabase-js @supabase/ssr framer-motion nanoid zod
```

### 8.2 Variáveis de ambiente

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=   # apenas server-side, nunca no client
```

### 8.3 Passos no Supabase

1. Criar projeto novo.
2. Correr o DDL da secção 6.5 no SQL Editor.
3. Criar a função RPC (secção 6.6) e a view (6.7).
4. Aplicar as policies RLS (secção 7).
5. Criar bucket de Storage `wedding-photos` (público para leitura).
6. Ativar Auth com provider Email/Password (desligar confirmação de email se se quiser onboarding instantâneo, ou manter ligado por segurança).
7. Gerar tipos TypeScript: `supabase gen types typescript --project-id <id> > types/database.types.ts`.

### 8.4 Deploy

- **Vercel**: conectar o repositório, adicionar as env vars no dashboard do projeto.
- **Supabase**: corre à parte, free tier cobre confortavelmente um único casamento (500MB DB, 1GB Storage, 50k MAUs).
- Domínio: pode usar subdomínio Vercel (`nome-do-casal.vercel.app`) ou domínio próprio — dado que o link vai por WhatsApp, um domínio curto e memorável ajuda (`casamento.exemplo.com`).

---

https://www.instagram.com/reel/DY2pdmDoAca/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==

_Fim do documento._
