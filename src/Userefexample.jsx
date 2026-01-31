import { useEffect, useRef, useState } from "react"

const Userefexample=()=>{
    const [num,setNum]=useState(0);
    const prevNum=useRef('');
    const handleRandom=()=>{
        setNum(Math.ceil(Math.random()*100));
    }
    useEffect(()=>{
prevNum.current=num;
    },[num])
    return(
        <>
        
        <div>Random number : {num}</div>
        <div>Random number : {prevNum.current}</div>
        <div><button onClick={handleRandom}>Genrate number</button></div>
        </>
    )
}
export default Userefexample;