const express = require("express")
const cors = require("cors")
const app = express();
const port = process.env.port || 3000;

app.get('/api/jokes',(req,res)=>{   
    const jokes = [
        {
            id : "1",
            title : "Joke 1",
            joke : "This is my first Joke"
        },
        {
            id : "2",
            title : "Joke 1",
            joke : "This is my first Joke"
        },
    ]

    res.send(jokes);
})

app.listen(port,()=>{
    console.log(`https://localhost:${port}`);
})