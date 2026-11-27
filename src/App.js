import React, { useState } from "react";
import "./App.css";

const mascote = "/img/mascote.png";

function App() {
  const [pontos, setPontos] = useState(0);
  const [chutes, setChutes] = useState(0);
  const [mensagem, setMensagem] = useState("Escolha onde você quer chutar!");
  const [goleiro, setGoleiro] = useState("");
  const [resultado, setResultado] = useState("");
  const [aguardando, setAguardando] = useState(false);
  const [finalizado, setFinalizado] = useState(false);

  function chutar(direcao) {
    if (aguardando || finalizado) return;

    const opcoes = ["esquerda", "centro", "direita"];
    const defesa = opcoes[Math.floor(Math.random() * 3)];

    setGoleiro(defesa);
    setChutes((c) => c + 1);
    setAguardando(true);

    if (direcao === defesa) {
      setMensagem("🧤 O GOLEIRO DEFENDEU!");
      setResultado("defesa");
    } else {
      setMensagem("⚽ GOOOOOL!");
      setResultado("gol");
      setPontos((p) => p + 1);
    }
  }

  function proximoChute() {
    if (chutes >= 5) {
      setFinalizado(true);
      return;
    }

    setAguardando(false);
    setGoleiro("");
    setResultado("");
    setMensagem("Escolha onde você quer chutar!");
  }

  function reiniciar() {
    setPontos(0);
    setChutes(0);
    setGoleiro("");
    setResultado("");
    setAguardando(false);
    setFinalizado(false);
    setMensagem("Escolha onde você quer chutar!");
  }

  return (
    <div className="pagina">
      <header className="cabecalho">
        <h1>⚽ DESAFIO DOS PÊNALTIS</h1>
        <p>Mostre que você é craque!</p>
      </header>

      <div className="painel">
        <div className="placar">
          <div>
            <span>GOLS</span>
            <strong>{pontos}</strong>
          </div>

          <div>
            <span>CHUTES</span>
            <strong>{chutes}/5</strong>
          </div>
        </div>

        {!finalizado ? (
          <>
            <div className="campo">
              <div className="gol">
                <div className="trave"></div>

                <div className="rede">
                  <div className="goleiro">
                    {goleiro === "esquerda" && "🧤"}
                    {goleiro === "centro" && "🧍"}
                    {goleiro === "direita" && "🧤"}
                    {!goleiro && "🥅"}
                  </div>

                  {resultado === "gol" && (
                    <div className="bola">⚽</div>
                  )}
                </div>
              </div>

              <div className="jogador">
                <img src={mascote} alt="Mascote jogador" />
                <p>SEU JOGADOR</p>
              </div>
            </div>

            <div className="mensagem">
              {mensagem}
            </div>

            <h3>ESCOLHA A DIREÇÃO DO CHUTE</h3>

            <div className="botoes-chute">
              <button
                disabled={aguardando}
                onClick={() => chutar("esquerda")}
              >
                ↖ ESQUERDA
              </button>

              <button
                disabled={aguardando}
                onClick={() => chutar("centro")}
              >
                ↑ CENTRO
              </button>

              <button
                disabled={aguardando}
                onClick={() => chutar("direita")}
              >
                ↗ DIREITA
              </button>
            </div>

            {aguardando && (
              <button className="proximo" onClick={proximoChute}>
                {chutes === 5 ? "VER RESULTADO" : "PRÓXIMO CHUTE"}
              </button>
            )}
          </>
        ) : (
          <div className="resultado-final">
            <h2>🏆 FIM DE JOGO!</h2>
            <p>Você marcou {pontos} de 5 gols!</p>

            <h3>
              {pontos >= 4
                ? "CRAQUE DA PARTIDA!"
                : pontos >= 2
                ? "BOM JOGO!"
                : "TENTE NOVAMENTE!"}
            </h3>

            <button onClick={reiniciar}>
              JOGAR NOVAMENTE
            </button>
          </div>
        )}
      </div>

      <footer>
        <p>🏟️ DESAFIO DOS PÊNALTIS - FLIPERAMA</p>
      </footer>
    </div>
  );
}

export default App;

