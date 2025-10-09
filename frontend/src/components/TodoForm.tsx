import React, { useState, type FormEvent } from 'react'
interface TodoFormProp {
    onAdd : (title: string) => void;
}


const TodoForm = ({ onAdd }: TodoFormProp) => {
    const [inputs, setInputs] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if(inputs.trim() === ''){
            return;
        }

        onAdd(inputs);
        setInputs("");
    }

  return (
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Please type of you want to do' value={inputs}
        onChange={(e)=> setInputs(e.target.value)}
        />
    </form>
  )
}

export default TodoForm