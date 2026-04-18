import { useState } from "react";


function Demo() {

    let [data, setData] = useState("This is a Data")
    let [count , setCount] = useState(0)

    console.log(data)

    function changeData(){
        setData("changed value")
    }
    // changeData()


    function add(){
        setCount(count + 1)
    }


    return (
        <>
            {/* <h1>REACT DEMO</h1> */}
            <h1>{data} h1 tag</h1>
            
            <h1>{data} {count}</h1>
            
            <button onClick = {changeData}>click to change</button>
            
            <button onClick = {add}> ADD </button>

        </>
    );
}

export default Demo;