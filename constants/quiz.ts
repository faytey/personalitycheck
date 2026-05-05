/**
 * MBTI Quiz Questions
 * Questions to determine personality type based on four dimensions:
 * E/I: Extraversion vs Introversion
 * S/N: Sensing vs Intuition
 * T/F: Thinking vs Feeling
 * J/P: Judging vs Perceiving
 */

export interface QuizQuestion {
  id: number;
  question: string;
  dimension: "EI" | "SN" | "TF" | "JP";
  optionA: string;
  optionB: string;
  optionAScore: string; // 'E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'
  optionBScore: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      "You feel better after spending time with a large group of people.",
    dimension: "EI",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "E",
    optionBScore: "I",
  },
  {
    id: 2,
    question: "You enjoy going to social events and meeting new people.",
    dimension: "EI",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "E",
    optionBScore: "I",
  },
  {
    id: 3,
    question:
      "You prefer to work on exciting new projects rather than perfecting established ones.",
    dimension: "EI",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "E",
    optionBScore: "I",
  },
  {
    id: 4,
    question:
      "You tend to be spontaneous and unpredictable rather than planned and deliberate.",
    dimension: "EI",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "E",
    optionBScore: "I",
  },
  {
    id: 5,
    question:
      "You find it energizing to interact with lots of people at events.",
    dimension: "EI",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "E",
    optionBScore: "I",
  },
  {
    id: 6,
    question:
      "You rely on tried and tested approaches rather than trying new ways of doing things.",
    dimension: "SN",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "S",
    optionBScore: "N",
  },
  {
    id: 7,
    question:
      "You prefer stories with clear and concrete meaning over symbolism and metaphor.",
    dimension: "SN",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "S",
    optionBScore: "N",
  },
  {
    id: 8,
    question:
      "You are more interested in what is real and tangible than what is abstract or theoretical.",
    dimension: "SN",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "S",
    optionBScore: "N",
  },
  {
    id: 9,
    question: "You focus on the big picture rather than the details of things.",
    dimension: "SN",
    optionA: "Disagree",
    optionB: "Agree",
    optionAScore: "S",
    optionBScore: "N",
  },
  {
    id: 10,
    question:
      "You are interested in how things work rather than why things work.",
    dimension: "SN",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "S",
    optionBScore: "N",
  },
  {
    id: 11,
    question: "Your head rules your heart when making important decisions.",
    dimension: "TF",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "T",
    optionBScore: "F",
  },
  {
    id: 12,
    question:
      "You base your decisions more on objective logic than on personal values.",
    dimension: "TF",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "T",
    optionBScore: "F",
  },
  {
    id: 13,
    question: "You tend to be detached and objective in your opinions.",
    dimension: "TF",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "T",
    optionBScore: "F",
  },
  {
    id: 14,
    question:
      "You are more interested in understanding people than analyzing systems.",
    dimension: "TF",
    optionA: "Disagree",
    optionB: "Agree",
    optionAScore: "T",
    optionBScore: "F",
  },
  {
    id: 15,
    question:
      "You are guided more by your principles than by empirical evidence.",
    dimension: "TF",
    optionA: "Disagree",
    optionB: "Agree",
    optionAScore: "T",
    optionBScore: "F",
  },
  {
    id: 16,
    question:
      "You have clear plans for the future and specific goals you want to achieve.",
    dimension: "JP",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "J",
    optionBScore: "P",
  },
  {
    id: 17,
    question: "You schedule your time carefully and stick to your schedule.",
    dimension: "JP",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "J",
    optionBScore: "P",
  },
  {
    id: 18,
    question: "You like to have a clear plan before taking action.",
    dimension: "JP",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "J",
    optionBScore: "P",
  },
  {
    id: 19,
    question: "You tend to be flexible and spontaneous in your daily life.",
    dimension: "JP",
    optionA: "Disagree",
    optionB: "Agree",
    optionAScore: "J",
    optionBScore: "P",
  },
  {
    id: 20,
    question: "You prefer predictability and structure in your life.",
    dimension: "JP",
    optionA: "Agree",
    optionB: "Disagree",
    optionAScore: "J",
    optionBScore: "P",
  },
];

/**
 * Calculate the personality type based on answers
 * @param answers - Array of personality letters (E/I, S/N, T/F, J/P)
 * @returns PersonalityType
 */
export function calculatePersonalityType(
  answers: Partial<Record<string, number>>,
): string {
  const EI = (answers["E"] ?? 0) > (answers["I"] ?? 0) ? "E" : "I";
  const SN = (answers["S"] ?? 0) > (answers["N"] ?? 0) ? "S" : "N";
  const TF = (answers["T"] ?? 0) > (answers["F"] ?? 0) ? "T" : "F";
  const JP = (answers["J"] ?? 0) > (answers["P"] ?? 0) ? "J" : "P";

  return `${EI}${SN}${TF}${JP}`;
}
