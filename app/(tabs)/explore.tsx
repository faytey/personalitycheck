import { StyleSheet, View } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  PERSONALITY_TYPES,
  getAllPersonalities,
} from "@/constants/personalities";

export default function ExploreScreen() {
  const personalities = getAllPersonalities();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="checkmark.circle.fill"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">All 16 Personality Types</ThemedText>
      </ThemedView>
      <ThemedText style={styles.description}>
        Explore all MBTI personality types and their characteristics. Each type
        has unique strengths, challenges, and career paths.
      </ThemedText>

      <View style={styles.grid}>
        {personalities.map((personality) => (
          <PersonalityTypeCard
            key={personality.type}
            personality={personality}
          />
        ))}
      </View>

      <ThemedView style={styles.infoSection}>
        <ThemedText type="subtitle" style={styles.infoTitle}>
          Understanding the Dimensions
        </ThemedText>

        <DimensionInfo
          letter="E / I"
          title="Extraversion vs Introversion"
          description="Where you direct your energy - outward (E) or inward (I)"
        />
        <DimensionInfo
          letter="S / N"
          title="Sensing vs Intuition"
          description="How you gather information - concrete facts (S) or patterns and possibilities (N)"
        />
        <DimensionInfo
          letter="T / F"
          title="Thinking vs Feeling"
          description="How you make decisions - logic and analysis (T) or values and empathy (F)"
        />
        <DimensionInfo
          letter="J / P"
          title="Judging vs Perceiving"
          description="How you approach life - structured and planned (J) or flexible and spontaneous (P)"
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

interface PersonalityTypeCardProps {
  personality: (typeof PERSONALITY_TYPES)[keyof typeof PERSONALITY_TYPES];
}

function PersonalityTypeCard({ personality }: PersonalityTypeCardProps) {
  return (
    <ThemedView
      style={[
        styles.card,
        {
          backgroundColor: personality.color,
        },
      ]}
    >
      <ThemedText
        style={[
          styles.cardType,
          {
            color: "#fff",
          },
        ]}
      >
        {personality.type}
      </ThemedText>
      <ThemedText
        style={[
          styles.cardTitle,
          {
            color: "#fff",
          },
        ]}
      >
        {personality.title}
      </ThemedText>
      <ThemedText
        style={[
          styles.cardSubtitle,
          {
            color: "rgba(255, 255, 255, 0.8)",
          },
        ]}
      >
        {personality.nickname}
      </ThemedText>
    </ThemedView>
  );
}

interface DimensionInfoProps {
  letter: string;
  title: string;
  description: string;
}

function DimensionInfo({ letter, title, description }: DimensionInfoProps) {
  return (
    <View style={styles.dimensionInfo}>
      <View style={styles.dimensionLetter}>
        <ThemedText style={styles.dimensionLetterText}>{letter}</ThemedText>
      </View>
      <View style={styles.dimensionContent}>
        <ThemedText type="defaultSemiBold">{title}</ThemedText>
        <ThemedText style={styles.dimensionDescription}>
          {description}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    marginBottom: 12,
  },
  description: {
    marginBottom: 20,
    lineHeight: 22,
  },
  headerImage: {
    height: 310,
    width: 310,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  card: {
    width: "48%",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 120,
  },
  cardType: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  cardSubtitle: {
    fontSize: 12,
    fontStyle: "italic",
    textAlign: "center",
  },
  infoSection: {
    marginVertical: 24,
    paddingHorizontal: 0,
  },
  infoTitle: {
    marginBottom: 16,
  },
  dimensionInfo: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 12,
    alignItems: "flex-start",
  },
  dimensionLetter: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  dimensionLetterText: {
    fontWeight: "bold",
    fontSize: 14,
  },
  dimensionContent: {
    flex: 1,
    justifyContent: "center",
  },
  dimensionDescription: {
    fontSize: 14,
    marginTop: 4,
    lineHeight: 20,
  },
});
