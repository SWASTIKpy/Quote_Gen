import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [quote, setQuote] = useState(0)

const res = async () => {
  const res = await fetch("https://dummyjson.com/quotes/random");
  const data = await res.json();
  const quote = data.quote;
  setQuote(quote)
}

  return (
    <>
      <div>
        <h1 className='text-amber-400'>{quote}</h1>
        <button onClick={res} className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 active:scale-95 transition">
  Fetch Quote 
</button>
      </div>
    </>
  )
}

export default App
