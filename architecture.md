# Arquitetura — catálogo centralizado

## Direção escolhida

A loja permanece um site estático servido pelo Cloudflare Pages. O catálogo passa a ser lido e administrado por uma Pages Function em `/api/products`, usando uma tabela D1 vinculada como `DB`.

## Componentes

- Frontend público: `index.html`, preservando o visual e as rotas dos convites.
- Painel: `admin/index.html`, sem senha embutida; o controle de acesso será feito externamente pelo Cloudflare Access em `/admin/*`.
- API: `functions/api/products.js`, com GET público e POST/PUT/DELETE administrativos.
- Banco: `schema.sql`, tabela `products`, com JSON em `features`.
- Migração: `catalogo-magaki-convites.json` permanece como fallback até o banco ser provisionado e populado.

## Segurança

A API não usa senha no cliente. O Cloudflare Access autentica o painel e encaminha as requisições autenticadas. A função deve aceitar escrita apenas quando o painel estiver protegido por Access; a ativação da política será validada antes da publicação.

## Compatibilidade e fallback

Enquanto `DB` não estiver disponível, GET/POST retornam uma mensagem operacional clara e o frontend público continua usando o JSON existente. Depois da migração, o JSON continua como cópia de segurança, mas o banco será a fonte principal.

## Design

Reutilizar a linguagem visual existente: dark editorial, dourado e rosa, cartões arredondados, foco mobile e microcopy em português brasileiro. O painel é uma ferramenta administrativa e prioriza clareza, estados de carregamento e mensagens de erro.
