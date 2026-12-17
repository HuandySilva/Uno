export type CorCarta = "vermelho" | "amarelo" | "verde" | "azul" | "preto";

export type AcaoEspecial =
  | "pular"
  | "reverso"
  | "comprarDois"
  | "comprarQuatro"
  | "coringa"
  | "gado"
  | "bomba"
  | "cachaca"
  | "olhar_43"
  | "lata_lixo"
  | "propina";

export interface CartaUno {
  id: string; // um identificador para a carta
  cor?: CorCarta;
  numero?: number; // cartas especiais não têm número
  acaoEspecial?: AcaoEspecial | null; // null ou undefined = carta comum
}
