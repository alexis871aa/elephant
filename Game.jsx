import {createRoot} from "react-dom/client";
import {useState} from "react";
import {Counter} from "./Counter.tsx";
import {Elephant} from "./Elephant.tsx";
const rootEl= document.getElementById('root')
const reactRoot = createRoot(rootEl!)
reactRoot.render(<Game />)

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
