'use client'
import React, { useState } from 'react'
const Counter = () => {
    const [count, setCount] = useState(0);
    return (
    <div>
            <p>Clients components are hooks</p>
            <p>Value of count:{count}</p>
            <button onClick={()=>setCount(count+1)}>Count+</button>
    </div>
  )
}

export default Counter