import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { CONFIG_MODOS } from "@/config/gameModes";

export default function TretaModeHelp() {
  const { t } = useTranslation();
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.intro}>{t("Help_treta_intro")}</Text>

      {CONFIG_MODOS.treta.map((cardKey) => (
        <View key={cardKey} style={styles.cardRow}>
          <Pressable
            onPress={() =>
              setExpandedCard((current) =>
                current === cardKey ? null : cardKey,
              )
            }
            accessibilityRole="button"
            accessibilityLabel={t(`treta_actions.${cardKey}`)}
            accessibilityState={{ expanded: expandedCard === cardKey }}
            style={styles.cardButton}
          >
            <Text style={styles.cardTitle}>
              {t(`treta_actions.${cardKey}`)}
            </Text>
            <Text style={styles.cardIndicator}>
              {expandedCard === cardKey ? "−" : "+"}
            </Text>
          </Pressable>
          {expandedCard === cardKey && (
            <Text style={styles.cardDescription}>
              {t(`Help_treta_cards.${cardKey}`)}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    padding: 16,
    paddingTop: 0,
  },
  intro: {
    color: "#3A3A3C",
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 4,
  },
  cardRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#D1D1D6",
  },
  cardButton: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  cardTitle: {
    color: "#1C1C1E",
    fontSize: 17,
    fontWeight: "700",
  },
  cardIndicator: {
    color: "#007AFF",
    fontSize: 22,
    fontWeight: "500",
  },
  cardDescription: {
    color: "#3A3A3C",
    fontSize: 15,
    lineHeight: 22,
    paddingBottom: 16,
  },
});
