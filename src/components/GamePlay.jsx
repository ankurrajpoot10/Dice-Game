import React from 'react'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import RoleDice from './RoleDice'

const GamePlay = () => {
    const [selectedNumber, setSelectedNumber] = React.useState(null)
      const [diceValue, setDiceValue] = React.useState(1)
      const [totalScore, setTotalScore] = React.useState(0)

     const handleRollDice = () => {
    const randomValue = Math.floor(Math.random() * 6) + 1
    setDiceValue(randomValue)
    if(randomValue === selectedNumber){
        setTotalScore(prevScore => prevScore + randomValue)
    }
    else{
        setTotalScore(prevScore => prevScore - randomValue)
    }
    
  }
    
  return (
    
   <div>
     <div className='w-full  bg-white flex m-auto content-center flex-row justify-items-evenly gap-150  p-15 ' >
     
     <TotalScore  totalScore={totalScore} />
     <NumberSelector  selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber} />
    
      
    </div>
     <div>
       
    </div>
    <RoleDice  setSelectedNumber={setSelectedNumber} setTotalScore={setTotalScore} diceValue={diceValue} handleRollDice={handleRollDice} />
   
     
   </div>
  )
}

export default GamePlay
