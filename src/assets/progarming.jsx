import React from "react";
import { use } from "react";
import Herooo from "./hello";
export default function Programing({toldes}){
    const Fetchtold = use(toldes);
    // console.log(Fetchtold);
    return(
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
         {
            Fetchtold.map( told => <Herooo key={told.id} told={told}></Herooo>)
         }
      </div>  
    )
}