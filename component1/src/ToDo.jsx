function ToDo() {
    return (
        <div>
            <h1>Sonu Kumar ToDos</h1>
            <img src="https://plus.unsplash.com/premium_photo-1755624284136-2ffd5ba14b4a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            <ul>
                <li>Invent new traffic Lights</li>
                <li>Rehearse a movie scene</li>
                <li>Improve the spectrum technology</li>
            </ul>
            <button onClick={()=>alert("function called")}>Click Me</button>
        </div>
    )
}

export default ToDo;