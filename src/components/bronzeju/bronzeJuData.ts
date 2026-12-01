export interface BronzeProcedure {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceFormatted: string;
  duration: string;
  badge?: string;
  featured?: boolean;
  icon: 'sun' | 'male' | 'cabin' | 'moon';
  shortPitch: string;
  highlights: string[];
  idealFor: string;
}

export interface GoalRecommendation {
  id: string;
  label: string;
  sublabel: string;
  procedureId: string;
  reason: string;
}

export const BRONZE_JU_INFO = {
  brandName: 'Bronze da Jú',
  tagline: 'Você bronzeada em 20 minutos, em qualquer estação do ano!',
  whatsappNumber: '5561995305970',
  whatsappDisplay: '(61) 99530-5970',
  instagramHandle: '@bronzeedaju',
  instagramUrl: 'https://www.instagram.com/bronzeedaju/',
  addressLine1: 'Rua Epaminondas Roriz, Qd. 08, Lt. 02/03',
  neighborhood: 'Jardim Ingá',
  referencePoint: 'Rua atrás da Creche Campos do Saber',
  fullAddress:
    'Rua Epaminondas Roriz, Qd. 08, Lt. 02/03 - Jardim Ingá (Rua atrás da Creche Campos do Saber)',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Epaminondas+Roriz+Qd+08+Lt+02+03+Jardim+Inga+Luziania+GO',
  paymentNote: 'Valores da tabela no Pix ou Dinheiro • Passamos cartão (com acréscimos)',
} as const;

export const BRONZE_PROCEDURES: BronzeProcedure[] = [
  {
    id: 'natural-sol',
    name: 'Bronzeamento Natural no Sol',
    subtitle: 'Marquinha clássica ao ar livre',
    price: 80,
    priceFormatted: 'R$ 80',
    duration: 'Sessão ao ar livre',
    badge: 'Clássico Solar',
    icon: 'sun',
    shortPitch:
      'A experiência clássica do bronzeamento natural com montagem personalizada da marquinha, ativadores de melanina e hidratação refrescante.',
    highlights: [
      'Montagem personalizada de fita/biquíni para realçar suas curvas',
      'Preparação da pele com ativadores que aceleram o tom dourado',
      'Hidratação refrescante e cuidados pós-sol calmantes',
      'Tom natural, marcante e duradouro',
    ],
    idealFor: 'Quem ama aproveitar o sol e quer a marquinha clássica com excelente custo-benefício.',
  },
  {
    id: 'masculino',
    name: 'Bronzeamento Masculino',
    subtitle: 'Tom dourado uniforme e natural',
    price: 100,
    priceFormatted: 'R$ 100',
    duration: 'Atendimento exclusivo',
    badge: 'Público Masculino',
    icon: 'male',
    shortPitch:
      'Sessão pensada para a pele masculina, entregando um bronzeado saudável, uniforme e natural, sem vermelhidão ou aspecto artificial.',
    highlights: [
      'Aplicação uniforme que valoriza o contorno e a definição corporal',
      'Ambiente acolhedor, discreto e focado em conforto',
      'Ideal para férias, viagens, eventos, praia ou rotina',
      'Orientação completa de hidratação para prolongar o resultado',
    ],
    idealFor: 'Homens que buscam um bronzeado bonito, uniforme e seguro com atendimento dedicado.',
  },
  {
    id: 'cabine-sem-banho',
    name: 'Bronzeamento na Cabine',
    subtitle: 'Sem Banho de Lua • Resultado em 20 min',
    price: 120,
    priceFormatted: 'R$ 120',
    duration: '20 minutos',
    badge: 'Pronta em 20 min',
    icon: 'cabin',
    shortPitch:
      'Praticidade máxima: você bronzeada em apenas 20 minutos, faça chuva ou faça sol, em qualquer estação do ano.',
    highlights: [
      'Sessão rápida de 20 minutos — cabe perfeitamente na sua rotina',
      'Independência total do clima: funciona em dias nublados ou chuvosos',
      'Marquinha nítida, cor uniforme e zero espera sob sol forte',
      'Atendimento com protocolos higiênicos e acompanhamento próximo',
    ],
    idealFor: 'Quem tem agenda corrida ou quer manter o bronze em dia mesmo no tempo nublado.',
  },
  {
    id: 'cabine-com-banho',
    name: 'Bronzeamento na Cabine + Banho de Lua',
    subtitle: 'Combo Completo • Pele Iluminada & Dourada',
    price: 150,
    priceFormatted: 'R$ 150',
    duration: '20 min + Ritual Banho de Lua',
    badge: 'Mais Escolhido ✨',
    featured: true,
    icon: 'moon',
    shortPitch:
      'Nosso protocolo mais desejado: une o clareamento suave e dourado dos pelos (Banho de Lua) ao bronzeamento rápido na cabine em 20 minutos.',
    highlights: [
      'Banho de Lua completo: pelos douradinhos que destacam a marquinha',
      'Pele mais macia, hidratada, perfumada e com brilho acetinado',
      'Bronzeamento em cabine de 20 minutos em qualquer estação do ano',
      'Melhor contraste visual e acabamento digno de verão o ano inteiro',
    ],
    idealFor: 'Quem quer o resultado mais marcante, pele renovada e acabamento impecável em uma única visita.',
  },
];

