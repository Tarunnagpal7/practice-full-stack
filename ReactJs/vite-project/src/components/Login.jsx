import react,{ useContext ,useState} from "react";
import UserContext from "../context/UserContext";

function Login(){
    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')

     const {setUser} = useContext(UserContext) 
 
    const handleSubmit=(e)=>{
            e.preventDefault()
            setUser({username,password})
    }

     return(
        <>
            <div>
                <h1> LOGIN </h1>

                <h2> Name : </h2>
                <input  
                type="text"
                placeholder="Name"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
                className="m-2"
                 />

                 <h2>Password</h2>
                 <input 
                  type="password"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  placeholder="password"
                  className="m-2"
                 />

                 <button onClick={handleSubmit}> SUBMIT</button>
            </div>
        </>
     )

}
export default Login