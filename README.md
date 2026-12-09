# Catálogo de Livros

Catálogo de livros com frontend React + TypeScript (Vite) consumindo a API pública da Open Library.

## Estrutura

```
projeto-react-ts/
├── frontend/          # React + TS + Vite
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── FavoritosNav.tsx
│   │   │   ├── books/
│   │   │   │   ├── LivroCard.tsx
│   │   │   │   ├── LivroGrid.tsx
│   │   │   │   └── BuscaLivro.tsx
│   │   │   └── common/
│   │   │       └── Carregando.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Favoritos.tsx
│   │   │   └── DetalhesLivro.tsx
│   │   ├── services/
│   │   │   └── openLibraria.ts
│   │   ├── schemas/
│   │   │   └── livrosSchema.ts
│   │   ├── hooks/
│   │   │   ├── useLivros.ts
│   │   │   └── useFavoritos.ts
│   │   ├── types/
│   │   │   └── livros.ts
│   │   ├── utils/
│   │   │   └── importarLivros.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── package.json
│   └── Dockerfile
├── backend/           # Node.js + Fastify + TS
│   ├── src/
│   │   └── server.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Executar com Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- Postgres: localhost:5432

## Executar localmente

Backend:
```bash
cd backend
npm install
npm run dev
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Testes

```bash
cd frontend
npm run test
```
# projeto-openlibraly
