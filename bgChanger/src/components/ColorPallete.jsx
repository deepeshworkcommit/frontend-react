function ColorPallete({handleColor}){
    return(
        <>
            <button onClick={()=>(handleColor("red"))}>Red</button>
            <button onClick={()=>(handleColor("yellow"))}>Yellow</button>
            <button onClick={()=>(handleColor("green"))}>Green</button>
            <button onClick={()=>(handleColor("black"))}>Black</button>
        </>
    );
}

export default ColorPallete;