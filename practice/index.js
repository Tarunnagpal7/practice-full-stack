import connectDB from "./src/DB/db.js";
import { app } from "./app.js";

const PORT = 8000;

connectDB()
.then(()=>{
    
    console.log("Called method from index.js")
    
    app.listen(PORT,()=>{
         console.log("The Server is running On : " ,PORT)
    })
}
)