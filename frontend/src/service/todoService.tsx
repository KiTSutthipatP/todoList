import axios from "axios";
import type { Todo } from "../types/Todo"

const API_URL = "http://localhost:5000/api/todos/";

// Create new todo
export const createTodoList = async ( data: Todo ) => {
    return axios.post<Todo>(API_URL, data);
}

// Get all todo
export const getTodoList = async () => {
    const response = axios.get<Todo[]>(API_URL);
    return (await response).data;
}
// Update todo by Id
export const updateTodoList = async ( id: number, data: Partial<Todo> ) => {
    const response = axios.patch<Todo>(API_URL + id , data);
    return (await response).data;
}
// Delete todo by Id
export const deleteTodoList = async ( id: number ) => {
    return axios.delete<Todo[]>(API_URL + id);
}