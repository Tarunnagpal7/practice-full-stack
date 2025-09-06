import express from "express";
import path from "path";
const app = express();
import logReqFile from "./src/middlewares/index.js";
import url from "./src/models/url.model.js";
// basic required middlewares
app.use(express.urlencoded({extended:false}));
app.use(logReqFile("log.txt"));

app.set("view engine","ejs");
app.set("views",path.resolve("./src/views"));
//user router
import UserRouter from "./src/routes/user.route.js"

app.use('/user',UserRouter);

//url router
import URLRouter from "./src/routes/url.routes.js"
app.use('/url',URLRouter);


app.get("/",async (req,res)=>{
    const ALLurl = await url.find({});
    res.render('home',{
        url : ALLurl,
    })
})

export {app}