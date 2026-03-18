
import React from 'react'
import StartGame from './components/StartGame'
import GamePlay from './components/GamePlay'
const App = () => {
  const [start, setStart] = React.useState(false)
  function handleStart(){
    setStart(true)
  }
  return (
    <>
    {start ? <GamePlay /> : <StartGame handleStart={handleStart} />}
    </>
  )
}

export default App
