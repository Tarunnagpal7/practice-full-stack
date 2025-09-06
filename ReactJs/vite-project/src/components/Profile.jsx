import React ,{ useContext}from "react";
import UserContext from "../context/UserContext";

export default function Profile(){

    const {User} = useContext(UserContext)
    
    if(!User) return <h1> Please Login </h1>
    else return <h1> Hello, {User.username} </h1> 
}