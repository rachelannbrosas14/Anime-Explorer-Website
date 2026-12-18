import React from "react";
import { redirect } from "react-router-dom";

const Greetings = ({pageTitle, name}) =>{
    return (
        <div> 
            <h1> Welcome to the {pageTitle} page! </h1>
             <h3> Greetings from: </h3>
        </div>
    )
}
export default Greetings