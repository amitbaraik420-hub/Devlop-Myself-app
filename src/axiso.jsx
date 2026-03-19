 import React from 'react'
import { use } from 'react'
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
 export default function AxIOS({ mark }){
    const FetchMark = use(mark);
    const FetchMarkData = FetchMark.data;
    console.log(FetchMarkData);
    const StudentMarks = FetchMarkData.map( nodes => ({
        Math: nodes.math,
        Cemistry: nodes.cemistry,
        Physics: nodes.physics,
    }))
    
    return(
        <div>
         
          <h2>Student Age Chart</h2>
            
             <LineChart width={600} height={300} data={StudentMarks}>
                <Line dataKey="Physics" fill="#8884d8" />
                <Line dataKey="Math" fill="#82ca9d" />
                <Line dataKey="Cemistry" fill="#ffc658" />
                <CartesianGrid stroke="#ccc" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
             </LineChart>


        </div>
    )
 }