import { useEffect, useState, useRef } from "react";
import { Alert } from "react-native";
import * as signalR from "@microsoft/signalr";
import { Mesa } from "../types/MesaTypes"; // <--- Ajustado aqui!

interface UseUnoSignalRProps {
  salaId: string;
  nome: string;
  modo: string;
}

// IMPORTANTE: Mude para o IP da sua máquina no ambiente de desenvolvimento
const BACKEND_URL = "http://localhost:5112/unohub";

export function useUnoSignalR({ salaId, nome, modo }: UseUnoSignalRProps) {
  const [mesa, setMesa] = useState<Mesa | null>(null);
  const [conectado, setConectado] = useState(false);
  const connectionRef = useRef<signalR.HubConnection | null>(null);

  useEffect(() => {
    const novaConexao = new signalR.HubConnectionBuilder()
      .withUrl(BACKEND_URL)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = novaConexao;

    // --- OUVINTES DE EVENTOS ---
    novaConexao.on("MesaAtualizada", (mesaAtualizada: Mesa) =>
      setMesa(mesaAtualizada),
    );
    novaConexao.on("JogoIniciado", (mesaInicial: Mesa) => setMesa(mesaInicial));
    novaConexao.on("Erro", (mensagemErro: string) =>
      Alert.alert("Erro no Servidor", mensagemErro),
    );

    // --- CONEXÃO ---
    novaConexao
      .start()
      .then(() => {
        setConectado(true);
        console.log("[SignalR] Conectado!");
        novaConexao.invoke("ConectarNaMesa", salaId, nome, modo);
      })
      .catch((err) => {
        console.error("[SignalR] Erro:", err);
        Alert.alert("Erro de Conexão", "Não foi possível alcançar o servidor.");
      });

    // Cleanup limpo
    return () => {
      if (connectionRef.current) {
        connectionRef.current.stop();
      }
    };
  }, [salaId, nome, modo]);

  // Ações disparadas pelo usuário
  const iniciarPartida = () => {
    connectionRef.current?.invoke("IniciarJogoOnline", salaId);
  };

  const connectionId = connectionRef.current?.connectionId ?? null;

  const jogarCarta = (cartaId: string) => {
    connectionRef.current?.invoke("JogarCartaOnline", salaId, cartaId);
  };

  const comprarCarta = () => {
    connectionRef.current?.invoke("ComprarCartaOnline", salaId);
  };

  const enviarNovaCor = (cor: string) => {
    connectionRef.current?.invoke("EscolherCorOnline", salaId, cor);
  };

  return {
    mesa,
    conectado,
    connectionId,
    iniciarPartida,
    jogarCarta,
    comprarCarta,
    enviarNovaCor,
  };
}
