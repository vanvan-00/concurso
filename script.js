/* ====================================================
   SIMULADOR INSS — CEBRASPE
   script.js — Banco de Questões + Lógica do App
==================================================== */

// ============================================================
// BANCO DE QUESTÕES — 50 questões organizadas por matéria
// Para adicionar questões, basta incluir novos objetos no array.
// ============================================================
const QUESTIONS = [
  // ───────────────────────────────────────────────────────
  // SEGURIDADE SOCIAL / DIREITO PREVIDENCIÁRIO — 15 questões
  // ───────────────────────────────────────────────────────
  {
    id: 1,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "De acordo com a Constituição Federal de 1988, a seguridade social compreende um conjunto integrado de ações de iniciativa dos poderes públicos e da sociedade, destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 194 da CF/88: a seguridade social compreende exatamente o tripé saúde, previdência social e assistência social, sendo organizada por iniciativa dos Poderes Públicos e da sociedade."
  },
  {
    id: 2,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O financiamento da seguridade social é feito exclusivamente pelos trabalhadores e pelos empregadores, não havendo qualquer participação da União no custeio do sistema.",
    answer: false,
    comment: "<strong>ERRADO.</strong> Art. 195 da CF/88: a seguridade social é financiada por toda a sociedade, de forma direta e indireta, mediante recursos dos orçamentos da União, dos estados, do DF e dos municípios, e também pelas contribuições sociais dos trabalhadores e empregadores."
  },
  {
    id: 3,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "Segundo a Lei 8.213/1991, o segurado facultativo é aquele que, sem exercer atividade remunerada, se filia ao Regime Geral de Previdência Social (RGPS) mediante contribuição.",
    answer: true,
    comment: "<strong>CERTO.</strong> O segurado facultativo é exatamente a pessoa maior de 16 anos que não exerce atividade remunerada obrigatoriamente vinculada ao RGPS, mas que opta por se filiar voluntariamente mediante contribuição (art. 13, V, da Lei 8.213/91)."
  },
  {
    id: 4,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "A carência exigida para a concessão da aposentadoria por incapacidade permanente (antiga aposentadoria por invalidez) é de 24 contribuições mensais, sem qualquer exceção.",
    answer: false,
    comment: "<strong>ERRADO.</strong> A carência é de 12 contribuições mensais (art. 25, I, Lei 8.213/91). Ademais, há exceções: a incapacidade decorrente de acidente de qualquer natureza, doença profissional ou doenças especificadas em lista do INSS dispensam carência."
  },
  {
    id: 5,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O salário-maternidade é devido à segurada da previdência social, sendo seu valor, no caso de empregada, equivalente à sua remuneração integral durante 120 dias.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 72 da Lei 8.213/91: o salário-maternidade para a segurada empregada consiste em uma renda mensal igual à sua remuneração integral pelo período de 120 dias. Para as demais categorias, o cálculo varia."
  },
  {
    id: 6,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O auxílio-acidente é um benefício substitutivo da remuneração do trabalhador, pago enquanto ele se encontrar incapacitado para o trabalho em razão de acidente de qualquer natureza.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O auxílio-acidente não é substitutivo do salário — é cumulável com a remuneração do trabalho. Trata-se de indenização paga ao segurado que sofreu acidente e ficou com sequela definitiva que reduz sua capacidade laborativa, mas não o impede de trabalhar (art. 86, Lei 8.213/91)."
  },
  {
    id: 7,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "A pensão por morte será devida ao cônjuge, ao companheiro e aos dependentes do segurado falecido, inclusive aposentado, não havendo carência para esse benefício.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 26, I, da Lei 8.213/91: a pensão por morte independe de carência, sendo devida a partir da data do óbito quando requerida até 90 dias depois, ou da data do requerimento, se além desse prazo."
  },
  {
    id: 8,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O segurado especial, categoria que inclui o trabalhador rural em regime de economia familiar, tem direito a benefícios de valor equivalente a um salário mínimo, desde que comprove o efetivo recolhimento de contribuições mensais.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O segurado especial não precisa comprovar contribuições mensais — ele comprova o exercício da atividade rural pelo período equivalente à carência (art. 39, Lei 8.213/91). A contribuição facultativa pode elevá-lo a uma categoria diferente, mas não é obrigatória para o benefício no valor de um salário mínimo."
  },
  {
    id: 9,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "Nos termos da EC 103/2019 (Reforma da Previdência), a idade mínima para aposentadoria pelo RGPS passou a ser de 65 anos para homens e 62 anos para mulheres.",
    answer: true,
    comment: "<strong>CERTO.</strong> A EC 103/2019 estabeleceu a idade mínima de 65 anos para homens e 62 anos para mulheres no RGPS, com exigência de 20 anos de contribuição para homens e 15 anos para mulheres na regra permanente."
  },
  {
    id: 10,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O período de graça é aquele em que o segurado mantém a qualidade de segurado do RGPS mesmo sem efetuar contribuições, podendo variar entre 12 e 36 meses conforme a situação do segurado.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 15 da Lei 8.213/91: o período de graça é de 12 meses para a maioria dos segurados, podendo ser prorrogado para 24 meses se o segurado tiver pago mais de 120 contribuições, e até 36 meses em caso de desemprego involuntário comprovado."
  },
  {
    id: 11,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O salário-família é um benefício pago ao trabalhador de baixa renda, independentemente de seu vínculo empregatício, inclusive ao trabalhador autônomo, por filho de até 14 anos ou inválido.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O salário-família é pago ao empregado e ao trabalhador avulso de baixa renda (art. 65, Lei 8.213/91). O trabalhador autônomo (contribuinte individual) não tem direito a esse benefício, que é restrito às categorias expressamente previstas em lei."
  },
  {
    id: 12,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "A assistência social, integrante da seguridade social, é prestada a quem dela necessitar, independentemente de contribuição à seguridade social.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 203 da CF/88: a assistência social é não contributiva, ou seja, é prestada a quem dela necessitar, independentemente de qualquer contribuição prévia ao sistema de seguridade social. É o que a distingue fundamentalmente da previdência social."
  },
  {
    id: 13,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "O benefício de prestação continuada (BPC/LOAS) é devido ao idoso com 65 anos ou mais e à pessoa com deficiência que não possuam meios de prover a própria manutenção, sendo a renda familiar per capita igual ou inferior a 1/4 do salário mínimo.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 20 da Lei 8.742/93 (LOAS) c/c art. 34 do Estatuto do Idoso: o BPC é devido ao idoso (65+) ou à pessoa com deficiência sem meios de prover o próprio sustento, com renda familiar per capita ≤ 1/4 do salário mínimo. Não há contribuição prévia e não gera direito a 13.º salário."
  },
  {
    id: 14,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "No RGPS, a aposentadoria especial pode ser concedida ao segurado que trabalhou sujeito a condições especiais prejudiciais à saúde ou à integridade física, exigindo-se carência de 15, 20 ou 25 anos de efetivo exercício, a depender do agente nocivo.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 57 da Lei 8.213/91: a aposentadoria especial é devida ao segurado que trabalhou sob condições especiais por 15, 20 ou 25 anos, conforme o grau de nocividade dos agentes físicos, químicos ou biológicos definidos em regulamento. A carência exigida é de 180 contribuições."
  },
  {
    id: 15,
    subject: "prev",
    subjectLabel: "Previdenciário",
    text: "Segundo a Lei 8.213/1991, o prazo de prescrição das contribuições devidas ao INSS é de dez anos, contados a partir do primeiro dia do exercício seguinte àquele em que o crédito poderia ter sido constituído.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O prazo de prescrição (e decadência) para constituição de crédito previdenciário é de 5 anos (art. 46 da Lei 8.212/91), não 10 anos. O prazo decenal foi afastado pela jurisprudência consolidada do STF (RE 556.664)."
  },

  // ───────────────────────────────────────────────────────
  // DIREITO ADMINISTRATIVO — 10 questões
  // ───────────────────────────────────────────────────────
  {
    id: 16,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "O princípio da legalidade, no Direito Administrativo, significa que o administrador público só pode agir quando autorizado ou determinado por lei, diferindo do particular, a quem é lícito fazer tudo que a lei não proíba.",
    answer: true,
    comment: "<strong>CERTO.</strong> Esse é o cerne do princípio da legalidade administrativa: enquanto o particular pode fazer tudo o que a lei não proíbe (liberdade geral), o agente público só pode agir dentro do que a lei autoriza. Trata-se de uma legalidade estrita, base do Estado de Direito (art. 37, caput, CF/88)."
  },
  {
    id: 17,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "Ato administrativo vinculado é aquele em que a lei define todos os requisitos de validade, não deixando margem de escolha ao administrador quanto à conveniência e oportunidade de sua prática.",
    answer: true,
    comment: "<strong>CERTO.</strong> No ato vinculado, todos os elementos — competência, forma, finalidade, motivo e objeto — são definidos em lei de modo exaustivo, restando ao administrador apenas verificar se os pressupostos legais estão presentes para praticar o ato obrigatoriamente."
  },
  {
    id: 18,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "A autarquia é uma pessoa jurídica de direito privado, criada por lei, com autonomia administrativa e financeira, integrante da Administração Pública Indireta.",
    answer: false,
    comment: "<strong>ERRADO.</strong> A autarquia é pessoa jurídica de <em>direito público</em> (não privado), criada por lei específica, dotada de autonomia administrativa e financeira, integrante da Administração Indireta (art. 5.º, I, DL 200/67 e art. 37, XIX, CF/88)."
  },
  {
    id: 19,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "O poder de polícia é o poder exercido pela Administração Pública para limitar ou condicionar o exercício de direitos individuais em favor do interesse coletivo, sendo, em regra, indelegável a pessoas jurídicas de direito privado.",
    answer: true,
    comment: "<strong>CERTO.</strong> O STF firmou que o poder de polícia, em seu caráter coercitivo (fase de aplicação de sanções), é indelegável a entidades privadas, dado que implica exercício de prerrogativas públicas típicas de Estado (RE 633.782 e demais precedentes). Atividades preparatórias podem ser delegadas."
  },
  {
    id: 20,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "Segundo o STJ, o prazo prescricional para a propositura de ação de improbidade administrativa é de 5 anos, contados a partir do término do exercício do mandato, cargo em comissão ou função de confiança.",
    answer: true,
    comment: "<strong>CERTO.</strong> O art. 23, I, da Lei 8.429/92 prevê o prazo de 5 anos após o término do exercício de mandato, cargo em comissão ou função de confiança. A Lei 14.230/2021 manteve o prazo prescricional de 8 anos para os demais servidores, contados da data do fato."
  },
  {
    id: 21,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "A revogação de ato administrativo produz efeitos retroativos (ex tunc), atingindo os efeitos já produzidos pelo ato, pois seu fundamento é a ilegitimidade do ato.",
    answer: false,
    comment: "<strong>ERRADO.</strong> A revogação tem fundamento na inconveniência ou inoportunidade (mérito administrativo), não na ilegitimidade. Por isso, produz efeitos <em>ex nunc</em> (prospectivos), preservando os efeitos já produzidos pelo ato. Quem opera com efeitos retroativos (ex tunc) é a anulação, fundada em vício de legalidade."
  },
  {
    id: 22,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "O concurso público de provas ou de provas e títulos é, em regra, o único meio de investidura em cargo ou emprego público de provimento efetivo, sendo vedada a investidura sem concurso, ressalvadas as exceções previstas na CF/88.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 37, II, CF/88: a regra é o concurso público para cargos e empregos efetivos. As exceções constitucionais incluem os cargos em comissão (de livre nomeação e exoneração), os cargos eletivos e as hipóteses de contratação temporária (art. 37, IX)."
  },
  {
    id: 23,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "Os contratos administrativos são regidos pelo Direito Privado, com aplicação supletiva das normas de Direito Público, prevalecendo a autonomia da vontade das partes.",
    answer: false,
    comment: "<strong>ERRADO.</strong> É justamente o inverso: os contratos administrativos são regidos predominantemente pelo Direito Público (Lei 14.133/2021 — Lei de Licitações), aplicando-se o Direito Privado apenas supletivamente. Ademais, não há autonomia da vontade plena, uma vez que a Administração detém cláusulas exorbitantes."
  },
  {
    id: 24,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "A responsabilidade civil do Estado por atos omissivos de seus agentes é objetiva, fundamentada na teoria do risco administrativo, independentemente de comprovação de culpa ou dolo.",
    answer: false,
    comment: "<strong>ERRADO.</strong> Para os atos omissivos, prevalece na jurisprudência a responsabilidade <em>subjetiva</em> (teoria da culpa anônima do serviço/faute du service), exigindo-se demonstração de omissão ilícita, dano e nexo causal. A responsabilidade objetiva (art. 37, §6.º, CF) se aplica diretamente aos atos <em>comissivos</em> dos agentes."
  },
  {
    id: 25,
    subject: "adm",
    subjectLabel: "Dir. Administrativo",
    text: "De acordo com a Lei 8.112/1990, o servidor público federal estável somente perderá o cargo em virtude de sentença judicial transitada em julgado, processo administrativo disciplinar em que lhe seja assegurada ampla defesa, ou insuficiência de desempenho.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 41, §1.º, CF/88: o servidor estável pode perder o cargo por: (I) sentença judicial transitada em julgado; (II) processo administrativo disciplinar com ampla defesa; e (III) procedimento de avaliação periódica de desempenho (insuficiência), na forma de lei complementar. A EC 19/98 incluiu o inciso III."
  },

  // ───────────────────────────────────────────────────────
  // DIREITO CONSTITUCIONAL — 10 questões
  // ───────────────────────────────────────────────────────
  {
    id: 26,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "A CF/88 classifica-se como rígida, analítica, promulgada (democrática) e dogmática, sendo resultado de um processo legislativo especial mais dificultoso que o das leis ordinárias.",
    answer: true,
    comment: "<strong>CERTO.</strong> A CF/88 é rígida (exige processo especial para emendas), analítica (extensa, regulando minuciosamente a organização do Estado), promulgada (elaborada por uma Assembleia Nacional Constituinte legitimamente eleita) e dogmática (sistematiza dogmas vigentes)."
  },
  {
    id: 27,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "As cláusulas pétreas da CF/88 são imutáveis em absoluto, não podendo ser objeto de emenda constitucional sequer para ampliar os direitos e garantias que protegem.",
    answer: false,
    comment: "<strong>ERRADO.</strong> As cláusulas pétreas (art. 60, §4.º, CF/88) vedam a abolição ou redução dos núcleos protegidos (forma federativa, voto direto/secreto/universal/periódico, separação dos poderes e direitos e garantias individuais), mas não impedem emendas que <em>ampliem</em> essas proteções. O STF consagrou esse entendimento."
  },
  {
    id: 28,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "O Habeas Corpus é o remédio constitucional destinado a proteger o direito de locomoção, cabendo tanto preventivamente (salvo-conduto) quanto repressivamente (liberatório), sendo seu julgamento isento de custas.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 5.º, LXVIII, CF/88: o habeas corpus pode ser preventivo (quando há ameaça de violência ou coação) ou repressivo (quando já ocorreu a prisão ilegal). É sempre gratuito, conforme determinação constitucional expressa."
  },
  {
    id: 29,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "No Brasil, adota-se o sistema de controle de constitucionalidade misto, pois o controle pode ser difuso (incidental, por qualquer juiz ou tribunal) e concentrado (por via de ação direta, perante o STF).",
    answer: true,
    comment: "<strong>CERTO.</strong> O Brasil adota o modelo misto: o controle difuso (de inspiração norte-americana) permite que qualquer órgão judicial afaste a aplicação de lei inconstitucional no caso concreto; e o controle concentrado (de inspiração austríaca/kelseniana) é exercido pelo STF em ADI, ADC, ADPF e ADO."
  },
  {
    id: 30,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "A declaração de inconstitucionalidade em ADI pelo STF produz, em regra, efeitos ex nunc (a partir da decisão), podendo o tribunal, por maioria simples, modular os efeitos para alcançar situações passadas.",
    answer: false,
    comment: "<strong>ERRADO.</strong> Em regra, a declaração de inconstitucionalidade em ADI produz efeitos <em>ex tunc</em> (retroativos). O STF pode modular os efeitos (restringindo a retroatividade), mas isso exige o voto de 2/3 (maioria qualificada) dos membros do tribunal, não maioria simples (art. 27, Lei 9.868/99)."
  },
  {
    id: 31,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "Os direitos sociais, previstos no art. 6.º da CF/88, incluem educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados.",
    answer: true,
    comment: "<strong>CERTO.</strong> O art. 6.º da CF/88, com a redação dada pelas ECs 26/2000, 64/2010 e 90/2015, elenca expressamente todos esses direitos sociais. Memorize que o <em>transporte</em> foi inserido pela EC 90/2015 e a <em>alimentação</em> pela EC 64/2010."
  },
  {
    id: 32,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "O Mandado de Segurança pode ser utilizado para proteger direito líquido e certo contra ato ilegal ou abusivo de autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público, inclusive contra atos de particulares que não estejam no exercício de tais atribuições.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O Mandado de Segurança (art. 5.º, LXIX, CF/88 e Lei 12.016/2009) é cabível contra ato de autoridade pública ou de agente privado no exercício de função pública. Não cabe contra atos de particulares que não estejam no exercício de atribuições do Poder Público."
  },
  {
    id: 33,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "A inviolabilidade do domicílio é garantia constitucional absoluta que não admite exceção, sendo ilegal qualquer entrada na residência sem consentimento do morador.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O art. 5.º, XI, CF/88 protege o domicílio, mas prevê exceções expressas: flagrante delito, desastre ou para prestar socorro (independentemente de hora), e, durante o dia, por ordem judicial ou para cumprimento de diligências e atos processuais. Não é uma garantia absoluta."
  },
  {
    id: 34,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "A iniciativa popular de projetos de lei federal exige a assinatura de, no mínimo, um por cento do eleitorado nacional, distribuída por pelo menos cinco estados, com não menos de três décimos por cento dos eleitores de cada um deles.",
    answer: true,
    comment: "<strong>CERTO.</strong> Art. 61, §2.º, CF/88: a iniciativa popular em âmbito federal exige 1% do eleitorado nacional, distribuído por pelo menos 5 estados, com no mínimo 0,3% dos eleitores de cada um. Atenção: trata-se de projeto de lei ordinária; Emendas Constitucionais não admitem iniciativa popular no âmbito federal."
  },
  {
    id: 35,
    subject: "con",
    subjectLabel: "Dir. Constitucional",
    text: "O STF firmou o entendimento de que os tratados e convenções internacionais sobre direitos humanos aprovados por maioria simples em sessão ordinária do Congresso têm status de lei ordinária federal.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O STF, no RE 466.343 e HC 87.585, fixou que tratados de direitos humanos aprovados sem o rito qualificado do art. 5.º, §3.º, CF/88 têm status de norma <em>supralegal</em> (acima das leis ordinárias, mas abaixo da Constituição). Somente os aprovados pelo rito da EC alcançam status constitucional."
  },

  // ───────────────────────────────────────────────────────
  // LÍNGUA PORTUGUESA — 10 questões
  // ───────────────────────────────────────────────────────
  {
    id: 36,
    subject: "port",
    subjectLabel: "Português",
    text: "No trecho 'O servidor entregou o relatório ao diretor, que o aprovou prontamente', o pronome relativo 'que' se refere a 'relatório', sendo 'o' pronome oblíquo que retoma 'diretor'.",
    answer: false,
    comment: "<strong>ERRADO.</strong> Na oração relativa 'que o aprovou prontamente', o pronome relativo 'que' retoma o antecedente mais próximo, que é 'diretor'. Já o pronome oblíquo átono 'o' retoma 'relatório' (objeto direto de 'aprovou'). A análise correta é: diretor aprovou o relatório."
  },
  {
    id: 37,
    subject: "port",
    subjectLabel: "Português",
    text: "A oração 'Embora o candidato estudasse muito, não obteve a pontuação esperada' contém uma oração subordinada adverbial concessiva, que indica uma situação que poderia impedir o fato da oração principal, mas não o impede.",
    answer: true,
    comment: "<strong>CERTO.</strong> As orações concessivas introduzem um obstáculo ou contraste em relação ao que se afirma na principal. São introduzidas por conjunções como 'embora', 'conquanto', 'ainda que', 'mesmo que', 'por mais que'. No exemplo, o estudo intenso seria razão para o sucesso, mas a aprovação não ocorreu — típica relação concessiva."
  },
  {
    id: 38,
    subject: "port",
    subjectLabel: "Português",
    text: "De acordo com o Acordo Ortográfico de 1990, em vigor no Brasil, o trema foi completamente abolido da língua portuguesa, não sendo mais utilizado em nenhuma palavra.",
    answer: false,
    comment: "<strong>ERRADO.</strong> O trema foi abolido nas palavras de origem portuguesa (como 'tranquilo', 'linguiça'), mas é mantido em nomes próprios estrangeiros e seus derivados, como 'Müller', 'mülleriano'. Não foi eliminado de modo absoluto."
  },
  {
    id: 39,
    subject: "port",
    subjectLabel: "Português",
    text: "Em 'Faz anos que não chove neste sertão', o verbo 'faz' é impessoal e deve permanecer no singular, não havendo concordância com qualquer sujeito.",
    answer: true,
    comment: "<strong>CERTO.</strong> O verbo 'fazer' no sentido de tempo decorrido é impessoal — não tem sujeito — e deve ficar invariavelmente no singular (e na 3.ª pessoa). Ex.: 'Faz dez anos' (nunca 'Fazem dez anos', embora este uso seja frequente na linguagem informal)."
  },
  {
    id: 40,
    subject: "port",
    subjectLabel: "Português",
    text: "A colocação pronominal 'Entregaram-me os documentos solicitados' é um exemplo de mesóclise, forma considerada obrigatória na norma culta quando o verbo está no futuro do presente.",
    answer: false,
    comment: "<strong>ERRADO.</strong> A forma 'Entregaram-me' é um exemplo de <em>ênclise</em> (pronome após o verbo), não mesóclise. A mesóclise ocorre quando o pronome é inserido no interior do verbo no futuro do presente ou futuro do pretérito: 'Entregar-me-ão os documentos' ou 'Entregar-me-iam'."
  },
  {
    id: 41,
    subject: "port",
    subjectLabel: "Português",
    text: "Na frase 'Os dados a que o auditor se referiu constam no relatório final', a regência do verbo 'referir' está correta, uma vez que ele é transitivo indireto e se constrói com a preposição 'a'.",
    answer: true,
    comment: "<strong>CERTO.</strong> O verbo 'referir-se' é de fato transitivo indireto e exige a preposição 'a': referir-se a algo/alguém. O pronome relativo 'que' fica precedido da preposição exigida pelo verbo: 'a que'. Trata-se de regência verbal correta segundo a norma culta."
  },
  {
    id: 42,
    subject: "port",
    subjectLabel: "Português",
    text: "Nas palavras 'mal-humorado', 'bem-vindo' e 'recém-chegado', o uso do hífen está correto de acordo com o Acordo Ortográfico de 1990.",
    answer: true,
    comment: "<strong>CERTO.</strong> Pelo Acordo Ortográfico de 1990, usamos hífen com os prefixos 'mal-' (quando o segundo elemento começa por vogal, 'h' ou 'l'), 'bem-' (na mesma regra de 'mal') e 'recém-' (sempre com hífen). As três palavras seguem corretamente essas regras."
  },
  {
    id: 43,
    subject: "port",
    subjectLabel: "Português",
    text: "A figura de linguagem presente em 'A vida é uma viagem sem destino certo' é a metáfora, pois estabelece uma comparação implícita, sem o uso de conectivo comparativo.",
    answer: true,
    comment: "<strong>CERTO.</strong> A metáfora cria uma identificação direta entre dois elementos sem conector explícito ('como', 'tal qual', 'assim como'). Quando há conector comparativo explícito, temos uma comparação (símile). No enunciado, 'A vida É uma viagem' é metáfora — não diz 'a vida é COMO uma viagem'."
  },
  {
    id: 44,
    subject: "port",
    subjectLabel: "Português",
    text: "A palavra 'imprevisível' possui prefixo de origem latina, enquanto a palavra 'anteposto' possui prefixo de origem grega.",
    answer: false,
    comment: "<strong>ERRADO.</strong> 'Im-' (de 'imprevisível') é prefixo de origem latina (negação). 'Ante-' (de 'anteposto') também é prefixo latino, com sentido de 'antes, diante de'. O equivalente grego seria 'pró-' (prólogo). Ambos os prefixos são de origem latina."
  },
  {
    id: 45,
    subject: "port",
    subjectLabel: "Português",
    text: "A pontuação está correta em: 'Os servidores que se dedicam ao estudo, consequentemente, alcançam melhores resultados nos concursos.'",
    answer: true,
    comment: "<strong>CERTO.</strong> O advérbio 'consequentemente' é um adjunto adverbial intercalado que aparece entre vírgulas, conforme a norma culta. Trata-se de um elemento de coesão textual (conector) deslocado, cuja posição intercalada exige, por norma, isolamento por vírgulas."
  },

  // ───────────────────────────────────────────────────────
  // RACIOCÍNIO LÓGICO — 10 questões
  // ───────────────────────────────────────────────────────
  {
    id: 46,
    subject: "log",
    subjectLabel: "Raciocínio Lógico",
    text: "Na lógica proposicional, a proposição 'Se chove, então a rua fica molhada' é equivalente logicamente à proposição 'Se a rua não ficou molhada, então não choveu'.",
    answer: true,
    comment: "<strong>CERTO.</strong> Em lógica, a proposição condicional P→Q é logicamente equivalente à sua contrapositiva ¬Q→¬P. Portanto, 'Se chove (P), então a rua fica molhada (Q)' é equivalente a 'Se a rua não ficou molhada (¬Q), então não choveu (¬P)'. Essa é uma das equivalências fundamentais da lógica."
  },
  {
    id: 47,
    subject: "log",
    subjectLabel: "Raciocínio Lógico",
    text: "A negação da proposição 'Todos os candidatos foram aprovados' é 'Nenhum candidato foi aprovado'.",
    answer: false,
    comment: "<strong>ERRADO.</strong> A negação de uma proposição universal afirmativa ('Todos são A') é uma proposição particular negativa: 'Algum não é A' (ou 'Existe pelo menos um que não é A'). Portanto, a negação correta é: 'Algum candidato não foi aprovado' — não 'nenhum foi aprovado'."
  },
  {
    id: 48,
    subject: "log",
    subjectLabel: "Raciocínio Lógico",
    text: "Em uma sequência lógica numérica, o próximo número da série 2, 6, 12, 20, 30, ... é 42.",
    answer: true,
    comment: "<strong>CERTO.</strong> Analisando as diferenças: 6−2=4; 12−6=6; 20−12=8; 30−20=10. As diferenças crescem de 2 em 2 (PA de razão 2). A próxima diferença será 12, logo: 30+12=42. Confirmando: os termos são n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42."
  },
  {
    id: 49,
    subject: "log",
    subjectLabel: "Raciocínio Lógico",
    text: "A conjunção lógica P∧Q (P e Q) é verdadeira somente quando ambas as proposições P e Q são verdadeiras, sendo falsa em qualquer outro caso.",
    answer: true,
    comment: "<strong>CERTO.</strong> Pela tabela-verdade da conjunção (E lógico): P∧Q só é verdadeiro quando V∧V. Nos demais casos (V∧F, F∧V, F∧F), o resultado é falso. É diferente da disjunção inclusiva (OU), que é verdadeira quando pelo menos uma das proposições for verdadeira."
  },
  {
    id: 50,
    subject: "log",
    subjectLabel: "Raciocínio Lógico",
    text: "Em um grupo de 30 pessoas, 18 falam inglês e 15 falam espanhol. Se 7 pessoas falam ambos os idiomas, então 4 pessoas não falam nenhum dos dois idiomas.",
    answer: true,
    comment: "<strong>CERTO.</strong> Usando o Princípio da Inclusão-Exclusão: |I∪E| = |I| + |E| − |I∩E| = 18 + 15 − 7 = 26 pessoas falam pelo menos um idioma. O número de pessoas que não falam nenhum dos dois é: 30 − 26 = 4. Alternativa CERTA."
  }
];

