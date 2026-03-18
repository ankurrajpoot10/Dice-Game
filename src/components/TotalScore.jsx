import React from 'react'

const TotalScore = ({ totalScore }) => {
  return (
   <div className='  flex flex-col  gap-1'> 
        <h1 className=' font-bold text-7xl'>{totalScore}</h1>
        <p className='font-bold text-lg'>Total Score</p>
     </div>
  )
}

export default TotalScore
