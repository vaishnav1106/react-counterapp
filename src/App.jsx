import { useState } from "react"

function App(){
  const [count, setCount] = useState(0)
  const increase = () => {
    setCount(count+1)
  }

  const decrease = () =>{
    if(count > 0){
      setCount(count-1)
    }
  }

  return(
    <div className="container">
       <h1>Smart Counter</h1>
       <h2>{count}</h2>

       <div className="buttons">
         <button onClick={decrease}>-</button>
         <button onClick={increase}>+</button>
       </div>
    </div>
  )
}

export default App