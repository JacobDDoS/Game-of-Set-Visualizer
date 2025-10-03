import React from 'react'
import { cardToGIFName } from '../helpers/cardToGIFName'
import { isSetInList } from '../helpers/isSetInList'

const ValidSetsDisplay = ({sets, solutions}) => {

  return (
    <div className='valid-sets-display-container'>
        <h1>Found Sets {`${sets.length}/${solutions.length}`}</h1>
        {
            sets.map((set)=> {
                return <div className="found-set-container">
                    {
                        set.map((card, i)=> {
                            const fileNameOfCardGIF = cardToGIFName(card);
                            return <div className="found-card" key={`found-card-${i}`}>
                                        <img src={require(`../cards/newcards/${fileNameOfCardGIF}`)} alt='' />
                                    </div>
                        })
                    }
                </div>
            })
        }
        {
            // For each solution:
            //    If it has been found, then don't create an empty container
            //    If it has not bee found, create an empty container
            solutions.map((solution, i) => {
                if (isSetInList(solution, sets)) {
                    return null;
                } else {
                    return <div className="found-set-container" key={`empty-solution-set-${i}`}>

                    </div>
                }
            })
        }
    </div>
  )
}

export default ValidSetsDisplay