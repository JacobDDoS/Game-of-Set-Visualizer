import React from 'react'

const ButtonDisplay = (
  {cards, setCardsInPlay, setCardsSelected, solutions, setSolutions, showBruteForceSolution,
     setsFound, setSetsFound, reset, oneCardHint, twoCardHint, setAllDiffChecks, setAllNumberChecks, 
     setAllColorChecks, setAllShapeChecks, setAllFillChecks}
    ) => {
  return (
    <div className='button-display-container'>
      <button onClick={()=>showBruteForceSolution(cards, setSetsFound, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks)}>Brute Force</button>
      <button onClick={()=>reset(setCardsInPlay, setCardsSelected, setSetsFound, setSolutions, setAllDiffChecks, setAllNumberChecks, setAllColorChecks, setAllShapeChecks, setAllFillChecks)}>Reset</button>
      <button onClick={()=>oneCardHint(setCardsSelected, setsFound, solutions)}>One Card Hint</button>
      <button onClick={()=>twoCardHint(setCardsSelected, setsFound, solutions)}>Two Card Hint</button>
    </div>
  )
}

export default ButtonDisplay