import React from "react";
import  './Cards.css'

const Cards = ({dragonballData}) => {
    return (
        <div className= 'cards-container'>
            {dragonballData?.map((character) => (
                <div className='card'>
                    <img src={character.image} />
                    <h2>{character.name} </h2>
                    <p>{character.ki} </p>
                </div>
            ))}

        </div>
    )
}
export default Cards;