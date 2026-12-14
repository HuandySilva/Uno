import { CartaUno, CorCarta } from "./CartaUno"; // Ajuste o caminho conforme sua pasta

export interface Jogador {
  connectionId: string;
  nome: string;
  mao: CartaUno[];
}

export interface Mesa {
  id: string;
  modoJogo: string;
  status: "AGUARDANDO_JOGADORES" | "JOGANDO" | "FINALIZADO";
  jogadores: Jogador[];
  indiceJogadorDaVez: number;
  corAtual: CorCarta;
  cartaTopo: CartaUno | null;
}
