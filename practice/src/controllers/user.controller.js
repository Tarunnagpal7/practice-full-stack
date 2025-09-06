import { User } from "../models/user.model.js";

async function createUser(req,res){

        const body = req.body;
        if(!body.firstname || !body.lastname || !body.email || !body.jobtitle || !body.gender){
            return res.status(401).json({msg :"Details is missing"});
        }
        const user = await User.create({
            firstname : body.firstname,
            lastname : body.lastname,
            email : body.email,
            jobtitle : body.jobtitle,
            gender : body.gender
        })
    
        if(!user) return res.status(501).json({msg:"MongoDB Error while user creation"});
    
        return res.status(200).json(user);
}

async function getAllUsers(req,res){
   
        const users = await User.find({});
        const html = ` 
           <ul>
              ${users.map((user)=>`<li>${user.firstname}</li>` )}
           </ul>
        `
    
        res.send(html);
}

async function deleteUser(req,res){
   
        const e = await User.findByIdAndDelete(req.params.id)
        if(!e) return res.status(400).json({msg:"No user found"});
        else return res.status(200).json({msg:"Deleted User"}); 

}

async function findUser(res,req){
        const UserDeatils = await User.findById(req.params.id);
        if(!UserDeatils) return res.status(400).json({msg:"No user found"});
        else return res.status(200).json(UserDeatils);
        
}

export  {
    createUser,
    findUser,
    deleteUser,
    getAllUsers
}