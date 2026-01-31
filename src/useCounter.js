import React from "react";
import { useState } from "react";

const useCounter=(initialValue,incValue)=>{
    const[value,setValue]=useState(initialValue,incValue);
    const increment=()=>{
        setValue(value+incValue);
    }
    const decrement=()=>{
        setValue(value-incValue);
    }
    const reset=()=>{
        setValue(initialValue);
    }
    return [value,increment,decrement,reset]
}
export default useCounter;

















