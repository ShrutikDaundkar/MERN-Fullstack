import { useState } from "react";

function Attendence(){
    const[present , setPresent] =useState(0);

    return (
        <div>
            <h2> Student Prensent : {present}</h2>

            <button 
            onClick={()=> setPresent(p=>p+1)}
                >
                Mark Present
                </button>

            <button 
            onClick={()=> setPresent(p=> Math.max(0,p-1))}

                >
                undo
                </button>                
                
            </div>
    );
}

export default Attendence;