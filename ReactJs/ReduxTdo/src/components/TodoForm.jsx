import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoSlice";
import React, {useState} from 'react'
export const TodoForm=()=>{
   const [input,setInput] = useState('')
   const dispatched = useDispatch();
     const handleMessage =(e)=>{
        e.preventDefault()
        dispatched(addTodo(input))
        setInput('');
     }
    return (
        <form  className="flex" onSubmit={handleMessage}>
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={input}
                onChange={(e)=>setInput(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}