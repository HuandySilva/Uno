import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";

import { useCardTranslator } from "@/hooks/useCardTranslator";
import { useUnoSignalR } from "@/hooks/useUnoSignalR";

// Imports com a nomenclatura padronizada em inglês
import WaitingRoomOnline from "@/components/online/WaitingRoomOnline";
import StatusBoard from "@/components/game/StatusBoard";
import ChooseColorDialog from "@/components/game/ChooseColorDialog";
import ChooseCard from "@/components/game/ChooseCard";
import ChosenColorBanner from "@/components/game/ChosenColorBanner";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

export default function GameOnlineScreen() {
  const { t } = useTranslation();
  const { getColorKey, getActionKey } = useCardTranslator();
  const { salaId, nome, modo } = useLocalSearchParams<{
    salaId: string;
    nome: string;
    modo: string;
  }>();

  const {
    mesa,
    conectado,
    connectionId,
    iniciarPartida,
    jogarCarta,
    comprarCarta,
    enviarNovaCor,
  } = useUnoSignalR({ salaId: salaId!, nome: nome!, modo: modo! });

  const [showColorBanner, setShowColorBanner] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

  useEffect(() => {
    if (mesa?.corAtual) {
      setShowColorBanner(true);
    }
  }, [mesa?.corAtual]);

  if (!mesa) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>
          {t("Connecting")} {salaId}...
        </Text>
      </View>
    );
  }

  const playerSelf = mesa.jogadores?.find(
    (j) => j.connectionId === connectionId,
  );
  const opponent = mesa.jogadores?.find((j) => j.connectionId !== connectionId);
  const currentPlayer = mesa.jogadores?.[mesa.indiceJogadorDaVez];
  const isMyTurn = conectado && currentPlayer?.connectionId === connectionId;
  const showColorPopup = mesa.status === "ESCOLHENDO_COR" && isMyTurn;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.quitBtn}
        onPress={() => setShowQuitConfirm(true)}
      >
        <Text style={styles.quitBtnText}>X</Text>
      </TouchableOpacity>

      {mesa.status === "AGUARDANDO_JOGADORES" ? (
        <WaitingRoomOnline
          mesa={mesa}
          connectionId={connectionId}
          onStartGame={iniciarPartida}
        />
      ) : (
        playerSelf && (
          <View style={styles.gameArea}>
            <Text style={styles.title}>{t("Top_card_label")}</Text>

            {mesa.cartaTopo && (
              <Text style={styles.topCard}>
                {mesa.cartaTopo.acaoEspecial
                  ? t(`actions.${getActionKey(mesa.cartaTopo.acaoEspecial)}`)
                  : mesa.cartaTopo.numero}{" "}
                (
                {t(
                  `colors.${getColorKey(mesa.cartaTopo.cor || mesa.corAtual)}`,
                )}
                )
              </Text>
            )}

            {showColorBanner && (
              <ChosenColorBanner
                cor={mesa.corAtual ?? ""}
                onDesaparecer={() => setShowColorBanner(false)}
              />
            )}

            <ChooseCard
              maoJogador={playerSelf.mao}
              jogar={(index) => {
                const card = playerSelf.mao[index];
                if (card) jogarCarta(card.id);
              }}
              cartaTopo={mesa.cartaTopo}
              corAtual={mesa.corAtual}
              precisaComprar={!isMyTurn}
            />

            <Button
              title={t("Draw")}
              onPress={comprarCarta}
              disabled={!isMyTurn}
            />

            <StatusBoard
              vezDoJogador={isMyTurn}
              maoJogadorCount={playerSelf.mao?.length ?? 0}
              maoPCCount={opponent ? (opponent.mao?.length ?? 0) : 0}
              corAtual={mesa.corAtual}
            />
          </View>
        )
      )}

      <ChooseColorDialog
        visible={showColorPopup}
        onClose={() => {}}
        onChooseColor={enviarNovaCor}
      />

      <ConfirmDialog
        visivel={showQuitConfirm}
        onConfirmar={() => setShowQuitConfirm(false)}
        onCancelar={() => setShowQuitConfirm(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  gameArea: { width: "100%", alignItems: "center", flex: 1 },
  title: { fontSize: 20, marginBottom: 10 },
  topCard: { fontSize: 18, marginBottom: 20, color: "tomato" },
  quitBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  quitBtnText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: { marginTop: 15, fontSize: 16, color: "#666" },
});
