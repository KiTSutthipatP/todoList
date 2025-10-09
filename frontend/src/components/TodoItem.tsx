import React, { useState } from 'react'
import type { Todo } from '../types/Todo'
import { Checkbox, Button, type CheckboxChangeEvent } from 'antd';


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
    <li>
        <span>{item.title} - <Checkbox checked={status} onChange={handleCheckboxChange}/> </span>
        <button onClick={()=>onDelete(Number(item.id))}>Delete</button>
    </li>
  )
}

export default TodoItem;