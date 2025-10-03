import React from 'react'

const DataDisplay = ({allDiffChecks, allNumberChecks, allColorChecks, allShapeChecks, allFillChecks}) => {
  return (
    <div className='data-display-container'>
        <h2>allDiffChecks: {allDiffChecks}</h2>
        <h2>allNumberChecks: {allNumberChecks}</h2>
        <h2>allColorChecks: {allColorChecks}</h2>
        <h2>allShapeChecks: {allShapeChecks}</h2>
        <h2>allFillChecks: {allFillChecks}</h2>
    </div>
  )
}

export default DataDisplay