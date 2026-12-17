import { View, Text, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { CartaUno } from "@/types/CartaUno";
import { useCardTranslator } from "@/hooks/useCardTranslator";

interface Props {
  historico: CartaUno[];
}

export default function HistoricoMesa({ historico }: Props) {
  const { t } = useTranslation();
  const { getCardTranslation } = useCardTranslator();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{t("History_label")}</Text>
      {historico.length === 0 ? (
        <Text style={styles.vazio}>{t("History_empty")}</Text>
      ) : (
        historico
          .slice()
          .reverse()
          .map((carta, index) => {
            const { full } = getCardTranslation(carta);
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
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
  },
  vazio: {
    fontStyle: "italic",
    color: "#999",
  },
});
