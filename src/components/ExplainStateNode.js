import { Handle, Position } from '@xyflow/react';
import React from 'react'

const ExplainStateNode = ({data, id}) => {
    const {constraint, reason} = data;
  return (
    <>
        <Handle type="target" position={Position.Top} id={id}/>
        <div className='explain-node'>
            {/* <Handle type="target" position={Position.Top} id={id}/> */}
            <h1>Branch on {constraint}</h1>
            <p>{reason}</p>
        </div>
        <Handle type="source" position={Position.Bottom} id={id} />
    </>
  )
}

export default ExplainStateNode