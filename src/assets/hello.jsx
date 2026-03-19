import React from "react"
export default function Herooo({told}){
    console.log(told);
    return(

        <div className="border-2 rounded-md border-gray-400 shadow-warning  p-4">
        <h1 className="text-green-600 font-bold text-2xl">{told.userId}</h1>
         <h1 className="text-yellow-400">{told.id}</h1>
         <h1 className="text-blue-500">{told.title}</h1>
         <h1 className="text-red-500">{told.completed}</h1>
         <span className="flex justify-between gap-2 mt-4">
        <button className="btn btn-primary">Submite</button>
         <button className="btn btn-secondary">Unsubmit</button>

         </span>
    
        </div>


    )
}