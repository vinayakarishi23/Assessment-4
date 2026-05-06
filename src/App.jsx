import { useState } from 'react'
import './App.css'
import Props from './components/Props'
import StateExample from './components/StateExample'
import UseEffectExample from './components/UseEffectExample'
import UseStateExample from './components/UseStateExample'

function App() {
  const [count, setCount] = useState(0)
  const a = 'Hello im data from props(Abcd)'

  return (
    <div>
    <Props data1={a} />
    <StateExample />
    <UseStateExample />
    <UseEffectExample />
    </div>
  )
}

export default App