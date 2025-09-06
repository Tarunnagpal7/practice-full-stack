import { useState } from "react"

export default function Changer(){
      const [color,setColor] = useState("olive")
     return(
        
        <div className="w-full h-screen"
        style={{background:color}}
        >
           <div className=" fixed flex flex-wrap bottom-12 inset-x-0 justify-center px-2"> 
           <div className=" flex flex-wrap justify-center px-3 py-2 bg-white rounded-xl  shadow-2xl"> 
                   <button className="outline-none px-4  py-1 rounded-xl mx-2  shadow-lg"
                     style={{backgroundColor:"red"}}
                     onClick={()=> setColor("Red")}
                   >Red</button>
                   <button className="outline-none px-4  py-1 rounded-xl mx-2  shadow-lg"
                     style={{backgroundColor:"yellow"}}
                     onClick={()=> setColor("yellow")}
                   >Yellow</button>
                   <button className="outline-none px-4  py-1 rounded-xl mx-2  shadow-lg"
                     style={{backgroundColor:"black"}}
                     onClick={()=> setColor("black")}
                   >Black</button>
                   <button className="outline-none px-4  py-1 rounded-xl mx-2  shadow-lg"
                     style={{backgroundColor:"green"}}
                     onClick={()=> setColor("green")}
                   >Green</button>
           </div>
            </div>       
        
       </div>
    
     )
}