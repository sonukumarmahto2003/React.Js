import Login,{Profile,Setting, userkey} from "./userComponent";

function App() {
  const userName = "sonu kumar"
  let x=20;
  let y=30;
    return (
      <div>
        <h1>Importing and Exporting Components</h1>
        <Login/>
        <Profile/>
        <Setting/>
        <h1>{userkey}</h1>
        <h1>{userName}</h1>
        <h1>{10+20+30}</h1>
        <h1>{x*y}</h1>
        <button onClick={()=>alert("hello")}>Click</button>
      </div>
    )
}

export default App;





