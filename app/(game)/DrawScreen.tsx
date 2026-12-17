import { View, Text, StyleSheet, Button } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

export default function DrawScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>😐 {t("Draw_title")} 😐</Text>
      <Button title={t("Play_again_btn")} onPress={() => router.replace("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
});
