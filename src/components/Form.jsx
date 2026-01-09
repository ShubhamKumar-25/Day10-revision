import { useState } from "react";


function Form(){

    const [name , setName] = useState('');
    const [age , setAge] = useState('');
    const [submit , setSubmit] = useState(false);

    function handleChange(){
        setSubmit(true)
    }

    return(
        <div>
            <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name" 
            />

            <input 
            type="number" 
            value={age}
            onChange={(event) => setAge(event.target.value)}
            placeholder="Enter your Age"
            />

            <button onClick={handleChange}>Submit</button>
            {submit && <p>From Submitted🎊🎊</p>}
        </div>
    )
}

export default Form;