const express = require("express");
const router = express.Router();

const { createTodo, getAllTodo, updateTodoStatusById, deleteTodoById } = require("../controllers/todoController")

router.post('/', createTodo);
router.get('/', getAllTodo);
router.patch('/:id', updateTodoStatusById);
router.delete('/:id', deleteTodoById);

module.exports = router;