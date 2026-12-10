import { useState } from "react";
import ColorPallete from "./components/ColorPallete";

function App(){
  let [color,setColor] = useState("");
  console.log(color)

  function handleColor(color){
    setColor(color)
    document.body.style.backgroundColor=color
  }
  return(
    <div>
      <ColorPallete handleColor={handleColor}/>
    </div>
  );
}
export default App;