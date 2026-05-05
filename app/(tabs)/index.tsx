import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { PERSONALITY_TYPES } from "@/constants/personalities";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useQuizResults } from "@/hooks/use-quiz-results";

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? "light"].tint;
  const { results } = useQuizResults();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome to PersonalityCheck!</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Discover Your Personality Type</ThemedText>
        <ThemedText>
          Take our MBTI-based personality quiz to discover your unique
          personality type. Learn about your strengths, weaknesses, and how you
          interact with the world.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">What is MBTI?</ThemedText>
        <ThemedText>
          The Myers-Briggs Type Indicator (MBTI) is a personality assessment
          that identifies 16 distinct personality types based on preferences in
          how people perceive the world and make decisions.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">How it Works</ThemedText>
        <ThemedText>
          Our quiz asks 20 thoughtful questions that help determine your
          personality type. Answer honestly - there are no right or wrong
          answers!
        </ThemedText>
      </ThemedView>

      <View style={styles.buttonContainer}>
        <Pressable
          style={[styles.button, { backgroundColor: tintColor }]}
          onPress={() => router.push("/personality-quiz")}
        >
          <ThemedText
            style={[
              styles.buttonText,
              { color: colorScheme === "dark" ? "#000" : "#fff" },
            ]}
          >
            Start Quiz
          </ThemedText>
        </Pressable>
      </View>

      {results && (
        <ThemedView style={styles.savedResultContainer}>
          <ThemedText type="subtitle">Your Previous Result</ThemedText>
          <View
            style={[
              styles.resultCard,
              { backgroundColor: PERSONALITY_TYPES[results.type].color },
            ]}
          >
            <ThemedText style={[styles.resultType, { color: "#fff" }]}>
              {results.type}
            </ThemedText>
            <ThemedText style={[styles.resultTitle, { color: "#fff" }]}>
              {PERSONALITY_TYPES[results.type].title}
            </ThemedText>
            <ThemedText
              style={[styles.resultDate, { color: "rgba(255, 255, 255, 0.8)" }]}
            >
              Taken on {new Date(results.date).toLocaleDateString()}
            </ThemedText>
          </View>
          <Pressable
            style={[styles.secondaryButton, { borderColor: tintColor }]}
            onPress={() => router.push("/personality-quiz")}
          >
            <ThemedText
              style={[styles.secondaryButtonText, { color: tintColor }]}
            >
              View Full Result
            </ThemedText>
          </Pressable>
        </ThemedView>
      )}

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">The Four Dimensions</ThemedText>
        <View style={styles.dimensionGrid}>
          <DimensionCard
            title="E ↔ I"
            description="Extraversion vs Introversion"
          />
          <DimensionCard title="S ↔ N" description="Sensing vs Intuition" />
          <DimensionCard title="T ↔ F" description="Thinking vs Feeling" />
          <DimensionCard title="J ↔ P" description="Judging vs Perceiving" />
        </View>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">16 Personality Types</ThemedText>
        <ThemedText>
          Your combination of preferences results in one of 16 unique
          personality types, each with distinct characteristics, strengths, and
          potential areas for growth.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

interface DimensionCardProps {
  title: string;
  description: string;
}

function DimensionCard({ title, description }: DimensionCardProps) {
  return (
    <ThemedView style={styles.dimensionCard}>
      <ThemedText style={styles.dimensionTitle}>{title}</ThemedText>
      <ThemedText style={styles.dimensionDescription}>{description}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  buttonContainer: {
    alignItems: "center",
    marginVertical: 24,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: "center",
    minWidth: "60%",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  dimensionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  dimensionCard: {
    flex: 1,
    minWidth: "45%",
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
  },
  dimensionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  dimensionDescription: {
    fontSize: 12,
    textAlign: "center",
  },
  savedResultContainer: {
    marginVertical: 24,
    gap: 12,
  },
  resultCard: {
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  resultType: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  resultDate: {
    fontSize: 12,
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
