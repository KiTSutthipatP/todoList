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
    <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                placeholder="What needs to be done?"
                value={inputs}
                onChange={(e) => setInputs(e.target.value)}
                className="flex-grow p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <button 
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            </button>
        </form>
  )
}

export default TodoForm