// ============================================================
// ESTADO DO APP
// ============================================================
let state = {
  questions: [],
  current: 0,
  correct: 0,
  wrong: 0,
  scoringMode: 'simple', // 'simple' ou 'cebraspe'
  answered: false,
  perSubject: {}
};

// ============================================================
// UTILITÁRIOS
// ============================================================
const $ = id => document.getElementById(id);

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getScore() {
  if (state.scoringMode === 'cebraspe') {
    return state.correct - state.wrong;
  }
  return state.correct;
}

function getSubjectClass(subject) {
  const map = { prev: '', adm: 'adm', con: 'con', port: 'port', log: 'log' };
  return map[subject] || '';
}

// ============================================================
// TELA DE BOAS-VINDAS
// ============================================================
function renderWelcome() {
  const chips = [
    { key: 'prev', label: '📋 Previdenciário', cls: 'chip-prev' },
    { key: 'adm',  label: '🏛️ Dir. Administrativo', cls: 'chip-adm' },
    { key: 'con',  label: '⚖️ Dir. Constitucional', cls: 'chip-con' },
    { key: 'port', label: '📝 Português', cls: 'chip-port' },
    { key: 'log',  label: '🧮 Raciocínio Lógico', cls: 'chip-log' },
  ];
  const counts = {};
  QUESTIONS.forEach(q => { counts[q.subject] = (counts[q.subject] || 0) + 1; });
  const container = $('subject-chips');
  container.innerHTML = chips.map(c =>
    `<div class="chip ${c.cls}">${c.label} · ${counts[c.key] || 0}q</div>`
  ).join('');
}

