import { PersonalityResultComponent } from "@/components/personality-result";
import { QuizQuestionComponent } from "@/components/quiz-question";
import { ThemedView } from "@/components/themed-view";
import { PERSONALITY_TYPES, PersonalityType } from "@/constants/personalities";
import { QUIZ_QUESTIONS, calculatePersonalityType } from "@/constants/quiz";
import { useQuizResults } from "@/hooks/use-quiz-results";
import React, { useState } from "react";
import { Share, StyleSheet } from "react-native";

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);
  const [personalityType, setPersonalityType] =
    useState<PersonalityType | null>(null);
  const { results, isLoading, saveResult } = useQuizResults();

  // If we have saved results and haven't started a new quiz, show them
  if (results && !completed && currentQuestion === 0 && !selectedOption) {
    const profile = PERSONALITY_TYPES[results.type];
    return (
      <ThemedView style={styles.container}>
        <PersonalityResultComponent
          profile={profile}
          onTakeAgain={() => {
            setCurrentQuestion(0);
            setSelectedOption(null);
            setAnswers({});
            setCompleted(false);
            setPersonalityType(null);
          }}
          onShare={() => {
            Share.share({
              message: `I just discovered my personality type is ${results.type} - The ${profile.title}! Take the personality quiz to find out yours!`,
              title: "My MBTI Personality Type",
            });
          }}
        />
      </ThemedView>
    );
  }

  const question = QUIZ_QUESTIONS[currentQuestion];

  const handleSelectOption = (option: "A" | "B") => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const scoreKey =
      selectedOption === "A" ? question.optionAScore : question.optionBScore;
    const newAnswers = {
      ...answers,
      [scoreKey]: (answers[scoreKey] ?? 0) + 1,
    };

    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestion === QUIZ_QUESTIONS.length - 1) {
      // Quiz completed
      const type = calculatePersonalityType(newAnswers) as PersonalityType;
      setPersonalityType(type);
      setCompleted(true);
      // Save the result
      saveResult({
        type,
        date: Date.now(),
        answers: newAnswers,
      });
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  if (completed && personalityType) {
    const profile = PERSONALITY_TYPES[personalityType];

    return (
      <ThemedView style={styles.container}>
        <PersonalityResultComponent
          profile={profile}
          onTakeAgain={() => {
            setCurrentQuestion(0);
            setSelectedOption(null);
            setAnswers({});
            setCompleted(false);
            setPersonalityType(null);
          }}
          onShare={() => {
            Share.share({
              message: `I just discovered my personality type is ${personalityType} - The ${profile.title}! Take the personality quiz to find out yours!`,
              title: "My MBTI Personality Type",
            });
          }}
        />
      </ThemedView>
    );
  }

  return (
    <QuizQuestionComponent
      questionNumber={currentQuestion + 1}
      totalQuestions={QUIZ_QUESTIONS.length}
      question={question.question}
      optionA={question.optionA}
      optionB={question.optionB}
      onSelectA={() => handleSelectOption("A")}
      onSelectB={() => handleSelectOption("B")}
      selectedOption={selectedOption}
      onNext={handleNext}
      isLastQuestion={currentQuestion === QUIZ_QUESTIONS.length - 1}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
