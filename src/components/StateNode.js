import React from 'react'
import { cardToGIFName } from '../helpers/cardToGIFName';
import { Handle, Position } from '@xyflow/react';

const StateNode = ({data, id}) => {
  const {constraints, D1, D2, D3} = data;
  const allSameDomains = constraints.includes("AllDiff");
  console.log(allSameDomains)

  return (
    <>
    <Handle type="target" position={Position.Top} id={id} />
    <div className='state-node'>
        <p>Constraints Left: {constraints.map((constraint, i)=>{return constraint+ (i!==constraints.length-1?", ":"")})}</p>
        <div>
            <p>D1: </p>
        { !allSameDomains && 
            D1.map((card, i)=>{
                const fileNameOfCardGIF = cardToGIFName(card);
                return <div className={`card`} key={`D1-card-${i}`}>
                    <img src={require(`../cards/newcards/${fileNameOfCardGIF}`)} alt='' />
                </div>
            })
        }
        </div>
        <div>
            <p>D2: </p>
        { 
            D2.map((card, i)=>{
                const fileNameOfCardGIF = cardToGIFName(card);
                if (!allSameDomains) {
                    return <div className={`card`} key={`D2-card-${i}`}>
                        <img src={require(`../cards/newcards/${fileNameOfCardGIF}`)} alt='' />
                    </div>
                } else {
                    return <div className={`card vertical-card`} key={`D2-card-${i}`}>
                        <img src={require(`../cards/newcards/${fileNameOfCardGIF}`)} alt='' />
                    </div>
                }
            })
        }
        </div>
        <div>
            <p>D3: </p>
        { !allSameDomains && 
            D3.map((card, i)=>{
                const fileNameOfCardGIF = cardToGIFName(card);
                return <div className={`card`} key={`D3-card-${i}`}>
                    <img src={require(`../cards/newcards/${fileNameOfCardGIF}`)} alt='' />
                </div>
            })
        }
        </div>
    </div>
    <Handle type="source" position={Position.Bottom} id={id} />
    </>
  )
}

export default StateNode