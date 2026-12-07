# Gargel & Gargel Advogados

Redesign institucional em português. A saída tem 20 páginas em HTML, com fontes e imagens locais. O JavaScript aprimora o menu móvel e o índice de áreas. Os guias interativos e as listas de documentos usam controles nativos do navegador.

## Abrir a prévia

Use Node.js 20 ou posterior. No terminal, dentro da pasta do projeto, execute:

```sh
node build.mjs
node preview.mjs
```

Abra a [prévia local](http://127.0.0.1:4177/) ou o [teste no subdiretório](http://127.0.0.1:4177/repositorio/). Pressione Ctrl+C para encerrar a prévia. O gerador e a prévia usam os módulos nativos do Node.js. Também é possível executar os mesmos comandos com `npm run build` e `npm run preview`.

Na demonstração, abra [Dúvidas do dia a dia](http://127.0.0.1:4177/#guias) para explorar as perguntas sobre TOI, pedido negado pelo INSS e rescisão trabalhista. O menu **Conteúdos** reúne os guias em `/artigos/`.

No VS Code, o **Go Live** da extensão Live Server abre a pasta `dist/` por meio da configuração em `.vscode/settings.json`. Gere o site com `node build.mjs` antes da primeira abertura e após alterações nos arquivos-fonte. Se o Live Server já estiver aberto, reinicie-o para aplicar a configuração.

## Atualizar o conteúdo

- `src/conteudo/escritorio.json` reúne apresentação, endereço e canais de atendimento.
- `src/conteudo/equipe.json` reúne biografias, nomes, inscrições na OAB/RJ e caminhos dos perfis.
- `src/conteudo/areas.json` reúne títulos, descrições, temas de atuação e caminhos das páginas de detalhe.
- `src/conteudo/guias.json` reúne as perguntas da inicial, artigos, fontes e listas interativas. Para relacionar um guia a uma área, use o identificador que consta em `areas.json`.
- `src/modelos.mjs` contém as estruturas das páginas, inclusive Conteúdos e Privacidade. `build.mjs` reúne títulos e descrições das páginas institucionais.
- `src/assets/` contém estilos, interações, fontes licenciadas e imagens. Os quatro retratos são WebP com as dimensões de origem. O monograma deriva do PNG publicado pelo escritório, com recorte das margens transparentes e aplicação do tom cobre.

Execute `node build.mjs` depois de alterar o conteúdo. Edite os arquivos em `src/`, pois o build escreve o resultado em `dist/`. Se remover uma página, gere em uma pasta `dist/` limpa antes de publicar.

## Hospedar no GitHub Pages após a aprovação

1. Execute o build. Use um repositório dedicado à Gargel & Gargel ou uma branch de publicação dedicada em um repositório escolhido pela cliente.
2. Envie o **conteúdo** de `dist/` à raiz da branch de publicação. Inclua o arquivo oculto `.nojekyll`.
3. Em **Settings → Pages**, use **Deploy from a branch**. Selecione a branch que recebeu os arquivos e a pasta **/(root)**.
4. Abra a URL indicada pelo GitHub. Para um site de projeto, a URL costuma seguir o formato `https://usuario.github.io/repositorio/`. Os links do site são relativos e o build é o mesmo para a raiz ou um subdiretório. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Referências e caminhos

O original usa marrom `#6a3c20`, cobre e preto, com um monograma formado por dois Gs e uma águia. O redesign retoma essa silhueta no cabeçalho e na abertura, transforma os arcos em molduras e usa papel claro para as seções editoriais. As fotografias de equipe foram reaproveitadas. A imagem institucional do original mostra uma composição com livros e uma estátua, sem identificação de um ambiente real do escritório. [Site original](https://www.gargel.com.br/)

| Caminho original | Caminho da proposta |
| --- | --- |
| `/` | `/` |
| `/inicio.php` (link antigo do menu) | `/` |
| `/quemsomos`, `/advogados`, `/areasdeatuacao`, `/artigos`, `/contato` | Mesmos diretórios, com barra final |
| `/advogados/{id}/*.html` e `/areasdeatuacao/{id}/*.html` | Mesmos dez caminhos, inclusive o espaço codificado em `advocacia_militar%C2%A0.html` |
| `/lgpd/Politica-de-Privacidade.html` | Mesmo caminho |
| `/privacidade` (rota legada com erro HTTP 500) | `/lgpd/Politica-de-Privacidade.html` |

Foram consultadas as fichas dos quatro profissionais, as seis páginas de atuação, a apresentação, o contato e a política de privacidade pela rota funcional. A página de notícias do original tinha categorias, sem itens publicados visíveis. O contato da proposta usa links diretos confirmados na fonte. O CEP exibido vem do texto institucional e diverge do CEP incorporado ao mapa do original.

## Aprovação para publicar

- Aprovar a direção visual, o uso público do monograma e dos retratos e o texto revisado. Confirmar a atualização das biografias, das titulações e dos vínculos profissionais. O site identifica os profissionais com suas inscrições individuais na OAB/RJ, conforme o original. Caso o escritório prefira mostrar também a inscrição da sociedade, fornecer o número oficial.
- Confirmar se o WhatsApp alternativo `(21) 97291-1590` segue ativo e qual CEP usar. O site original exibe `21710-232` no endereço e `21710-050` dentro do mapa.
- Aprovar a política de privacidade para a hospedagem escolhida, revisar os três guias e autorizar a publicação.

A proposta usa publicidade informativa, com identificação profissional, áreas de atuação e meios de contato. A revisão considerou as regras sobre veracidade, discrição, captação, comprovação de títulos, logomarca e imagens. [Provimento 205/2021 do CFOAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021) · [Código de Ética e Disciplina](https://www.oab.org.br/leisnormas/legislacao/resolucoes/02-2015) · [Redação atualizada do art. 44](https://www.oab.org.br/leisnormas/legislacao/resolucoes/07-2016)
