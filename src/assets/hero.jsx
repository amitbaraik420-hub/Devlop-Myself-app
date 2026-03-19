import React  from "react"
export default function Hero(){
    return(
        <nav className="flex justify-between items-center p-4 bg-gray-800 shadow-lg">
        <button className="btn btn-warning">Warning</button>
            <ul className="flex justify-between gap-2 items-center">
                <li className="font-bold"><a href="https://youtu.be/aKG9L22q71A?si=rZjgkEMzhEoM25Ob">Math</a></li>
                <li className="font-bold"><a href="https://youtu.be/n434ha4QwU0?si=PM6YetWLV9Xajhtd">Science</a></li>
                <li className="font-bold"><a href="https://youtu.be/5qap5aO4i9A?si=V8GcX9H9K3L4M7N0">History</a></li>
                 <img src="assets/images/React.jpg" alt="React" />  
            </ul>
        </nav>
    )
}