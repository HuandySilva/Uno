import { UnoState } from "@/types/UnoState";
import { CartaUno } from "@/types/CartaUno";
import { RegraExecutora } from "@/types/UnoRules";
import * as TretaHelpers from "@/utils/tretaHelpers";

export const REGRAS_TRETA: Record<string, RegraExecutora> = {
  bomba: (state) => ({
    precisaComprar: true,
    quantidadeParaComprar: 12,
    statusMensagem: "treta_announces.bomba",
  }),

  // GADO: O oponente é gado e te dá a melhor carta dele de presente
  gado: (state) => {
    // Quem jogou a carta (o malandro) e quem perde (o gado)
    const quemJogou = state.vezDoJogador ? "jogador" : "pc";
    const maoDoGado =
      quemJogou === "jogador" ? [...state.maoPC] : [...state.maoJogador];
    const minhaMao =
      quemJogou === "jogador" ? [...state.maoJogador] : [...state.maoPC];

    // Encontra a melhor carta na mão do "Gado"
    const resultado = TretaHelpers.encontrarMelhorCarta(maoDoGado);

    if (!resultado) {
      return { statusMensagem: "treta_announces.gado_empty" };
    }

    // A Mágica: Remove do gado e coloca na sua mão
    maoDoGado.splice(resultado.indice, 1);
    minhaMao.push(resultado.carta);

    return {
      maoJogador: quemJogou === "jogador" ? minhaMao : maoDoGado,
      maoPC: quemJogou === "pc" ? minhaMao : maoDoGado,
      statusMensagem: "treta_announces.gado",
    };
  },

  olhar_43: (state) => ({
    bloqueioAcumulado: 3,
    statusMensagem: "treta_announces.olhar_43",
  }),

  cachaca: (state) => {
    const efeito = TretaHelpers.sortearEfeitoCachaca();
    const mensagens: Record<string, string> = {
      comprar: "treta_announces.cachaca_draw",
      pular: "treta_announces.cachaca_skip",
      jogar_aleatoria: "treta_announces.cachaca_random_card",
    };
    return {
      statusMensagem: mensagens[efeito] ?? "treta_announces.cachaca",
    };
  },

  lata_lixo: (state) => {
    const quemJoga = state.vezDoJogador ? "jogador" : "pc";
    const maoDono =
      quemJoga === "jogador" ? [...state.maoJogador] : [...state.maoPC];
    const maoAlvo =
      quemJoga === "jogador" ? [...state.maoPC] : [...state.maoJogador];

    const { cartas, indices } = TretaHelpers.encontrarPioresCartas(maoDono, 2);
    if (cartas.length === 0) {
      return { statusMensagem: "treta_announces.lata_lixo_empty" };
    }

    indices.sort((a, b) => b - a).forEach((idx) => maoDono.splice(idx, 1));
    maoAlvo.push(...cartas);

    return {
      maoJogador: quemJoga === "jogador" ? maoDono : maoAlvo,
      maoPC: quemJoga === "pc" ? maoDono : maoAlvo,
      statusMensagem: "treta_announces.lata_lixo",
    };
  },

  propina: (state) => {
    const quemJoga = state.vezDoJogador ? "jogador" : "pc";
    const coringaSuborno: CartaUno = {
      id: `propina-${Math.random()}`,
      cor: "preto",
      acaoEspecial: "coringa",
    };

    return {
      ...(quemJoga === "jogador"
        ? { maoPC: [...state.maoPC, coringaSuborno] }
        : { maoJogador: [...state.maoJogador, coringaSuborno] }),
      statusMensagem: "treta_announces.propina",
    };
  },
};

export const MAPA_GERAL_DE_REGRAS: Record<
  string,
  Record<string, RegraExecutora>
> = {
  treta: REGRAS_TRETA,
  classico: {},
};
