export const scaleItems = [
  {
    id: 1,
    name: "Imobilidade/estupor",
    definition: "Hipoatividade extrema, imóvel, minimamente responsivo a estímulos.",
    options: ["Ausente", "Senta-se anormalmente quieto; pode interagir brevemente", "Praticamente nenhuma interação com o mundo externo", "Estuporoso, não reativo a estímulos dolorosos"]
  },
  {
    id: 2,
    name: "Mutismo",
    definition: "Verbalmente não responsivo ou minimamente responsivo.",
    options: ["Ausente", "Não responsivo à maioria das perguntas; sussurro incompreensível", "Fala menos de 20 palavras em 5 minutos", "Ausência de fala"]
  },
  {
    id: 3,
    name: "Olhar fixo",
    definition: "Pouca ou nenhuma varredura visual do ambiente e diminuição do piscar.",
    options: ["Ausente", "Contato visual pobre; fixa o olhar repetidamente por menos de 20 segundos", "Olhar mantido por mais de 20 segundos; ocasionalmente muda o foco", "Olhar fixo, não reativo"]
  },
  {
    id: 4,
    name: "Postura/catalepsia",
    definition: "Manutenção espontânea de posturas, comuns ou incomuns.",
    options: ["Ausente", "Menos de 1 minuto", "Mais de 1 minuto e menos de 15 minutos", "Postura bizarra ou postura comum mantida por mais de 15 minutos"]
  },
  {
    id: 5,
    name: "Caretas",
    definition: "Manutenção de expressões faciais estranhas.",
    options: ["Ausente", "Menos de 10 segundos", "Menos de 1 minuto", "Expressão bizarra ou mantida por mais de 1 minuto"]
  },
  {
    id: 6,
    name: "Ecopraxia/ecolalia",
    definition: "Imitação dos movimentos do examinador ou de sua fala.",
    options: ["Ausente", "Ocasional", "Frequente", "Constante"]
  },
  {
    id: 7,
    name: "Estereotipia",
    definition: "Atividade motora repetitiva e sem objetivo dirigido, como mexer os dedos ou esfregar-se repetidamente.",
    options: ["Ausente", "Ocasional", "Frequente", "Constante"]
  },
  {
    id: 8,
    name: "Maneirismos",
    definition: "Movimentos estranhos com propósito, como andar na ponta dos pés ou caricaturas exageradas de movimentos comuns.",
    options: ["Ausente", "Ocasional", "Frequente", "Constante"]
  },
  {
    id: 9,
    name: "Verbigeração",
    definition: "Repetição estereotipada e sem sentido de palavras e frases, como um disco arranhado.",
    options: ["Ausente", "Ocasional", "Frequente, difícil de interromper", "Constante"]
  },
  {
    id: 10,
    name: "Rigidez",
    definition: "Posição rígida apesar dos esforços para movimentar o paciente; excluir sinal da roda denteada ou tremor.",
    options: ["Ausente", "Resistência leve", "Moderada", "Grave, não pode ser reposicionado"]
  },
  {
    id: 11,
    name: "Negativismo",
    definition: "Resistência aparentemente sem motivo a instruções ou tentativas de mover/examinar o paciente.",
    options: ["Ausente", "Resistência leve e/ou ocasionalmente contrário", "Resistência moderada e/ou frequentemente contrário", "Resistência grave e/ou continuamente contrário"]
  },
  {
    id: 12,
    name: "Flexibilidade cérea",
    definition: "Resistência inicial lenta ao reposicionamento, semelhante à de uma vela sendo dobrada.",
    options: ["Ausente", null, null, "Presente"],
    note: "Escala binária: pontue 0 quando ausente ou 3 quando presente."
  },
  {
    id: 13,
    name: "Retraimento",
    definition: "Recusa em comer, beber e/ou fazer contato visual.",
    options: ["Ausente", "Ingestão ou interação mínima por menos de 1 dia", "Ingestão ou interação mínima por mais de 1 dia", "Nenhuma ingestão oral ou interação por 1 dia ou mais"],
    note: "Pode ser baseado na observação direta e em registros de prontuário."
  },
  {
    id: 14,
    name: "Excitação",
    definition: "Hiperatividade extrema e inquietação motora constante aparentemente sem propósito; excluir acatisia ou agitação dirigida.",
    options: ["Ausente", "Movimentação excessiva, intermitente", "Movimentação constante, hipercinética, sem descanso", "Atividade motora frenética e interminável"]
  },
  {
    id: 15,
    name: "Impulsividade",
    definition: "Comportamento inadequado súbito e sem provocação, seguido de explicação ausente ou superficial.",
    options: ["Ausente", "Ocasional", "Frequente", "Constante ou não redirecionável"],
    section: "additional"
  },
  {
    id: 16,
    name: "Obediência automática",
    definition: "Cooperação exagerada com pedidos do examinador ou continuação espontânea do movimento solicitado.",
    options: ["Ausente", "Ocasional", "Frequente", "Constante"],
    section: "additional"
  },
  {
    id: 17,
    name: "Obediência passiva (mitgehen)",
    definition: "O paciente levanta o braço em resposta a leve pressão do dedo, apesar de instruções em contrário.",
    options: ["Ausente", null, null, "Presente"],
    section: "additional"
  },
  {
    id: 18,
    name: "Resistência muscular (gegenhalten)",
    definition: "Resistência involuntária ao movimento passivo, aumentando com a velocidade do movimento.",
    options: ["Ausente", null, null, "Presente"],
    section: "additional"
  },
  {
    id: 19,
    name: "Bloqueio motor (ambitendência)",
    definition: "O paciente parece travado em movimentos motores indecisos e hesitantes.",
    options: ["Ausente", null, null, "Presente"],
    section: "additional"
  },
  {
    id: 20,
    name: "Reflexo de preensão",
    definition: "Tocar a palma aberta com dois dedos estendidos resulta no fechamento automático da mão.",
    options: ["Ausente", null, null, "Presente"],
    section: "additional"
  },
  {
    id: 21,
    name: "Perseveração",
    definition: "Retorna repetidamente ao mesmo tópico ou persiste com os mesmos movimentos.",
    options: ["Ausente", null, null, "Presente"],
    section: "additional"
  },
  {
    id: 22,
    name: "Combatividade",
    definition: "Beligerância ou agressividade geralmente não direcionada e sem explicação.",
    options: ["Ausente", "Ocasionalmente desfere golpes, baixo potencial de lesão", "Frequentemente desfere golpes, potencial moderado de lesão", "Perigo grave para os outros"],
    section: "additional"
  },
  {
    id: 23,
    name: "Anormalidade autonômica",
    definition: "Anormalidade de temperatura, pressão arterial, pulso, frequência respiratória, sudorese ou rubor.",
    options: ["Ausente", "Um parâmetro anormal; excluir hipertensão pré-existente", "Dois parâmetros anormais", "Três ou mais parâmetros anormais"],
    section: "additional",
    note: "Pode ser baseado na observação direta e em registros de prontuário."
  }
];

export function calculateScores(responses) {
  let severity = 0;
  let screening = 0;
  let answered = 0;

  for (const item of scaleItems) {
    const value = responses[item.id];
    if (value !== undefined && value !== null) {
      answered += 1;
      severity += Number(value);
      if (item.id <= 14 && Number(value) > 0) screening += 1;
    }
  }

  return { severity, screening, answered };
}
