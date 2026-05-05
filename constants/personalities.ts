/**
 * MBTI Personality Types and Descriptions
 * Myers-Briggs Type Indicator
 */

export type PersonalityDimension = "EI" | "SN" | "TF" | "JP";
export type PersonalityType =
  | "ISTJ"
  | "ISFJ"
  | "INFJ"
  | "INTJ"
  | "ISTP"
  | "ISFP"
  | "INFP"
  | "INTP"
  | "ESTP"
  | "ESFP"
  | "ENFP"
  | "ENTP"
  | "ESTJ"
  | "ESFJ"
  | "ENFJ"
  | "ENTJ";

export interface PersonalityProfile {
  type: PersonalityType;
  title: string;
  nickname: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  traits: string[];
  careerSuggestions: string[];
  compatibility: PersonalityType[];
  color: string;
}

export const PERSONALITY_TYPES: Record<PersonalityType, PersonalityProfile> = {
  ISTJ: {
    type: "ISTJ",
    title: "The Logistician",
    nickname: "The Inspector",
    description:
      "Responsible, practical, and dedicated. Logisticians are known for their unwavering commitment to duty and their meticulous attention to detail. They are organizers and planners who take pride in their reliability.",
    strengths: [
      "Reliable and responsible",
      "Excellent organizational skills",
      "Strong work ethic",
      "Practical and realistic",
      "Loyal and dependable",
    ],
    weaknesses: [
      "Can be rigid and inflexible",
      "May struggle with change",
      "Can be overly critical",
      "May ignore emotions",
      "Difficulty delegating",
    ],
    traits: ["Introverted", "Sensing", "Thinking", "Judging"],
    careerSuggestions: [
      "Accountant",
      "Auditor",
      "Administrator",
      "Paralegal",
      "Project Manager",
    ],
    compatibility: ["ESTP", "ESFP"],
    color: "#4A90E2",
  },
  ISFJ: {
    type: "ISFJ",
    title: "The Logistician",
    nickname: "The Protector",
    description:
      "Warm, conscientious, and dedicated to serving others. ISFJs are known for their kindness, loyalty, and strong sense of duty. They create harmonious environments and take care of those around them.",
    strengths: [
      "Compassionate and empathetic",
      "Reliable and loyal",
      "Excellent listener",
      "Detail-oriented",
      "Strong organizational skills",
    ],
    weaknesses: [
      "Too self-sacrificing",
      "Overly sensitive to criticism",
      "Difficulty asserting themselves",
      "May avoid conflict",
      "Can be overly humble",
    ],
    traits: ["Introverted", "Sensing", "Feeling", "Judging"],
    careerSuggestions: [
      "Nurse",
      "Teacher",
      "Counselor",
      "Administrator",
      "Social Worker",
    ],
    compatibility: ["ESFP", "ESTP"],
    color: "#7B68EE",
  },
  INFJ: {
    type: "INFJ",
    title: "The Advocate",
    nickname: "The Counselor",
    description:
      "Insightful, inspirational, and deeply thoughtful. INFJs are idealists who want to make a positive impact on the world. They are visionaries with a strong sense of purpose.",
    strengths: [
      "Insightful and intuitive",
      "Strong moral compass",
      "Inspiring and motivating",
      "Dedicated to their causes",
      "Empathetic and understanding",
    ],
    weaknesses: [
      "Can be overly perfectionist",
      "May be too altruistic",
      "Difficulty handling criticism",
      "Can be emotionally sensitive",
      "May burn out from helping others",
    ],
    traits: ["Introverted", "Intuitive", "Feeling", "Judging"],
    careerSuggestions: ["Counselor", "Teacher", "Writer", "Artist", "Activist"],
    compatibility: ["ENFP", "ENTP"],
    color: "#FF6B6B",
  },
  INTJ: {
    type: "INTJ",
    title: "The Architect",
    nickname: "The Mastermind",
    description:
      "Strategic, logical, and innovative. INTJs are natural leaders who focus on big-picture thinking. They are independent thinkers who excel at developing complex solutions.",
    strengths: [
      "Highly analytical and logical",
      "Strategic thinker",
      "Independent and self-confident",
      "Innovative problem-solver",
      "Natural leader",
    ],
    weaknesses: [
      "Can be overly critical",
      "Difficulty with emotions",
      "May be arrogant",
      "Poor listening skills",
      "Can be socially awkward",
    ],
    traits: ["Introverted", "Intuitive", "Thinking", "Judging"],
    careerSuggestions: [
      "Engineer",
      "Architect",
      "Scientist",
      "CEO",
      "Programmer",
    ],
    compatibility: ["ENFP", "ENTP"],
    color: "#2E86AB",
  },
  ISTP: {
    type: "ISTP",
    title: "The Craftsman",
    nickname: "The Crafter",
    description:
      "Practical, independent, and logical. ISTPs are hands-on problem-solvers who enjoy understanding how things work. They're spontaneous adventurers with a mechanical mind.",
    strengths: [
      "Excellent troubleshooting skills",
      "Practical and resourceful",
      "Independent and pragmatic",
      "Great at hands-on work",
      "Adaptable and flexible",
    ],
    weaknesses: [
      "May be insensitive",
      "Difficulty expressing emotions",
      "Can be overly risk-taking",
      "Poor at planning ahead",
      "May neglect relationships",
    ],
    traits: ["Introverted", "Sensing", "Thinking", "Perceiving"],
    careerSuggestions: [
      "Mechanic",
      "Engineer",
      "Pilot",
      "Carpenter",
      "Technician",
    ],
    compatibility: ["ESFJ", "ESFP"],
    color: "#6C757D",
  },
  ISFP: {
    type: "ISFP",
    title: "The Composer",
    nickname: "The Artist",
    description:
      "Sensitive, artistic, and passionate. ISFPs are flexible and spontaneous, living in the moment. They value harmony and personal authenticity.",
    strengths: [
      "Sensitive and empathetic",
      "Artistic and creative",
      "Warm and observant",
      "Practical in daily life",
      "Non-judgmental",
    ],
    weaknesses: [
      "May be overly sensitive",
      "Avoid confrontation",
      "Difficulty with public speaking",
      "May lack long-term planning",
      "Can be easily hurt",
    ],
    traits: ["Introverted", "Sensing", "Feeling", "Perceiving"],
    careerSuggestions: [
      "Artist",
      "Designer",
      "Musician",
      "Veterinarian",
      "Therapist",
    ],
    compatibility: ["ESFJ", "ESTP"],
    color: "#E056FD",
  },
  INFP: {
    type: "INFP",
    title: "The Mediator",
    nickname: "The Healer",
    description:
      "Idealistic, compassionate, and deeply principled. INFPs are authentic and creative individuals who care deeply about personal growth and positive change.",
    strengths: [
      "Idealistic and visionary",
      "Creative and artistic",
      "Compassionate and caring",
      "Authentic and genuine",
      "Good listener",
    ],
    weaknesses: [
      "Can be overly idealistic",
      "May neglect practical matters",
      "Struggle with criticism",
      "Can be indecisive",
      "May feel overwhelmed by negativity",
    ],
    traits: ["Introverted", "Intuitive", "Feeling", "Perceiving"],
    careerSuggestions: [
      "Writer",
      "Counselor",
      "Artist",
      "Social Worker",
      "Activist",
    ],
    compatibility: ["ENFJ", "ENTJ"],
    color: "#F77F00",
  },
  INTP: {
    type: "INTP",
    title: "The Logician",
    nickname: "The Thinker",
    description:
      "Logical, original, and analytical. INTPs are curious thinkers who love abstract ideas and intellectual challenges. They are independent problem-solvers.",
    strengths: [
      "Highly analytical and logical",
      "Creative problem-solver",
      "Independent thinker",
      "Knowledgeable and curious",
      "Objective",
    ],
    weaknesses: [
      "Can be overly critical",
      "May struggle with social interaction",
      "Difficulty expressing feelings",
      "May procrastinate",
      "Can be disorganized",
    ],
    traits: ["Introverted", "Intuitive", "Thinking", "Perceiving"],
    careerSuggestions: [
      "Scientist",
      "Programmer",
      "Mathematician",
      "Professor",
      "Researcher",
    ],
    compatibility: ["ENFJ", "ENTJ"],
    color: "#118AB2",
  },
  ESTP: {
    type: "ESTP",
    title: "The Entrepreneur",
    nickname: "The Dynamo",
    description:
      "Energetic, bold, and pragmatic. ESTPs are natural risk-takers who live for action and excitement. They are quick thinkers and effective problem-solvers.",
    strengths: [
      "Charismatic and charming",
      "Excellent improvisation skills",
      "Natural troubleshooter",
      "Energetic and spontaneous",
      "Great in emergencies",
    ],
    weaknesses: [
      "May be overly risk-taking",
      "Difficulty planning ahead",
      "May be insensitive",
      "Poor long-term focus",
      "Can be reckless",
    ],
    traits: ["Extroverted", "Sensing", "Thinking", "Perceiving"],
    careerSuggestions: [
      "Salesman",
      "Entrepreneur",
      "Police Officer",
      "Pilot",
      "Firefighter",
    ],
    compatibility: ["ISTJ", "ISFJ"],
    color: "#D62839",
  },
  ESFP: {
    type: "ESFP",
    title: "The Entertainer",
    nickname: "The Performer",
    description:
      "Outgoing, spontaneous, and entertaining. ESFPs are natural performers who love being the center of attention. They are fun-loving people who make life enjoyable.",
    strengths: [
      "Outgoing and enthusiastic",
      "Great at entertaining others",
      "Practical problem-solver",
      "Spontaneous and fun",
      "Good people skills",
    ],
    weaknesses: [
      "May seek too much attention",
      "Difficulty with long-term planning",
      "Can be impulsive",
      "May have shallow relationships",
      "Avoids serious topics",
    ],
    traits: ["Extroverted", "Sensing", "Feeling", "Perceiving"],
    careerSuggestions: [
      "Actor",
      "Entertainer",
      "Sales Rep",
      "Host",
      "Promoter",
    ],
    compatibility: ["ISTJ", "ISFJ"],
    color: "#FFB703",
  },
  ENFP: {
    type: "ENFP",
    title: "The Campaigner",
    nickname: "The Enthusiast",
    description:
      "Charismatic, creative, and spontaneous. ENFPs are enthusiastic people who love meeting new people and exploring new ideas. They are natural performers and innovators.",
    strengths: [
      "Charismatic and inspiring",
      "Creative and imaginative",
      "Great communicator",
      "Enthusiastic and energetic",
      "Good at connecting with others",
    ],
    weaknesses: [
      "May struggle with follow-through",
      "Can be easily distracted",
      "May be overly optimistic",
      "Poor at organization",
      "Can be overly emotional",
    ],
    traits: ["Extroverted", "Intuitive", "Feeling", "Perceiving"],
    careerSuggestions: [
      "Teacher",
      "Actor",
      "Marketing",
      "Counselor",
      "Event Planner",
    ],
    compatibility: ["INTJ", "INFJ"],
    color: "#FB5607",
  },
  ENTP: {
    type: "ENTP",
    title: "The Debater",
    nickname: "The Visionary",
    description:
      "Clever, analytical, and outspoken. ENTPs are natural debaters who love intellectual challenges. They are innovative thinkers who enjoy exploring new ideas.",
    strengths: [
      "Excellent problem-solver",
      "Great debater",
      "Creative and innovative",
      "Charismatic and witty",
      "Good at understanding concepts",
    ],
    weaknesses: [
      "Can be argumentative",
      "May be insensitive",
      "Difficulty following through",
      "Can be impatient",
      "May neglect practical concerns",
    ],
    traits: ["Extroverted", "Intuitive", "Thinking", "Perceiving"],
    careerSuggestions: [
      "Lawyer",
      "Entrepreneur",
      "Consultant",
      "Engineer",
      "Scientist",
    ],
    compatibility: ["INTJ", "INFJ"],
    color: "#8AC926",
  },
  ESTJ: {
    type: "ESTJ",
    title: "The Supervisor",
    nickname: "The Traditionalist",
    description:
      "Organized, logical, and responsible. ESTJs are natural leaders who value order and tradition. They are hardworking and commanding individuals.",
    strengths: [
      "Natural leader",
      "Excellent organizer",
      "Objective and logical",
      "Reliable and responsible",
      "Good at strategic planning",
    ],
    weaknesses: [
      "Can be overly rigid",
      "May be insensitive to feelings",
      "Difficulty adapting to change",
      "Can be overly critical",
      "Poor listening skills",
    ],
    traits: ["Extroverted", "Sensing", "Thinking", "Judging"],
    careerSuggestions: [
      "Manager",
      "Executive",
      "Military Officer",
      "Judge",
      "Banker",
    ],
    compatibility: ["ISFP", "ISTP"],
    color: "#1C3144",
  },
  ESFJ: {
    type: "ESFJ",
    title: "The Consul",
    nickname: "The Helper",
    description:
      "Warm, caring, and responsible. ESFJs are social butterflies who love helping others and creating harmony. They are loyal team members who value tradition.",
    strengths: [
      "Warm and empathetic",
      "Excellent social skills",
      "Great team player",
      "Responsible and reliable",
      "Good at organizing social events",
    ],
    weaknesses: [
      "Too focused on pleasing others",
      "Overly sensitive to criticism",
      "May struggle with change",
      "Can be codependent",
      "May avoid difficult truths",
    ],
    traits: ["Extroverted", "Sensing", "Feeling", "Judging"],
    careerSuggestions: [
      "Teacher",
      "Nurse",
      "Social Worker",
      "Counselor",
      "Hotel Manager",
    ],
    compatibility: ["ISFP", "ISTP"],
    color: "#C1121F",
  },
  ENFJ: {
    type: "ENFJ",
    title: "The Protagonist",
    nickname: "The Leader",
    description:
      "Charismatic, inspiring, and goal-oriented. ENFJs are natural leaders who are passionate about helping others grow. They are persuasive and insightful.",
    strengths: [
      "Charismatic leader",
      "Great at inspiring others",
      "Insightful and empathetic",
      "Excellent communicator",
      "Good at building consensus",
    ],
    weaknesses: [
      "Can be overly critical",
      "May be too idealistic",
      "Can neglect their own needs",
      "Difficulty with disagreement",
      "May be manipulative",
    ],
    traits: ["Extroverted", "Intuitive", "Feeling", "Judging"],
    careerSuggestions: [
      "Teacher",
      "Counselor",
      "Manager",
      "Coach",
      "Public Speaker",
    ],
    compatibility: ["INFP", "INTP"],
    color: "#E63946",
  },
  ENTJ: {
    type: "ENTJ",
    title: "The Commander",
    nickname: "The Executive",
    description:
      "Strategic, ambitious, and commanding. ENTJs are natural leaders who are driven to succeed. They are decisive, energetic, and efficient.",
    strengths: [
      "Natural leader",
      "Strategic thinker",
      "Decisive and confident",
      "Excellent organizer",
      "Good at achieving goals",
    ],
    weaknesses: [
      "Can be overly aggressive",
      "May be insensitive",
      "Difficulty with emotions",
      "Can be stubborn",
      "Poor listening skills",
    ],
    traits: ["Extroverted", "Intuitive", "Thinking", "Judging"],
    careerSuggestions: ["CEO", "Manager", "Lawyer", "General", "Consultant"],
    compatibility: ["INFP", "INTP"],
    color: "#003049",
  },
};

/**
 * Get a personality type by its code
 */
export function getPersonalityProfile(
  type: PersonalityType,
): PersonalityProfile {
  return PERSONALITY_TYPES[type];
}

/**
 * Get all personality types
 */
export function getAllPersonalities(): PersonalityProfile[] {
  return Object.values(PERSONALITY_TYPES);
}
