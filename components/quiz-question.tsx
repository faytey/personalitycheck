import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface QuizQuestionComponentProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  optionA: string;
  optionB: string;
  onSelectA: () => void;
  onSelectB: () => void;
  selectedOption: "A" | "B" | null;
  onNext: () => void;
  isLastQuestion: boolean;
}

export function QuizQuestionComponent({
  questionNumber,
  totalQuestions,
  question,
  optionA,
  optionB,
  onSelectA,
  onSelectB,
  selectedOption,
  onNext,
  isLastQuestion,
}: QuizQuestionComponentProps) {
  const colorScheme = useColorScheme();
  const backgroundColor = useThemeColor({}, "background");
  const textColor = useThemeColor({}, "text");
  const tintColor = Colors[colorScheme ?? "light"].tint;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.progressContainer}>
        <ThemedText style={styles.progressText}>
          Question {questionNumber} of {totalQuestions}
        </ThemedText>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${(questionNumber / totalQuestions) * 100}%`,
                backgroundColor: tintColor,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.questionContainer}>
        <ThemedText type="subtitle" style={styles.questionText}>
          {question}
        </ThemedText>
      </View>

      <View style={styles.optionsContainer}>
        <OptionButton
          label={optionA}
          isSelected={selectedOption === "A"}
          onPress={onSelectA}
          optionLetter="A"
        />
        <OptionButton
          label={optionB}
          isSelected={selectedOption === "B"}
          onPress={onSelectB}
          optionLetter="B"
        />
      </View>

      <Pressable
        style={[
          styles.button,
          {
            opacity: selectedOption === null ? 0.5 : 1,
            backgroundColor: tintColor,
          },
        ]}
        onPress={onNext}
        disabled={selectedOption === null}
      >
        <ThemedText
          style={[
            styles.buttonText,
            { color: colorScheme === "dark" ? "#000" : "#fff" },
          ]}
        >
          {isLastQuestion ? "See Results" : "Next"}
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

interface OptionButtonProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  optionLetter: string;
}

function OptionButton({
  label,
  isSelected,
  onPress,
  optionLetter,
}: OptionButtonProps) {
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? "light"].tint;

  return (
    <Pressable
      style={[
        styles.optionButton,
        {
          borderColor: isSelected ? tintColor : "#ccc",
          backgroundColor: isSelected
            ? colorScheme === "dark"
              ? `${tintColor}40`
              : `${tintColor}20`
            : "transparent",
          borderWidth: isSelected ? 2 : 1,
        },
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.optionCircle,
          {
            backgroundColor: isSelected ? tintColor : "transparent",
            borderColor: isSelected ? tintColor : "#ccc",
          },
        ]}
      >
        {isSelected && (
          <ThemedText style={{ color: "#fff", fontWeight: "bold" }}>
            ✓
          </ThemedText>
        )}
      </View>
      <ThemedText style={styles.optionText}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
    paddingTop: 40,
    paddingBottom: 40,
  },
  progressContainer: {
    marginBottom: 30,
  },
  progressText: {
    marginBottom: 10,
    fontSize: 14,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
  },
  questionContainer: {
    paddingVertical: 20,
    flex: 1,
    justifyContent: "center",
  },
  questionText: {
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 30,
  },
  optionButton: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    gap: 12,
  },
  optionCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: {
    flex: 1,
    fontSize: 16,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
