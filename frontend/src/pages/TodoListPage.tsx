import React, { useEffect, useState } from 'react'
import { createTodoList, deleteTodoList, getTodoList, updateTodoList } from '../service/todoService';
import type { Todo } from '../types/Todo';
import TodoItem from '../components/todoItem';
import TodoForm from '../components/TodoForm';

const TodoListPage = () => {
    const [ todos, setTodos ] = useState<Todo[]>([]);

    useEffect(()=> {
        const fetchData = async() => {
            try {
                const data = await getTodoList();
                setTodos(data);
                console.log("Success: ", data);
            } catch (error) {
                console.log("Failed to fetch todo: ", error);
            };
        };
        fetchData();
    },[])

    const handleAdd = async( title: string ) => {
        try {
            const newTodoData = { title: title, completed: false}
            const createNewTodoData = await createTodoList(newTodoData);

            setTodos(prevTodos => [...prevTodos, createNewTodoData.data])
        } catch (error) {
            console.log("Failed to create todo: ", error);
        }
    }
    const handleUpdate = async( idToUpdate : number, completed : boolean)=> {
        try {
            const updateTodoData = await updateTodoList(idToUpdate, {completed});
            setTodos(prevTodos =>
                prevTodos.map(todo =>
                    todo.id === idToUpdate ? updateTodoData : todo
                )
            );

        } catch (error) {
            console.log("Failed to create todo: ", error);
        }
    }

    const handleDelete = async( idToDelete : number) => {
        try {
            const updatedTodos = todos.filter(todo => todo.id !== idToDelete);
            const deleteTodoData = await deleteTodoList(idToDelete);
            console.log("Delete Success : ", deleteTodoData);
            setTodos(updatedTodos);
        } catch (error) {
            console.log("Failed to delete todo: ", error);
        }
        
    }

  return (
    <div className='bg-amber-200 w-screen h-screen'>
        <TodoForm onAdd={handleAdd}/>
        <ul>
            {todos.map((todo:Todo) => (
                <TodoItem key={todo.id} item={todo} onUpdate={handleUpdate} onDelete={handleDelete}/>
            ))}
        </ul>
        
    </div>
  )
}

export default TodoListPage