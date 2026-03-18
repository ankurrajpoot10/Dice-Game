import React from 'react'

const NumberSelector = ({selectedNumber, setSelectedNumber}) => {
    
     function handleNumberSelect(number){
        setSelectedNumber(number)
     }
  return (
    <div className='flex flex-col  gap-5'>
      <p className='text-blue-950'>Please Select a Number before rolling the dice..😁</p>
        <div className='flex flex-row space-x-4'><div 
        > <button  className=' w-15 h-15 border-1 bg-blue-300 hover:bg-black text-white ' onClick={() => handleNumberSelect(1)}>1 </button></div>
            <div> <button className=' w-15 h-15 border-1 bg-blue-300 hover:bg-black text-white ' onClick={() => handleNumberSelect(2)}>2 </button></div>
            <div> <button className=' w-15 h-15 border-1 bg-blue-300 hover:bg-black text-white ' onClick={() => handleNumberSelect(3)}>3 </button></div>
            <div> <button className=' w-15 h-15 border-1 bg-blue-300 hover:bg-black text-white ' onClick={() => handleNumberSelect(4)}>4 </button></div>
             <div> <button className=' w-15 h-15 border-1 bg-blue-300 hover:bg-black text-white ' onClick={() => handleNumberSelect(5)}>5 </button></div>
             <div> <button className=' w-15 h-15 border-1 bg-blue-300 hover:bg-black text-white ' onClick={() => handleNumberSelect(6)}>6 </button></div>
             </div>
             
        <div> <h1 className=' font-bold float-end'>Select Number: {selectedNumber} </h1></div>
      
    </div>
  )
}

export default NumberSelector
