import fs from "fs"

function logReqFile(filename){
    return (req,res,next)=>{
       
            fs.appendFile(
                filename,
                `\n${Date.now()} :  ${req.ip} : ${req.method} : ${req.path}\n`,
                (err,data)=>{
                    next();
                }
            );
    }
}

export default logReqFile;