
import React, { useEffect, useState } from "react";
import "./contact.css";

function Contact() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    async function getCharacters() {
      try {
        const response = await fetch(
          "https://api.tenrai.org/v1/anime/11061/characters"
        );

        if (!response.ok) {
          throw new Error("API connection failed");
        }

        const result = await response.json();

        const characterList = (result.data || [])
          .filter((item) => {
            const character = item.character;

            return (
              character?.images?.jpg?.image_url ||
              character?.images?.webp?.image_url
            );
          })
          .slice(0, 16)
          .map((item) => ({
            id: item.character.mal_id,
            name: item.character.name,
            image:
              item.character.images.jpg?.image_url ||
              item.character.images.webp?.image_url,
          }));

        setCharacters(characterList);

      } catch (error) {
        console.error("Character API Error:", error);
      }
    }

    getCharacters();
  }, []);

  return (
    <div className="hunter-page">

      <h1 className="hunter-title">
        HUNTER × HUNTER
      </h1>

      <div className="hunter-grid">

        {characters.map((character) => (
          <div className="hunter-card" key={character.id}>

            <img
              src={character.image}
              alt={character.name}
            />

            <h2>{character.name}</h2>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Contact;
