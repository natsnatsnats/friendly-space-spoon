function Card() {

  const nome = "Jogador da MIBR";
  const jogo = "Counter-Strike 2";
  const funcao = "Rifler";
  const pais = "Brasil";

  function seguir() {
    alert("Você seguiu " + nome);
  }

  return (
    <div className="card">

      <img
        src="https://picsum.photos/200"
        alt="Jogador"
      />

      <h2>{nome}</h2>

      <p><strong>Time:</strong> :contentReference[oaicite:0]{index=0}</p>

      <p><strong>Jogo:</strong> {jogo}</p>

      <p><strong>Função:</strong> {funcao}</p>

      <p><strong>País:</strong> {pais}</p>

      <button onClick={seguir}>
        Seguir jogador
      </button>

    </div>
  );
}

export default Card;