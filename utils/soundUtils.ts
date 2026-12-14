import {
  createAudioPlayer,
  setAudioModeAsync,
  type AudioPlayer,
} from "expo-audio";

import { CartaUno } from "../types/CartaUno";
import { SPECIAL_SOUNDS } from "../config/soundRegistry";

let audioModeConfigured = false;

async function configureAudio() {
  if (audioModeConfigured) return;

  await setAudioModeAsync({
    playsInSilentMode: true,
    interruptionMode: "mixWithOthers",
  });

  audioModeConfigured = true;
}

/**
 * Reproduz efeitos sonoros e libera o player
 * automaticamente quando a reprodução termina.
 */
async function playSound(path: number, volume: number = 1.0): Promise<void> {
  let player: AudioPlayer | null = null;
  let subscription: { remove: () => void } | null = null;

  try {
    await configureAudio();

    player = createAudioPlayer(path);
    player.volume = volume;

    const currentPlayer = player;

    subscription = currentPlayer.addListener(
      "playbackStatusUpdate",
      (status) => {
        if (status.didJustFinish) {
          subscription?.remove();
          currentPlayer.remove();
        }
      },
    );

    player.play();
  } catch (error) {
    subscription?.remove();
    player?.remove();

    console.warn("[SoundUtils] Erro ao reproduzir áudio:", error);
  }
}

export async function playShuffleSound() {
  await playSound(require("@/assets/sounds/shuffle.mp3"), 0.7);
}

export async function playDrawSound() {
  await playSound(require("@/assets/sounds/draw.mp3"), 0.7);
}

export async function playUnoSound() {
  await playSound(require("@/assets/sounds/uno.mp3"), 1.0);
}

export async function playPunishmentSound() {
  await playSound(require("@/assets/sounds/punishment.mp3"), 1.0);
}

/**
 * Música de fundo em loop.
 * O componente responsável pela música controla seu ciclo de vida.
 */
export async function playBackgroundMusic(): Promise<AudioPlayer | null> {
  try {
    await configureAudio();

    const player = createAudioPlayer(require("@/assets/sounds/background.mp3"));

    player.loop = true;
    player.volume = 0.1;
    player.play();

    return player;
  } catch (error) {
    console.error("[SoundUtils] Erro na música de fundo:", error);
    return null;
  }
}

export async function playCardSound(carta: CartaUno) {
  let soundPath: number = require("@/assets/sounds/card.mp3");

  if (carta.acaoEspecial && SPECIAL_SOUNDS[carta.acaoEspecial]) {
    soundPath = SPECIAL_SOUNDS[carta.acaoEspecial];
  }

  await playSound(soundPath);
}

function getEndingSound(ending: string): number | null {
  switch (ending) {
    case "winner":
      return require("@/assets/sounds/winner.mp3");

    case "loser":
      return require("@/assets/sounds/loser.mp3");

    case "draw":
      return require("@/assets/sounds/draw.mp3");

    default:
      return null;
  }
}

export async function playEndingSound(ending: string) {
  const sound = getEndingSound(ending);

  if (sound !== null) {
    await playSound(sound, 1.0);
  }
}
