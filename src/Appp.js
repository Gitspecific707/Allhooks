import React from "react";
import useCounter from "./useCounter";

const Appp=()=>{
    const [value,increment,decrement,reset]=useCounter(0,5);
return(
    <>
    <h1>{value}</h1>
    <button onClick={increment}>+</button>
    <button onClick={reset}>reset</button>
    <button onClick={decrement}>-</button>
    
    
    </>
)
}

export default Appp;













