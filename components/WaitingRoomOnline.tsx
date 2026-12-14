import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { Mesa } from "../types/MesaTypes";

interface WaitingRoomOnlineProps {
  mesa: Mesa;
  connectionId: string | null;
  onStartGame: () => void;
}

export default function WaitingRoomOnline({
  mesa,
  connectionId,
  onStartGame,
}: WaitingRoomOnlineProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.roomContainer}>
      <Text style={styles.roomText}>
        {t("Players_in_room", { count: mesa.jogadores?.length ?? 0 })}
      </Text>

      <View style={styles.playerList}>
        {mesa.jogadores?.map((player, idx) => (
          <Text key={player.connectionId ?? idx} style={styles.playerName}>
            👤 {player.nome}{" "}
            {player.connectionId === connectionId ? `(${t("You")})` : ""}
          </Text>
        ))}
      </View>

      <Text style={styles.waitingText}>
        ⏳ {t("Waiting_for_players_or_start")}
      </Text>

      <TouchableOpacity style={styles.startBtn} onPress={onStartGame}>
        <Text style={styles.startBtnText}>{t("Start_Game")}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  roomContainer: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  roomText: {
    fontSize: 18,
    marginBottom: 15,
    fontWeight: "600",
    color: "#333",
  },
  playerList: { width: "100%", marginBottom: 15, gap: 8 },
  playerName: {
    fontSize: 16,
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 6,
    color: "#444",
  },
  waitingText: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
    marginVertical: 10,
  },
  startBtn: {
    backgroundColor: "#34C759",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
  },
  startBtnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
