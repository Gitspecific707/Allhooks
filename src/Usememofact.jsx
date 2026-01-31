import { useMemo, useState } from "react"

const Usememofact=()=>{
    const [num,setNum]=useState(1);
   
    const result=useMemo(()=>{
let f=1;
for(let i=num;i>=1;i--){
f=f*i;

}
return f;
    },[num])
    
    return(
        <>
        <div>factorial of {num} is {result}</div>
        <button onClick={()=>setNum(num+1)}>+</button>
        </>
    )
}

export default Usememofact;