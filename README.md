# clone-tabnews-ai

Implementação do TabNews para o curso.dev utilizando agentes de IA.

Página em construção com Next.js 16, App Router, JavaScript e CSS.
Consulta a API pública do TabNews no servidor a cada acesso, sem cache,
para mostrar o total de conteúdos publicados. Se a API falhar ou demorar
mais de 8 segundos, exibe uma mensagem de indisponibilidade.
O conteúdo principal aparece enquanto o total carrega via streaming com
`Suspense`, com espaço reservado para evitar saltos no layout.
Uma animação de `react-confetti` roda uma vez ao carregar, respeitando
a preferência de movimento reduzido do visitante. A biblioteca de animação
é carregada sob demanda apenas quando os confetes serão exibidos.

Requer Node.js 20.9 ou superior e Docker (para o PostgreSQL local).

```sh
npm install
npm run services:up
npm run dev
```

Abra http://localhost:3000.

## Banco de dados local (PostgreSQL)

O PostgreSQL local roda via Docker Compose (`infra/compose.yaml`) usando as
credenciais de desenvolvimento definidas em `.env.development`.

- `npm run services:up` — sobe o container do PostgreSQL em segundo plano
- `npm run services:stop` — para o container mantendo o estado
- `npm run services:down` — remove o container (o volume `postgres_data` preserva os dados; use `docker compose -f infra/compose.yaml down -v` para apagá-los)

## API e testes

- `GET /api/v1/status` retorna a data/hora atual (`updated_at`) e informações em tempo real do PostgreSQL (`version`, `max_connections` e `opened_connections`).
- `npm test` gera o build de produção e executa os testes E2E com Vitest acessando o servidor Next.js e o PostgreSQL reais (certifique-se de rodar `npm run services:up` antes).

Para executar em produção:

```sh
npm run build
npm start
```
