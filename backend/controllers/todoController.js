const prisma = require("../prisma/prisma");

// create new todo data
const createTodo = async(req, res) => {
    const { title } = req.body;

    try {
        const todo = await prisma.todo.create({
            data: { title },
        });
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
    
}

// get all todo
const getAllTodo = async(req, res) => {
    try {
        const todos = await prisma.todo.findMany();
        res.status(200).json(todos);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// update todo list
const updateTodoStatusById = async(req, res) => {
    const updateData = req.body;
    try {
        const updatedTodo = await prisma.todo.update({
            where: { id : parseInt(req.params.id) },
            data : {
                completed: updateData.completed
            }
        })
        res.json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

// delete todo list
const deleteTodoById = async(req, res) => {
    try {
        const deleteTodo = await prisma.todo.delete({
            where: { id : parseInt(req.params.id) },
        })
        res.json(deleteTodo);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}



module.exports = { createTodo, getAllTodo, updateTodoStatusById, deleteTodoById };
