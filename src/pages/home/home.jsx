
import React, { useEffect, useState } from "react";
import "./home.css";

function Home() {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getCharacters() {
      try {
        const response = await fetch(
          "https://dragonball-api.com/api/characters?page=1&limit=16"
        );

        if (!response.ok) {
          throw new Error("Failed to connect to Dragon Ball API.");
        }

        const result = await response.json();

        setCharacters(
          (result.items || []).filter((character) => character.image)
        );
      } catch (err) {
        console.error("Dragon Ball API Error:", err);
        setError("Unable to load Dragon Ball characters. Please try again.");
      }
    }

    getCharacters();
  }, []);

  return (
    <div className="dragon-page">

      <h1 className="dragon-title">DRAGON BALL</h1>

      {error && <p className="dragon-error">{error}</p>}

      <div className="dragon-grid">
        {characters.slice(0, 16).map((character) => (
          <div className="dragon-card" key={character.id}>

            <img
              src={character.image}
              alt={character.name}
              loading="lazy"
            />

            <h2>{character.name}</h2>

            {character.ki && <p>Ki: {character.ki}</p>}

          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;