// ============================================================
// INICIAR SIMULADO
// ============================================================
function startQuiz() {
  // Inicializa estado
  state.questions = shuffleArray(QUESTIONS);
  state.current = 0;
  state.correct = 0;
  state.wrong = 0;
  state.answered = false;
  state.perSubject = {};
  QUESTIONS.forEach(q => {
    if (!state.perSubject[q.subject]) {
      state.perSubject[q.subject] = { correct: 0, total: 0, label: q.subjectLabel };
    }
  });

  showScreen('screen-quiz');
  renderQuestion();
}

// ============================================================
// RENDERIZAR QUESTÃO
// ============================================================
function renderQuestion() {
  const q = state.questions[state.current];
  state.answered = false;

  // Header
  $('q-subject-tag').textContent = q.subjectLabel;
  $('q-subject-tag').className = 'subject-tag ' + getSubjectClass(q.subject);
  $('q-counter').textContent = `${state.current + 1} / ${state.questions.length}`;

  // Barra de progresso
  const pct = (state.current / state.questions.length) * 100;
  $('progress-bar').style.width = pct + '%';

  // Placar
  $('sc-correct').textContent = state.correct;
  $('sc-wrong').textContent = state.wrong;
  $('sc-score').textContent = getScore();

  // Texto
  $('q-number').textContent = `Questão ${String(state.current + 1).padStart(2, '0')}`;
  $('q-text').textContent = q.text;

  // Botões
  const btnC = $('btn-certo');
  const btnE = $('btn-errado');
  btnC.disabled = false;
  btnE.disabled = false;
  btnC.className = 'btn-answer btn-certo';
  btnE.className = 'btn-answer btn-errado';

  // Feedback
  $('feedback-box').style.display = 'none';

  // Animação
  const card = $('question-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = 'slideUp .3s cubic-bezier(.4,0,.2,1)';
}

// ============================================================
// PROCESSAR RESPOSTA
// ============================================================
function processAnswer(userAnswer) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.current];
  const isCorrect = (userAnswer === q.answer);

  // Inicializa matéria se preciso
  if (!state.perSubject[q.subject]) {
    state.perSubject[q.subject] = { correct: 0, total: 0, label: q.subjectLabel };
  }
  state.perSubject[q.subject].total++;

  if (isCorrect) {
    state.correct++;
    state.perSubject[q.subject].correct++;
  } else {
    state.wrong++;
  }

  // Atualiza placar
  $('sc-correct').textContent = state.correct;
  $('sc-wrong').textContent = state.wrong;
  $('sc-score').textContent = getScore();

  // Estiliza botões
  const btnC = $('btn-certo');
  const btnE = $('btn-errado');
  btnC.disabled = true;
  btnE.disabled = true;

  if (userAnswer === true) {
    btnC.className = 'btn-answer btn-certo ' + (isCorrect ? 'selected-correct' : 'selected-wrong');
  } else {
    btnE.className = 'btn-answer btn-errado ' + (isCorrect ? 'selected-correct' : 'selected-wrong');
  }

  // Feedback
  const box = $('feedback-box');
  const header = $('feedback-header');
  const icon = $('feedback-icon');
  const verdict = $('feedback-verdict');
  const comment = $('feedback-comment');

  if (isCorrect) {
    header.className = 'feedback-header is-correct';
    icon.textContent = '✓';
    verdict.textContent = 'Você acertou!';
  } else {
    header.className = 'feedback-header is-wrong';
    icon.textContent = '✗';
    verdict.textContent = 'Resposta incorreta';
  }
  comment.innerHTML = q.comment;
  box.style.display = 'block';

  // Atualizar botão próxima
  const isLast = (state.current === state.questions.length - 1);
  $('btn-next').innerHTML = isLast
    ? `Ver Resultado <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
    : `Próxima Questão <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
}

