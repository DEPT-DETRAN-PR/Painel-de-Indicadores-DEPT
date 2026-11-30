// Configuração do portal. Único lugar para mudar divisões, status e abas.

const ABA_PAINEIS = 'Paineis';
const ABA_DIVISOES = 'Divisoes';
const ABA_ADMINS = 'Admins';

// Cada painel pertence a uma divisão (o card onde ele aparece).
const DIVISOES = ['DEPT', 'DCR', 'DIEDU', 'DPE'];

const STATUS = ['Ativo', 'Em teste', 'Desativado'];
const STATUS_VISIVEIS = ['Ativo', 'Em teste'];

const COLUNAS_PAINEIS = [
  'ID', 'Painel', 'Descrição', 'Tema', 'URL', 'Divisão', 'Responsável', 'Status',
  'Print', 'Atualizado em', 'Atualizado por',
];

// Cores iniciais dos cards. Depois do setup, valem as da aba Divisoes.
const CORES_INICIAIS = {
  DEPT: '#0D2B45',
  DCR: '#005186',
  DIEDU: '#15346E',
  DPE: '#3F4E55',
};

// Pasta do Drive onde ficam os prints (id guardado nas propriedades do script).
const NOME_PASTA_PRINTS = 'Portal de Indicadores - Prints';
const PROP_PASTA_PRINTS = 'PASTA_PRINTS';
// A tela já reduz o print antes de enviar; isto só barra arquivo fora do normal.
const TAMANHO_MAX_PRINT = 2 * 1024 * 1024;

// Painéis que já estavam no site da Vercel. Entram só se a aba Paineis estiver vazia.
const PAINEIS_INICIAIS = [
  {
    nome: 'Relatório de Alcance e Ações Educativas',
    descricao: 'Público atingido, campanhas, eventos e municípios alcançados pelas ações educativas de trânsito.',
    tema: 'Educação',
    url: 'https://datastudio.google.com/reporting/1ed833c2-02b8-4ea2-98a4-a0cd0fa837e9',
    divisao: 'DEPT',
  },
  {
    nome: 'Relatório de Viagens',
    descricao: 'Gastos, solicitações e ticket médio das viagens realizadas pelas equipes da divisão.',
    tema: 'Viagens',
    url: 'https://datastudio.google.com/reporting/471386fa-f688-4705-8188-9113b2f730d9',
    divisao: 'DEPT',
  },
  {
    nome: 'Pesquisa de Satisfação de Cursos e Palestras',
    descricao: 'Nota média, total de cursos avaliados e nível de satisfação dos participantes nas capacitações da DIEDU.',
    tema: 'Satisfação',
    url: 'https://datastudio.google.com/reporting/1b209ef4-a97b-45c9-a4d3-776e6230738c',
    divisao: 'DIEDU',
  },
];
