import { PersonalityProfile } from "@/constants/personalities";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface PersonalityResultProps {
  profile: PersonalityProfile;
  onTakeAgain: () => void;
  onShare: () => void;
}

export function PersonalityResultComponent({
  profile,
  onTakeAgain,
  onShare,
}: PersonalityResultProps) {
  const colorScheme = useColorScheme();
  const tintColor = Colors[colorScheme ?? "light"].tint;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ThemedView style={[styles.header, { backgroundColor: profile.color }]}>
        <ThemedText
          type="title"
          style={{
            color: "#fff",
            fontSize: 48,
            fontWeight: "bold",
            marginBottom: 12,
          }}
        >
          {profile.type}
        </ThemedText>
        <ThemedText
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "600",
          }}
        >
          {profile.title}
        </ThemedText>
        <ThemedText
          style={{
            color: "rgba(255, 255, 255, 0.8)",
            fontSize: 14,
            marginTop: 4,
          }}
        >
          The {profile.nickname}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.contentContainer}>
        <Section title="Description">
          <ThemedText style={styles.sectionText}>
            {profile.description}
          </ThemedText>
        </Section>

        <Section title="Your Personality Traits">
          <View style={styles.traitsContainer}>
            {profile.traits.map((trait, index) => (
              <View key={index} style={styles.traitBadge}>
                <ThemedText style={styles.traitText}>{trait}</ThemedText>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Strengths">
          <View style={styles.listContainer}>
            {profile.strengths.map((strength, index) => (
              <View key={index} style={styles.listItem}>
                <ThemedText style={styles.listItemBullet}>•</ThemedText>
                <ThemedText style={styles.listItemText}>{strength}</ThemedText>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Weaknesses">
          <View style={styles.listContainer}>
            {profile.weaknesses.map((weakness, index) => (
              <View key={index} style={styles.listItem}>
                <ThemedText style={styles.listItemBullet}>•</ThemedText>
                <ThemedText style={styles.listItemText}>{weakness}</ThemedText>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Career Suggestions">
          <View style={styles.listContainer}>
            {profile.careerSuggestions.map((career, index) => (
              <View key={index} style={styles.listItem}>
                <ThemedText style={styles.listItemBullet}>•</ThemedText>
                <ThemedText style={styles.listItemText}>{career}</ThemedText>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Compatible Types">
          <View style={styles.compatibilityContainer}>
            {profile.compatibility.map((type, index) => (
              <View key={index} style={styles.compatibilityBadge}>
                <ThemedText style={styles.compatibilityText}>{type}</ThemedText>
              </View>
            ))}
          </View>
        </Section>

        <View style={styles.buttonContainer}>
          <Pressable
            style={[styles.button, styles.secondaryButton]}
            onPress={onShare}
          >
            <ThemedText style={styles.secondaryButtonText}>
              Share Result
            </ThemedText>
          </Pressable>
          <Pressable
            style={[styles.button, { backgroundColor: profile.color }]}
            onPress={onTakeAgain}
          >
            <ThemedText style={styles.buttonText}>Take Quiz Again</ThemedText>
          </Pressable>
        </View>

        <View style={{ height: 40 }} />
      </ThemedView>
    </ScrollView>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <ThemedText type="subtitle" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    paddingTop: 60,
  },
  contentContainer: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  sectionText: {
    lineHeight: 24,
    fontSize: 16,
  },
  traitsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  traitBadge: {
    backgroundColor: "#e0e0e0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  traitText: {
    fontSize: 13,
    fontWeight: "500",
  },
  listContainer: {
    gap: 8,
  },
  listItem: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  listItemBullet: {
    fontSize: 18,
    marginTop: -4,
  },
  listItemText: {
    flex: 1,
    lineHeight: 22,
  },
  compatibilityContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  compatibilityBadge: {
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  compatibilityText: {
    fontSize: 14,
    fontWeight: "600",
  },
  buttonContainer: {
    gap: 12,
    marginTop: 24,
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
    color: "#fff",
  },
  secondaryButton: {
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