// ============================================================
// PRÓXIMA QUESTÃO
// ============================================================
function nextQuestion() {
  if (state.current < state.questions.length - 1) {
    state.current++;
    renderQuestion();
  } else {
    showResult();
  }
}

// ============================================================
// RESULTADO FINAL
// ============================================================
function showResult() {
  showScreen('screen-result');

  const total = state.questions.length;
  const correct = state.correct;
  const wrong = state.wrong;
  const score = getScore();
  const pct = Math.round((correct / total) * 100);

  // Badge
  let badge = '📋';
  if (pct >= 90) badge = '🏆';
  else if (pct >= 70) badge = '🥈';
  else if (pct >= 50) badge = '📚';
  $('result-badge').textContent = badge;

  // Título e subtítulo
  let title = 'Simulado Concluído!';
  let subtitle = '';
  if (pct >= 70) subtitle = `Parabéns! Você atingiu ${pct}% de aproveitamento — acima da média de corte!`;
  else if (pct >= 50) subtitle = `Bom esforço! ${pct}% de aproveitamento. Continue estudando para melhorar!`;
  else subtitle = `${pct}% de aproveitamento. Revise o conteúdo e tente novamente. Você consegue!`;

  $('result-title').textContent = title;
  $('result-subtitle').textContent = subtitle;

  // Stats
  $('res-correct').textContent = correct;
  $('res-wrong').textContent = wrong;
  $('res-skipped').textContent = score;
  $('res-pct').textContent = pct + '%';

  // Gráfico por matéria
  renderChart();
}

