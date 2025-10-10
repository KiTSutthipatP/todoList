import React, { useState } from 'react'
import type { Todo } from '../types/Todo'
import { Checkbox, type CheckboxChangeEvent } from 'antd';


interface TodoItemProp {
    item : Todo;
    onDelete : (id : number) => void;
    onUpdate : (id : number, completed: boolean) => void;
}

const TodoItem = ({ item, onUpdate, onDelete } : TodoItemProp) => {
    const [status ,setStatus] = useState(item.completed);


    const handleCheckboxChange = (e: CheckboxChangeEvent) => {
        setStatus(!status);
        onUpdate(Number(item.id), e.target.checked);
    };

  return (
    <li className="flex items-center p-3 transition hover:bg-slate-50">
            <Checkbox checked={item.completed} onChange={handleCheckboxChange} />
            <span className={`flex-grow ml-4 text-slate-700 ${item.completed ? 'line-through text-slate-400' : ''}`}>{item.title}</span>
            <button
                onClick={() => onDelete(Number(item.id))}
                className="ml-4 text-red-500 hover:text-red-700 font-semibold"
            >
                Delete
            </button>
        </li>
  )
}

export default TodoItem;