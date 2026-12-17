import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import TretaModeHelp from "@/components/help/TretaModeHelp";

export default function HelpScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const [tretaExpanded, setTretaExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel={t("Back_btn")}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>{t("Back_btn")}</Text>
        </Pressable>
        <Text style={styles.title} accessibilityRole="header">
          {t("Help_title")}
        </Text>
      </View>
      <ScrollView style={styles.content} contentContainerStyle={styles.topics}>
        <View style={styles.topic}>
          <Pressable
            onPress={() => setTretaExpanded((expanded) => !expanded)}
            accessibilityRole="button"
            accessibilityLabel={t("Treta_Mode")}
            accessibilityState={{ expanded: tretaExpanded }}
            style={styles.topicHeader}
          >
            <Text style={styles.topicTitle}>{t("Treta_Mode")}</Text>
            <Text style={styles.topicIndicator}>
              {tretaExpanded ? "−" : "+"}
            </Text>
          </Pressable>
          {tretaExpanded && <TretaModeHelp />}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  content: {
    flex: 1,
  },
  topics: {
    padding: 16,
  },
  topic: {
    overflow: "hidden",
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  topicHeader: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  topicTitle: {
    color: "#1C1C1E",
    fontSize: 18,
    fontWeight: "700",
  },
  topicIndicator: {
    color: "#007AFF",
    fontSize: 24,
    fontWeight: "500",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
  backButtonText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
