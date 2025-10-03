import { Handle, Position } from '@xyflow/react';
import React from 'react'
import { cardToGIFName } from '../helpers/cardToGIFName';

const EndNode = ({data, id}) => {
    const {number, currentState} = data;
    let card1, card2, card3;
    if (number !== 0) {
      card1 = currentState["D1"][0];
      card2 = currentState["D2"][0];
      card3 = currentState["D3"][0];
    }
  return (
    <>
    <Handle type="target" position={Position.Top} id={id} />
    {number !== 0 ? <div className='explain-node'>
        <h1>Solution Found</h1>
        <div className="card-set">
          <div className="card">
            <img src={require(`../cards/newcards/${cardToGIFName(card1)}`)} alt='' />
          </div>
          <div className="card">
            <img src={require(`../cards/newcards/${cardToGIFName(card2)}`)} alt='' />
          </div>
          <div className="card">
            <img src={require(`../cards/newcards/${cardToGIFName(card3)}`)} alt='' />
          </div>
        </div>

    </div> : <div className='zero-node'> hi </div>}
    <Handle type="source" position={Position.Bottom} id={id} />
    
    </>
  )
}

export default EndNode