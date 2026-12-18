// Conteúdo da "Cartilha da jornada 5x2" (Sindetur-SP, dezembro de 2026).
// Usado pela página /escala-5x2 e pelo pop-up da Home.

export const cartilha5x2 = {
  titulo: "Cartilha da jornada 5x2",
  subtitulo: "O que muda nas empresas de turismo a partir de 16 de dezembro de 2026",
  publico: "Orientações às empresas associadas ao Sindetur-SP",
  rota: "/escala-5x2",
  url: "/materiais/cartilha-jornada-5x2-sindetur-sp.pdf",
  arquivo: "Cartilha-Jornada-5x2-Sindetur-SP.pdf",
  paginas: 14,
  tamanho: "236 KB",
};

export const resumoNumeros = [
  { valor: "42 h", legenda: "limite semanal de 16/12/2026 a 15/12/2027" },
  { valor: "2 dias", legenda: "de repouso remunerado por semana" },
  { valor: "40 h", legenda: "limite semanal a partir de 16/12/2027" },
];

export const introducao = [
  "A partir de 16 de dezembro de 2026, vale em todo o país a nova jornada de trabalho criada pela Emenda Constitucional nº 141/2026. O limite semanal cai de 44 para 42 horas e todo empregado passa a ter dois dias de repouso remunerado por semana. Como sobram cinco dias de trabalho, a nova regra ficou conhecida como jornada 5x2. Em 16 de dezembro de 2027, o limite cai mais uma vez, para 40 horas.",
  "A Emenda fixou os limites, mas deixou para as convenções coletivas a forma de distribuir as horas e de organizar as escalas. Por isso, parte das regras depende da convenção que se aplica à empresa.",
];

export const tabelaLei = {
  colunas: ["Período", "Limite semanal", "Repouso semanal", "Divisor do salário-hora"],
  linhas: [
    ["Até 15/12/2026", "44 horas", "1 dia", "220"],
    ["De 16/12/2026 a 15/12/2027", "42 horas", "2 dias", "210"],
    ["A partir de 16/12/2027", "40 horas e 8 horas por dia", "2 dias", "200"],
  ],
};

export const pontosLei = [
  {
    titulo: "Sem redução de salário",
    texto:
      "A redução da jornada e o segundo repouso valem para os contratos em vigor e não permitem reduzir o salário, nem de forma proporcional. Os pisos também ficam preservados.",
  },
  {
    titulo: "O valor da hora sobe",
    texto:
      "Como o salário mensal continua o mesmo e as horas diminuem, o salário-hora passa a ser calculado pelo divisor 210 e, depois, pelo divisor 200. Isso afeta o valor das horas extras e do adicional noturno.",
  },
  {
    titulo: "Dois repousos de 24 horas",
    texto:
      "Cada repouso tem 24 horas consecutivas. Os dois dias podem ser seguidos ou separados, e um deles deve cair preferencialmente no domingo.",
  },
  {
    titulo: "Quem já trabalha 40 horas ou menos",
    texto:
      "A jornada não é reduzida na mesma proporção. O empregado mantém a jornada que tinha e ganha o segundo repouso.",
  },
  {
    titulo: "A semana vai de segunda a domingo",
    texto: "É assim que se contam as horas e os repousos para fins de pagamento.",
  },
];

export const baseLegal =
  "Base: Emenda Constitucional nº 141/2026, arts. 2º, 4º e 6º; Decreto nº 13.173/2026, art. 5º; Portaria MTE nº 2.041/2026, arts. 4º, 6º, 10 e 12, § 4º.";

export const convencoes = [
  {
    id: "capital",
    nucleo: "Capital (Setetur)",
    sindicatos: "Setetur",
    aplicacao:
      "Municípios da lista A do Anexo da cartilha. Além da convenção, vale o termo aditivo assinado em 14/12/2026.",
  },
  {
    id: "fethesp",
    nucleo: "Núcleo FETHESP",
    sindicatos: "FETHESP e sindicatos de Araçatuba, Guarulhos e Votuporanga",
    aplicacao: "Municípios das listas B1 a B4 do Anexo da cartilha.",
  },
  {
    id: "interior",
    nucleo: "Interior",
    sindicatos:
      "Sindicatos de Bauru, Campinas, Presidente Prudente, Rio Claro, São José do Rio Preto, São José dos Campos e Sorocaba",
    aplicacao: "Municípios das listas C1 a C7 do Anexo da cartilha.",
  },
];

