// const fruit = (name) => {
//     alert(name)
//   }

function App() {

  function callFun() {
    alert("function called")
  }

  // const fruit = () => {
  //   alert("apple")
  // }

  const fruit = (name) => {
    alert(name)
  }

  
  return(
    <div>
    <h1>Event and function call</h1>
    {/* <button onClick={callFun}>Click Me1</button>
    <button onClick={fruit}>Click Me2</button> */}
     <button onClick={()=>fruit("apple1")}>Click Me1</button>
    <button onClick={()=>fruit("banana1")}>Click Me2</button>
    </div>
  )
}

export default App;