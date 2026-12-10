import { useState } from "react";
function App() {
  
  let [count,setCount] = useState(0);

  function addCount(){
    if(count === 20){
      setCount(count);
    }
    else{
      setCount(count + 1);
    }
  }
  function removeCount(){
    if(count <= 0){
      setCount(0)
    }
    else{
      setCount(count - 1)
    }
    
  }
  return(
    <>
      <button onClick={addCount}>+</button>
      <h1>Count: {count}</h1>
      <button onClick={removeCount}>-</button>
    </>
  );
}

export default App;