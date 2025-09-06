import { createContext,useContext } from "react";

export const todoContext  = createContext({
    todos : [
        {
           id : 1,
           todo : " Hey its my first todo",
           completed : "false",
        }
    ],
    addTodo :  (todo)=>{},
    toggleComplete: (id) =>{},
    deleteTodo : (id)=>{},
    updateTodo : (id,todo) =>{}
})

export const TodoProvider = todoContext.Provider

export const useTodo = () =>{
    return useContext(todoContext)
}
