import { CartaUno } from "./CartaUno";
import type { ModoJogoID } from "../context/SettingsContext";

export interface UnoState {
  modoAtivo: ModoJogoID;
  baralho: CartaUno[];
  maoJogador: CartaUno[];
  maoPC: CartaUno[];
  cartaTopo: CartaUno | null;
  historicoMesa: CartaUno[];
  vezDoJogador: boolean;
  corAtual: string | null;
  precisaComprar: boolean; // Era seu useRef
  jaComprouNoTurno: boolean;
  status: "INICIO" | "JOGANDO" | "ESCOLHENDO_COR" | "FIM";
  aguardandoUno: boolean;
  jogadorDisseUno: boolean;
  pcDisseUno: boolean;
  quantidadeParaComprar?: number;
  statusMensagem?: string; // Chave i18n da mensagem de estado, quando disponível
  pendenteRouboMelhorCarta?: boolean; // Para a regra do Gado
  efeitoAleatorioAtivo?: boolean; // Para a Cachaça
  bloqueioAcumulado?: number; // Para o Olhar 43
}
