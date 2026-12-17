import { View, Text, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { CartaUno } from "@/types/CartaUno";
import { useCardTranslator } from "@/hooks/useCardTranslator";

interface TableHistoryProps {
  history: CartaUno[];
}

export default function TableHistory({ history }: TableHistoryProps) {
  const { t } = useTranslation();
  const { getCardTranslation } = useCardTranslator();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("History_label")}</Text>
      {history.length === 0 ? (
        <Text style={styles.empty}>{t("History_empty")}</Text>
      ) : (
        history
          .slice()
          .reverse()
          .map((card, index) => {
            const { full } = getCardTranslation(card);
            return (
              <Text key={index} style={styles.item}>
                {full}
              </Text>
            );
          })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginTop: 20,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
  },
  empty: {
    fontStyle: "italic",
    color: "#999",
  },
});
