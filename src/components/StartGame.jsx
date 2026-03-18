import React from 'react'


const StartGame = ({ handleStart }) => {
  return (
    <div className='w-full h-screen bg-amber-50 flex m-auto items-center p-auto ' >
        <div><img src=" ./images/dices.png" alt=" imgage" /></div>
       <div className='flex flex-col gap-10 items-center justify-center'>
          <h1 className='text-5xl font-bold '>Dice Game</h1>
         <button className='bg-black text-white  hover:bg-white hover:text-black hover:border-1 transition-normal font-bold w-32 h-10 rounded' onClick={handleStart}>
          Start Game
        </button>
      
       </div>

    </div>
  )
}

export default StartGame
