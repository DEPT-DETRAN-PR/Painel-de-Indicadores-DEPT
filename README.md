# Portal de Indicadores — DEPT (DETRAN-PR)

Este é o front-end do **Portal de Indicadores** do Departamento Executivo da Escola Pública de Trânsito (DEPT) do DETRAN-PR.

O objetivo do projeto é centralizar e facilitar o acesso aos dashboards de gestão consolidados (via Google Looker Studio), apoiando o acompanhamento de ações, públicos e resultados do departamento.

---

## Funcionalidades

* **Centralização de Dashboards:** Acesso direto e organizado aos relatórios vitais da divisão.
* **Busca em Tempo Real:** Filtragem dinâmica dos painéis por nome diretamente na barra de pesquisa (Vanilla JS).
* **Storytelling com Revelação por Scroll:** Conteúdo entra em cena conforme o usuário rola a página (`IntersectionObserver`), com suporte a acessibilidade (`prefers-reduced-motion`).
* **Design Responsivo:** Interface otimizada para Desktop, Tablets e Smartphones, seguindo a identidade visual oficial baseada no portal do DETRAN-PR.

---

## Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando tecnologias web nativas (**Vanilla Architecture**), garantindo máxima performance, leveza e facilidade de hospedagem:

* **HTML5:** Estruturação semântica e acessível.
* **CSS3:** Layout moderno utilizando Flexbox, Grid, Variáveis CSS (Custom Properties) e Media Queries para responsividade.
* **JavaScript (ES5+):** Manipulação de DOM nativa para filtragem de painéis e revelação de conteúdo ao rolar a página (via `IntersectionObserver`), sem dependência de frameworks ou bibliotecas externas (como jQuery).

---

## Estrutura de Arquivos

```text
├── assets/
│   ├── logo.png / logo-header.png   # Logo oficial e versão recortada p/ o header
│   └── images/
│       ├── story/                   # Ilustrações e capturas usadas na narrativa
│       └── dashboards/              # Capturas reais dos painéis do Portal
├── css/
│   ├── main.css                     # Ponto de entrada (@import de todo o resto)
│   ├── base/                        # Reset, variáveis, tipografia, layout
│   ├── components/                  # Botão, badge, card, section-header, mockup do dashboard
│   └── sections/                    # Header, hero, storytelling, portal, footer
├── js/
│   └── main.js                      # Busca dos painéis + revelação por scroll
├── docs/                            # Documentação de produto (visão, arquitetura, storyboard, componentes, animações)
├── index.html                       # Estrutura principal da página
└── README.md                        # Documentação do projeto
```