import { useState } from 'react'
import TodoListPage from './pages/TodoListPage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path='/' element={<TodoListPage />}></Route>
      </Routes>
    </Router>
  )
}

export default App
