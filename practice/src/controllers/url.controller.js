
import url from "../models/url.model.js";
import shortid from "shortid"

async function handleURL(req,res) {
    const body = req.body;
    if(!body.link) return res.status(400).json({msg:"url is required"});

    const id = shortid();

    await url.create({
        shortURL : id,
        redirectURL : body.link,
        visitedHistry : []
    });

    return res.status(200).json({shortURL : id});
}

async function handlRedirect(req,res) {
    const shortid = req.params.id;
    console.log(shortid);
    if(!shortid) return res.status(400).json({msg:"unavaliable url"});

    const entry  = await url.findOneAndUpdate({
       shortURL :  shortid,
    },{
        $push:{
            visitedHistory:{timestamp : Date.now()}
        }
    })

    return res.json(entry).redirect(entry.redirectURL);
    
}


async function handlevisited(req,res) {
    const shortid = req.params.id;
    const user = await url.findOne({shortURL : shortid});
    const visit = user.visitedHistory.length;

    return res.json({totalCLick : visit, TimeStamps : user.visitedHistory});
}

export {
    handleURL,
    handlRedirect,
    handlevisited
}