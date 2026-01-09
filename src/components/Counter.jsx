import { useState } from "react";


function Counter() {

    const [counter, setCounter] = useState(0);

    function handleChange(){
        setCounter(counter + 1);
    }



    return(
        <>
        <button onClick={handleChange}>Click {counter} me</button>
        </>
    )
}

export default Counter;