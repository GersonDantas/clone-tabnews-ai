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

Requer Node.js 20.9 ou superior.

```sh
npm install
npm run dev
```

Abra http://localhost:3000.

Para executar em produção:

```sh
npm run build
npm start
```
