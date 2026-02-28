import {useState} from "react";
import {Counter} from "./Counter.jsx";
import {Elephant} from "./Elephant.jsx";

export function Game() {
const [activePage, setActivePage] = useState('counter')

  const handleFinish = () => {setActivePage('elephant')}
  const resetGame = () => {
  setActivePage('counter')
  }

  return (
    <div>
      {
        activePage === 'counter'
        && <Counter onFinish={handleFinish}/>}
      {activePage === 'elephant'
        && <Elephant resetGame={resetGame}/>}
    </div>
  )
}
