import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [pokemon, setPokemon] = useState(null);
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadPokemon = async () => {
    setLoading(true);
    const randomId = Math.floor(Math.random() * 151) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const data = await response.json();

    const image = data.sprites.other["official-artwork"].front_default;
    if (!image) {
      loadPokemon();
      return;
    }

    const allIds = Array.from({ length: 151 }, (_, i) => i + 1);
    const randomIds = allIds.sort(() => 0.5 - Math.random()).slice(0, 3);
    const responses = await Promise.all(
      randomIds.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(r => r.json()))
    );
    const names = responses.map(p => p.name);

    const allOptions = [...names, data.name].sort(() => 0.5 - Math.random());

    setPokemon({ name: data.name, image });
    setOptions(allOptions);
    setMessage("");
    setLoading(false);
  };

  const handleAnswer = (name) => {
    if (name === pokemon.name) {
      setMessage("🎉 Você acertou!");
    } else {
      setMessage(`❌ Você errou! Era ${pokemon.name.toUpperCase()}`);
    }
  };

  return (
    <div className="container">
      {!gameStarted ? (
        <div className="start-screen">
          <h1>Você é um bom treinador Pokémon?</h1>
          <button onClick={() => { setGameStarted(true); loadPokemon(); }}>
            Começar Jogo
          </button>
        </div>
      ) : (
        <div className="quiz-card">
          <h2>Quem é esse Pokémon?</h2>

          {loading ? (
            <p>Carregando...</p>
          ) : (
            <>
              {pokemon && <img src={pokemon.image} alt="Pokémon" className="pokemon-img" />}
              <div className="options">
                {options.map((opt, index) => (
                  <button key={index} onClick={() => handleAnswer(opt)}>
                    {opt}
                  </button>
                ))}
              </div>
              {message && <p className="message">{message}</p>}
              <button onClick={loadPokemon} className="next-btn">
                Próximo Pokémon
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

