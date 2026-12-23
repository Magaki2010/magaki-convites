# Requisitos — catálogo centralizado Magaki Convites

- A loja pública e as rotas dos convites Evelly e Raissa devem continuar acessíveis.
- O cadastro em `/admin/` não pode depender de `localStorage`.
- Produtos cadastrados devem ser persistidos em banco centralizado e aparecer no catálogo público em outros dispositivos.
- O acesso a `/admin/*` será protegido por Cloudflare Access; não manter senha fixa no JavaScript.
- O catálogo público deve consultar a API centralizada e manter fallback temporário para `catalogo-magaki-convites.json` durante a migração.
- Operações administrativas necessárias: listar, criar, editar, excluir e publicar/rascunhar produtos.
- Dados existentes do catálogo devem ser preservados e migrados para o banco.
- A publicação em produção só deve ocorrer depois de testar API, painel, loja e as três rotas públicas.
- GitHub Pages deve permanecer como origem de segurança até a validação final do Cloudflare Pages.
