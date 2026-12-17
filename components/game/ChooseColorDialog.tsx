import React, { useEffect, useRef } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  AccessibilityInfo,
  Platform,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useCardTranslator } from "@/hooks/useCardTranslator";

interface ChooseColorDialogProps {
  visible: boolean;
  onClose: () => void;
  onChooseColor: (color: string) => void;
}

export default function ChooseColorDialog({
  visible,
  onClose,
  onChooseColor,
}: ChooseColorDialogProps) {
  const { t } = useTranslation();
  const { getColorKey } = useCardTranslator();
  const titleRef = useRef<any>(null);

  useEffect(() => {
    if (visible && titleRef.current) {
      if (Platform.OS === "web") {
        titleRef.current.focus?.();
      } else {
        AccessibilityInfo.setAccessibilityFocus(titleRef.current);
      }
    }
  }, [visible]);

  const colors = ["vermelho", "azul", "verde", "amarelo"];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      accessibilityViewIsModal
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <Text
            ref={titleRef}
            style={styles.title}
            accessible
            accessibilityRole="header"
            {...(Platform.OS === "web" ? { tabIndex: -1 } : {})}
            accessibilityLabel={t("Wild_card_played_acc")}
          >
            {t("Wild_card_played_title")}
          </Text>

          <Text style={styles.subtitle}>{t("Choose_color_title")}</Text>

          {colors.map((colorValue) => {
            const colorKey = getColorKey(colorValue);
            const translatedColor = t(`colors.${colorKey}`);

            return (
              <TouchableOpacity
                key={colorValue}
                onPress={() => onChooseColor(colorValue)}
                style={styles.colorButton}
                accessibilityLabel={t("Choose_color_btn_acc", {
                  color: translatedColor,
                })}
                accessibilityRole="button"
              >
                <Text style={styles.option}>{translatedColor}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  dialog: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 16,
    width: "85%",
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
    color: "#000",
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: "center",
    color: "#444",
  },
  colorButton: {
    width: "100%",
    paddingVertical: 12,
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  option: {
    fontSize: 18,
    color: "#007AFF",
    fontWeight: "500",
  },
});
