import React from 'react'
import { cardToGIFName } from '../helpers/cardToGIFName'

const CardDisplay = ({cards, cardsSelected, setCardsSelected}) => {

  function handleClick(card) {
    if (!cardsSelected.includes(card)) {
        setCardsSelected([...cardsSelected, card]);
    } else {
        cardsSelected.splice(cardsSelected.indexOf(card), 1);
        setCardsSelected([...cardsSelected]);
    }
  }

  return (
    <div className='card-display-container'>
        {
            cards.map((card, i)=> {
                const fileNameOfCardGIF = cardToGIFName(card);
                return <div className={`card ${cardsSelected.includes(card) ? "selected" : ""}`} onClick={()=>handleClick(card)} key={`card-${i}`}>
                    <img src={require(`../cards/newcards/${fileNameOfCardGIF}`)} alt='' />
                </div>
            })
        }
    </div>
  )
}

export default CardDisplay