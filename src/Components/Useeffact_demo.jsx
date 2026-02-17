import { useEffect, useState } from "react"

const Useeffact_demo = () => {
    const [count,setCount] = useState(1);

    const data = () => {
        setCount(count+1);
    }

    useEffect(() =>{
        _
    },[count])

  return (
    <>
        <h1>{count}</h1>
        <button onClick={data}>Click me</button>
    </>
  )
}

export default Useeffact_demo