// ============================================================
// GRÁFICO DE BARRAS
// ============================================================
function renderChart() {
  const container = $('chart-container');
  const fillClasses = { prev: 'fill-prev', adm: 'fill-adm', con: 'fill-con', port: 'fill-port', log: 'fill-log' };

  container.innerHTML = '';

  // Agrupa dados reais por matéria
  const subjectData = {};
  state.questions.forEach(q => {
    if (!subjectData[q.subject]) {
      subjectData[q.subject] = { label: q.subjectLabel, correct: 0, total: 0 };
    }
    subjectData[q.subject].total++;
  });
  // Conta acertos por matéria a partir das respostas
  // (já estão em state.perSubject)
  Object.keys(state.perSubject).forEach(key => {
    if (subjectData[key]) {
      subjectData[key].correct = state.perSubject[key].correct;
    }
  });

  Object.entries(subjectData).forEach(([key, data]) => {
    const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
    const fillClass = fillClasses[key] || 'fill-prev';
    const row = document.createElement('div');
    row.className = 'chart-row';
    row.innerHTML = `
      <div class="chart-row-label">
        <span>${data.label}</span>
        <span>${data.correct}/${data.total} (${pct}%)</span>
      </div>
      <div class="chart-track">
        <div class="chart-fill ${fillClass}" style="width: 0%"></div>
      </div>
    `;
    container.appendChild(row);
    // Anima barra
    setTimeout(() => {
      row.querySelector('.chart-fill').style.width = pct + '%';
    }, 100);
  });
}

