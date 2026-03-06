'use client'

import { useState } from "react";

const Counter = () => {

    const [count, setCount ] = useState(0);


    return (

        <div>
        <p>{count} likes</p>
        <button className="btn btn-success me-2" onClick={() => setCount(count + 1)}>Click me</button>
        <button className="btn btn-danger" onClick={ () => { setCount(count-1)}}>Dis Like </button>
        </div>

        
    );
}

export default Counter;