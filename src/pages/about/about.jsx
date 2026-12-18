
import React, { useEffect, useState } from "react";
import "./about.css";

function About() {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCharacters() {
      const apis = [
        "https://api.tenrai.org/v1/anime/40748/characters",
        "https://api.jikan.moe/v4/anime/40748/characters",
      ];

      for (const api of apis) {
        try {
          const response = await fetch(api);

          if (!response.ok) {
            continue;
          }

          const result = await response.json();

          const list = (result.data || [])
            .map((item) => {
              const character = item.character || item;

              const image =
                character.images?.jpg?.image_url ||
                character.images?.webp?.image_url ||
                character.images?.jpg?.large_image_url ||
                character.images?.webp?.large_image_url;

              return {
                id: character.mal_id,
                name: character.name,
                image: image,
              };
            })
            .filter((character) => character.id && character.name && character.image)
            .slice(0, 16);

          if (list.length > 0) {
            setCharacters(list);
            setError("");
            return;
          }
        } catch (err) {
          console.error("API connection error:", err);
        }
      }

      setError("Unable to load character pictures. Please check your internet connection.");
    }

    fetchCharacters();
  }, []);

  return (
    <div className="jujutsu-page">

      <h1 className="jujutsu-title">
        JUJUTSU KAISEN
      </h1>

      {error && (
        <p className="jujutsu-error">{error}</p>
      )}

      <div className="jujutsu-grid">

        {characters.map((character) => (
          <div className="jujutsu-card" key={character.id}>

            <img
              src={character.image}
              alt={character.name}
              loading="lazy"
            />

            <h2>{character.name}</h2>

          </div>
        ))}

      </div>

    </div>
  );
}

export default About;
