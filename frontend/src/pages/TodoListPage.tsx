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
    <div className="bg-slate-200 min-h-screen w-screen py-6 flex flex-col items-center font-sans">
            <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-6">
                <h1 className="text-3xl font-bold text-slate-800 text-center mb-4">
                    My Todo List
                </h1>
                <TodoForm onAdd={handleAdd} />
                <div className="mt-6">
                    <ul className="divide-y divide-slate-200">
                        {todos.map((todo) => (
                            <TodoItem
                                key={todo.id}
                                item={todo}
                                onUpdate={handleUpdate}
                                onDelete={handleDelete}
                            />
                        ))}
                    </ul>
                </div>
            </div>
        </div>
  )
}

export default TodoListPage