// ============================================================
// MODO NOTURNO
// ============================================================
function toggleNight() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  $('icon-moon').style.display = isDark ? 'block' : 'none';
  $('icon-sun').style.display  = isDark ? 'none' : 'block';
}

// ============================================================
// NAVEGAÇÃO ENTRE TELAS
// ============================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ============================================================
// EVENT LISTENERS
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderWelcome();

  // Toggle scoring mode
  document.querySelectorAll('.tog-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tog-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.scoringMode = btn.dataset.mode;
    });
  });

  // Iniciar
  $('btn-start').addEventListener('click', startQuiz);

  // Botões Certo / Errado
  $('btn-certo').addEventListener('click', () => processAnswer(true));
  $('btn-errado').addEventListener('click', () => processAnswer(false));

  // Próxima questão
  $('btn-next').addEventListener('click', nextQuestion);

  // Modo noturno
  $('btn-night').addEventListener('click', toggleNight);

  // Reiniciar
  $('btn-restart').addEventListener('click', () => {
    showScreen('screen-welcome');
    renderWelcome();
  });

  // Suporte a teclado: C = Certo, E = Errado, Enter/Espaço = próxima
  document.addEventListener('keydown', e => {
    const quiz = $('screen-quiz');
    if (!quiz.classList.contains('active')) return;
    if (e.key === 'c' || e.key === 'C') { if (!state.answered) processAnswer(true); }
    if (e.key === 'e' || e.key === 'E') { if (!state.answered) processAnswer(false); }
    if ((e.key === 'Enter' || e.key === ' ') && state.answered) {
      e.preventDefault();
      nextQuestion();
    }
  });
});
