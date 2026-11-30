# Portal de Indicadores do DEPT

Porta de entrada única para os painéis do Looker Studio do Departamento Executivo da Escola Pública de Trânsito (DEPT) do DETRAN/PR. A página conta a história de como os dados saíram das planilhas e viraram painéis e, no fim, mostra os cards das divisões com os painéis de cada uma.

Link oficial: https://script.google.com/a/macros/detran.pr.gov.br/s/AKfycbzrDMkf91tuXL51i-DzFBQJJwJwxqf4XxrMcdAtKdrEQnzDmHu6XXPJ73JRwdqKbxy2/exec

Todo mundo do domínio vê o portal. O acesso a cada painel continua sendo controlado pelo compartilhamento do próprio Looker.

Até novembro de 2026 o portal era um site estático na Vercel, com os painéis escritos no código. O histórico dessa versão está na `main` antes do merge da branch `apps-script`.

## Regra dos cards

Cada painel pertence a uma divisão, escolhida no cadastro.

- As divisões com painel no ar dividem a linha de cima (uma, duas ou três por linha, sem sobrar card solto).
- O card DEPT fica sozinho embaixo, na largura toda.
- Divisão sem nenhum painel no ar não aparece.

Situação do painel:

| Na planilha | No portal | Aparece para todos? |
|---|---|---|
| Ativo | No ar | Sim |
| Em teste | Em teste (com selo) | Sim |
| Desativado | Fora do ar | Não. Só o admin vê, na tela Gerenciar painéis |

Nenhum painel é apagado. Tirar do ar só esconde do portal.

## Como usar (admin)

1. Abrir o portal. Quem está na aba `Admins` vê o botão **Gerenciar painéis** no topo.
2. **Novo painel**: preencher nome, o que ele mostra, tema (opcional), responsável, link do Looker (começando com `https://`), divisão e situação, e escolher o print.
3. **Editar**, **Tirar do ar** e **Colocar no ar** ficam em cada linha da lista.

Quem salvou vê a mudança na hora. Quem já estava com o portal aberto só vê depois de recarregar a página (F5).

### Print do painel

Uma captura de tela do painel aberto. Antes de enviar, a própria página reduz a imagem para no máximo 1200 px de largura (WebP), então pode escolher o print do tamanho que for.

O arquivo vai para a pasta **Portal de Indicadores - Prints**, criada pelo `setup()` na mesma pasta da planilha. Ao trocar o print, o antigo vai para a lixeira do Drive (dá para recuperar por 30 dias). O id do arquivo fica na coluna `Print` da aba `Paineis` e só muda pela tela.

### Incluir ou remover um admin

Na aba `Admins` da planilha, uma linha por e-mail institucional. Vale na próxima vez que a pessoa abrir o portal.

## Tema

O botão no topo deixa cada pessoa escolher Claro, Escuro ou Do sistema. A escolha fica salva no navegador dela. Mesmo padrão do Portal de Sistemas (`Docs_DIEDU/padroes/tema-claro-escuro.md`).

## Planilha

O script é vinculado a uma planilha com três abas, criadas pela função `setup()` (pode rodar de novo sem apagar nada):

| Aba | Colunas | Para que serve |
|---|---|---|
| `Paineis` | ID, Painel, Descrição, Tema, URL, Divisão, Responsável, Status, Print, Atualizado em, Atualizado por | Catálogo. Divisão e Status têm lista suspensa |
| `Divisoes` | Sigla, Cor | Ordem e cor de fundo dos cards |
| `Admins` | Email | Quem pode cadastrar e editar |

A cor dos cards precisa ser um tom escuro (texto branco por cima). Cores atuais, iguais às do Portal de Sistemas: DEPT `#0D2B45`, DCR `#005186`, DIEDU `#15346E`, DPE `#3F4E55`.

Para criar uma nova divisão: incluir a sigla em `DIVISOES` no `Config.gs` e uma linha na aba `Divisoes`.

## Código

```
src/
  Config.gs      divisões, status, abas e painéis iniciais (único lugar para mudar isso)
  Planilha.gs    setup, leitura e gravação do catálogo, pasta e upload dos prints
  Catalogo.gs    regra dos cards e leitura dos prints do Drive
  Acesso.gs      quem é admin
  Main.gs        doGet e a chamada de salvar da tela
  Index.html     tela inteira (HTML, CSS e JS, sem framework)
  Imagens.html   imagens do storytelling em base64 (gerado, não editar à mão)
  Logo.html      logo DETRAN/PR em base64 (mesma do Portal de Sistemas)
  LogoClara.html versão da logo para o tema escuro
  Teste.gs       testarPlanilha() mostra no log o que o portal enxerga
scripts/
  gerar_imagens.py   gera src/Imagens.html a partir de assets/images/story
assets/images/story/ originais das imagens do storytelling
```

A planilha é lida ao abrir a página e depois de salvar. Trocar de card, voltar e buscar acontecem no navegador. Os prints chegam logo depois que a página abre; até lá o card mostra uma capa com a cor da divisão.

Dentro do Apps Script a página roda num iframe, então links com `#` não rolam a página: os botões História e Painéis usam `scrollIntoView`.

### Trocar uma imagem do storytelling

Substituir o arquivo em `assets/images/story/` (mesmo nome) e rodar, da raiz do repo:

```
python scripts/gerar_imagens.py
```

Precisa do Pillow (`pip install pillow`).

## Publicar alterações

Enviar o código com `clasp push --force` e, no editor do Apps Script, criar uma **Nova versão** da implantação de produção (Implantar > Gerenciar implantações). Sem a nova versão, o link oficial continua na versão antiga.
