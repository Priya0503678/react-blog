
function App(){
  function callFun(){
    alert("function called")
  }

  const fruit=(name)=>{
    alert(name)
  }

  return(
    <div>
      <h1>Hek=llo world</h1>
      <button onClick={()=>fruit()}>Apple</button>
      <button onClick={()=>fruit()}>Banana</button>
    </div>
  )
}

export default App