export const GOAL_RECOMMENDATIONS: GoalRecommendation[] = [
  {
    id: 'completo',
    label: 'Quero o resultado mais marcante',
    sublabel: 'Marquinha destacada + pelos douradinhos',
    procedureId: 'cabine-com-banho',
    reason:
      'O Banho de Lua ilumina os pelos e deixa a pele acetinada, multiplicando o destaque da marquinha feita em 20 minutos na cabine.',
  },
  {
    id: 'rapido',
    label: 'Tenho pressa ou está nublado',
    sublabel: 'Quero ficar bronzeada em 20 minutos',
    procedureId: 'cabine-sem-banho',
    reason:
      'Na cabine você garante seu bronzeado bonito em apenas 20 minutos, sem depender de sol ou tempo aberto.',
  },
  {
    id: 'sol',
    label: 'Amo o bronze clássico no sol',
    sublabel: 'Fita personalizada & melhor preço',
    procedureId: 'natural-sol',
    reason:
      'Nossa sessão de Bronzeamento Natural no Sol entrega a marquinha tradicional com todo cuidado e preparo por R$ 80.',
  },
  {
    id: 'masculino',
    label: 'Sou homem e quero tom uniforme',
    sublabel: 'Aspecto saudável e natural',
    procedureId: 'masculino',
    reason:
      'Atendimento dedicado ao público masculino focado em cor uniforme, natural e duradoura por R$ 100.',
  },
];

export const PRE_CARE_STEPS = [
  {
    title: 'Esfoliação 24h a 48h antes',
    desc: 'Faça uma esfoliação suave no corpo 1 a 2 dias antes da sessão para remover células mortas e garantir um tom uniforme.',
  },
  {
    title: 'Pele limpa no dia do bronze',
    desc: 'Venha sem hidratantes pesados, óleos corporais, perfumes ou desodorante em spray nas áreas que serão bronzeadas.',
  },
  {
    title: 'Hidratação de dentro para fora',
    desc: 'Beba bastante água nos dias anteriores e alimente-se bem antes da sessão (especialmente no bronze natural no sol).',
  },
  {
    title: 'Roupa leve e confortável',
    desc: 'Traga chinelo e uma roupa soltinha (preferencialmente escura ou confortável) para vestir após finalizar o procedimento.',
  },
];

export const POST_CARE_STEPS = [
  {
    title: 'Banho morno ou frio',
    desc: 'Evite água muito quente nas primeiras 48 horas para não ressecar a pele e manter o brilho dourado intacto.',
  },
  {
    title: 'Zero bucha na primeira semana',
    desc: 'Evite esponjas ásperas e esfoliantes nos dias seguintes para não acelerar o desbotamento da marquinha.',
  },
  {
    title: 'Hidrate todos os dias',
    desc: 'Use um bom hidratante corporal ou loção pós-sol diariamente: pele hidratada segura o bronzeado por muito mais tempo.',
  },
  {
    title: 'Água e manutenção em dia',
    desc: 'Continue bebendo bastante água e converse com a Jú no WhatsApp sobre o intervalo ideal para sua manutenção.',
  },
];

export const BRONZE_FAQS = [
  {
    q: 'O bronzeamento na cabine realmente fica pronto em 20 minutos?',
    a: 'Sim! Esse é o grande diferencial da cabine no Bronze da Jú: você conquista seu bronzeado em apenas 20 minutos, sem precisar passar horas no sol e funcionando perfeitamente em qualquer estação do ano — mesmo em dias frios, nublados ou chuvosos.',
  },
  {
    q: 'Qual a diferença entre a Cabine de R$ 120 e a de R$ 150?',
    a: 'A Cabine de R$ 120 é o bronzeamento na cabine sem Banho de Lua. Já o combo de R$ 150 inclui o Banho de Lua completo (clareamento suave e dourado dos pelos + maciez e luminosidade na pele) junto com a sessão de cabine, destacando ainda mais o contraste da marquinha.',
  },
  {
    q: 'Quais são as formas de pagamento aceitas?',
    a: 'Os valores exibidos na tabela (R$ 80, R$ 100, R$ 120 e R$ 150) são para pagamento em Pix ou Dinheiro. Também passamos cartão de crédito e débito, com acréscimos da maquininha.',
  },
  {
    q: 'Vocês atendem o público masculino?',
    a: 'Sim! Temos a modalidade dedicada de Bronzeamento Masculino por R$ 100, voltada para entregar um tom dourado natural, uniforme e saudável.',
  },
  {
    q: 'Como devo preparar minha pele antes de ir ao espaço?',
    a: 'O ideal é fazer uma esfoliação suave 24h a 48h antes da sessão, beber bastante água e comparecer no dia com a pele limpa (sem cremes, óleos ou perfumes). Se quiser um passo a passo personalizado para o seu tipo de pele, pergunte agora mesmo para a Sol, nossa Assistente Virtual!',
  },
  {
    q: 'Onde fica o Bronze da Jú e como faço para agendar?',
    a: 'Estamos localizados na Rua Epaminondas Roriz, Qd. 08, Lt. 02/03 — Jardim Ingá (na rua atrás da Creche Campos do Saber). O agendamento é rápido e direto pelo WhatsApp (61) 99530-5970.',
  },
];

export const ASSISTANT_QUICK_QUESTIONS = [
  'Qual a diferença entre o Bronze no Sol e na Cabine?',
  'O que inclui o Banho de Lua de R$ 150?',
  'Quais são os valores e formas de pagamento?',
  'Como preparar a pele antes da sessão?',
  'Como funciona o Bronzeamento Masculino?',
  'Onde fica o Bronze da Jú e como agendar?',
];

export function buildBronzeJuWhatsappUrl(customMessage: string): string {
  return `https://wa.me/${BRONZE_JU_INFO.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}
