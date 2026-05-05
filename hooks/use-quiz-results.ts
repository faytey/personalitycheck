import { PersonalityType } from "@/constants/personalities";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export interface QuizResult {
  type: PersonalityType;
  date: number; // timestamp
  answers: Record<string, number>;
}

export function useQuizResults() {
  const [results, setResults] = useState<QuizResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load results on mount
  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const stored = await AsyncStorage.getItem("quizResult");
      if (stored) {
        setResults(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading quiz results:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveResult = async (result: QuizResult) => {
    try {
      await AsyncStorage.setItem("quizResult", JSON.stringify(result));
      setResults(result);
    } catch (error) {
      console.error("Error saving quiz result:", error);
    }
  };

  const clearResult = async () => {
    try {
      await AsyncStorage.removeItem("quizResult");
      setResults(null);
    } catch (error) {
      console.error("Error clearing quiz result:", error);
    }
  };

  return { results, isLoading, saveResult, clearResult };
}
