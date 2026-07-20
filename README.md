# Portal de Indicadores — DEPT (DETRAN-PR)

Este é o front-end do **Portal de Indicadores** da Divisão de Educação para o Trânsito (DIEDU) / Departamento Executivo da Escola Pública de Trânsito (DEPT) do DETRAN-PR. 

O objetivo do projeto é centralizar e facilitar o acesso aos dashboards de gestão consolidados (via Google Looker Studio), apoiando o acompanhamento de ações, públicos e resultados da divisão.

---

## Funcionalidades

* **Centralização de Dashboards:** Acesso direto e organizado aos relatórios vitais da divisão.
* **Busca em Tempo Real:** Filtragem dinâmica dos painéis por nome diretamente na barra de pesquisa (Vanilla JS).
* **Métricas Animadas:** Contadores dinâmicos com suporte a acessibilidade (`prefers-reduced-motion`).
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
├── assets/                  # Imagens, logos e capturas de tela dos painéis
├── index.html               # Estrutura principal da página
├── style.css                # Estilizações globais e responsividade
├── script.js                # Lógica da barra de busca e animações das métricas
└── README.md                # Documentação do projeto