export const nucleos = ["Capital (Setetur)", "Núcleo FETHESP", "Interior"];

export const comparativoNucleos = [
  {
    tema: "Distribuição das 42 horas",
    valores: [
      "Cinco dias, com até 8h24 por dia.",
      "Cinco dias, com até 8h24 por dia.",
      "Cinco dias, de forma uniforme ou diferenciada.",
    ],
  },
  {
    tema: "Dia de trabalho mais longo",
    valores: [
      "Até 9 horas, por acordo individual escrito (termo aditivo).",
      "A convenção não traz regra própria. Ver a pergunta 5 da cartilha.",
      "Até 10 horas, pela própria convenção, com 11 horas de intervalo entre uma jornada e outra.",
    ],
  },
  {
    tema: "Segundo repouso compensado em outra semana do mês",
    valores: [
      "Só nas escalas de revezamento das empresas de funcionamento contínuo.",
      "Só nas escalas de revezamento das empresas de funcionamento contínuo.",
      "Permitido em caráter excepcional, com necessidade operacional comprovada (escalas, plantões, feiras, eventos, embarques, grupos).",
    ],
  },
  {
    tema: "Escala mista até 15/12/2027",
    valores: [
      "Uma semana 6x1 (até 8 horas) seguida de uma 4x3 (até 9 horas). Demais semanas em 5x2.",
      "Mesma regra da capital.",
      "Mesma regra da capital.",
    ],
  },
  {
    tema: "Aviso das escalas",
    valores: [
      "10 dias de antecedência.",
      "10 dias de antecedência.",
      "7 dias de antecedência, com demonstrativo individual dos repousos.",
    ],
  },
  {
    tema: "Viagens com grupos",
    valores: [
      "Repousos antecipados ou concentrados após o retorno, no mês. Retorno no fim do mês: até a primeira quinzena seguinte.",
      "Mesma regra da capital.",
      "Repousos antecipados ou concentrados após o retorno, dentro do mesmo mês.",
    ],
  },
  {
    tema: "Teleatendimento (Anexo II da NR-17)",
    valores: [
      "36 horas semanais e 7h12 por dia até 15/12/2027. Regras no termo aditivo.",
      "Não há cláusula específica na convenção.",
      "36 horas semanais e 7h12 por dia até 15/12/2027, com compensação mensal.",
    ],
  },
  {
    tema: "Data-base",
    valores: [
      "1º de setembro a partir de 2027.",
      "1º de setembro a partir de 2027.",
      "1º de novembro.",
    ],
  },
];

export const passoAPasso = [
  "Identifique a convenção aplicável a cada estabelecimento.",
  "Redesenhe as escalas para cinco dias de trabalho e dois repousos por semana, com no máximo 42 horas.",
  "Comunique os novos horários aos empregados por escrito e atualize a jornada no e-Social.",
  "Ajuste a folha de pagamento ao divisor 210 no cálculo do salário-hora.",
  "Formalize por escrito o que depende de acordo: distribuição diferente das horas, banco de horas, redução de intervalo e jornada 12x36.",
  "Se a empresa funciona de forma contínua, divulgue as escalas com a antecedência exigida pela convenção e registre os repousos no controle de ponto.",
  "Revise os acordos individuais de compensação do sábado que existiam antes de 16/12/2026.",
  "Anote na agenda a data de 16/12/2027, quando a jornada cai para 40 horas e 8 horas por dia.",
];

export const conteudoCompleto = [
  "Exemplos de como montar a semana",
  "Regras da jornada 12x36 e do teleatendimento",
  "18 perguntas e respostas das empresas associadas",
  "Lista de municípios abrangidos por cada convenção",
];

export const avisoLegal =
  "Material de caráter informativo, elaborado pelo Sindetur-SP em dezembro de 2026. Resume as regras da Emenda Constitucional nº 141/2026 e das Convenções Coletivas de Trabalho 2026/2028 e não substitui a leitura da convenção aplicável a cada empresa.";
