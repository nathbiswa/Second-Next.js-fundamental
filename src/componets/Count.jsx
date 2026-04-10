"use client"
import { useState } from "react";


const Count = () => {
    const [count, setCount] = useState(0);
    return (
        <div className="space-y-2 mt-5">
            <h3 className='text-xl'>Count: {count} </h3>
            <button onClick={()=> setCount(count + 1)} className="btn btn-primary">Incriment</button>
        </div>
    );
};

export default Count;