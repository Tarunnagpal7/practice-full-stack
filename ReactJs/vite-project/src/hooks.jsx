

import { useState } from "react";

export default function Hook(){
     let [counter,setcounter] = useState(0);
     function add(){
         if(counter < 20){
             setcounter(counter + 1);
         }
         else alert('counter cannot be greater than 20');
     }
     function sub(){
         if(counter > 0){
            setcounter(counter - 1);
         }
         else alert('counter cannot be less than 0');
     }
    return(
        <>
        <h1> Button using useState  :  {counter} </h1>
        <button onClick={add}>Add Counter</button>
        <br/>
        <button onClick={sub}> Sub Counter </button>
         </>
    )

}