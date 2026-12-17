import { useEffect, useRef, useCallback } from "react";
import type { AudioPlayer } from "expo-audio";
import * as SoundUtils from "../utils/soundUtils";
import { useSettings } from "../context/SettingsContext";
import { CartaUno } from "../types/CartaUno";

// Definimos os tipos de sons possíveis para o TypeScript nos ajudar
type SoundType = "card" | "draw" | "uno" | "punishment" | "shuffle" | "ending";

export function useUnoAudio() {
  const { musicaAtivada, sonsAtivados } = useSettings();
  const musicaRef = useRef<AudioPlayer | null>(null);
  const velocidadeMusicaRef = useRef(1);

  // Música de Fundo: Gerencia o ciclo de vida
  useEffect(() => {
    let cancelled = false;
    let player: AudioPlayer | null = null;

    const iniciarMusica = async () => {
      if (!musicaAtivada) return;

      player = await SoundUtils.playBackgroundMusic();
      if (!player) return;

      if (cancelled) {
        player.pause();
        player.remove();
        return;
      }

      musicaRef.current = player;
      player.setPlaybackRate(velocidadeMusicaRef.current);
    };

    void iniciarMusica();

    return () => {
      cancelled = true;

      if (player) {
        if (musicaRef.current === player) {
          musicaRef.current = null;
        }
        player.pause();
        player.remove();
      }
    };
  }, [musicaAtivada]);

  /**
   * Função para tocar efeitos sonoros.
   * Se o tipo for 'card', o payload deve ser uma CartaUno.
   * Se for 'ending', o payload deve ser 'winner' | 'loser' | 'draw'.
   */
  const tocarSom = useCallback(
    async (tipo: SoundType, payload?: any) => {
      if (!sonsAtivados) return;

      try {
        switch (tipo) {
          case "card":
            // O payload aqui é a carta que veio do jogo
            await SoundUtils.playCardSound(payload as CartaUno);
            break;
          case "draw":
            await SoundUtils.playDrawSound();
            break;
          case "uno":
            await SoundUtils.playUnoSound();
            break;
          case "punishment":
            await SoundUtils.playPunishmentSound();
            break;
          case "shuffle":
            await SoundUtils.playShuffleSound();
            break;
          case "ending":
            await SoundUtils.playEndingSound(payload as string);
            break;
        }
      } catch (error) {
        console.warn(`[useUnoAudio] Erro ao tocar som ${tipo}:`, error);
      }
    },
    [sonsAtivados],
  );

  const ajustarVelocidadeMusica = useCallback((velocidade: number) => {
    const velocidadeSegura = Number.isFinite(velocidade)
      ? Math.min(2, Math.max(0.1, velocidade))
      : 1;

    velocidadeMusicaRef.current = velocidadeSegura;
    if (musicaRef.current) {
      musicaRef.current.setPlaybackRate(velocidadeSegura);
    }
  }, []);

  return { tocarSom, ajustarVelocidadeMusica };
}
