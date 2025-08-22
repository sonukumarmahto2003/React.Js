import { useState } from "react";
import Header from "./Header";

function Apple() {
  const [counter,setCounter] = useState(0)
  return (
      <div>
        <h1>Hello React 19</h1>
        <h1>Counter val : {counter}</h1>
        <button onClick={()=>setCounter(counter+1)}>Increase Counter Val</button>
        <Header/>
      </div>
  )
}

export default Apple;