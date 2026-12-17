import { View, Text, StyleSheet, Button } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

export default function WinScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 {t("Win_title")} 🎉</Text>
      <Button title={t("Back_to_menu")} onPress={() => router.replace("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#d0f0c0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "green",
    marginBottom: 20,
  },
});
