import React from 'react'

const RoleDice = ({ diceValue, handleRollDice,setTotalScore,setSelectedNumber }) => {

 
  return (
    <div className='flex items-center justify-center flex-col gap-3  '>
      <div className=' cursor-pointer  ' onClick={handleRollDice}>
        <img style={{ width: '150px', height: '150px' }} src={`./images/${diceValue }.png`} alt="dice one" />
      </div>
      <p className='font-bold'>Click on Dice to Roll</p>
      <div>
        <button className='bg-black text-white  hover:bg-white hover:text-black hover:border-1 transition-normal font-bold w-32 h-10 rounded' onClick={() => setTotalScore(0)&& setSelectedNumber(null) }>Reset</button>
      </div>

      
    </div>
  )
}

export default RoleDice
