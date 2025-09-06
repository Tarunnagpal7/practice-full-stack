import { useDispatch,useSelector } from "react-redux";
import { removeTodo } from "../features/todoSlice";

export const TodoItems =()=>{
 
    const dispatched = useDispatch();
    const todos = useSelector(state =>state.todos)

    return(
          <div>
           { todos.map((todo) =>(
              <li key={todo.id}>
                 <div className='text-black'>{todo.text}</div>
                { console.log(todo.text)}
                <button
             onClick={() => dispatched(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
            >
                click me
            </button>
          </li>
           ))}

          </div>

    );
}